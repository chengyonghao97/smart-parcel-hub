import {
  CheckCircleFilled,
  InfoCircleOutlined,
  SafetyCertificateOutlined,
  ThunderboltOutlined
} from '@ant-design/icons';
import { Button, Checkbox, Form, Input, InputNumber, Segmented, Select, Slider, Space, Tag, Typography, message } from 'antd';
import { useState } from 'react';

type Priority = '省钱优先' | '时效优先' | '稳定优先' | '售后优先';
type PriceMode = '当前适用价' | '公开参考价' | '月结预估';
type CarrierKey = 'zto' | 'jd' | 'sf' | 'yto' | 'yunda' | 'jnt' | 'sto';

const plans = [
  {
    key: 'zto',
    carrier: '中通快递',
    product: '电商标快',
    badge: '当前最划算',
    prices: {
      当前适用价: { amount: '¥ 5.20', note: '华东线路阶梯价' },
      公开参考价: { amount: '¥ 8.00', note: '未使用商家协议权益' },
      月结预估: { amount: '¥ 4.86', note: '按月发 1,000 单预估' }
    },
    eta: '预计 2 天送达',
    scores: { 省钱优先: 94, 时效优先: 82, 稳定优先: 86, 售后优先: 88 },
    color: 'blue',
    reasons: ['华东线路阶梯价已生效', '服饰退货链路更匹配', '同一地址支持批量揽收']
  },
  {
    key: 'jd',
    carrier: '京东物流',
    product: '特惠送',
    badge: '稳定性更高',
    prices: {
      当前适用价: { amount: '¥ 7.80', note: '商家合同价' },
      公开参考价: { amount: '¥ 10.00', note: '直营网点公开参考价' },
      月结预估: { amount: '¥ 7.28', note: '含月结阶梯优惠' }
    },
    eta: '预计 1-2 天送达',
    scores: { 省钱优先: 89, 时效优先: 91, 稳定优先: 95, 售后优先: 96 },
    color: 'red',
    reasons: ['末端配送稳定', '售后响应更快', '支持签收凭证回传']
  },
  {
    key: 'sf',
    carrier: '顺丰速运',
    product: '顺丰标快',
    badge: '时效优先',
    prices: {
      当前适用价: { amount: '¥ 13.60', note: '合同价 · 含基础保价' },
      公开参考价: { amount: '¥ 18.00', note: '顺丰标快公开参考价' },
      月结预估: { amount: '¥ 12.90', note: '按月结账期预估' }
    },
    eta: '预计次日送达',
    scores: { 省钱优先: 86, 时效优先: 98, 稳定优先: 94, 售后优先: 92 },
    color: 'dark',
    reasons: ['高价值件风险更低', '支持本人签收', '异常响应时效更明确']
  },
  {
    key: 'yto',
    carrier: '圆通速递',
    product: '圆准达',
    badge: '线路覆盖广',
    prices: {
      当前适用价: { amount: '¥ 5.48', note: '华东商家协议价' },
      公开参考价: { amount: '¥ 8.00', note: '直营网点公开参考价' },
      月结预估: { amount: '¥ 5.08', note: '按月发 1,000 单预估' }
    },
    eta: '预计 2 天送达',
    scores: { 省钱优先: 92, 时效优先: 84, 稳定优先: 87, 售后优先: 86 },
    color: 'blue',
    reasons: ['华东直营网点覆盖充分', '支持批量预约揽收', '电商退件链路成熟']
  },
  {
    key: 'yunda',
    carrier: '韵达快递',
    product: '电商惠寄',
    badge: '批量价更低',
    prices: {
      当前适用价: { amount: '¥ 5.06', note: '批量发货阶梯价' },
      公开参考价: { amount: '¥ 7.50', note: '网点公开参考价' },
      月结预估: { amount: '¥ 4.72', note: '月发千单档预估价' }
    },
    eta: '预计 2-3 天送达',
    scores: { 省钱优先: 95, 时效优先: 80, 稳定优先: 85, 售后优先: 83 },
    color: 'dark',
    reasons: ['当前单量进入优惠档位', '轻小件成本优势明显', '支持同址集中揽收']
  },
  {
    key: 'jnt',
    carrier: '极兔速递',
    product: '兔优达',
    badge: '轻小件优选',
    prices: {
      当前适用价: { amount: '¥ 4.98', note: '轻小件专属协议价' },
      公开参考价: { amount: '¥ 7.00', note: '网点公开参考价' },
      月结预估: { amount: '¥ 4.56', note: '月结阶梯优惠预估' }
    },
    eta: '预计 2-3 天送达',
    scores: { 省钱优先: 93, 时效优先: 83, 稳定优先: 84, 售后优先: 82 },
    color: 'red',
    reasons: ['轻小件报价更有优势', '电商区域件覆盖充分', '晚间揽收时间更灵活']
  },
  {
    key: 'sto',
    carrier: '申通快递',
    product: '申通标快',
    badge: '网点适配好',
    prices: {
      当前适用价: { amount: '¥ 5.38', note: '区域商家合作价' },
      公开参考价: { amount: '¥ 8.00', note: '网点公开参考价' },
      月结预估: { amount: '¥ 4.96', note: '按月结货量预估' }
    },
    eta: '预计 2 天送达',
    scores: { 省钱优先: 91, 时效优先: 81, 稳定优先: 88, 售后优先: 85 },
    color: 'blue',
    reasons: ['目的地区域网点密度高', '服饰类目收寄经验充分', '支持批量面单回传']
  }
];

