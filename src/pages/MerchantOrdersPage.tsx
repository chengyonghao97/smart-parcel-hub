import { FileTextOutlined, PrinterOutlined, SearchOutlined } from '@ant-design/icons';
import { Button, Input, Segmented, Space, Table, Tag, Typography, message } from 'antd';
import { useState } from 'react';

const orders = [
  { key: 1, id: 'YF2607130086', carrier: '中通快递', type: '快递', receiver: '陈女士 · 杭州', goods: '服饰 1 件', amount: '¥ 5.20', status: '待取件', time: '今天 10:30' },
  { key: 2, id: 'YF2607130091', carrier: '顺丰速运', type: '快递', receiver: '王先生 · 北京', goods: '数码产品 1 件', amount: '¥ 13.60', status: '已揽收', time: '今天 09:18' },
  { key: 3, id: 'YF2607130102', carrier: '德邦快递', type: '大件', receiver: '刘女士 · 成都', goods: '家居 3 件', amount: '¥ 146.00', status: '运输中', time: '昨天 17:42' },
  { key: 4, id: 'YF2607130118', carrier: '合作物流企业', type: '零担', receiver: '良渚物流园', goods: '展示架 18 箱', amount: '¥ 944.00', status: '待确认', time: '今天 20:12' },
  { key: 5, id: 'YF2607130121', carrier: '京东物流', type: '快递', receiver: '周女士 · 深圳', goods: '美妆 2 件', amount: '¥ 8.80', status: '地址异常', time: '今天 19:45' }
];

function MerchantOrdersPage() {
  const [status, setStatus] = useState('全部');
  const filtered = status === '全部' ? orders : orders.filter((item) => item.status === status);
  return <main className="v2-page merchant-page orders-page">
    <section className="v2-page-head merchant-inner-head"><div><Typography.Text className="v2-kicker">发货订单</Typography.Text><Typography.Title level={2}>快递、零担和整车订单统一管理</Typography.Title><Typography.Paragraph>承运方、价格、取件、运输和售后记录都在同一条订单链路中。</Typography.Paragraph></div><Space><Button icon={<PrinterOutlined />} onClick={() => message.info('已生成模拟批量打印任务')}>批量打印</Button><Button type="primary" icon={<FileTextOutlined />}>导出对账</Button></Space></section>
    <section className="orders-toolbar"><Segmented value={status} onChange={(value) => setStatus(String(value))} options={['全部', '待确认', '待取件', '已揽收', '运输中', '地址异常']} /><Input prefix={<SearchOutlined />} placeholder="搜索订单号、收件人或承运商" /></section>
    <section className="orders-table-panel"><Table dataSource={filtered} pagination={false} columns={[
      { title: '平台订单号', dataIndex: 'id', render: (value) => <b>{value}</b> }, { title: '实际承运方', dataIndex: 'carrier' }, { title: '运输方式', dataIndex: 'type', render: (value) => <Tag>{value}</Tag> }, { title: '收件信息', dataIndex: 'receiver' }, { title: '货物', dataIndex: 'goods' }, { title: '模拟费用', dataIndex: 'amount' }, { title: '当前状态', dataIndex: 'status', render: (value) => <Tag color={value.includes('异常') ? 'error' : value === '待确认' ? 'warning' : 'processing'}>{value}</Tag> }, { title: '最新更新', dataIndex: 'time' }, { title: '操作', render: () => <Button type="link">查看详情</Button> }
    ]} /></section>
  </main>;
}

export default MerchantOrdersPage;
