import { AlertOutlined, CheckCircleOutlined, SearchOutlined } from '@ant-design/icons';
import { Button, Input, Segmented, Space, Table, Tag, Typography, message } from 'antd';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { merchantExceptionOrders } from '../data/merchantOrders';
import type { MerchantRiskLevel } from '../data/merchantOrders';

const riskColor: Record<MerchantRiskLevel, string> = {
  紧急: 'error',
  关注: 'warning',
  一般: 'default'
};

function MerchantExceptionsPage() {
  const navigate = useNavigate();
  const [risk, setRisk] = useState('全部');
  const [query, setQuery] = useState('');
  const [handledIds, setHandledIds] = useState(() => new Set(
    merchantExceptionOrders.filter((order) => order.handled).map((order) => order.id)
  ));

  const filtered = useMemo(() => merchantExceptionOrders.filter((order) => {
    const riskMatched = risk === '全部' || risk === '已处理'
      ? risk !== '已处理' || handledIds.has(order.id)
      : order.riskLevel === risk;
    const keyword = query.trim();
    const queryMatched = !keyword || [
      order.id,
      order.trackingNo,
      order.receiver,
      order.carrier,
      order.exceptionType
    ].join(' ').includes(keyword);
    return riskMatched && queryMatched;
  }), [handledIds, query, risk]);

  const markHandled = (id: string) => {
    setHandledIds((current) => new Set(current).add(id));
    message.success('该商家订单异常已标记处理');
  };

  return (
    <main className="v2-page merchant-page merchant-exceptions-page">
      <section className="v2-page-head merchant-inner-head">
        <div>
          <Typography.Text className="v2-kicker">异常中心</Typography.Text>
          <Typography.Title level={2}>先处理会影响履约与售后的订单</Typography.Title>
          <Typography.Paragraph>异常数据来自发货订单，统一查看影响、处理动作和应联系的责任方。</Typography.Paragraph>
        </div>
        <div className="merchant-exception-summary">
          <span><AlertOutlined /><span><b>{merchantExceptionOrders.filter((order) => !handledIds.has(order.id)).length}</b><small>待处理</small></span></span>
          <span><CheckCircleOutlined /><span><b>{handledIds.size}</b><small>已处理</small></span></span>
        </div>
      </section>

      <section className="orders-toolbar">
        <Segmented value={risk} onChange={(value) => setRisk(String(value))} options={['全部', '紧急', '关注', '已处理']} />
        <Input prefix={<SearchOutlined />} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索订单号、运单号、收件人或异常类型" />
      </section>

      <section className="orders-table-panel merchant-exception-table">
        <Table rowKey="id" dataSource={filtered} pagination={{ pageSize: 8 }} scroll={{ x: 1420 }} columns={[
          {
            title: '发货订单',
            dataIndex: 'id',
            width: 170,
            fixed: 'left',
            render: (value, record) => <div><b>{value}</b><small className="table-subline">{record.trackingNo}</small></div>
          },
          {
            title: '收件信息',
            dataIndex: 'receiver',
            width: 190,
            render: (value, record) => <div>{value} · {record.phoneMasked}<small className="table-subline">{record.destination}</small></div>
          },
          {
            title: '承运与服务',
            dataIndex: 'carrier',
            width: 150,
            render: (value, record) => <div>{value}<small className="table-subline">{record.transportType} · {record.serviceType}</small></div>
          },
          {
            title: '货物',
            dataIndex: 'goods',
            width: 130,
            render: (value, record) => <div>{value}<small className="table-subline">{record.quantity}</small></div>
          },
          {
            title: '异常与风险',
            dataIndex: 'exceptionType',
            width: 155,
            render: (value, record) => <Space direction="vertical" size={4}><b>{value}</b><Tag color={riskColor[record.riskLevel ?? '一般']}>{record.riskLevel}</Tag></Space>
          },
          {
            title: '可能影响',
            dataIndex: 'impact',
            width: 250
          },
          {
            title: '最新节点',
            dataIndex: 'latestNode',
            width: 250,
            render: (value, record) => <div>{value}<small className="table-subline">{record.latestUpdatedAt}</small></div>
          },
          {
            title: '处理状态',
            key: 'handled',
            width: 100,
            render: (_, record) => handledIds.has(record.id) ? <Tag color="success">已处理</Tag> : <Tag>待处理</Tag>
          },
          {
            title: '操作',
            key: 'action',
            width: 150,
            fixed: 'right',
            render: (_, record) => <Space direction="vertical" size={0}>
              <Button type="link" onClick={() => navigate(`/merchant/orders/${record.id}`)}>查看订单</Button>
              {!handledIds.has(record.id) && <Button type="link" onClick={() => markHandled(record.id)}>标记处理</Button>}
            </Space>
          }
        ]} />
      </section>
    </main>
  );
}

export default MerchantExceptionsPage;
