import {
  AlertOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  InboxOutlined,
  ReloadOutlined,
  ShopOutlined
} from '@ant-design/icons';
import { Button, Input, Segmented, Space, Spin, Tag, Typography, message } from 'antd';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { getParcels } from '../api/mockApi';
import { ParcelStatusTag, RiskTag } from '../components/StatusTag';

const groups = ['待我处理', '今天到', '待取件', '在路上', '我寄出的', '退货与退回', '已完成'];
const statusGroupMap: Record<string, string> = {
  exception: '待我处理',
  delivering: '今天到',
  transit: '在路上',
  pending: '在路上',
  signed: '已完成'
};

function getGroupFromSearch(searchParams: URLSearchParams) {
  const queryGroup = searchParams.get('group');
  if (queryGroup && groups.includes(queryGroup)) return queryGroup;
  return statusGroupMap[searchParams.get('status') ?? ''] ?? '待我处理';
}

function MyParcelsPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [group, setGroup] = useState(() => getGroupFromSearch(searchParams));
  const [query, setQuery] = useState('');
  const { data: parcels = [], isLoading, refetch } = useQuery({ queryKey: ['my-parcels'], queryFn: () => getParcels() });

  useEffect(() => {
    setGroup(getGroupFromSearch(searchParams));
  }, [searchParams]);

  const changeGroup = (value: string) => {
    setGroup(value);
    const next = new URLSearchParams(searchParams);
    next.delete('status');
    next.delete('group');
    const status = Object.entries(statusGroupMap).find(([, mappedGroup]) => mappedGroup === value)?.[0];
    if (status) next.set('status', status);
    else next.set('group', value);
    setSearchParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    const byGroup = parcels.filter((parcel) => {
      if (group === '待我处理') return parcel.status === 'exception';
      if (group === '今天到') return parcel.status === 'delivering';
      if (group === '待取件') return parcel.latestNode.includes('驿站');
      if (group === '在路上') return parcel.status === 'transit' || parcel.status === 'pending';
      if (group === '退货与退回') return ['拒收风险', '退回中'].includes(parcel.exceptionType);
      if (group === '已完成') return parcel.status === 'signed';
      return parcels.indexOf(parcel) % 4 === 0;
    });
    if (!query.trim()) return byGroup;
    return byGroup.filter((parcel) =>
      [parcel.itemName, parcel.company, parcel.trackingNo, parcel.recipient].join(' ').includes(query.trim())
    );
  }, [group, parcels, query]);

  return (
    <main className="v2-page personal-parcels-page">
      <section className="v2-page-head personal-head">
        <div>
          <Typography.Text className="v2-kicker">已授权渠道包裹</Typography.Text>
          <Typography.Title level={2}>我的快递，一次看清</Typography.Title>
          <Typography.Paragraph>淘宝、京东、拼多多、抖音电商与手机号匹配记录已完成模拟同步。</Typography.Paragraph>
        </div>
        <Space>
          <Button onClick={() => navigate('/privacy')} icon={<ShopOutlined />}>管理授权来源</Button>
          <Button
            type="primary"
            icon={<ReloadOutlined />}
            onClick={async () => {
              await refetch();
              message.success('同步完成：更新 4 件，重复记录已自动合并');
            }}
          >
            立即同步
          </Button>
        </Space>
      </section>

      <section className="parcel-overview-band">
        <div><InboxOutlined /><span>全部包裹</span><strong>{parcels.length}</strong><small>5 个授权来源</small></div>
        <div><ClockCircleOutlined /><span>今天到</span><strong>{parcels.filter((item) => item.status === 'delivering').length}</strong><small>预计 18:00 前</small></div>
        <div><ShopOutlined /><span>驿站待取</span><strong>2</strong><small>最早明晚过期</small></div>
        <div className="attention"><AlertOutlined /><span>待我处理</span><strong>{parcels.filter((item) => item.status === 'exception').length}</strong><small>3 件需要尽快处理</small></div>
        <div><CheckCircleOutlined /><span>本月已完成</span><strong>28</strong><small>签收率 96.8%</small></div>
      </section>

      <section className="parcel-workspace">
        <div className="parcel-toolbar">
          <Segmented value={group} onChange={(value) => changeGroup(String(value))} options={groups} />
          <Input.Search value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索商品、单号或收件人" allowClear />
        </div>
        <div className="source-strip">
          <span><i className="source-dot taobao" />淘宝 6</span>
          <span><i className="source-dot jd" />京东 4</span>
          <span><i className="source-dot pdd" />拼多多 3</span>
          <span><i className="source-dot douyin" />抖音电商 2</span>
          <span><i className="source-dot phone" />手机号匹配 5</span>
          <small>刚刚同步 · 1 条信息可能延迟</small>
        </div>
        {isLoading ? (
          <div className="center-loading"><Spin /></div>
        ) : (
          <div className="parcel-card-grid">
            {filtered.map((parcel, index) => (
              <button className={`parcel-v2-card ${parcel.riskLevel}`} key={parcel.id} onClick={() => navigate(`/parcels/${parcel.id}`)}>
                <span className={`parcel-thumb thumb-${index % 5}`} aria-hidden="true"><InboxOutlined /></span>
                <span className="parcel-card-content">
                  <span className="parcel-title-row">
                    <strong>{parcel.itemName}</strong>
                    <ParcelStatusTag parcel={parcel} />
                  </span>
                  <span className="parcel-latest">{parcel.latestNode}</span>
                  <span className="parcel-meta">{parcel.company} · {parcel.trackingNo.slice(0, 5)}****{parcel.trackingNo.slice(-4)}</span>
                  <span className="parcel-card-foot">
                    <Tag bordered={false}>{parcel.sourcePlatform}</Tag>
                    {parcel.riskLevel !== 'normal' ? <RiskTag risk={parcel.riskLevel} /> : <small>预计今天 18:00 前更新</small>}
                  </span>
                </span>
              </button>
            ))}
            {!filtered.length ? <div className="parcel-empty">当前分组没有匹配的快递</div> : null}
          </div>
        )}
      </section>
    </main>
  );
}

export default MyParcelsPage;
