import { DeleteOutlined, ExportOutlined, LockOutlined, SafetyCertificateOutlined } from '@ant-design/icons';
import { Button, Switch, Tag, Typography, message } from 'antd';
import { useState } from 'react';

const sources = [
  { name: '淘宝与天猫', detail: '订单号、商品名称、承运商和物流状态', updated: '刚刚同步', enabled: true },
  { name: '京东', detail: '订单号、商品名称、承运商和物流状态', updated: '3 分钟前', enabled: true },
  { name: '拼多多', detail: '订单号、商品备注和物流状态', updated: '12 分钟前', enabled: true },
  { name: '抖音电商', detail: '订单号、商品名称和物流状态', updated: '1 小时前', enabled: true },
  { name: '手机号匹配', detail: '仅匹配当前账号已验证手机号相关包裹', updated: '今天 19:30', enabled: true }
];

function PrivacyCenterPage() {
  const [states, setStates] = useState(sources.map((item) => item.enabled));
  return <main className="v2-page privacy-page">
    <section className="v2-page-head personal-head"><div><Typography.Text className="v2-kicker">授权与隐私中心</Typography.Text><Typography.Title level={2}>你的快递数据，由你决定怎么用</Typography.Title><Typography.Paragraph>查看每个来源取得了什么信息，也可以随时停止同步、导出或删除。</Typography.Paragraph></div><Tag color="green" icon={<SafetyCertificateOutlined />}>当前账号已完成身份验证</Tag></section>
    <section className="privacy-summary"><span><LockOutlined /></span><div><b>5 个数据来源正在使用</b><p>仅用于聚合快递、展示物流和识别异常，不用于广告画像。</p></div><Button icon={<ExportOutlined />} onClick={() => message.success('已生成模拟数据导出申请')}>导出我的数据</Button></section>
    <section className="privacy-layout"><div className="source-management"><div className="panel-heading"><div><span className="panel-eyebrow">数据来源</span><h3>授权连接</h3></div></div>{sources.map((source, index) => <div className="privacy-source" key={source.name}><span className={`source-logo source-${index}`}>{source.name.slice(0, 1)}</span><p><b>{source.name}</b><small>{source.detail}</small><em>最近同步：{source.updated}</em></p><Switch checked={states[index]} onChange={(checked) => setStates((current) => current.map((value, i) => i === index ? checked : value))} /></div>)}</div><aside className="privacy-actions"><div><span className="panel-eyebrow">个人权利</span><h3>信息管理</h3></div><button type="button" onClick={() => message.info('此功能为模拟演示，未修改真实个人资料')}><b>更正个人资料</b><small>修改手机号、地址和身份信息</small></button><button type="button" onClick={() => message.info('此功能为模拟演示，未变更真实推荐偏好')}><b>管理推荐偏好</b><small>查看、删除标签或关闭个性化推荐</small></button><button type="button" onClick={() => message.info('此功能为模拟演示，未移除任何真实快递记录')}><b>不是我的快递</b><small>复核并移除错误匹配记录</small></button><button type="button" onClick={() => message.info('此功能为模拟演示，正式版将展示完整授权记录')}><b>查看授权记录</b><small>每一次同意、变更与撤回都可追溯</small></button><Button danger icon={<DeleteOutlined />} onClick={() => message.warning('这是模拟删除入口，未删除任何真实数据')}>申请删除账号数据</Button></aside></section>
  </main>;
}

export default PrivacyCenterPage;
