import { CheckCircleOutlined, CloudUploadOutlined, FileExcelOutlined, WarningOutlined } from '@ant-design/icons';
import { Button, Select, Steps, Table, Tag, Typography, Upload, message } from 'antd';
import { useState } from 'react';

const rows = [
  { key: 1, order: 'TB202607130018', receiver: '陈女士', destination: '杭州西湖区', item: '亚麻衬衫', weight: '0.6 公斤', carrier: '中通快递', price: '¥ 5.20', state: '校验通过' },
  { key: 2, order: 'JD202607130026', receiver: '王先生', destination: '北京朝阳区', item: '蓝牙耳机', weight: '0.4 公斤', carrier: '顺丰速运', price: '¥ 13.60', state: '建议保价' },
  { key: 3, order: 'PDD202607130091', receiver: '刘女士', destination: '成都锦江区', item: '护肤套装', weight: '1.2 公斤', carrier: '京东物流', price: '¥ 8.80', state: '地址待补充' },
  { key: 4, order: 'DY202607130107', receiver: '周女士', destination: '深圳南山区', item: '运动鞋', weight: '0.9 公斤', carrier: '中通快递', price: '¥ 5.60', state: '校验通过' }
];

function BulkShippingPage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  return (
    <main className="v2-page merchant-page bulk-page">
      <section className="v2-page-head merchant-inner-head"><div><Typography.Text className="v2-kicker">批量寄件</Typography.Text><Typography.Title level={2}>不同平台的订单，一次导入统一发货</Typography.Title><Typography.Paragraph>正确订单继续处理，错误订单单独修正，不让一行问题卡住整批发货。</Typography.Paragraph></div><Button icon={<FileExcelOutlined />} onClick={() => message.info('此功能为模拟演示，正式版将下载批量寄件通用模板')}>下载通用模板</Button></section>
      <section className="bulk-step-band"><Steps current={step} items={[{ title: '上传订单' }, { title: '字段识别' }, { title: '校验与推荐' }, { title: '确认下单' }]} /></section>
      <section className="bulk-upload-row">
        <div className="upload-panel">
          <div className="upload-toolbar"><b>选择订单来源</b><Select defaultValue="淘宝与天猫" options={['淘宝与天猫', '京东', '拼多多', '抖音电商', '快手电商', '视频号小店', '通用模板', '自定义映射'].map((value) => ({ value }))} /></div>
          <Upload.Dragger beforeUpload={() => false} showUploadList={false} onChange={() => setStep(2)}><p className="ant-upload-drag-icon"><CloudUploadOutlined /></p><p className="ant-upload-text">拖入订单表格，或点击选择文件</p><p className="ant-upload-hint">原型使用模拟解析，不会上传真实订单数据</p></Upload.Dragger>
        </div>
        {step === 3 ? (
          <div className="import-summary bulk-confirm-summary">
            <span className="panel-eyebrow">确认下单</span>
            <h3>本批订单汇总</h3>
            <div className="bulk-confirm-metrics">
              <span><CheckCircleOutlined /><b>123 单</b><small>可以下单</small></span>
              <span><WarningOutlined /><b>3 单</b><small>需要补充信息</small></span>
            </div>
            <div className="bulk-confirm-cost"><small>预计运费</small><strong>¥ 720.00</strong><em>最终费用以快递公司复核为准</em></div>
            <p className="bulk-confirm-tip">信息不完整的 3 单将暂存，不影响其余 123 单先行下单。</p>
            <div className="bulk-confirm-actions">
              <Button disabled={submitted} onClick={() => { setStep(2); setSubmitted(false); }}>返回补充信息</Button>
              <Button
                type="primary"
                disabled={submitted}
                icon={<CheckCircleOutlined />}
                onClick={() => {
                  setSubmitted(true);
                  message.success('模拟下单成功：123 单已提交，3 单已暂存待补充');
                }}
              >
                {submitted ? '模拟订单已提交' : '确认模拟下单'}
              </Button>
            </div>
          </div>
        ) : (
          <div className="import-summary"><span className="panel-eyebrow">最近一次导入</span><h3>126 条订单已识别</h3><div><span><CheckCircleOutlined /> 123 条可继续</span><span><WarningOutlined /> 3 条需修正</span></div><p>已自动匹配收件人、手机号、地址、商品、重量与订单备注字段。</p><Button type="primary" block onClick={() => { setStep(3); setSubmitted(false); message.success('已完成模拟校验与承运推荐'); }}>继续校验并推荐</Button></div>
        )}
      </section>
      <section className="bulk-table-panel">
        <div className="panel-heading"><div><span className="panel-eyebrow">订单预览</span><h3>逐行校验结果</h3></div><Tag color="blue">已显示前 4 条</Tag></div>
        <Table pagination={false} dataSource={rows} columns={[
          { title: '商家订单号', dataIndex: 'order' }, { title: '收件人', dataIndex: 'receiver' }, { title: '目的地', dataIndex: 'destination' }, { title: '商品', dataIndex: 'item' }, { title: '重量', dataIndex: 'weight' }, { title: '推荐承运商', dataIndex: 'carrier' }, { title: '模拟价格', dataIndex: 'price' }, { title: '校验状态', dataIndex: 'state', render: (value) => <Tag color={value === '校验通过' ? 'success' : 'warning'}>{value}</Tag> }
        ]} />
      </section>
    </main>
  );
}

export default BulkShippingPage;
