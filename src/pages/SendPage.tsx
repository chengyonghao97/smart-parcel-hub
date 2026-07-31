import {
  Button,
  Card,
  Col,
  DatePicker,
  Descriptions,
  Form,
  Input,
  Radio,
  Row,
  Select,
  Space,
  Typography,
  message
} from 'antd';
import { EnvironmentOutlined, FieldTimeOutlined, SafetyCertificateOutlined } from '@ant-design/icons';
import { useState } from 'react';

function SendPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <Space direction="vertical" size={20} className="page-stack">
      <section className="service-hero send-hero">
        <div>
          <Typography.Text className="section-kicker">寄快递</Typography.Text>
          <Typography.Title level={2}>上门取件，价格预估，异常提前提醒</Typography.Title>
          <Typography.Paragraph>
            填写寄件人与收件人信息，系统会模拟推荐快递公司、预估费用和取件时间。第一版不真实下单，仅做完整流程演示。
          </Typography.Paragraph>
        </div>
        <div className="hero-chip-list">
          <span>智能比价</span>
          <span>预约取件</span>
          <span>保价提醒</span>
        </div>
      </section>

      <Row gutter={[18, 18]}>
        <Col span={16}>
          <Card className="content-card" title="填写寄件信息">
            <Form layout="vertical" onFinish={() => {
              setSubmitted(true);
              message.success('已生成模拟寄件订单');
            }}>
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item label="寄件人" name="sender" rules={[{ required: true, message: '请输入寄件人' }]}>
                    <Input placeholder="例如：小程" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="寄件手机号" name="senderPhone" rules={[{ required: true, message: '请输入手机号' }]}>
                    <Input placeholder="13800000000" />
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Form.Item label="寄件地址" name="senderAddress" rules={[{ required: true, message: '请输入寄件地址' }]}>
                    <Input placeholder="省市区、街道、门牌号" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="收件人" name="receiver" rules={[{ required: true, message: '请输入收件人' }]}>
                    <Input placeholder="例如：陈女士" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="收件手机号" name="receiverPhone" rules={[{ required: true, message: '请输入手机号' }]}>
                    <Input placeholder="13900000000" />
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Form.Item label="收件地址" name="receiverAddress" rules={[{ required: true, message: '请输入收件地址' }]}>
                    <Input placeholder="省市区、街道、门牌号" />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item label="物品类型" name="itemType" initialValue="日用品">
                    <Select
                      options={[
                        { value: '日用品', label: '日用品' },
                        { value: '数码产品', label: '数码产品' },
                        { value: '服饰鞋包', label: '服饰鞋包' },
                        { value: '文件', label: '文件' },
                        { value: '生鲜食品', label: '生鲜食品' }
                      ]}
                    />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item label="重量" name="weight" initialValue="1kg以内">
                    <Select
                      options={[
                        { value: '1kg以内', label: '1kg以内' },
                        { value: '1-3kg', label: '1-3kg' },
                        { value: '3-5kg', label: '3-5kg' },
                        { value: '5kg以上', label: '5kg以上' }
                      ]}
                    />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item label="取件时间" name="pickupTime">
                    <DatePicker showTime className="full-width" placeholder="选择上门时间" />
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Form.Item label="服务类型" name="serviceType" initialValue="standard">
                    <Radio.Group optionType="button" buttonStyle="solid">
                      <Radio.Button value="standard">标准寄</Radio.Button>
                      <Radio.Button value="fast">加急寄</Radio.Button>
                      <Radio.Button value="insured">保价寄</Radio.Button>
                    </Radio.Group>
                  </Form.Item>
                </Col>
              </Row>
              <Button type="primary" size="large" htmlType="submit">
                生成寄件订单
              </Button>
            </Form>
          </Card>
        </Col>
        <Col span={8}>
          <Card className="content-card price-card" title="智能预估">
            <Space direction="vertical" size={16} className="page-stack">
              <Descriptions column={1}>
                <Descriptions.Item label="推荐快递">顺丰速运 / 中通快递</Descriptions.Item>
                <Descriptions.Item label="预计费用">12 - 18 元</Descriptions.Item>
                <Descriptions.Item label="预计上门">今天 18:00 前</Descriptions.Item>
                <Descriptions.Item label="预计送达">1 - 2 天</Descriptions.Item>
              </Descriptions>
              <div className="send-feature">
                <EnvironmentOutlined />
                <span>自动识别地址是否超区</span>
              </div>
              <div className="send-feature">
                <FieldTimeOutlined />
                <span>预约取件前 30 分钟提醒</span>
              </div>
              <div className="send-feature">
                <SafetyCertificateOutlined />
                <span>高价值物品建议保价</span>
              </div>
              {submitted ? <div className="success-panel">模拟订单已生成，等待快递员上门取件。</div> : null}
            </Space>
          </Card>
        </Col>
      </Row>
    </Space>
  );
}

export default SendPage;
