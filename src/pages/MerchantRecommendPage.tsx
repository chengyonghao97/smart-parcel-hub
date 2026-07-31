import {
  CheckCircleFilled,
  InfoCircleOutlined,
  SafetyCertificateOutlined,
  ThunderboltOutlined
} from '@ant-design/icons';
import { Button, Checkbox, Form, Input, InputNumber, Segmented, Select, Slider, Space, Tag, Typography, message } from 'antd';
import { useState } from 'react';

const plans = [
  {
    key: 'zto',
    carrier: '中通快递',
    product: '电商标快',
    badge: '当前最划算',
    price: '¥ 5.20',
    original: '公开参考价 ¥ 8.00',
    eta: '预计 2 天送达',
    fit: 94,
    color: 'blue',
    reasons: ['华东线路阶梯价已生效', '服饰退货链路更匹配', '同一地址支持批量揽收']
  },
  {
    key: 'jd',
    carrier: '京东物流',
    product: '特惠送',
    badge: '稳定性更高',
    price: '¥ 7.80',
    original: '合同价 · 月结',
    eta: '预计 1-2 天送达',
    fit: 89,
    color: 'red',
    reasons: ['末端配送稳定', '售后响应更快', '支持签收凭证回传']
  },
  {
    key: 'sf',
    carrier: '顺丰速运',
    product: '顺丰标快',
    badge: '时效优先',
    price: '¥ 13.60',
    original: '合同价 · 含保价',
    eta: '预计次日送达',
    fit: 86,
    color: 'dark',
    reasons: ['高价值件风险更低', '支持本人签收', '异常响应时效更明确']
  }
];

function MerchantRecommendPage() {
  const [priority, setPriority] = useState('省钱优先');
  const [priceMode, setPriceMode] = useState('当前适用价');
  const [generated, setGenerated] = useState(true);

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
            <Form.Item label="这次更看重什么"><Segmented block value={priority} onChange={(value) => setPriority(String(value))} options={['省钱优先', '时效优先', '稳定优先', '售后优先']} /></Form.Item>
            <Form.Item label="可接受送达时间"><Slider range defaultValue={[1, 3]} min={1} max={7} marks={{ 1: '1 天', 3: '3 天', 7: '7 天' }} /></Form.Item>
            <Form.Item label="增值服务"><Checkbox.Group options={['上门取件', '保价', '本人签收', '打包留证']} defaultValue={['上门取件']} /></Form.Item>
            <Button type="primary" size="large" block icon={<ThunderboltOutlined />} onClick={() => { setGenerated(false); window.setTimeout(() => setGenerated(true), 380); }}>重新生成方案</Button>
          </Form>
          <div className="recommend-guard"><InfoCircleOutlined /><span>最终费用与是否收寄，以合作快递企业复核为准。</span></div>
        </aside>

        <div className="recommend-results">
          <div className="result-summary-bar">
            <div><span>02</span><p><b>为你找到 3 个可用方案</b><small>按“{priority}”排序 · 模拟数据更新时间 20:30</small></p></div>
            <Segmented value={priceMode} onChange={(value) => setPriceMode(String(value))} options={['当前适用价', '公开参考价', '月结预估']} />
          </div>
          <div className={`plan-grid ${generated ? '' : 'loading-plans'}`}>
            {plans.map((plan, index) => (
              <article className={`carrier-plan ${index === 0 ? 'recommended' : ''}`} key={plan.key}>
                {index === 0 ? <span className="recommend-ribbon"><CheckCircleFilled /> 主推荐</span> : null}
                <div className="carrier-plan-head"><span className={`carrier-logo ${plan.color}`}>{plan.carrier.slice(0, 1)}</span><div><h3>{plan.carrier}</h3><small>{plan.product}</small></div><Tag bordered={false}>{plan.badge}</Tag></div>
                <div className="plan-price"><small>{priceMode}</small><strong>{plan.price}</strong><span>/ 单</span><em>{plan.original}</em></div>
                <div className="fit-row"><span>综合适配度</span><b>{plan.fit} 分</b><i><span style={{ width: `${plan.fit}%` }} /></i></div>
                <ul>{plan.reasons.map((reason) => <li key={reason}><CheckCircleFilled />{reason}</li>)}</ul>
                <div className="plan-facts"><span><small>预计时效</small><b>{plan.eta}</b></span><span><small>预计揽收</small><b>今天 22:00 前</b></span></div>
                <Button type={index === 0 ? 'primary' : 'default'} block onClick={() => message.success(`已选择 ${plan.carrier}，进入下单确认`)}>选择此方案</Button>
              </article>
            ))}
          </div>

          <section className="why-recommend">
            <div><span className="panel-eyebrow">为什么这样推荐</span><h3>92 单拆分后，预计比原方案节省 ¥ 258</h3></div>
            <div className="reason-grid"><span><b>价格</b><small>中通阶梯价已进入 80-150 单档位</small></span><span><b>线路</b><small>上海至杭州为稳定高频线路</small></span><span><b>货品</b><small>普通服饰无特殊运输限制</small></span><span><b>售后</b><small>退货件可使用同一承运渠道</small></span></div>
          </section>
        </div>
      </section>
    </main>
  );
}

export default MerchantRecommendPage;
