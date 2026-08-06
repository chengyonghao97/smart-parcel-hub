import {
  Alert,
  Button,
  Card,
  Checkbox,
  Col,
  Divider,
  Form,
  Input,
  InputNumber,
  Radio,
  Row,
  Select,
  Space,
  Switch,
  Tag,
  Typography,
  message
} from 'antd';
import {
  CheckCircleFilled,
  ClockCircleOutlined,
  EnvironmentOutlined,
  SafetyCertificateOutlined,
  ThunderboltOutlined
} from '@ant-design/icons';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

const carrierPlans = [
  {
    key: 'best',
    carrier: '中通快递',
    service: '平台特惠寄',
    price: 12,
    originalPrice: 15,
    eta: '预计后天送达',
    pickup: '最快 1 小时上门',
    tag: '性价比推荐',
    tone: 'blue'
  },
  {
    key: 'fast',
    carrier: '顺丰速运',
    service: '顺丰标快',
    price: 18,
    originalPrice: 20,
    eta: '预计明天送达',
    pickup: '最快 30 分钟上门',
    tag: '时效优先',
    tone: 'orange'
  },
  {
    key: 'economy',
    carrier: '圆通速递',
    service: '经济寄件',
    price: 10,
    originalPrice: 13,
    eta: '预计 3 天送达',
    pickup: '今天 18:00 前上门',
    tag: '价格最低',
    tone: 'green'
  }
] as const;

type CarrierKey = (typeof carrierPlans)[number]['key'];

