import { CarOutlined, CheckCircleOutlined, InfoCircleOutlined, SafetyCertificateOutlined } from '@ant-design/icons';
import { Button, Checkbox, Form, Input, InputNumber, Segmented, Select, Space, Tag, Typography, message } from 'antd';
import { useState } from 'react';

type FreightMode = '快递员取件' | '零担运输' | '整车运输';

const quotePlans = {
  快递员取件: {
    tip: '当前货量超出普通单次揽收范围，建议拆分交接，或改用零担运输。',
    title: '快递员上门揽收方案',
    services: ['专业打包', '保价', '温控', '签收回单', '装货拍照', '发货留证'],
    defaults: ['专业打包', '装货拍照'],
    serviceUnit: 12,
    routeLabel: '超重与拆分处理',
    includedLabel: '电子面单',
    options: [
      { name: '网点小货车揽收', detail: '分 18 件交接 · 当前更合适', base: 286, route: 72 },
      { name: '两名快递员协同', detail: '分批扫描 · 预计 40 分钟', base: 338, route: 48 },
      { name: '普通快递员上门', detail: '需拆分预约 · 不建议大批量', base: 216, route: 126 }
    ]
  },
  零担运输: {
    tip: '当前 18 箱、1.6 吨、8.4 立方米，零担拼载的空间利用和成本更均衡。',
    title: '零担拼载方案',
    services: ['专业打包', '人工装卸', '叉车', '尾板', '保价', '温控', '签收回单', '装货拍照', '发货留证'],
    defaults: ['人工装卸', '尾板', '签收回单'],
    serviceUnit: 46,
    routeLabel: '干线与中转费',
    includedLabel: '到货回单',
    options: [
      { name: '零担拼载', detail: '预计中转 1 次 · 成本最低', base: 486, route: 96 },
      { name: '托盘零担', detail: '减少搬运 · 货损风险更低', base: 568, route: 112 },
      { name: '专线直达', detail: '不中转 · 预计次日到达', base: 726, route: 138 }
    ]
  },
  整车运输: {
    tip: '当前体积可使用 4.2 米厢式货车，整车直送无需与其他货物拼载。',
    title: '整车直送方案',
    services: ['上门测量', '专业打包', '人工装卸', '叉车', '尾板', '保价', '温控', '签收回单', '装货拍照', '发货留证'],
    defaults: ['人工装卸', '尾板', '签收回单'],
    serviceUnit: 58,
    routeLabel: '高速及线路费',
    includedLabel: '车辆轨迹与回单',
    options: [
      { name: '4.2 米厢式货车', detail: '装载率 82% · 当前推荐', base: 680, route: 126 },
      { name: '6.8 米厢式货车', detail: '空间充足 · 适合追加货量', base: 1080, route: 188 },
      { name: '7.6 米厢式货车', detail: '余量较大 · 当前成本偏高', base: 1380, route: 236 }
    ]
  }
} satisfies Record<FreightMode, {
  tip: string;
  title: string;
  services: string[];
  defaults: string[];
  serviceUnit: number;
  routeLabel: string;
  includedLabel: string;
  options: Array<{ name: string; detail: string; base: number; route: number }>;
}>;