const simulationScenarios = [
  {
    carrierKeys: ['zto', 'jd', 'sf'],
    priceDelta: { zto: 0, jd: 0, sf: 0, yto: 0, yunda: 0, jnt: 0, sto: 0 },
    scoreDelta: { zto: 0, jd: 0, sf: 0, yto: 0, yunda: 0, jnt: 0, sto: 0 }
  },
  {
    carrierKeys: ['yto', 'yunda', 'jd'],
    priceDelta: { zto: 0, jd: -0.22, sf: 0, yto: -0.16, yunda: -0.12, jnt: 0, sto: 0 },
    scoreDelta: { zto: 0, jd: 2, sf: 0, yto: 1, yunda: -1, jnt: 0, sto: 0 }
  },
  {
    carrierKeys: ['jnt', 'sto', 'sf'],
    priceDelta: { zto: 0, jd: 0, sf: -0.28, yto: 0, yunda: 0, jnt: -0.20, sto: -0.14 },
    scoreDelta: { zto: 0, jd: 0, sf: -2, yto: 0, yunda: 0, jnt: 2, sto: 0 }
  }
] as const;

function adjustAmount(amount: string, delta: number) {
  const numericAmount = Number(amount.replace(/[^\d.]/g, ''));
  return `¥ ${(numericAmount + delta).toFixed(2)}`;
}

const priorityExplanations: Record<Priority, { title: string; reasons: Array<[string, string]> }> = {
  省钱优先: {
    title: '92 单按成本拆分后，预计比原方案节省 ¥ 258',
    reasons: [['价格', '主推荐方案已进入当前货量对应的阶梯价'], ['线路', '上海至杭州为稳定高频线路'], ['货品', '普通服饰无特殊运输限制'], ['售后', '退货件可使用同一承运渠道']]
  },
  时效优先: {
    title: '顺丰成为主推荐，预计整体妥投提前约 0.8 天',
    reasons: [['时效', '顺丰标快支持核心城市次日送达'], ['揽收', '当前地址今天 22:00 前可上门'], ['稳定', '近 30 日准时率在候选方案中最高'], ['成本', '高出的费用已在方案中单独展示']]
  },
  稳定优先: {
    title: '京东物流成为主推荐，综合波动风险最低',
    reasons: [['稳定', '末端配送和轨迹回传更稳定'], ['线路', '上海至杭州直营网点覆盖完整'], ['异常', '支持异常节点主动回传'], ['成本', '合同价低于公开参考价']]
  },
  售后优先: {
    title: '京东物流成为主推荐，签收与售后凭证更完整',
    reasons: [['售后', '支持签收凭证和异常记录回传'], ['响应', '模拟售后响应时效更快'], ['退货', '可沿原承运渠道发起退回'], ['成本', '月结价适合持续发货商家']]
  }
};

