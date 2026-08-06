import {
  AlertOutlined,
  ApartmentOutlined,
  BarChartOutlined,
  BellOutlined,
  CarOutlined,
  CustomerServiceOutlined,
  DashboardOutlined,
  InboxOutlined,
  LockOutlined,
  MonitorOutlined,
  ProfileOutlined,
  SafetyCertificateOutlined,
  SendOutlined,
  ShopOutlined,
  SwapOutlined
} from '@ant-design/icons';
import { Avatar, Badge, Dropdown, Layout, Menu, Segmented, Space, Spin, Typography } from 'antd';
import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';

const AssistantPage = lazy(() => import('./pages/AssistantPage'));
const BulkShippingPage = lazy(() => import('./pages/BulkShippingPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const DeveloperCenterPage = lazy(() => import('./pages/DeveloperCenterPage'));
const ExceptionsPage = lazy(() => import('./pages/ExceptionsPage'));
const MerchantAnalyticsPage = lazy(() => import('./pages/MerchantAnalyticsPage'));
const MerchantDashboardPage = lazy(() => import('./pages/MerchantDashboardPage'));
const MerchantOrdersPage = lazy(() => import('./pages/MerchantOrdersPage'));
const MerchantExceptionsPage = lazy(() => import('./pages/MerchantExceptionsPage'));
const MerchantOrderDetailPage = lazy(() => import('./pages/MerchantOrderDetailPage'));
const MerchantRecommendPage = lazy(() => import('./pages/MerchantRecommendPage'));
const MyParcelsPage = lazy(() => import('./pages/MyParcelsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const PackingMonitorPage = lazy(() => import('./pages/PackingMonitorPage'));
const ParcelDetailPage = lazy(() => import('./pages/ParcelDetailPage'));
const PickupFreightPage = lazy(() => import('./pages/PickupFreightPage'));
const PrivacyCenterPage = lazy(() => import('./pages/PrivacyCenterPage'));
const QueryPage = lazy(() => import('./pages/QueryPage'));
const ReceivePage = lazy(() => import('./pages/ReceivePage'));
const SendPage = lazy(() => import('./pages/SendPage'));

const { Header, Content, Footer } = Layout;

type AppRole = 'personal' | 'merchant';

const personalMenu = [
  { key: '/dashboard', icon: <DashboardOutlined />, label: '首页' },
  { key: '/my-parcels', icon: <InboxOutlined />, label: '我的快递' },
  { key: '/send', icon: <SendOutlined />, label: '寄快递' },
  { key: '/receive', icon: <ProfileOutlined />, label: '收快递' },
  { key: '/exceptions', icon: <AlertOutlined />, label: '异常提醒' },
  { key: '/assistant', icon: <CustomerServiceOutlined />, label: 'AI 客服' }
];

const merchantMenu = [
  { key: '/merchant', icon: <DashboardOutlined />, label: '商家首页' },
  { key: '/merchant/recommend', icon: <ApartmentOutlined />, label: '智能选快递' },
  { key: '/merchant/bulk', icon: <SendOutlined />, label: '批量寄件' },
  { key: '/merchant/freight', icon: <CarOutlined />, label: '取件约车' },
  { key: '/merchant/orders', icon: <ProfileOutlined />, label: '发货订单' },
  { key: '/merchant/packing', icon: <MonitorOutlined />, label: '发货留证' },
  { key: '/merchant/exceptions', icon: <AlertOutlined />, label: '异常中心' },
  { key: '/merchant/analytics', icon: <BarChartOutlined />, label: '物流分析' }
];

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const routeRole: AppRole = location.pathname.startsWith('/merchant') ? 'merchant' : 'personal';
  const [role, setRole] = useState<AppRole>(() => {
    if (location.pathname.startsWith('/merchant')) return 'merchant';
    return (localStorage.getItem('parcel-app-role') as AppRole) || 'personal';
  });

  useEffect(() => {
    if (location.pathname.startsWith('/merchant') && role !== 'merchant') setRole('merchant');
  }, [location.pathname, role]);

  const activeRole = location.pathname === '/' ? role : routeRole;
  const menuItems = activeRole === 'merchant' ? merchantMenu : personalMenu;
  const mobileMenuItems = activeRole === 'merchant'
    ? merchantMenu.filter((item) => ['/merchant', '/merchant/recommend', '/merchant/orders', '/merchant/exceptions'].includes(item.key))
    : personalMenu.filter((item) => ['/dashboard', '/my-parcels', '/send', '/exceptions'].includes(item.key));
  const selected =
    [...menuItems]
      .sort((a, b) => b.key.length - a.key.length)
      .find((item) => location.pathname === item.key || location.pathname.startsWith(`${item.key}/`))?.key;
  const isPosterHome = location.pathname === '/dashboard';

  const accountItems = useMemo(
    () => [
      {
        key: 'identity',
        icon: <SafetyCertificateOutlined />,
        label: activeRole === 'merchant' ? '云帆商贸 · 已认证' : '个人身份 · 已登录'
      },
      {
        key: 'privacy',
        icon: <LockOutlined />,
        label: '授权与隐私中心',
        onClick: () => navigate(activeRole === 'merchant' ? '/merchant/privacy' : '/privacy')
      },
      ...(activeRole === 'merchant'
        ? [
            {
              key: 'developer',
              icon: <ApartmentOutlined />,
              label: '开发者中心',
              onClick: () => navigate('/merchant/developer')
            }
          ]
        : []),
      {
        key: 'switch',
        icon: <SwapOutlined />,
        label: activeRole === 'merchant' ? '切换到个人版' : '切换到商家版',
        onClick: () => switchRole(activeRole === 'merchant' ? 'personal' : 'merchant')
      }
    ],
    [activeRole, navigate]
  );

  const notificationItems = useMemo(() => {
    const target = activeRole === 'merchant' ? '/merchant/exceptions' : '/exceptions';
    const notices = activeRole === 'merchant'
      ? [
          { key: 'merchant-delay', title: '5 件订单出现运输延误', detail: '华南线路班次顺延，需要关注履约时效' },
          { key: 'merchant-recipient', title: '1 件订单收件信息异常', detail: '建议尽快补充手机号或详细地址' }
        ]
      : [
          { key: 'personal-phone', title: '手机号异常待处理', detail: '快递员暂时无法联系到收件人' },
          { key: 'personal-return', title: '退回状态已更新', detail: '请确认售后与退款处理进度' },
          { key: 'personal-address', title: '收货地址需要补充', detail: '末端网点暂时无法继续派送' }
        ];

    return [
      {
        key: 'notification-title',
        disabled: true,
        label: <b className="notification-menu-title">{activeRole === 'merchant' ? '6 件异常订单待处理' : '3 条通知待查看'}</b>
      },
      ...notices.map((notice) => ({
        key: notice.key,
        label: <span className="notification-menu-item"><b>{notice.title}</b><small>{notice.detail}</small></span>,
        onClick: () => navigate(target)
      })),
      { type: 'divider' as const },
      {
        key: 'notification-all',
        label: <span className="notification-menu-all">查看全部通知</span>,
        onClick: () => navigate(target)
      }
    ];
  }, [activeRole, navigate]);

  function switchRole(nextRole: AppRole) {
    setRole(nextRole);
    localStorage.setItem('parcel-app-role', nextRole);
    navigate(nextRole === 'merchant' ? '/merchant' : '/dashboard');
  }

  return (
    <Layout className={`app-shell web-shell role-${activeRole}`}>
      <Header className={`web-header ${isPosterHome ? 'poster-header' : 'solid-header'}`}>
        <div className="web-header-inner v2-header-inner">
          <div className="brand web-brand" onClick={() => navigate(activeRole === 'merchant' ? '/merchant' : '/dashboard')}>
            <span className="brand-glyph">智</span>
            <Typography.Title level={4}>快递智管家</Typography.Title>
          </div>
          <Segmented
            className="role-switcher"
            value={activeRole}
            onChange={(value) => switchRole(value as AppRole)}
            options={[
              { value: 'personal', label: '个人版' },
              { value: 'merchant', label: '商家版' }
            ]}
          />
          <Menu
            mode="horizontal"
            selectedKeys={selected ? [selected] : []}
            items={menuItems}
            onClick={(event) => navigate(event.key)}
            className="top-menu v2-top-menu"
          />
          <Space size={12} className="header-actions v2-header-actions">
            <Dropdown menu={{ items: notificationItems }} trigger={['click']} placement="bottomRight">
              <Badge count={activeRole === 'merchant' ? 6 : 3} size="small">
                <button className="header-icon notification-trigger" aria-label="通知"><BellOutlined /></button>
              </Badge>
            </Dropdown>
            <Dropdown menu={{ items: accountItems }} trigger={['click']} placement="bottomRight">
              <button className="account-trigger">
                <Avatar className="user-avatar" icon={activeRole === 'merchant' ? <ShopOutlined /> : undefined}>
                  {activeRole === 'personal' ? '程' : null}
                </Avatar>
                <span className="user-meta">
                  <strong>{activeRole === 'merchant' ? '云帆商贸' : '小程'}</strong>
                  <small>{activeRole === 'merchant' ? '企业已认证' : '个人用户'}</small>
                </span>
              </button>
            </Dropdown>
          </Space>
        </div>
      </Header>
      <nav className="mobile-bottom-nav" aria-label="移动端主要导航">
        {mobileMenuItems.map((item) => (
          <button
            key={item.key}
            type="button"
            className={selected === item.key ? 'active' : ''}
            onClick={() => navigate(item.key)}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
      <Content className={`app-content ${isPosterHome ? 'poster-content' : 'inner-content'}`}>
        <div className="content-inner v2-content-inner">
          <Suspense fallback={<div className="route-loading"><Spin size="large" /><span>页面加载中</span></div>}>
            <Routes>
              <Route path="/" element={<Navigate to={role === 'merchant' ? '/merchant' : '/dashboard'} replace />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/my-parcels" element={<MyParcelsPage />} />
              <Route path="/query" element={<QueryPage />} />
              <Route path="/send" element={<SendPage />} />
              <Route path="/receive" element={<ReceivePage />} />
              <Route path="/parcels" element={<Navigate to="/my-parcels" replace />} />
              <Route path="/parcels/:id" element={<ParcelDetailPage />} />
              <Route path="/exceptions" element={<ExceptionsPage />} />
              <Route path="/assistant" element={<AssistantPage />} />
              <Route path="/analytics" element={<Navigate to="/dashboard" replace />} />
              <Route path="/privacy" element={<PrivacyCenterPage />} />
              <Route path="/merchant" element={<MerchantDashboardPage />} />
              <Route path="/merchant/recommend" element={<MerchantRecommendPage />} />
              <Route path="/merchant/bulk" element={<BulkShippingPage />} />
              <Route path="/merchant/freight" element={<PickupFreightPage />} />
              <Route path="/merchant/orders" element={<MerchantOrdersPage />} />
              <Route path="/merchant/packing" element={<PackingMonitorPage />} />
              <Route path="/merchant/exceptions" element={<MerchantExceptionsPage />} />
              <Route path="/merchant/orders/:id" element={<MerchantOrderDetailPage />} />
              <Route path="/merchant/analytics" element={<MerchantAnalyticsPage />} />
              <Route path="/merchant/developer" element={<DeveloperCenterPage />} />
              <Route path="/merchant/privacy" element={<PrivacyCenterPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </div>
      </Content>
      <Footer className="site-footer">
        <div className="site-footer-inner">
          <div className="site-footer-main">
            <span>© 2026 程勇浩 · 前端作品集项目</span>
            <span className="site-footer-links">
              <a href="https://github.com/chengyonghao97/smart-parcel-hub" target="_blank" rel="noreferrer">GitHub 源码</a>
              <a href="https://smart-parcel-hub.vercel.app" target="_blank" rel="noreferrer">在线 Demo</a>
            </span>
          </div>
          <small>本项目仅用于作品集展示，页面中的用户、订单、物流轨迹及智能推荐均为模拟数据。</small>
        </div>
      </Footer>
    </Layout>
  );
}

export default App;
