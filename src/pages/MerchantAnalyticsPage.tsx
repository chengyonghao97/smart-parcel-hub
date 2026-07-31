import { ArrowDownOutlined, ArrowUpOutlined, DollarOutlined, RiseOutlined } from '@ant-design/icons';
import { Progress, Segmented, Table, Tag, Typography } from 'antd';

const carrierRows = [
  { key: 1, carrier: '中通快递', orders: 682, cost: '¥ 5.48', pickup: '94.2%', ontime: '92.8%', exception: '1.8%', trend: '优' },
  { key: 2, carrier: '顺丰速运', orders: 126, cost: '¥ 14.20', pickup: '98.1%', ontime: '97.4%', exception: '0.6%', trend: '优' },
  { key: 3, carrier: '京东物流', orders: 218, cost: '¥ 8.12', pickup: '95.3%', ontime: '94.1%', exception: '1.2%', trend: '稳' },
  { key: 4, carrier: '德邦快递', orders: 48, cost: '¥ 52.60', pickup: '91.8%', ontime: '89.6%', exception: '2.5%', trend: '关注' }
];

function MerchantAnalyticsPage() {
  return <main className="v2-page merchant-page analytics-v2-page">
    <section className="v2-page-head merchant-inner-head"><div><Typography.Text className="v2-kicker">物流分析</Typography.Text><Typography.Title level={2}>知道钱花在哪，也知道为什么省下来</Typography.Title><Typography.Paragraph>节省金额均按模拟订单条件对比计算，页面同时展示口径和时间范围。</Typography.Paragraph></div><Segmented options={['近 7 日', '近 30 日', '本季度']} defaultValue="近 30 日" /></section>
    <section className="analytics-kpis"><div><span><DollarOutlined /></span><small>本月总运费</small><strong>¥ 64,280</strong><em><ArrowDownOutlined /> 较上月下降 8.3%</em></div><div><span><RiseOutlined /></span><small>智能推荐采用率</small><strong>72.6%</strong><em><ArrowUpOutlined /> 提升 12.4%</em></div><div><small>平均单票成本</small><strong>¥ 6.32</strong><em><ArrowDownOutlined /> 节省 ¥ 0.74</em></div><div><small>准时妥投率</small><strong>94.8%</strong><em><ArrowUpOutlined /> 提升 1.6%</em></div></section>
    <section className="analytics-chart-grid"><div className="merchant-panel cost-chart"><div className="panel-heading"><div><span className="panel-eyebrow">费用趋势</span><h3>每日运费与节省金额</h3></div></div><div className="mock-line-chart"><div className="chart-grid-lines" /><svg viewBox="0 0 700 220" preserveAspectRatio="none"><polyline points="0,155 90,120 180,142 280,72 380,96 480,58 580,78 700,34" fill="none" stroke="#2563eb" strokeWidth="5" /><polyline points="0,192 90,181 180,188 280,156 380,164 480,142 580,151 700,126" fill="none" stroke="#16a34a" strokeWidth="4" /></svg><span className="chart-legend"><i className="blue" />总运费<i className="green" />节省金额</span></div></div><div className="merchant-panel structure-chart"><div className="panel-heading"><div><span className="panel-eyebrow">运输结构</span><h3>快递与大货占比</h3></div></div><div className="donut-wrap"><span className="donut-chart"><b>1,074</b><small>总订单</small></span><div><p><i className="d1" />普通快递 <b>82%</b></p><p><i className="d2" />大件快递 <b>10%</b></p><p><i className="d3" />零担运输 <b>6%</b></p><p><i className="d4" />整车运输 <b>2%</b></p></div></div></div></section>
    <section className="orders-table-panel"><div className="panel-heading"><div><span className="panel-eyebrow">合作表现</span><h3>承运商对比</h3></div></div><Table pagination={false} dataSource={carrierRows} columns={[{ title: '实际承运方', dataIndex: 'carrier', render: (v) => <b>{v}</b> }, { title: '订单量', dataIndex: 'orders' }, { title: '平均成本', dataIndex: 'cost' }, { title: '揽收及时率', dataIndex: 'pickup' }, { title: '准时妥投率', dataIndex: 'ontime' }, { title: '异常率', dataIndex: 'exception' }, { title: '综合表现', dataIndex: 'trend', render: (v) => <Tag color={v === '关注' ? 'warning' : 'success'}>{v}</Tag> }]} /></section>
  </main>;
}

export default MerchantAnalyticsPage;
