import { CarOutlined, CheckCircleOutlined, InfoCircleOutlined, SafetyCertificateOutlined } from '@ant-design/icons';
import { Button, Checkbox, Form, Input, InputNumber, Radio, Segmented, Select, Space, Tag, Typography, message } from 'antd';
import { useState } from 'react';

const services = ['上门测量', '专业打包', '人工装卸', '叉车', '尾板', '保价', '温控', '签收回单', '装货拍照', '打包留证'];

function PickupFreightPage() {
  const [mode, setMode] = useState('零担运输');
  const [vehicle, setVehicle] = useState('4.2 米厢式货车');
  const [selectedServices, setSelectedServices] = useState(['人工装卸', '尾板', '签收回单']);
  const serviceFee = selectedServices.length * 46;

  return (
    <main className="v2-page merchant-page freight-page">
      <section className="v2-page-head merchant-inner-head"><div><Typography.Text className="v2-kicker">取件与大货约车</Typography.Text><Typography.Title level={2}>货多了，不必硬拆成几十个快递</Typography.Title><Typography.Paragraph>系统比较普通快递、零担和整车的总成本，再把订单转发给合作的持证物流企业。</Typography.Paragraph></div><Tag color="green" icon={<SafetyCertificateOutlined />}>平台不自行派车或承运</Tag></section>
      <section className="freight-mode-band"><Segmented value={mode} onChange={(value) => setMode(String(value))} options={['快递员取件', '零担运输', '整车运输']} /><div><InfoCircleOutlined /> 当前 18 箱、1.6 吨、8.4 立方米，建议优先比较零担和整车。</div></section>
      <section className="freight-layout">
        <div className="freight-form-panel">
          <div className="form-panel-head"><span>01</span><div><b>货物与线路</b><small>用于合作物流企业询价和车型判断</small></div></div>
          <Form layout="vertical" initialValues={{ origin: '上海市松江区九亭镇 88 号', destination: '杭州市余杭区良渚物流园', name: '家居展示架', count: 18, weight: 1600, volume: 8.4 }}>
            <div className="two-field"><Form.Item label="装货地址" name="origin"><Input /></Form.Item><Form.Item label="卸货地址" name="destination"><Input /></Form.Item></div>
            <div className="four-field"><Form.Item label="货物名称" name="name"><Input /></Form.Item><Form.Item label="件数（件）" name="count"><InputNumber /></Form.Item><Form.Item label="总重量（公斤）" name="weight"><InputNumber /></Form.Item><Form.Item label="总体积（立方米）" name="volume"><InputNumber /></Form.Item></div>
            <Form.Item label="包装与装载"><Checkbox.Group options={['纸箱', '围板箱', '托盘', '不可叠放', '易碎', '需要防雨']} defaultValue={['围板箱', '不可叠放']} /></Form.Item>
            <Form.Item label="预约时间"><Space.Compact block><Select defaultValue="明天" options={[{ value: '今天' }, { value: '明天' }, { value: '后天' }]} /><Select defaultValue="09:00 - 12:00" options={[{ value: '09:00 - 12:00' }, { value: '13:00 - 17:00' }, { value: '18:00 - 21:00' }]} /></Space.Compact></Form.Item>
            <Form.Item label="增值服务"><Checkbox.Group value={selectedServices} onChange={(value) => setSelectedServices(value as string[])} options={services} /></Form.Item>
          </Form>
        </div>
        <aside className="freight-quote-panel">
          <span className="panel-eyebrow">模拟询价结果</span><h3>{mode}推荐</h3>
          <div className="vehicle-options">
            {['4.2 米厢式货车', '6.8 米厢式货车', '零担拼载'].map((item, index) => <button className={vehicle === item ? 'selected' : ''} onClick={() => setVehicle(item)} key={item}><span className={`vehicle-illustration v${index}`}><CarOutlined /></span><p><b>{item}</b><small>{index === 0 ? '装载率 82% · 推荐' : index === 1 ? '空间充足 · 成本较高' : '成本较低 · 预计中转 1 次'}</small></p>{vehicle === item ? <CheckCircleOutlined /> : null}</button>)}
          </div>
          <div className="fee-breakdown"><div><span>基础运费</span><b>¥ 680</b></div><div><span>装卸与尾板</span><b>¥ {serviceFee}</b></div><div><span>高速及线路费</span><b>¥ 126</b></div><div><span>签收回单</span><b>已包含</b></div><div className="fee-total"><span>本单模拟预估</span><strong>¥ {806 + serviceFee}</strong></div></div>
          <p className="quote-note">等待、停车、进仓、返空及临时变更费用将在合作物流企业确认前单独展示。</p>
          <Button type="primary" size="large" block onClick={() => message.success('已将模拟询价请求提交给合作物流企业')}>提交给合作物流企业</Button>
        </aside>
      </section>
    </main>
  );
}

export default PickupFreightPage;
