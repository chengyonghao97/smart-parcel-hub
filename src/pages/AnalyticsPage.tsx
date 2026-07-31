import { Card, Col, Row } from 'antd';
import { useQuery } from '@tanstack/react-query';
import { getParcels } from '../api/mockApi';

function AnalyticsPage() {
  const { data: parcels = [] } = useQuery({ queryKey: ['parcels', 'analytics'], queryFn: () => getParcels() });
  const statusCount = ['待揽收', '运输中', '派送中', '已签收', '异常'].map((status) => ({
    status,
    count: parcels.filter((parcel) => parcel.statusText === status).length
  }));
  const exceptionCount = ['物流长时间未更新', '手机号异常', '地址异常', '派送失败', '拒收风险', '退回中'].map(
    (type) => ({
      type,
      count: parcels.filter((parcel) => parcel.exceptionType === type).length
    })
  );

  return (
    <Row gutter={[16, 16]}>
      <Col span={12}>
        <Card className="content-card" title="包裹状态分布">
          <div className="bar-list">
            {statusCount.map((item) => (
              <div className="bar-row" key={item.status}>
                <span>{item.status}</span>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${Math.max(item.count * 12, 8)}%` }} />
                </div>
                <strong>{item.count}</strong>
              </div>
            ))}
          </div>
        </Card>
      </Col>
      <Col span={12}>
        <Card className="content-card" title="异常类型分布">
          <div className="bar-list">
            {exceptionCount.map((item) => (
              <div className="bar-row" key={item.type}>
                <span>{item.type}</span>
                <div className="bar-track danger">
                  <div className="bar-fill danger" style={{ width: `${Math.max(item.count * 14, 8)}%` }} />
                </div>
                <strong>{item.count}</strong>
              </div>
            ))}
          </div>
        </Card>
      </Col>
    </Row>
  );
}

export default AnalyticsPage;
