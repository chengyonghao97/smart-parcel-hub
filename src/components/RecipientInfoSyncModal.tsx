import { EnvironmentOutlined, InfoCircleOutlined, MobileOutlined } from '@ant-design/icons';
import { Alert, Form, Input, Modal, Typography, message } from 'antd';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { syncRecipientInfo } from '../api/mockApi';
import type { Parcel } from '../types';

interface RecipientInfoSyncModalProps {
  parcel?: Parcel;
  open: boolean;
  onCancel: () => void;
  onSuccess?: () => void;
}

interface SyncFormValues {
  phone?: string;
  destination?: string;
}

export function RecipientInfoSyncModal({ parcel, open, onCancel, onSuccess }: RecipientInfoSyncModalProps) {
  const [form] = Form.useForm<SyncFormValues>();
  const [submitting, setSubmitting] = useState(false);
  const queryClient = useQueryClient();
  const isPhone = parcel?.exceptionType === '手机号异常';

  useEffect(() => {
    if (!open || !parcel) return;
    form.setFieldsValue({
      phone: '',
      destination: parcel.destination
    });
  }, [form, open, parcel]);

  const submit = async () => {
    if (!parcel) return;
    const values = await form.validateFields();
    setSubmitting(true);
    try {
      await syncRecipientInfo(parcel.id, isPhone
        ? { phone: values.phone }
        : { destination: values.destination });
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['parcels'] }),
        queryClient.invalidateQueries({ queryKey: ['parcel', parcel.id] }),
        queryClient.invalidateQueries({ queryKey: ['dashboard'] }),
        queryClient.invalidateQueries({ queryKey: ['urgent-exceptions'] })
      ]);
      message.success(isPhone ? '新手机号已同步至末端网点与配送人员' : '新地址已提交至末端网点与配送人员');
      onSuccess?.();
      onCancel();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      className="recipient-sync-modal"
      title={isPhone ? '同步新的收件手机号' : '修改并同步收件地址'}
      open={open}
      okText={isPhone ? '确认并同步手机号' : '确认并同步地址'}
      cancelText="取消"
      confirmLoading={submitting}
      onOk={submit}
      onCancel={onCancel}
      destroyOnHidden
    >
      <Typography.Paragraph type="secondary">
        {parcel?.itemName} · {parcel?.company} · {parcel?.trackingNo}
      </Typography.Paragraph>
      <Alert
        type="info"
        showIcon
        icon={<InfoCircleOutlined />}
        message="本版本为演示同步"
        description="确认后将模拟提交至承运商末端网点及配送人员，并记录为新的物流处理节点。"
      />
      <Form form={form} layout="vertical" className="recipient-sync-form">
        {isPhone ? (
          <Form.Item
            name="phone"
            label="新的收件手机号"
            rules={[
              { required: true, message: '请输入新的手机号' },
              { pattern: /^1\d{10}$/, message: '请输入正确的 11 位手机号' }
            ]}
          >
            <Input prefix={<MobileOutlined />} maxLength={11} placeholder="请输入可正常接听的手机号" />
          </Form.Item>
        ) : (
          <Form.Item
            name="destination"
            label="完整收件地址"
            extra="请包含省、市、区县、街道和门牌号。跨派送区域修改可能需要承运商再次确认。"
            rules={[
              { required: true, message: '请输入完整收件地址' },
              { min: 8, message: '地址过短，请补充街道和门牌号' }
            ]}
          >
            <Input.TextArea rows={3} placeholder="请输入完整收件地址" />
          </Form.Item>
        )}
      </Form>
    </Modal>
  );
}
