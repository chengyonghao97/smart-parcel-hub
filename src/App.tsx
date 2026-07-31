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
import { Avatar, Badge, Dropdown, Layout, Menu, Segmented, Space, Typography } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import AnalyticsPage from './pages/AnalyticsPage';
import AssistantPage from './pages/AssistantPage';
import BulkShippingPage from './pages/BulkShippingPage';
import DashboardPage from './pages/DashboardPage';
import DeveloperCenterPage from './pages/DeveloperCenterPage';
import ExceptionsPage from './pages/ExceptionsPage';
import MerchantAnalyticsPage from './pages/MerchantAnalyticsPage';
import MerchantDashboardPage from './pages/MerchantDashboardPage';
import MerchantOrdersPage from './pages/MerchantOrdersPage';
import MerchantRecommendPage from './pages/MerchantRecommendPage';
import MyParcelsPage from './pages/MyParcelsPage';
import PackingMonitorPage from './pages/PackingMonitorPage';
import ParcelDetailPage from './pages/ParcelDetailPage';
import ParcelsPage from './pages/ParcelsPage';
import PickupFreightPage from './pages/PickupFreightPage';
import PrivacyCenterPage from './pages/PrivacyCenterPage';
import QueryPage from './pages/QueryPage';
import ReceivePage from './pages/ReceivePage';
import SendPage from './pages/SendPage';

const { Header, Content } = Layout;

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
  { key: '/merchant/packing', icon: <MonitorOutlined />, label: '打包留证' },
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
  const selected =
    [...menuItems]
      .sort((a, b) => b.key.length - a.key.length)
      .find((item) => location.pathname === item.key || location.pathname.startsWith(`${item.key}/`))?.key ??
    menuItems[0].key;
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
        onClick: () => navigate('/privacy')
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
            selectedKeys={[selected]}
            items={menuItems}
            onClick={(event) => navigate(event.key)}
            className="top-menu v2-top-menu"
          />
          <Space size={12} className="header-actions v2-header-actions">
            <Badge count={activeRole === 'merchant' ? 6 : 3} size="small">
              <BellOutlined className="header-icon" />
            </Badge>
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
      <Content className={`app-content ${isPosterHome ? 'poster-content' : 'inner-content'}`}>
        <div className="content-inner v2-content-inner">
          <Routes>
            <Route path="/" element={<Navigate to={role === 'merchant' ? '/merchant' : '/dashboard'} replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/my-parcels" element={<MyParcelsPage />} />
            <Route path="/query" element={<QueryPage />} />
            <Route path="/send" element={<SendPage />} />
            <Route path="/receive" element={<ReceivePage />} />
            <Route path="/parcels" element={<ParcelsPage />} />
            <Route path="/parcels/:id" element={<ParcelDetailPage />} />
            <Route path="/exceptions" element={<ExceptionsPage />} />
            <Route path="/assistant" element={<AssistantPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/privacy" element={<PrivacyCenterPage />} />
            <Route path="/merchant" element={<MerchantDashboardPage />} />
            <Route path="/merchant/recommend" element={<MerchantRecommendPage />} />
            <Route path="/merchant/bulk" element={<BulkShippingPage />} />
            <Route path="/merchant/freight" element={<PickupFreightPage />} />
            <Route path="/merchant/orders" element={<MerchantOrdersPage />} />
            <Route path="/merchant/packing" element={<PackingMonitorPage />} />
            <Route path="/merchant/analytics" element={<MerchantAnalyticsPage />} />
            <Route path="/merchant/developer" element={<DeveloperCenterPage />} />
          </Routes>
        </div>
      </Content>
    </Layout>
  );
}

export default App;
