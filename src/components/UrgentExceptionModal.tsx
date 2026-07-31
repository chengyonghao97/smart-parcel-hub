import {
  AlertOutlined,
  ArrowRightOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  CustomerServiceOutlined,
  EnvironmentOutlined,
  PhoneOutlined
} from '@ant-design/icons';
import { Button, Dropdown, Modal, Tag, Typography, message } from 'antd';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { draftTicket, getUrgentExceptions, markHandled } from '../api/mockApi';

export function UrgentExceptionModal() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [dismissed, setDismissed] = useState(() => sessionStorage.getItem('urgent-modal-v2-dismissed') === 'true');
  const [selectedId, setSelectedId] = useState<string>();
  const { data = [] } = useQuery({ queryKey: ['urgent-exceptions'], queryFn: getUrgentExceptions });
  const active = data.find((item) => item.id === selectedId) ?? data[0];
  const open = data.length > 0 && !dismissed;

  useEffect(() => {
    if (!selectedId && data[0]) setSelectedId(data[0].id);
  }, [data, selectedId]);

  const handleMutation = useMutation({
    mutationFn: markHandled,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['parcels'] }),
        queryClient.invalidateQueries({ queryKey: ['dashboard'] }),
        queryClient.invalidateQueries({ queryKey: ['urgent-exceptions'] })
      ]);
      setSelectedId(undefined);
      message.success('这件异常已标记处理，正在为你切换下一件');
    }
  });

  const closeForSession = (label?: string) => {
    sessionStorage.setItem('urgent-modal-v2-dismissed', 'true');
    setDismissed(true);
    if (label) message.success(`已设置${label}`);
  };

  return (
    <Modal
      className="urgent-v2-modal"
      title={null}
      open={open}
      width={940}
      footer={null}
      onCancel={() => closeForSession()}
      centered
      keyboard
      destroyOnHidden={false}
    >
      <div className="urgent-v2-shell">
        <aside className="urgent-v2-list">
          <div className="urgent-list-head">
            <span className="urgent-symbol"><AlertOutlined /></span>
            <div><Typography.Text>紧急异常提醒</Typography.Text><Typography.Title level={3}>有 {data.length} 件快递需要关注</Typography.Title></div>
          </div>
          <div className="risk-counts"><span><b>{data.length}</b> 紧急</span><span><b>2</b> 关注</span><span><b>5</b> 一般</span></div>
          <div className="urgent-items">
            {data.map((parcel, index) => (
              <button className={parcel.id === active?.id ? 'active' : ''} key={parcel.id} onClick={() => setSelectedId(parcel.id)}>
                <span className={`urgent-index risk-${index}`}>{index + 1}</span>
                <span><b>{parcel.itemName}</b><small>{parcel.exceptionType} · {parcel.company}</small></span>
                <ArrowRightOutlined />
              </button>
            ))}
          </div>
          <div className="urgent-safe-note"><CheckCircleOutlined /><span>这里只展示需要你操作的事项，普通物流更新不会打扰你。</span></div>
        </aside>
        {active ? (
          <section className="urgent-v2-detail">
            <div className="detail-risk-line"><Tag color="error" bordered={false}>最高风险</Tag><span>建议今天 21:00 前处理</span></div>
            <Typography.Title level={2}>{active.exceptionType}</Typography.Title>
            <Typography.Paragraph className="detail-summary">{active.ai.summary}</Typography.Paragraph>
            <div className="urgent-parcel-card">
              <span className="urgent-parcel-icon"><CustomerServiceOutlined /></span>
              <div><b>{active.itemName}</b><small>{active.company} · {active.trackingNo.slice(0, 6)}****{active.trackingNo.slice(-4)}</small></div>
              <Tag>{active.sourcePlatform}</Tag>
            </div>
            <div className="latest-node-box"><span><ClockCircleOutlined /></span><div><small>最新物流节点 · {active.latestUpdatedAt}</small><b>{active.latestNode}</b></div></div>
            <div className="urgent-impact"><span className="panel-eyebrow">可能影响</span><p>若未及时补充信息，包裹可能再次派送失败并进入退回流程，同时影响退款和售后处理。</p></div>
            <div className="urgent-actions-grid">
              <Button icon={<PhoneOutlined />}>联系快递员</Button>
              <Button icon={<EnvironmentOutlined />} onClick={() => navigate(`/parcels/${active.id}`)}>核对收件信息</Button>
              <Button onClick={async () => message.info(await draftTicket(active.id))}>生成处理工单</Button>
            </div>
            <div className="urgent-v2-footer">
              <Dropdown
                trigger={['click']}
                menu={{
                  items: [
                    { key: '2h', label: '2 小时后提醒', onClick: () => closeForSession('2 小时后提醒') },
                    { key: 'tonight', label: '今天晚些时候', onClick: () => closeForSession('今天晚些时候提醒') },
                    { key: 'tomorrow', label: '明天提醒', onClick: () => closeForSession('明天提醒') }
                  ]
                }}
              >
                <Button>稍后提醒</Button>
              </Dropdown>
              <div>
                <Button onClick={() => navigate(`/parcels/${active.id}`)}>查看详情</Button>
                <Button type="primary" loading={handleMutation.isPending} onClick={() => handleMutation.mutate(active.id)}>标记已处理</Button>
              </div>
            </div>
          </section>
        ) : null}
      </div>
    </Modal>
  );
}
