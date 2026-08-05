import { Badge, Button, Card, Col, List, Row, Space, Statistic, Typography } from 'antd';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { getParcels } from '../api/mockApi';
import { ParcelTable } from '../components/ParcelTable';

function ReceivePage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const pickupSectionRef = useRef<HTMLDivElement>(null);
  const focusPickup = searchParams.get('view') === 'pickup';
  const { data: parcels = [], isLoading } = useQuery({ queryKey: ['parcels', 'receive'], queryFn: () => getParcels() });
  const delivering = parcels.filter((parcel) => parcel.status === 'delivering');
  const toPickup = parcels.filter((parcel) => parcel.latestNode.includes('驿站') || parcel.status === 'delivering');
  const signed = parcels.filter((parcel) => parcel.status === 'signed');

  useEffect(() => {
    if (focusPickup) {
      pickupSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [focusPickup]);

  return (
    <Space direction="vertical" size={20} className="page-stack">
      <section className="service-hero receive-hero">
        <div>
          <Typography.Text className="section-kicker">收快递</Typography.Text>
          <Typography.Title level={2}>到哪了、去哪取、有没有异常，一眼看清</Typography.Title>
          <Typography.Paragraph>
            聚合待收包裹、驿站待取、今日派送和签收记录，优先提示可能影响收件的异常。
          </Typography.Paragraph>
        </div>
        <Button size="large" type="primary" onClick={() => navigate('/dashboard?focus=query')}>
          手动查快递
        </Button>
      </section>
      <Row gutter={[16, 16]}>
        <Col span={8}>
          <Card className="metric-card">
            <Statistic title="今日派送" value={delivering.length} />
          </Card>
        </Col>
        <Col span={8}>
          <Card className="metric-card urgent">
            <Statistic title="驿站待取" value={toPickup.length} />
          </Card>
        </Col>
        <Col span={8}>
          <Card className="metric-card signed">
            <Statistic title="已签收" value={signed.length} />
          </Card>
        </Col>
      </Row>
      <Row gutter={[16, 16]}>
        <Col span={16}>
          <Card className="content-card" title="待收包裹">
            <ParcelTable parcels={parcels.filter((parcel) => parcel.status !== 'signed')} loading={isLoading} compact />
          </Card>
        </Col>
        <Col span={8}>
          <div ref={pickupSectionRef} className={`route-focus-anchor${focusPickup ? ' active' : ''}`}>
            <Card
              className="content-card"
              title="取件提醒"
              extra={focusPickup ? <span className="route-focus-label">当前查看</span> : null}
            >
              <List
                dataSource={toPickup.slice(0, 5)}
                renderItem={(parcel, index) => (
                  <List.Item>
                    <List.Item.Meta
                      title={
                        <Space>
                          <Badge color={index === 0 ? '#f04438' : '#1463ff'} />
                          {parcel.itemName}
                        </Space>
                      }
                      description={`${parcel.company} | ${parcel.latestNode}`}
                    />
                  </List.Item>
                )}
              />
            </Card>
          </div>
        </Col>
      </Row>
    </Space>
  );
}

export default ReceivePage;
