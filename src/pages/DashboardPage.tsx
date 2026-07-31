import { Button, Space, Typography } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { UrgentExceptionModal } from '../components/UrgentExceptionModal';
import {
  ArrowRightOutlined,
  InboxOutlined,
  LeftOutlined,
  RightOutlined,
  SafetyCertificateOutlined
} from '@ant-design/icons';

const campaignSlides = [
  {
    titleLines: ['稳稳相伴', '一路顺喜'],
    tone: 'lime',
    scene: 'route'
  },
  {
    titleLines: ['包裹到哪', '心里有底'],
    tone: 'pink',
    scene: 'tracking'
  },
  {
    titleLines: ['寄件不慌', '收件不忙'],
    tone: 'sky',
    scene: 'delivery'
  }
];

function DashboardPage() {
  const navigate = useNavigate();
  const [campaignIndex, setCampaignIndex] = useState(0);
  const campaign = campaignSlides[campaignIndex];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCampaignIndex((current) => (current + 1) % campaignSlides.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <Space direction="vertical" size={0} className="page-stack personal-home-stack">
      <UrgentExceptionModal />
      <section className={`campaign-banner ${campaign.tone}`}>
        <div className={`poster-decor ${campaign.scene}`} aria-hidden="true">
          {campaign.scene === 'route' ? (
            <>
              <div className="poster-orbit o1" />
              <div className="poster-orbit o2" />
              <div className="poster-route-wave rw1" />
              <div className="poster-route-wave rw2" />
              <div className="poster-airplane-decor" />
              <div className="poster-signpost" />
              <div className="poster-parcel p1" />
              <div className="poster-parcel p2" />
              <div className="poster-ribbon r1" />
              <div className="poster-ribbon r2" />
              <div className="poster-spark s1" />
              <div className="poster-spark s2" />
            </>
          ) : null}
          {campaign.scene === 'tracking' ? (
            <>
              <div className="poster-scan-ring sr1" />
              <div className="poster-scan-ring sr2" />
              <div className="poster-qr-card">
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className="poster-message-card mc1" />
              <div className="poster-message-card mc2" />
              <div className="poster-location-pin lp1" />
              <div className="poster-location-pin lp2" />
              <div className="poster-bubble b1" />
              <div className="poster-bubble b2" />
              <div className="poster-spark s2" />
              <div className="poster-ribbon r3" />
            </>
          ) : null}
          {campaign.scene === 'delivery' ? (
            <>
              <div className="poster-warehouse" />
              <div className="poster-conveyor">
                <span />
                <span />
                <span />
              </div>
              <div className="poster-parachute" />
              <div className="poster-drone">
                <span />
              </div>
              <div className="poster-parcel p1" />
              <div className="poster-parcel p2" />
              <div className="poster-parcel p3" />
              <div className="poster-ribbon r1" />
              <div className="poster-ribbon r4" />
              <div className="poster-spark s3" />
            </>
          ) : null}
        </div>
        <div className="campaign-copy">
          <div className="poster-title" aria-label={campaign.titleLines.join('，')}>
            {campaign.titleLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>
        </div>
        <div className={`campaign-stage ${campaign.scene}`} aria-hidden="true">
          {campaign.scene === 'route' ? (
            <>
              <div className="poster-map">
                <div className="map-route" />
                <div className="map-pin start" />
                <div className="map-pin end" />
                <div className="map-house" />
              </div>
              <div className="cloud c-left" />
              <div className="cloud c-right" />
              <div className="mini-plane">✈</div>
              <div className="float-balloon yellow" />
              <div className="confetti c1" />
              <div className="confetti c2" />
            </>
          ) : null}
          {campaign.scene === 'tracking' ? (
            <>
              <div className="poster-phone">
                <div className="phone-top" />
                <div className="phone-card active" />
                <div className="phone-card" />
                <div className="phone-card short" />
              </div>
              <div className="magnifier" />
              <div className="status-bubble ok">已更新</div>
              <div className="status-bubble warn">异常提醒</div>
              <div className="float-balloon red" />
              <div className="music-note n1">♪</div>
            </>
          ) : null}
          {campaign.scene === 'delivery' ? (
            <>
              <div className="poster-truck">
                <div className="truck-box" />
                <div className="truck-cab" />
                <div className="wheel w1" />
                <div className="wheel w2" />
              </div>
              <div className="parcel-stack one" />
              <div className="parcel-stack two" />
              <div className="parcel-stack three" />
              <div className="mini-truck">🚚</div>
              <div className="cloud c-right" />
              <div className="confetti c3" />
              <div className="confetti c4" />
            </>
          ) : null}
        </div>
        <Button
          className="campaign-arrow prev"
          shape="circle"
          icon={<LeftOutlined />}
          onClick={() => setCampaignIndex((current) => (current + campaignSlides.length - 1) % campaignSlides.length)}
          aria-label="上一张宣传图"
        />
        <Button
          className="campaign-arrow next"
          shape="circle"
          icon={<RightOutlined />}
          onClick={() => setCampaignIndex((current) => (current + 1) % campaignSlides.length)}
          aria-label="下一张宣传图"
        />
        <div className="campaign-dots">
          {campaignSlides.map((item, index) => (
            <button
              key={item.titleLines.join('')}
              className={index === campaignIndex ? 'active' : ''}
              onClick={() => setCampaignIndex(index)}
              aria-label={`切换到${item.titleLines.join('')}`}
            />
          ))}
        </div>
      </section>
      <section className="cx-service-section">
        <div className="cx-service-inner">
          <div className="cx-section-head">
            <Typography.Title level={2}>面向个人的智能快递服务</Typography.Title>
            <Typography.Text>把查快递、寄快递、收快递和异常处理放在一个清晰入口里。</Typography.Text>
          </div>
          <div className="cx-service-grid">
            <button className="cx-service-card daily" onClick={() => navigate('/query')}>
              <span className="cx-card-kicker">查 · 寄 · 收</span>
              <span className="cx-card-title">一站式包裹管家</span>
              <span className="cx-card-line" />
              <span className="cx-card-list">
                {['查快递轨迹', '预约寄快递', '集中收快递', '驿站待取提醒', '费用预估', '签收记录'].map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </span>
              <span className="cx-card-visual daily-visual" aria-hidden="true">
                <span className="cx-phone">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="cx-route-dot d1" />
                <span className="cx-route-dot d2" />
                <span className="cx-route-dot d3" />
                <span className="cx-mini-box box-a" />
                <span className="cx-mini-box box-b" />
              </span>
            </button>
            <button className="cx-service-card guard" onClick={() => navigate('/exceptions')}>
              <span className="cx-card-kicker">AI · 异常 · 守护</span>
              <span className="cx-card-title">风险先知道，处理更从容</span>
              <span className="cx-card-line" />
              <span className="cx-card-list">
                {['拒收风险识别', '手机号异常', '派送失败', '退回预警', 'AI 客服多轮对话', '紧急弹窗提醒'].map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </span>
              <span className="cx-card-visual guard-visual" aria-hidden="true">
                <span className="cx-radar">
                  <i />
                  <i />
                </span>
                <span className="cx-alert-card ac1" />
                <span className="cx-alert-card ac2" />
                <span className="cx-ai-bubble">AI</span>
              </span>
            </button>
          </div>
        </div>
      </section>
      <section className="personal-parcel-hub">
        <div className="personal-hub-copy">
          <span className="personal-hub-kicker">我的全部快递</span>
          <Typography.Title level={2}>不同快递公司，<br />在这里一起看。</Typography.Title>
          <Typography.Paragraph>
            自动归集寄给我、我寄出和待取的包裹。无需逐个平台查询，重要变化会被及时提到眼前。
          </Typography.Paragraph>
          <div className="personal-hub-actions">
            <Button type="primary" size="large" onClick={() => navigate('/my-parcels')}>
              查看全部快递 <ArrowRightOutlined />
            </Button>
            <Button size="large" onClick={() => navigate('/exceptions')}>处理异常</Button>
          </div>
        </div>
        <div className="personal-hub-visual" aria-hidden="true">
          <div className="hub-route-line">
            <span className="route-stop complete"><i>1</i><b>已揽收</b></span>
            <span className="route-stop active"><i>2</i><b>运输中</b></span>
            <span className="route-stop"><i>3</i><b>待收件</b></span>
          </div>
          <div className="hub-parcel-shape">
            <InboxOutlined />
            <span>你的包裹<br /><b>正在靠近</b></span>
          </div>
          <div className="hub-guard-note"><SafetyCertificateOutlined /> 异常节点优先提醒</div>
        </div>
      </section>
    </Space>
  );
}

export default DashboardPage;
