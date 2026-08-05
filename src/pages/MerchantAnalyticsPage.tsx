import { ArrowDownOutlined, ArrowUpOutlined, DollarOutlined, RiseOutlined } from '@ant-design/icons';
import { Segmented, Table, Tag, Typography } from 'antd';
import { useState } from 'react';

type AnalyticsRange = '近 7 日' | '近 30 日' | '本季度';

const analyticsData = {
  '近 7 日': {
    freight: '¥ 14,860', freightTrend: '较前 7 日下降 4.6%', adoption: '68.9%', adoptionTrend: '提升 5.2%',
    averageCost: '¥ 6.48', saving: '节省 ¥ 0.52', ontime: '93.7%', ontimeTrend: '提升 0.8%',
    costPoints: '0,168 90,138 180,152 280,104 380,116 480,76 580,92 700,58',
    savingPoints: '0,198 90,188 180,192 280,174 380,179 480,158 580,164 700,146',
    totalOrders: 248, shares: [84, 9, 5, 2],
    carriers: [
      { key: 1, carrier: '中通快递', orders: 154, cost: '¥ 5.61', pickup: '93.6%', ontime: '92.1%', exception: '2.1%', trend: '优' },
      { key: 2, carrier: '顺丰速运', orders: 38, cost: '¥ 14.36', pickup: '97.8%', ontime: '96.9%', exception: '0.8%', trend: '优' },
      { key: 3, carrier: '京东物流', orders: 44, cost: '¥ 8.26', pickup: '94.8%', ontime: '93.5%', exception: '1.5%', trend: '稳' },
      { key: 4, carrier: '德邦快递', orders: 12, cost: '¥ 53.20', pickup: '90.9%', ontime: '88.7%', exception: '2.9%', trend: '关注' }
    ]
  },
  '近 30 日': {
    freight: '¥ 64,280', freightTrend: '较前 30 日下降 8.3%', adoption: '72.6%', adoptionTrend: '提升 12.4%',
    averageCost: '¥ 6.32', saving: '节省 ¥ 0.74', ontime: '94.8%', ontimeTrend: '提升 1.6%',
    costPoints: '0,155 90,120 180,142 280,72 380,96 480,58 580,78 700,34',
    savingPoints: '0,192 90,181 180,188 280,156 380,164 480,142 580,151 700,126',
    totalOrders: 1074, shares: [82, 10, 6, 2],
    carriers: [
      { key: 1, carrier: '中通快递', orders: 682, cost: '¥ 5.48', pickup: '94.2%', ontime: '92.8%', exception: '1.8%', trend: '优' },
      { key: 2, carrier: '顺丰速运', orders: 126, cost: '¥ 14.20', pickup: '98.1%', ontime: '97.4%', exception: '0.6%', trend: '优' },
      { key: 3, carrier: '京东物流', orders: 218, cost: '¥ 8.12', pickup: '95.3%', ontime: '94.1%', exception: '1.2%', trend: '稳' },
      { key: 4, carrier: '德邦快递', orders: 48, cost: '¥ 52.60', pickup: '91.8%', ontime: '89.6%', exception: '2.5%', trend: '关注' }
    ]
  },
  '本季度': {
    freight: '¥ 189,640', freightTrend: '较上季度下降 10.7%', adoption: '78.4%', adoptionTrend: '提升 16.8%',
    averageCost: '¥ 6.08', saving: '节省 ¥ 0.91', ontime: '95.3%', ontimeTrend: '提升 2.1%',
    costPoints: '0,176 90,146 180,122 280,112 380,82 480,69 580,48 700,28',
    savingPoints: '0,201 90,190 180,175 280,168 380,148 480,134 580,116 700,96',
    totalOrders: 3268, shares: [80, 11, 7, 2],
    carriers: [
      { key: 1, carrier: '中通快递', orders: 2050, cost: '¥ 5.31', pickup: '95.0%', ontime: '93.6%', exception: '1.5%', trend: '优' },
      { key: 2, carrier: '顺丰速运', orders: 412, cost: '¥ 13.92', pickup: '98.4%', ontime: '97.8%', exception: '0.5%', trend: '优' },
      { key: 3, carrier: '京东物流', orders: 650, cost: '¥ 7.96', pickup: '96.1%', ontime: '95.0%', exception: '1.0%', trend: '优' },
      { key: 4, carrier: '德邦快递', orders: 156, cost: '¥ 51.80', pickup: '92.7%', ontime: '90.8%', exception: '2.1%', trend: '稳' }
    ]
  }
} satisfies Record<AnalyticsRange, {
  freight: string; freightTrend: string; adoption: string; adoptionTrend: string; averageCost: string; saving: string;
  ontime: string; ontimeTrend: string; costPoints: string; savingPoints: string; totalOrders: number; shares: number[];
  carriers: Array<{ key: number; carrier: string; orders: number; cost: string; pickup: string; ontime: string; exception: string; trend: string }>;
}>;

