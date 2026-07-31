import { Button, Card, Descriptions, Empty, Input, Space, message } from 'antd';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { queryParcel } from '../api/mockApi';
import { ParcelStatusTag, RiskTag } from '../components/StatusTag';

function QueryPage() {
  const navigate = useNavigate();
  const mutation = useMutation({ mutationFn: queryParcel });

  return (
    <Space direction="vertical" size={16} className="page-stack">
      <Card className="content-card" title="快递查询">
        <Input.Search
          size="large"
          placeholder="输入快递单号，例如 SF123456789CN"
          enterButton="查询"
          onSearch={(value) => {
            if (!value.trim()) {
              message.warning('请输入快递单号');
              return;
            }
            mutation.mutate(value.trim());
          }}
        />
      </Card>
      <Card className="content-card" title="查询结果">
        {mutation.data ? (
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
              查看详情
            </Button>
          </Space>
        ) : (
          <Empty description="请输入单号后查看模拟物流结果" />
        )}
      </Card>
    </Space>
  );
}

export default QueryPage;
