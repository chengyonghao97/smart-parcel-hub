import {
  AlertOutlined,
  ArrowRightOutlined,
  CarOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  DollarOutlined,
  RiseOutlined,
  SafetyCertificateOutlined,
  SendOutlined
} from '@ant-design/icons';
import { Button, Progress, Space, Tag, Typography } from 'antd';
import { useNavigate } from 'react-router-dom';

const pickups = [
  { time: '10:30', carrier: '中通快递', detail: '常规小件 86 单', status: '快递员前往中' },
  { time: '14:00', carrier: '顺丰速运', detail: '高价值件 12 单', status: '已确认' },
  { time: '16:30', carrier: '德邦快递', detail: '家居大件 8 件', status: '待派车' }
];

function MerchantDashboardPage() {
  const navigate = useNavigate();
  return (
    <main className="v2-page merchant-page">
      <section className="merchant-welcome">
        <div>
          <Space size={10}><Tag color="green" icon={<SafetyCertificateOutlined />}>企业已认证</Tag><span>2026 年 7 月 13 日 · 周一</span></Space>
          <Typography.Title level={2}>晚上好，云帆商贸</Typography.Title>
          <Typography.Paragraph>今天有 126 单待发货，系统已为你找到一组更省的承运组合。</Typography.Paragraph>
        </div>
        <Space>
          <Button onClick={() => navigate('/merchant/bulk')}>导入订单</Button>
          <Button type="primary" icon={<SendOutlined />} onClick={() => navigate('/merchant/recommend')}>开始智能选快递</Button>
        </Space>
      </section>

      <section className="merchant-metrics">
        <div><span className="metric-icon blue"><SendOutlined /></span><small>今日待发</small><strong>126</strong><em>较昨日 +18</em></div>
        <div><span className="metric-icon amber"><ClockCircleOutlined /></span><small>待上门取件</small><strong>3 批</strong><em>最早 10:30</em></div>
        <div><span className="metric-icon red"><AlertOutlined /></span><small>异常待处理</small><strong>8</strong><em>2 项可能影响退款</em></div>
        <div><span className="metric-icon green"><DollarOutlined /></span><small>本月预计节省</small><strong>¥ 8,420</strong><em>运费下降 11.6%</em></div>
      </section>

      <section className="merchant-main-grid">
        <div className="merchant-panel smart-plan-panel">
          <div className="panel-heading">
            <div><span className="panel-eyebrow">今日智能建议</span><h3>不要一刀切地发同一家快递</h3></div>
            <Button type="text" icon={<ArrowRightOutlined />} onClick={() => navigate('/merchant/recommend')}>查看完整方案</Button>
          </div>
          <div className="smart-plan-layout">
            <div className="plan-saving">
              <span className="saving-ring"><strong>11.6%</strong><small>预计降本</small></span>
              <p>按货品、线路与重量拆成 3 组，比原方案预计节省 <b>¥ 386</b></p>
            </div>
            <div className="allocation-list">
              <div><span className="carrier-mark zto">中</span><p><b>普通服饰件 · 92 单</b><small>华东及华中线路，阶梯价已生效</small></p><strong>¥ 5.2/单</strong></div>
              <div><span className="carrier-mark sf">顺</span><p><b>数码高价值件 · 12 单</b><small>保价 + 本人签收 + 发货留证</small></p><strong>¥ 15.8/单</strong></div>
              <div><span className="carrier-mark db">德</span><p><b>家居大件 · 8 件</b><small>按体积计费，含上楼服务</small></p><strong>¥ 48/件</strong></div>
            </div>
          </div>
          <div className="compliance-note"><SafetyCertificateOutlined /> 实际承运与取件由页面所示合作快递企业负责，价格为模拟预估。</div>
        </div>

        <div className="merchant-panel pickup-panel">
          <div className="panel-heading"><div><span className="panel-eyebrow">今日安排</span><h3>取件与车辆</h3></div><CarOutlined /></div>
          <div className="pickup-timeline">
            {pickups.map((item, index) => (
              <button key={item.time} onClick={() => navigate('/merchant/freight')}>
                <span className={`timeline-dot dot-${index}`} />
                <time>{item.time}</time>
                <p><b>{item.carrier}</b><small>{item.detail}</small></p>
                <Tag bordered={false} color={index === 0 ? 'processing' : index === 2 ? 'warning' : 'success'}>{item.status}</Tag>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="merchant-bottom-grid">
        <div className="merchant-panel performance-panel">
          <div className="panel-heading"><div><span className="panel-eyebrow">近 7 日</span><h3>承运表现</h3></div><RiseOutlined /></div>
          {[['顺丰速运', 96, '准时率 96%'], ['中通快递', 92, '揽收及时率 92%'], ['京东物流', 89, '异常响应 89%']].map((row) => (
            <div className="performance-row" key={row[0]}><span>{row[0]}</span><Progress percent={Number(row[1])} showInfo={false} /><strong>{row[2]}</strong></div>
          ))}
        </div>
        <div className="merchant-panel exception-panel">
          <div className="panel-heading"><div><span className="panel-eyebrow">优先处理</span><h3>异常聚合</h3></div><AlertOutlined /></div>
          <button onClick={() => navigate('/merchant/exceptions')}><span className="exception-count">5</span><p><b>华南线路出现批量延误</b><small>涉及中通、圆通共 5 单，预计延迟 1 天</small></p><ArrowRightOutlined /></button>
          <button onClick={() => navigate('/merchant/exceptions')}><span className="exception-count warm">3</span><p><b>收件信息需要补充</b><small>手机号异常 2 单，地址不完整 1 单</small></p><ArrowRightOutlined /></button>
        </div>
        <div className="merchant-panel packing-summary">
          <div className="panel-heading"><div><span className="panel-eyebrow">发货留证</span><h3>工位运行正常</h3></div><CheckCircleOutlined /></div>
          <div className="packing-kpis"><span><b>2</b><small>录制中</small></span><span><b>18</b><small>已绑定订单</small></span><span><b>1</b><small>需复核</small></span></div>
          <Button block onClick={() => navigate('/merchant/packing')}>进入发货留证</Button>
        </div>
      </section>
    </main>
  );
}

export default MerchantDashboardPage;