const scenarioTitles: Array<Partial<Record<Priority, string>>> = [
  {},
  {
    省钱优先: '本轮新增圆通、韵达报价，韵达成为当前成本首选',
    时效优先: '本轮候选池更新后，京东成为当前最快妥投方案',
    稳定优先: '京东与圆通线路表现更稳定，京东成为本轮主推荐',
    售后优先: '本轮服务能力复核后，京东保持售后响应优势'
  },
  {
    省钱优先: '本轮新增极兔、申通报价，极兔轻小件成本更有优势',
    时效优先: '本轮线路复核后，顺丰仍为最快妥投方案',
    稳定优先: '顺丰与申通进入候选，顺丰综合波动风险更低',
    售后优先: '顺丰凭借异常响应能力成为本轮售后首选'
  }
];

function MerchantRecommendPage() {
  const [priority, setPriority] = useState<Priority>('省钱优先');
  const [priceMode, setPriceMode] = useState<PriceMode>('当前适用价');
  const [generated, setGenerated] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState<string>();
  const [simulationRun, setSimulationRun] = useState(0);
  const [generatedAt, setGeneratedAt] = useState('20:30');
  const scenario = simulationScenarios[simulationRun % simulationScenarios.length];
  const getScore = (plan: (typeof plans)[number]) =>
    Math.min(99, Math.max(1, plan.scores[priority] + scenario.scoreDelta[plan.key as CarrierKey]));
  const sortedPlans = plans
    .filter((plan) => (scenario.carrierKeys as readonly string[]).includes(plan.key))
    .sort((a, b) => getScore(b) - getScore(a));
  const explanation = priorityExplanations[priority];
  const explanationTitle = scenarioTitles[simulationRun % simulationScenarios.length][priority] ?? explanation.title;

  const regeneratePlans = () => {
    setGenerated(false);
    window.setTimeout(() => {
      setSimulationRun((run) => run + 1);
      setGeneratedAt(new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false }));
      setSelectedPlan(undefined);
      setGenerated(true);
      message.success('已根据最新模拟报价和线路状态重新生成方案');
    }, 480);
  };

  return (
    <main className="v2-page merchant-page recommend-page">
      <section className="v2-page-head merchant-inner-head">
        <div>
          <Typography.Text className="v2-kicker">智能物流决策</Typography.Text>
          <Typography.Title level={2}>不是推荐一家，而是为这批货找到更合适的组合</Typography.Title>
          <Typography.Paragraph>价格、时效、线路、货品、售后与合同条件一起比较，实际承运由合作快递企业负责。</Typography.Paragraph>
        </div>
        <Tag color="green" icon={<SafetyCertificateOutlined />}>承运商资质已模拟核验</Tag>
      </section>

      <section className="recommend-layout">
        <aside className="recommend-form-panel">
          <div className="form-panel-head"><span>01</span><div><b>告诉我们这批货的情况</b><small>关键信息越完整，推荐越可靠</small></div></div>
          <Form layout="vertical" initialValues={{ origin: '上海市浦东新区', destination: '杭州市西湖区', category: '服饰鞋包', count: 92, weight: 0.8 }}>
            <Form.Item label="商家与货品类型" name="category"><Select options={['服饰鞋包', '美妆个护', '生鲜食品', '数码产品', '家居大件', '批发补货', '自定义品类'].map((value) => ({ value }))} /></Form.Item>
            <div className="two-field"><Form.Item label="发货地" name="origin"><Input /></Form.Item><Form.Item label="主要目的地" name="destination"><Input /></Form.Item></div>
            <div className="three-field"><Form.Item label="订单量（单）" name="count"><InputNumber min={1} /></Form.Item><Form.Item label="平均重量（公斤）" name="weight"><InputNumber min={0.1} step={0.1} /></Form.Item><Form.Item label="平均货值（元）"><InputNumber defaultValue={169} prefix="¥" /></Form.Item></div>
            <Form.Item label="这次更看重什么"><Segmented block value={priority} onChange={(value) => setPriority(value as Priority)} options={['省钱优先', '时效优先', '稳定优先', '售后优先']} /></Form.Item>
            <Form.Item label="可接受送达时间"><Slider range defaultValue={[1, 3]} min={1} max={7} marks={{ 1: '1 天', 3: '3 天', 7: '7 天' }} /></Form.Item>
            <Form.Item label="增值服务"><Checkbox.Group options={['上门取件', '保价', '本人签收', '发货留证']} defaultValue={['上门取件']} /></Form.Item>
            <Button type="primary" size="large" block loading={!generated} icon={<ThunderboltOutlined />} onClick={regeneratePlans}>重新生成方案</Button>
          </Form>
          <div className="recommend-guard"><InfoCircleOutlined /><span>最终费用与是否收寄，以合作快递企业复核为准。</span></div>
        </aside>

        <div className="recommend-results">
          <div className="result-summary-bar">
            <div><span>02</span><p><b>为你找到 3 个可用方案</b><small>按“{priority}”排序 · 第 {simulationRun + 1} 轮模拟 · 更新时间 {generatedAt}</small></p></div>
            <Segmented value={priceMode} onChange={(value) => setPriceMode(value as PriceMode)} options={['当前适用价', '公开参考价', '月结预估']} />
          </div>
          <div className={`plan-grid ${generated ? '' : 'loading-plans'}`}>
            {sortedPlans.map((plan, index) => {
              const price = plan.prices[priceMode];
              const amount = adjustAmount(price.amount, scenario.priceDelta[plan.key as CarrierKey]);
              const fit = getScore(plan);
              return (
              <article className={`carrier-plan ${index === 0 ? 'recommended' : ''} ${selectedPlan === plan.key ? 'selected' : ''}`} key={plan.key}>
                {index === 0 ? <span className="recommend-ribbon"><CheckCircleFilled /> 主推荐</span> : null}
                <div className="carrier-plan-head"><span className={`carrier-logo ${plan.color}`}>{plan.carrier.slice(0, 1)}</span><div><h3>{plan.carrier}</h3><small>{plan.product}</small></div><Tag bordered={false}>{plan.badge}</Tag></div>
                <div className="plan-price"><small>{priceMode}</small><strong>{amount}</strong><span>/ 单</span><em>{price.note}</em></div>
                <div className="fit-row"><span>综合适配度</span><b>{fit} 分</b><i><span style={{ width: `${fit}%` }} /></i></div>
                <ul>{plan.reasons.map((reason) => <li key={reason}><CheckCircleFilled />{reason}</li>)}</ul>
                <div className="plan-facts"><span><small>预计时效</small><b>{plan.eta}</b></span><span><small>预计揽收</small><b>今天 22:00 前</b></span></div>
                <Button
                  type={selectedPlan === plan.key ? 'primary' : 'default'}
                  icon={selectedPlan === plan.key ? <CheckCircleFilled /> : undefined}
                  block
                  onClick={() => {
                    setSelectedPlan(plan.key);
                    message.success(`已选择 ${plan.carrier}，本功能为模拟演示`);
                  }}
                >
                  {selectedPlan === plan.key ? '已选择' : '选择此方案'}
                </Button>
              </article>
              );
            })}
          </div>

          <section className="why-recommend">
            <div><span className="panel-eyebrow">为什么这样推荐</span><h3>{explanationTitle}</h3></div>
            <div className="reason-grid">{explanation.reasons.map(([label, detail]) => <span key={label}><b>{label}</b><small>{detail}</small></span>)}</div>
          </section>
        </div>
      </section>
    </main>
  );
}

export default MerchantRecommendPage;
