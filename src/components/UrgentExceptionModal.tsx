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
import type { ExceptionType, Parcel } from '../types';
import { RecipientInfoSyncModal } from './RecipientInfoSyncModal';

interface ExceptionGuidance {
  summary: string;
  deadline: string;
  impact: string;
  nextStep: string;
  contact: string;
  primaryAction: string;
  secondaryAction: string;
}

const exceptionGuidance: Record<ExceptionType, ExceptionGuidance> = {
  拒收风险: {
    summary: '快递员已记录拒收意向，但退回方式、退款条件和费用责任仍需确认。',
    deadline: '建议在快件退回前处理',
    impact: '拒收不等于退款完成。若未先与商家协商，退款可能延迟；非质量问题还可能扣除往返运费，退回途中发生货损时也容易产生责任争议。',
    nextStep: '先联系商家或平台售后确认能否拒收、退款金额和运费承担；确认后再通知派送网点退回，并保留聊天与物流记录。',
    contact: '先联系商家或平台售后；快递员只负责暂停派送或执行退回',
    primaryAction: '查看售后操作指引',
    secondaryAction: '联系派送网点'
  },
  退回中: {
    summary: '包裹已经进入退回链路，退款通常仍需等待商家收到并验货。',
    deadline: '建议今天确认售后方案',
    impact: '退款不会因物流显示退回而自动完成；退回超时、商品损坏或生鲜变质，可能影响退款金额和责任判定。',
    nextStep: '立即向商家或平台售后报备退回状态，确认退款节点；同时保存物流轨迹，并持续跟踪商家是否签收。',
    contact: '退款问题联系商家或平台售后；退回轨迹异常再联系快递公司',
    primaryAction: '查看售后操作指引',
    secondaryAction: '查询退回进度'
  },
  手机号异常: {
    summary: '快递员无法通过当前号码联系收件人，本次派送已经失败。',
    deadline: '建议在下次派送前处理',
    impact: '若联系方式仍未更正，包裹可能再次派送失败；超过保管期后还可能被退回。',
    nextStep: '先核对订单中的收件号码，再联系快递员或末端网点补充可接通的电话，并确认再次派送时间。',
    contact: '优先联系快递员或末端网点；无法修改信息时再联系商家协助',
    primaryAction: '联系快递员',
    secondaryAction: '核对收件信息'
  },
  地址异常: {
    summary: '末端网点无法识别或定位当前收货地址，包裹暂时不能继续派送。',
    deadline: '建议今天补全地址',
    impact: '未及时补充门牌号或定位信息，可能导致重复派送失败、转为自取，超过保管期后可能退回。',
    nextStep: '核对街道、门牌号和联系电话，再联系末端网点补充地址；跨区域改址可能需要商家重新下单。',
    contact: '先联系末端网点；涉及跨区域改址时联系商家',
    primaryAction: '联系末端网点',
    secondaryAction: '核对收件信息'
  },
  派送失败: {
    summary: '本次上门派送未完成，需要确认再次派送或自取安排。',
    deadline: '建议在网点保管期内处理',
    impact: '连续派送失败可能转为驿站或网点自取；长期无人处理时，包裹可能被原路退回。',
    nextStep: '查看失败原因，联系快递员预约再次派送，或确认驿站地址、取件码和最晚保管时间。',
    contact: '联系快递员、驿站或末端网点',
    primaryAction: '联系快递员',
    secondaryAction: '查看自取信息'
  },
  物流长时间未更新: {
    summary: '包裹较长时间没有新的物流记录，可能存在漏扫、积压或运输延误。',
    deadline: '建议今天发起催查',
    impact: '继续不更新会增加丢失或滞留风险，也可能错过平台售后、投诉或索赔时限。',
    nextStep: '先向快递公司发起催查并记录工单号；高价值或临近售后期限的订单，同时联系商家或平台备案。',
    contact: '先联系快递公司；涉及退款或售后期限时同步联系商家',
    primaryAction: '联系快递客服',
    secondaryAction: '查看完整轨迹'
  },
  无异常: {
    summary: '当前物流状态正常。',
    deadline: '无需立即处理',
    impact: '暂无明确风险，继续关注物流更新即可。',
    nextStep: '等待下一次物流更新。',
    contact: '当前无需联系',
    primaryAction: '查看详情',
    secondaryAction: '稍后查看'
  }
};

function getGuidance(parcel: Parcel) {
  return exceptionGuidance[parcel.exceptionType];
}

