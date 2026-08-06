import { ArrowLeftOutlined } from '@ant-design/icons';
import { Button, Card, Descriptions, Input, Space, Spin, message } from 'antd';
import { useMutation } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { queryParcel } from '../api/mockApi';
import { ParcelStatusTag, RiskTag } from '../components/StatusTag';

function QueryPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const trackingNo = searchParams.get('trackingNo')?.trim() ?? '';
  const mutation = useMutation({ mutationFn: queryParcel });
  const { mutate } = mutation;

  useEffect(() => {
    if (!trackingNo) {
      navigate('/dashboard?focus=query', { replace: true });
      return;
    }
    mutate(trackingNo);
  }, [trackingNo, mutate, navigate]);

  const queryAnotherParcel = (value: string) => {
    const nextTrackingNo = value.trim();
    if (!nextTrackingNo) {
      message.warning('请输入快递单号');
      return;
    }
    navigate(`/query?trackingNo=${encodeURIComponent(nextTrackingNo)}`, { replace: true });
  };

  if (!trackingNo) return null;

  return (
    <Card
      className="content-card query-result-card"
      title="物流查询结果"
      extra={
        <Button type="link" icon={<ArrowLeftOutlined />} onClick={() => navigate('/dashboard?focus=query')}>
          返回首页查询
        </Button>
      }
    >
      <Space direction="vertical" size={18} className="page-stack">
        <Input.Search
          className="query-result-search"
          size="large"
          defaultValue={trackingNo}
          placeholder="输入其他快递单号"
          enterButton="重新查询"
          onSearch={queryAnotherParcel}
        />

        {mutation.isPending ? (
          <div className="center-loading"><Spin /><span>正在查询模拟物流轨迹</span></div>
        ) : mutation.data ? (
          <Space direction="vertical" size={16} className="page-stack">
            <Descriptions bordered column={2}>
              <Descriptions.Item label="快递单号">{mutation.data.trackingNo}</Descriptions.Item>
              <Descriptions.Item label="快递公司">{mutation.data.company}</Descriptions.Item>
              <Descriptions.Item label="当前状态">
                <ParcelStatusTag parcel={mutation.data} />
              </Descriptions.Item>
              <Descriptions.Item label="风险等级">
                <RiskTag risk={mutation.data.riskLevel} />
              </Descriptions.Item>
              <Descriptions.Item label="最新节点" span={2}>
                {mutation.data.latestNode}
              </Descriptions.Item>
            </Descriptions>
            <Button type="primary" onClick={() => navigate(`/parcels/${mutation.data!.id}`)}>
              查看完整物流详情
            </Button>
          </Space>
        ) : null}
      </Space>
    </Card>
  );
}

export default QueryPage;