function donutBackground(shares: number[]) {
  const first = shares[0];
  const second = first + shares[1];
  const third = second + shares[2];
  return `radial-gradient(circle, #ffffff 0 47%, transparent 48%), conic-gradient(#235fb8 0 ${first}%, #42a184 ${first}% ${second}%, #e4a13b ${second}% ${third}%, #8665b7 ${third}% 100%)`;
}

function MerchantAnalyticsPage() {
  const [range, setRange] = useState<AnalyticsRange>('近 30 日');
  const data = analyticsData[range];

  return <main className="v2-page merchant-page analytics-v2-page">
    <section className="v2-page-head merchant-inner-head"><div><Typography.Text className="v2-kicker">物流分析</Typography.Text><Typography.Title level={2}>知道钱花在哪，也知道为什么省下来</Typography.Title><Typography.Paragraph>节省金额均按模拟订单条件对比计算，页面同时展示口径和时间范围。</Typography.Paragraph></div><Segmented options={['近 7 日', '近 30 日', '本季度']} value={range} onChange={(value) => setRange(value as AnalyticsRange)} /></section>
    <section className="analytics-kpis"><div><span><DollarOutlined /></span><small>统计期总运费</small><strong>{data.freight}</strong><em><ArrowDownOutlined /> {data.freightTrend}</em></div><div><span><RiseOutlined /></span><small>智能推荐采用率</small><strong>{data.adoption}</strong><em><ArrowUpOutlined /> {data.adoptionTrend}</em></div><div><small>平均单票成本</small><strong>{data.averageCost}</strong><em><ArrowDownOutlined /> {data.saving}</em></div><div><small>准时妥投率</small><strong>{data.ontime}</strong><em><ArrowUpOutlined /> {data.ontimeTrend}</em></div></section>
    <section className="analytics-chart-grid"><div className="merchant-panel cost-chart"><div className="panel-heading"><div><span className="panel-eyebrow">费用趋势 · {range}</span><h3>每日运费与节省金额</h3></div></div><div className="mock-line-chart"><div className="chart-grid-lines" /><svg viewBox="0 0 700 220" preserveAspectRatio="none"><polyline points={data.costPoints} fill="none" stroke="#2563eb" strokeWidth="5" /><polyline points={data.savingPoints} fill="none" stroke="#16a34a" strokeWidth="4" /></svg><span className="chart-legend"><i className="blue" />总运费<i className="green" />节省金额</span></div></div><div className="merchant-panel structure-chart"><div className="panel-heading"><div><span className="panel-eyebrow">运输结构 · {range}</span><h3>快递与大货占比</h3></div></div><div className="donut-wrap"><span className="donut-chart" style={{ background: donutBackground(data.shares) }}><b>{data.totalOrders.toLocaleString()}</b><small>总订单</small></span><div><p><i className="d1" />普通快递 <b>{data.shares[0]}%</b></p><p><i className="d2" />大件快递 <b>{data.shares[1]}%</b></p><p><i className="d3" />零担运输 <b>{data.shares[2]}%</b></p><p><i className="d4" />整车运输 <b>{data.shares[3]}%</b></p></div></div></div></section>
    <section className="orders-table-panel"><div className="panel-heading"><div><span className="panel-eyebrow">合作表现 · {range}</span><h3>承运商对比</h3></div></div><Table pagination={false} dataSource={data.carriers} columns={[{ title: '实际承运方', dataIndex: 'carrier', render: (v) => <b>{v}</b> }, { title: '订单量', dataIndex: 'orders' }, { title: '平均成本', dataIndex: 'cost' }, { title: '揽收及时率', dataIndex: 'pickup' }, { title: '准时妥投率', dataIndex: 'ontime' }, { title: '异常率', dataIndex: 'exception' }, { title: '综合表现', dataIndex: 'trend', render: (v) => <Tag color={v === '关注' ? 'warning' : 'success'}>{v}</Tag> }]} /></section>
  </main>;
}

export default MerchantAnalyticsPage;