export function UrgentExceptionModal() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [dismissed, setDismissed] = useState(() => sessionStorage.getItem('urgent-modal-v2-dismissed') === 'true');
  const [selectedId, setSelectedId] = useState<string>();
  const [syncOpen, setSyncOpen] = useState(false);
  const { data = [] } = useQuery({ queryKey: ['urgent-exceptions'], queryFn: getUrgentExceptions });
  const active = data.find((item) => item.id === selectedId) ?? data[0];
  const guidance = active ? getGuidance(active) : undefined;
  const urgentCount = data.filter((item) => item.riskLevel === 'urgent').length;
  const watchCount = data.filter((item) => item.riskLevel === 'watch').length;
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

  const canSyncRecipientInfo = active && ['手机号异常', '地址异常'].includes(active.exceptionType);
  const showAfterSalesGuide = (parcel: Parcel) => {
    const verifiedPlatform = parcel.sourcePlatformVerified ? parcel.sourcePlatform : undefined;
    Modal.info({
      title: verifiedPlatform ? `${verifiedPlatform}售后操作建议` : '售后操作建议',
      okText: '我知道了',
      width: 500,
      content: (
        <div className="after-sales-guide">
          <p>请由你本人前往原购买平台完成售后操作，本平台不会代替你联系商家或提交退款。</p>
          <ol>
            <li>
              打开{verifiedPlatform ? ` ${verifiedPlatform}` : '原购买平台'}，找到“{parcel.itemName}”对应的原订单。
            </li>
            <li>进入退款或售后页面，先确认退款条件、退款金额和运费承担方。</li>
            <li>按照商家给出的方案决定继续派送、拒收或等待退回。</li>
            <li>保留聊天记录、退款页面和物流轨迹，出现争议时可作为凭证。</li>
          </ol>
          <p className="after-sales-guide-note">物流轨迹或退回运输异常，请另外联系 {parcel.company}；商品退款问题仍由购买平台和商家处理。</p>
        </div>
      )
    });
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
            <div><Typography.Text>紧急异常提醒</Typography.Text><Typography.Title level={3}>{data.length} 件异常待处理</Typography.Title></div>
          </div>
          <div className="risk-counts"><span><b>{urgentCount}</b> 件紧急</span><span><b>{watchCount}</b> 件关注</span></div>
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
            <div className="detail-risk-line"><Tag color="error" bordered={false}>最高风险</Tag><span>{guidance?.deadline}</span></div>
            <Typography.Title level={2}>{active.exceptionType}</Typography.Title>
            <Typography.Paragraph className="detail-summary">{guidance?.summary}</Typography.Paragraph>
            <div className="urgent-parcel-card">
              <span className="urgent-parcel-icon"><CustomerServiceOutlined /></span>
              <div><b>{active.itemName}</b><small>{active.company} · {active.trackingNo.slice(0, 6)}****{active.trackingNo.slice(-4)}</small></div>
              <Tag>{active.sourcePlatformVerified ? active.sourcePlatform : '来源待确认'}</Tag>
            </div>
            <div className="latest-node-box"><span><ClockCircleOutlined /></span><div><small>最新节点（已经发生）· {active.latestUpdatedAt}</small><b>{active.latestNode}</b></div></div>
            <div className="urgent-guidance-grid">
              <div className="urgent-impact"><span className="panel-eyebrow">可能影响</span><p>{guidance?.impact}</p></div>
              <div className="urgent-next-step"><span className="panel-eyebrow">现在要做</span><p>{guidance?.nextStep}</p></div>
            </div>
            <div className="urgent-contact-line"><CustomerServiceOutlined /><span>应该联系</span><b>{guidance?.contact}</b></div>
            <div className="urgent-actions-grid">
              {canSyncRecipientInfo ? (
                <Button type="primary" icon={active.exceptionType === '手机号异常' ? <PhoneOutlined /> : <EnvironmentOutlined />} onClick={() => setSyncOpen(true)}>
                  {active.exceptionType === '手机号异常' ? '同步新手机号' : '修改并同步地址'}
                </Button>
              ) : (
                <Button
                  icon={['拒收风险', '退回中'].includes(active.exceptionType) ? <CustomerServiceOutlined /> : <PhoneOutlined />}
                  onClick={() => ['拒收风险', '退回中'].includes(active.exceptionType)
                    ? showAfterSalesGuide(active)
                    : message.info(`“${guidance?.primaryAction}”为模拟演示，未发起真实联系或外部操作`)}
                >
                  {guidance?.primaryAction}
                </Button>
              )}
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
      <RecipientInfoSyncModal
        parcel={active}
        open={syncOpen}
        onCancel={() => setSyncOpen(false)}
        onSuccess={() => setSelectedId(undefined)}
      />
    </Modal>
  );
}
