import { Button, Card, Col, Descriptions, Form, Input, Result, Row, Space, Tag, Timeline, Typography, message } from 'antd';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { draftTicket, getParcel, markHandled, updateParcel } from '../api/mockApi';
import { ParcelStatusTag, RiskTag } from '../components/StatusTag';

function ParcelDetailPage() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const isMerchant = location.pathname.startsWith('/merchant');
  const queryClient = useQueryClient();
  const [form] = Form.useForm();
  const { data: parcel, isLoading } = useQuery({ queryKey: ['parcel', id], queryFn: () => getParcel(id), enabled: Boolean(id) });
  const updateMutation = useMutation({
    mutationFn: (values: { remark: string; tagsText: string; recipient: string; phoneMasked: string; destination: string }) =>
      updateParcel(id, {
        remark: values.remark,
        tags: values.tagsText
          .split(/[,，]/)
          .map((tag) => tag.trim())
          .filter(Boolean),
        recipient: values.recipient,
        phoneMasked: values.phoneMasked,
        destination: values.destination
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['parcel', id] });
      queryClient.invalidateQueries({ queryKey: ['parcels'] });
      message.success('已保存编辑内容');
    }
  });
  const handleMutation = useMutation({
    mutationFn: markHandled,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['parcel', id] });
      queryClient.invalidateQueries({ queryKey: ['parcels'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      message.success('已标记处理');
    }
  });

  if (isLoading) return <Card>正在加载快递详情...</Card>;
  if (!parcel) {
    return (
      <Card className="content-card">
        <Result
          status="404"
          title="没有找到这个包裹"
          subTitle="包裹编号可能不存在，或者这条模拟数据已经被移除。"
          extra={<Button type="primary" onClick={() => navigate(isMerchant ? '/merchant/orders' : '/my-parcels')}>返回包裹列表</Button>}
        />
      </Card>
    );
  }

  return (
    <Space direction="vertical" size={16} className="page-stack">
      <Card
        className="content-card detail-summary-card"
        title={parcel.itemName}
        extra={
          <Space>
            {isMerchant ? (
              <Button onClick={() => navigate('/merchant/exceptions')}>返回异常中心</Button>
            ) : (
              <Button onClick={() => navigate('/assistant', { state: { parcelId: parcel.id } })}>咨询 AI 客服</Button>
            )}
            <Button onClick={async () => message.info(await draftTicket(parcel.id))}>生成工单</Button>
            {!parcel.handled && (
              <Button type="primary" onClick={() => handleMutation.mutate(parcel.id)}>
                标记处理
              </Button>
            )}
          </Space>
        }
      >
        <Descriptions bordered column={3}>
          <Descriptions.Item label="快递单号">{parcel.trackingNo}</Descriptions.Item>
          <Descriptions.Item label="快递公司">{parcel.company}</Descriptions.Item>
          <Descriptions.Item label="来源平台">{parcel.sourcePlatform}</Descriptions.Item>
          <Descriptions.Item label="当前状态">
            <ParcelStatusTag parcel={parcel} />
          </Descriptions.Item>
          <Descriptions.Item label="风险等级">
            <RiskTag risk={parcel.riskLevel} />
          </Descriptions.Item>
          <Descriptions.Item label="异常类型">{parcel.exceptionType}</Descriptions.Item>
          <Descriptions.Item label="目的地" span={2}>
            {parcel.destination}
          </Descriptions.Item>
          <Descriptions.Item label="预计送达">{parcel.estimatedDeliveryAt}</Descriptions.Item>
        </Descriptions>
      </Card>
      <Row gutter={[16, 16]}>
        <Col span={14}>
          <Card className="content-card" title="物流时间线">
            <Timeline
              items={parcel.events.map((event) => ({
                color: event.eventType === 'delivery_failed' ? 'red' : 'blue',
                children: (
                  <Space direction="vertical" size={2}>
                    <Typography.Text strong>{event.description}</Typography.Text>
                    <Typography.Text type="secondary">
                      {event.time} | {event.location}
                    </Typography.Text>
                  </Space>
                )
              }))}
            />
          </Card>
        </Col>
        <Col span={10}>
          <Card className="content-card ai-panel" title="AI 异常分析">
            <Space direction="vertical" size={12}>
              <Typography.Text strong>{parcel.ai.summary}</Typography.Text>
              <Typography.Text>{parcel.ai.reason}</Typography.Text>
              <Typography.Paragraph className="suggestion-box">{parcel.ai.suggestion}</Typography.Paragraph>
              <Typography.Text type="secondary">客服话术</Typography.Text>
              <Typography.Paragraph copyable>{parcel.ai.customerReply}</Typography.Paragraph>
            </Space>
          </Card>
        </Col>
      </Row>
      <Card className="content-card" title="手动编辑">
        <Form
          layout="vertical"
          form={form}
          initialValues={{
            remark: parcel.remark,
            tagsText: parcel.tags.join('，'),
            recipient: parcel.recipient,
            phoneMasked: parcel.phoneMasked,
            destination: parcel.destination
          }}
          onFinish={(values) => updateMutation.mutate(values)}
        >
          <Row gutter={16}>
            <Col span={8}>
              <Form.Item label="商品备注" name="remark">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="包裹标签" name="tagsText" extra="多个标签用逗号分隔">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="收件人" name="recipient">
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="手机号" name="phoneMasked">
                <Input />
              </Form.Item>
            </Col>
            <Col span={16}>
              <Form.Item label="收货地址" name="destination">
                <Input />
              </Form.Item>
            </Col>
          </Row>
          <Space>
            <Button type="primary" htmlType="submit" loading={updateMutation.isPending}>
              保存编辑
            </Button>
            {parcel.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </Space>
        </Form>
      </Card>
    </Space>
  );
}

export default ParcelDetailPage;
