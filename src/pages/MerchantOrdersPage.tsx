import { FileTextOutlined, PrinterOutlined, SearchOutlined } from '@ant-design/icons';
import { Button, Input, Segmented, Space, Table, Tag, Typography, message } from 'antd';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { merchantOrders } from '../data/merchantOrders';

function MerchantOrdersPage() {
  const navigate = useNavigate();
  const [status, setStatus] = useState('全部');
  const [query, setQuery] = useState('');
  const filtered = merchantOrders.filter((item) => {
    const statusMatched = status === '全部' || item.status === status;
    const keyword = query.trim();
    const queryMatched = !keyword || [item.id, item.trackingNo, item.receiver, item.carrier].join(' ').includes(keyword);
    return statusMatched && queryMatched;
  });
  return <main className="v2-page merchant-page orders-page">
    <section className="v2-page-head merchant-inner-head"><div><Typography.Text className="v2-kicker">发货订单</Typography.Text><Typography.Title level={2}>快递、零担和整车订单统一管理</Typography.Title><Typography.Paragraph>承运方、价格、取件、运输和售后记录都在同一条订单链路中。</Typography.Paragraph></div><Space><Button icon={<PrinterOutlined />} onClick={() => message.info('已生成模拟批量打印任务')}>批量打印</Button><Button type="primary" icon={<FileTextOutlined />} onClick={() => message.info('此功能为模拟演示，正式版将按当前筛选条件导出对账文件')}>导出对账</Button></Space></section>
    <section className="orders-toolbar"><Segmented value={status} onChange={(value) => setStatus(String(value))} options={['全部', '待确认', '待取件', '已揽收', '运输中', '异常']} /><Input prefix={<SearchOutlined />} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索订单号、运单号、收件人或承运商" /></section>
    <section className="orders-table-panel"><Table rowKey="id" dataSource={filtered} pagination={{ pageSize: 8 }} columns={[
      { title: '平台订单号', dataIndex: 'id', render: (value, record) => <div><b>{value}</b><small className="table-subline">{record.trackingNo}</small></div> },
      { title: '实际承运方', dataIndex: 'carrier' },
      { title: '运输方式', dataIndex: 'transportType', render: (value) => <Tag>{value}</Tag> },
      { title: '收件信息', dataIndex: 'receiver', render: (value, record) => <div>{value}<small className="table-subline">{record.destination}</small></div> },
      { title: '货物', dataIndex: 'goods', render: (value, record) => <div>{value}<small className="table-subline">{record.quantity}</small></div> },
      { title: '模拟费用', dataIndex: 'amount' },
      { title: '当前状态', dataIndex: 'status', render: (value) => <Tag color={value === '异常' ? 'error' : value === '待确认' ? 'warning' : 'processing'}>{value}</Tag> },
      { title: '最新更新', dataIndex: 'latestUpdatedAt' },
      { title: '操作', render: (_, record) => <Button type="link" onClick={() => navigate(`/merchant/orders/${record.id}`)}>查看详情</Button> }
    ]} /></section>
  </main>;
}

export default MerchantOrdersPage;
