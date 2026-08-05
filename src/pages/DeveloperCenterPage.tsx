import { ApiOutlined, CheckCircleOutlined, CopyOutlined, ReloadOutlined } from '@ant-design/icons';
import { Button, Modal, Switch, Table, Tag, Typography, message } from 'antd';

const logs = [
  { key: 1, time: '20:28:16', api: '创建快递订单', result: '成功', duration: '186 毫秒' },
  { key: 2, time: '20:27:42', api: '获取智能推荐', result: '成功', duration: '241 毫秒' },
  { key: 3, time: '20:26:08', api: '批量地址校验', result: '部分失败', duration: '428 毫秒' },
  { key: 4, time: '20:24:51', api: '查询物流轨迹', result: '成功', duration: '132 毫秒' }
];

function DeveloperCenterPage() {
  const showRequestDetail = (record: typeof logs[number]) => {
    Modal.info({
      title: `${record.api} · 模拟请求详情`,
      okText: '关闭',
      width: 540,
      content: (
        <div className="after-sales-guide">
          <p>此内容为 Mock（模拟）调用记录，不包含真实商家或收件人数据。</p>
          <p><b>请求时间：</b>{record.time}</p>
          <p><b>请求编号：</b>req_demo_20260705_{record.key}</p>
          <p><b>处理结果：</b>{record.result}</p>
          <p><b>响应耗时：</b>{record.duration}</p>
        </div>
      )
    });
  };

  return <main className="v2-page merchant-page developer-page">
    <section className="v2-page-head merchant-inner-head"><div><Typography.Text className="v2-kicker">开发者中心</Typography.Text><Typography.Title level={2}>把商家的订单系统，稳稳接进来</Typography.Title><Typography.Paragraph>当前为 Mock（模拟）测试环境，只演示密钥、回调和调用日志，不开放真实外部调用。</Typography.Paragraph></div><Tag color="blue" icon={<ApiOutlined />}>测试环境运行中</Tag></section>
    <section className="developer-grid"><div className="developer-panel"><span className="panel-eyebrow">接口凭证</span><h3>测试环境密钥</h3><div className="secret-field"><code>sk_test_yf_••••••••••••8A7F</code><Button type="text" icon={<CopyOutlined />} onClick={() => message.info('此功能为模拟演示，未复制真实接口密钥')} /></div><p>仅拥有询价、推荐、创建模拟订单和查询模拟轨迹权限。</p><Button icon={<ReloadOutlined />} onClick={() => message.info('此功能为模拟演示，未重新生成真实接口密钥')}>重新生成</Button></div><div className="developer-panel"><span className="panel-eyebrow">事件回调</span><h3>物流状态通知</h3><div className="callback-row"><code>https://merchant.example/callback</code><Switch defaultChecked /></div><p><CheckCircleOutlined /> 最近一次测试回调成功 · 20:18:06</p><Button onClick={() => message.success('模拟测试事件已发送，未调用真实回调地址')}>发送测试事件</Button></div><div className="developer-panel health-panel"><span className="panel-eyebrow">接口健康度</span><h3>99.96%</h3><p>过去 24 小时模拟可用率</p><div><span>平均响应 226 毫秒</span><span>失败重试 3 次</span></div></div></section>
    <section className="orders-table-panel"><div className="panel-heading"><div><span className="panel-eyebrow">实时记录</span><h3>最近调用日志</h3></div></div><Table pagination={false} dataSource={logs} columns={[{ title: '时间', dataIndex: 'time' }, { title: '接口能力', dataIndex: 'api' }, { title: '结果', dataIndex: 'result', render: (value) => <Tag color={value === '成功' ? 'success' : 'warning'}>{value}</Tag> }, { title: '耗时', dataIndex: 'duration' }, { title: '操作', render: (_, record) => <Button type="link" onClick={() => showRequestDetail(record)}>查看请求详情</Button> }]} /></section>
  </main>;
}

export default DeveloperCenterPage;