function SendPage() {
  const [form] = Form.useForm();
  const [searchParams] = useSearchParams();
  const compareSectionRef = useRef<HTMLDivElement>(null);
  const [selectedCarrier, setSelectedCarrier] = useState<CarrierKey>('best');
  const [insured, setInsured] = useState(false);
  const [declaredValue, setDeclaredValue] = useState(500);
  const [submitted, setSubmitted] = useState(false);
  const focusEstimate = searchParams.get('view') === 'estimate';

  const selectedPlan = carrierPlans.find((plan) => plan.key === selectedCarrier) ?? carrierPlans[0];
  const insuranceFee = insured ? Math.max(1, Math.ceil(declaredValue * 0.005)) : 0;
  const totalFee = selectedPlan.price + insuranceFee;

  const initialValues = useMemo(() => ({
    itemType: '日用品',
    weight: 1,
    pickupDay: 'today',
    pickupTime: '18:00-19:00',
    agreement: true
  }), []);

  useEffect(() => {
    if (focusEstimate) {
      compareSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [focusEstimate]);

  const fillSenderAddress = () => {
    form.setFieldsValue({
      sender: '小程',
      senderPhone: '138 0000 0000',
      senderAddress: '上海市浦东新区张江路 88 号'
    });
    message.success('已填入常用寄件地址');
  };

  const fillReceiverAddress = () => {
    form.setFieldsValue({
      receiver: '陈女士',
      receiverPhone: '139 0000 0000',
      receiverAddress: '杭州市西湖区文三路 66 号'
    });
    message.success('已填入最近收件地址');
  };

  const handleSubmit = () => {
    setSubmitted(true);
    message.success('模拟订单已生成');
  };

  return (
    <Space direction="vertical" size={20} className="page-stack send-page">
      <section className="service-hero send-hero send-hero-redesigned">
        <div className="send-hero-copy">
          <Typography.Text className="section-kicker">寄快递</Typography.Text>
          <Typography.Title level={2}>一次填写，多家比价，选好再寄</Typography.Title>
          <Typography.Paragraph>
            比较费用与预计时效，预约快递员上门，并按物品价值选择寄件保障。
          </Typography.Paragraph>
          <div className="send-hero-note">当前为产品演示，报价与订单均为模拟数据</div>
        </div>
        <div className="send-value-list" aria-label="寄件服务特点">
          <div>
            <ThunderboltOutlined />
            <span><b>多家智能比价</b><small>价格、时效一起看</small></span>
          </div>
          <div>
            <ClockCircleOutlined />
            <span><b>灵活预约取件</b><small>选择合适上门时段</small></span>
          </div>
          <div>
            <SafetyCertificateOutlined />
            <span><b>按需选择保价</b><small>费用明细透明展示</small></span>
          </div>
        </div>
      </section>

      <Form form={form} layout="vertical" initialValues={initialValues} onFinish={handleSubmit}>
        <Row gutter={[18, 18]} align="top">
          <Col xs={24} xl={16}>
            <Space direction="vertical" size={18} className="page-stack">
              <Card className="content-card send-step-card" title={<span><em>1</em>填写寄收信息</span>}>
                <Row gutter={[16, 8]}>
                  <Col xs={24} md={12}>
                    <div className="address-panel">
                      <div className="address-panel-title">
                        <span><i className="address-mark sender">寄</i>寄件人</span>
                        <Button type="link" size="small" onClick={fillSenderAddress}>使用常用地址</Button>
                      </div>
                      <Row gutter={12}>
                        <Col span={10}>
                          <Form.Item name="sender" rules={[{ required: true, message: '请输入寄件人' }]}>
                            <Input placeholder="姓名" />
                          </Form.Item>
                        </Col>
                        <Col span={14}>
                          <Form.Item name="senderPhone" rules={[{ required: true, message: '请输入手机号' }]}>
                            <Input placeholder="手机号码" />
                          </Form.Item>
                        </Col>
                      </Row>
                      <Form.Item name="senderAddress" rules={[{ required: true, message: '请输入寄件地址' }]}>
                        <Input prefix={<EnvironmentOutlined />} placeholder="省市区、街道、门牌号" />
                      </Form.Item>
                    </div>
                  </Col>
                  <Col xs={24} md={12}>
                    <div className="address-panel">
                      <div className="address-panel-title">
                        <span><i className="address-mark receiver">收</i>收件人</span>
                        <Button type="link" size="small" onClick={fillReceiverAddress}>使用最近地址</Button>
                      </div>
                      <Row gutter={12}>
                        <Col span={10}>
                          <Form.Item name="receiver" rules={[{ required: true, message: '请输入收件人' }]}>
                            <Input placeholder="姓名" />
                          </Form.Item>
                        </Col>
                        <Col span={14}>
                          <Form.Item name="receiverPhone" rules={[{ required: true, message: '请输入手机号' }]}>
                            <Input placeholder="手机号码" />
                          </Form.Item>
                        </Col>
                      </Row>
                      <Form.Item name="receiverAddress" rules={[{ required: true, message: '请输入收件地址' }]}>
                        <Input prefix={<EnvironmentOutlined />} placeholder="省市区、街道、门牌号" />
                      </Form.Item>
                    </div>
                  </Col>
                </Row>
              </Card>

              <Card className="content-card send-step-card" title={<span><em>2</em>填写包裹信息</span>}>
                <Row gutter={16}>
                  <Col xs={24} sm={12} lg={6}>
                    <Form.Item label="物品名称" name="itemName" rules={[{ required: true, message: '请输入物品名称' }]}>
                      <Input placeholder="例如：衣服" />
                    </Form.Item>
                  </Col>
                  <Col xs={24} sm={12} lg={6}>
                    <Form.Item label="物品类型" name="itemType">
                      <Select options={['日用品', '数码产品', '服饰鞋包', '文件', '生鲜食品'].map((value) => ({ value, label: value }))} />
                    </Form.Item>
                  </Col>
                  <Col xs={24} sm={12} lg={6}>
                    <Form.Item label="预估重量" name="weight" tooltip="最终以快递员称重为准">
                      <Space.Compact block>
                        <InputNumber min={1} max={30} className="full-width" />
                        <Input value="kg" readOnly aria-label="重量单位" style={{ width: 58, textAlign: 'center' }} />
                      </Space.Compact>
                    </Form.Item>
                  </Col>
                  <Col xs={24} sm={12} lg={6}>
                    <Form.Item label="体积（选填）" tooltip="大体积包裹可能按体积重量计费">
                      <Space.Compact block>
                        <InputNumber min={1} placeholder="长" />
                        <InputNumber min={1} placeholder="宽" />
                        <InputNumber min={1} placeholder="高" />
                        <Input value="cm" readOnly aria-label="体积单位" style={{ width: 58, textAlign: 'center' }} />
                      </Space.Compact>
                    </Form.Item>
                  </Col>
                </Row>
                <Alert type="info" showIcon message="实际费用会结合重量、体积和快递员现场确认结果计算。" />
              </Card>

              <div ref={compareSectionRef} className={`route-focus-anchor${focusEstimate ? ' active' : ''}`}>
                <Card
                  className="content-card send-step-card"
                  title={<span><em>3</em>选择快递方案</span>}
                  extra={<Typography.Text type="secondary">以下为模拟报价</Typography.Text>}
                >
                  <div className="carrier-plan-grid">
                    {carrierPlans.map((plan) => (
                      <button
                        type="button"
                        key={plan.key}
                        className={`carrier-plan-option${selectedCarrier === plan.key ? ' selected' : ''}`}
                        onClick={() => setSelectedCarrier(plan.key)}
                        aria-pressed={selectedCarrier === plan.key}
                      >
                        <div className="carrier-plan-heading">
                          <span className={`carrier-logo ${plan.tone}`}>{plan.carrier.slice(0, 1)}</span>
                          <span><b>{plan.carrier}</b><small>{plan.service}</small></span>
                          {selectedCarrier === plan.key ? <CheckCircleFilled className="plan-check" /> : null}
                        </div>
                        <Tag color={plan.tone === 'blue' ? 'blue' : plan.tone === 'orange' ? 'orange' : 'green'}>{plan.tag}</Tag>
                        <div className="carrier-price"><strong>¥{plan.price}</strong><del>¥{plan.originalPrice}</del> 起</div>
                        <p>{plan.eta}</p>
                        <p>{plan.pickup}</p>
                      </button>
                    ))}
                  </div>
                </Card>
              </div>
            </Space>
          </Col>

          <Col xs={24} xl={8}>
            <Card className="content-card send-checkout-card" title="预约与费用确认">
              <Typography.Text strong>预约上门时间</Typography.Text>
              <Form.Item name="pickupDay" className="pickup-day-field">
                <Radio.Group optionType="button" buttonStyle="solid">
                  <Radio.Button value="today">今天</Radio.Button>
                  <Radio.Button value="tomorrow">明天</Radio.Button>
                </Radio.Group>
              </Form.Item>
              <Form.Item name="pickupTime" rules={[{ required: true, message: '请选择上门时间' }]}>
                <Select
                  options={['一小时内', '14:00-16:00', '16:00-18:00', '18:00-19:00'].map((value) => ({ value, label: value }))}
                />
              </Form.Item>

              <div className="insurance-switch-row">
                <span>
                  <SafetyCertificateOutlined />
                  <span><b>物品保价</b><small>贵重物品建议按实际价值保价</small></span>
                </span>
                <Switch checked={insured} onChange={setInsured} />
              </div>
              {insured ? (
                <div className="insurance-detail">
                  <label htmlFor="declared-value">声明价值</label>
                  <InputNumber
                    id="declared-value"
                    min={100}
                    max={20000}
                    step={100}
                    value={declaredValue}
                    onChange={(value) => setDeclaredValue(value ?? 100)}
                    addonBefore="¥"
                    className="full-width"
                  />
                  <small>模拟保价费按声明价值的 0.5% 计算，最低 1 元</small>
                </div>
              ) : null}

              <Divider />
              <div className="selected-service-summary">
                <span>{selectedPlan.carrier} · {selectedPlan.service}</span>
                <Tag color="blue">{selectedPlan.eta}</Tag>
              </div>
              <div className="fee-breakdown">
                <span><label>基础运费</label><b>¥{selectedPlan.price}.00</b></span>
                <span><label>保价费</label><b>¥{insuranceFee}.00</b></span>
                <span className="fee-total"><label>预估合计</label><strong>¥{totalFee}.00</strong></span>
              </div>
              <Typography.Paragraph type="secondary" className="fee-hint">
                最终费用以快递员揽收称重后为准，保价与包装等费用单独计算。
              </Typography.Paragraph>

              <Form.Item name="agreement" valuePropName="checked" rules={[{ validator: (_, checked) => checked ? Promise.resolve() : Promise.reject(new Error('请先同意服务协议')) }]}>
                <Checkbox>我已阅读并同意寄件服务与隐私协议</Checkbox>
              </Form.Item>
              <Button type="primary" size="large" htmlType="submit" block>
                确认模拟下单 · ¥{totalFee}.00
              </Button>
              {submitted ? (
                <Alert className="send-success-alert" type="success" showIcon message="模拟订单已生成" description="等待快递员按预约时间上门取件。" />
              ) : null}
            </Card>
          </Col>
        </Row>
      </Form>
    </Space>
  );
}

export default SendPage;