function PickupFreightPage() {
  const [mode, setMode] = useState<FreightMode>('零担运输');
  const [vehicle, setVehicle] = useState(quotePlans['零担运输'].options[0].name);
  const [selectedServices, setSelectedServices] = useState(quotePlans['零担运输'].defaults);
  const plan = quotePlans[mode];
  const selectedOption = plan.options.find((option) => option.name === vehicle) ?? plan.options[0];
  const serviceFee = selectedServices.length * plan.serviceUnit;
  const totalFee = selectedOption.base + selectedOption.route + serviceFee;

  const changeMode = (nextMode: FreightMode) => {
    const nextPlan = quotePlans[nextMode];
    setMode(nextMode);
    setVehicle(nextPlan.options[0].name);
    setSelectedServices(nextPlan.defaults);
  };

  return (
    <main className="v2-page merchant-page freight-page">
      <section className="v2-page-head merchant-inner-head"><div><Typography.Text className="v2-kicker">取件与大货约车</Typography.Text><Typography.Title level={2}>货多了，不必硬拆成几十个快递</Typography.Title><Typography.Paragraph>系统比较普通快递、零担和整车的总成本，再把订单转发给合作的持证物流企业。</Typography.Paragraph></div><Tag color="green" icon={<SafetyCertificateOutlined />}>平台不自行派车或承运</Tag></section>
      <section className="freight-mode-band"><Segmented value={mode} onChange={(value) => changeMode(value as FreightMode)} options={['快递员取件', '零担运输', '整车运输']} /><div><InfoCircleOutlined /> {plan.tip}</div></section>
      <section className="freight-layout">
        <div className="freight-form-panel">
          <div className="form-panel-head"><span>01</span><div><b>货物与线路</b><small>用于合作物流企业询价和车型判断</small></div></div>
          <Form layout="vertical" initialValues={{ origin: '上海市松江区九亭镇 88 号', destination: '杭州市余杭区良渚物流园', name: '家居展示架', count: 18, weight: 1600, volume: 8.4 }}>
            <div className="two-field"><Form.Item label="装货地址" name="origin"><Input /></Form.Item><Form.Item label="卸货地址" name="destination"><Input /></Form.Item></div>
            <div className="four-field"><Form.Item label="货物名称" name="name"><Input /></Form.Item><Form.Item label="件数（件）" name="count"><InputNumber /></Form.Item><Form.Item label="总重量（公斤）" name="weight"><InputNumber /></Form.Item><Form.Item label="总体积（立方米）" name="volume"><InputNumber /></Form.Item></div>
            <Form.Item label="包装与装载"><Checkbox.Group options={['纸箱', '围板箱', '托盘', '不可叠放', '易碎', '需要防雨']} defaultValue={['围板箱', '不可叠放']} /></Form.Item>
            <Form.Item label="预约时间"><Space.Compact block><Select defaultValue="明天" options={[{ value: '今天' }, { value: '明天' }, { value: '后天' }]} /><Select defaultValue="09:00 - 12:00" options={[{ value: '09:00 - 12:00' }, { value: '13:00 - 17:00' }, { value: '18:00 - 21:00' }]} /></Space.Compact></Form.Item>
            <Form.Item label={`增值服务 · ${mode}`}><Checkbox.Group value={selectedServices} onChange={(value) => setSelectedServices(value as string[])} options={plan.services} /></Form.Item>
          </Form>
        </div>
        <aside className="freight-quote-panel">
          <span className="panel-eyebrow">模拟询价结果</span><h3>{plan.title}</h3>
          <div className="vehicle-options">
            {plan.options.map((item, index) => <button className={vehicle === item.name ? 'selected' : ''} onClick={() => setVehicle(item.name)} key={item.name}><span className={`vehicle-illustration v${index}`}><CarOutlined /></span><p><b>{item.name}</b><small>{item.detail}</small></p>{vehicle === item.name ? <CheckCircleOutlined /> : null}</button>)}
          </div>
          <div className="fee-breakdown"><div><span>基础运费</span><b>¥ {selectedOption.base}</b></div><div><span>已选增值服务</span><b>¥ {serviceFee}</b></div><div><span>{plan.routeLabel}</span><b>¥ {selectedOption.route}</b></div><div><span>{plan.includedLabel}</span><b>已包含</b></div><div className="fee-total"><span>本单模拟预估</span><strong>¥ {totalFee}</strong></div></div>
          <p className="quote-note">等待、停车、进仓、返空及临时变更费用将在合作物流企业确认前单独展示。</p>
          <Button type="primary" size="large" block onClick={() => message.success(`已提交 ${mode} · ${selectedOption.name} 的模拟询价请求`)}>提交给合作物流企业</Button>
        </aside>
      </section>
    </main>
  );
}

export default PickupFreightPage;
