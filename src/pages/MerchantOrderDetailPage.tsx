import { ArrowLeftOutlined, CheckCircleOutlined, PhoneOutlined } from '@ant-design/icons';
import { Alert, Button, Card, Descriptions, Result, Space, Tag, Timeline, Typography, message } from 'antd';
import { useNavigate, useParams } from 'react-router-dom';
import { merchantOrders } from '../data/merchantOrders';

function MerchantOrderDetailPage() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const order = merchantOrders.find((item) => item.id === id);

  if (!order) {
    return <Result status="404" title="未找到商家订单" extra={<Button onClick={() => navigate('/merchant/orders')}>返回发货订单</Button>} />;
  }

  return (
    <main className="v2-page merchant-page merchant-order-detail">
      <section className="v2-page-head merchant-inner-head">
        <div>
          <Typography.Text className="v2-kicker">商家订单详情</Typography.Text>
          <Typography.Title level={2}>{order.id}</Typography.Title>
          <Typography.Paragraph>{order.carrier} · {order.trackingNo} · {order.transportType}</Typography.Paragraph>
        </div>
        <Space>
          <Button icon={<ArrowLeftOutlined />} onClick={() => navigate(order.exceptionType ? '/merchant/exceptions' : '/merchant/orders')}>返回列表</Button>
          <Button type="primary" icon={<PhoneOutlined />} onClick={() => message.info(`模拟联系：${order.contactTarget ?? order.carrier}`)}>联系责任方</Button>
        </Space>
      </section>

      {order.exceptionType && (
        <Alert
          showIcon
          type={order.riskLevel === '紧急' ? 'error' : 'warning'}
          message={`${order.riskLevel} · ${order.exceptionType}`}
          description={order.impact}
          action={<Tag color={order.handled ? 'success' : 'error'}>{order.handled ? '已处理' : '待处理'}</Tag>}
        />
      )}

      <section className="merchant-detail-grid">
        <Card title="订单与承运信息">
          <Descriptions column={2}>
            <Descriptions.Item label="平台订单号">{order.id}</Descriptions.Item>
            <Descriptions.Item label="承运运单号">{order.trackingNo}</Descriptions.Item>
            <Descriptions.Item label="实际承运方">{order.carrier}</Descriptions.Item>
            <Descriptions.Item label="运输方式">{order.transportType}</Descriptions.Item>
            <Descriptions.Item label="服务产品">{order.serviceType}</Descriptions.Item>
            <Descriptions.Item label="模拟费用">{order.amount}</Descriptions.Item>
            <Descriptions.Item label="货物">{order.goods} · {order.quantity}</Descriptions.Item>
            <Descriptions.Item label="订单状态"><Tag color={order.status === '异常' ? 'error' : 'processing'}>{order.status}</Tag></Descriptions.Item>
          </Descriptions>
        </Card>

        <Card title="收件与履约信息">
          <Descriptions column={1}>
            <Descriptions.Item label="收件方">{order.receiver}</Descriptions.Item>
            <Descriptions.Item label="联系电话">{order.phoneMasked}</Descriptions.Item>
            <Descriptions.Item label="收件地址">{order.destination}</Descriptions.Item>
            <Descriptions.Item label="最新更新">{order.latestUpdatedAt}</Descriptions.Item>
          </Descriptions>
        </Card>
      </section>

      <section className="merchant-detail-grid">
        <Card title="物流进展">
          <Timeline items={[
            { color: order.exceptionType ? 'red' : 'blue', children: <><b>{order.latestNode}</b><small className="table-subline">{order.latestUpdatedAt}</small></> },
            { color: 'gray', children: <>订单已由平台提交至 {order.carrier}<small className="table-subline">承运方已返回接单结果</small></> }
          ]} />
        </Card>
        <Card title="建议处理">
          {order.suggestion ? (
            <>
              <Typography.Paragraph className="merchant-action-copy">{order.suggestion}</Typography.Paragraph>
              <div className="merchant-contact-target"><PhoneOutlined /><span>应联系</span><b>{order.contactTarget}</b></div>
              <Button type="primary" icon={<CheckCircleOutlined />} onClick={() => message.success('已完成模拟处理并记录操作')}>完成处理</Button>
            </>
          ) : (
            <Result status="success" title="当前履约正常" subTitle="无需进行异常处理，请继续关注物流节点。" />
          )}
        </Card>
      </section>
    </main>
  );
}

export default MerchantOrderDetailPage;
