import { Card, Input, Select, Space } from 'antd';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { getParcels } from '../api/mockApi';
import { ParcelTable } from '../components/ParcelTable';

function ParcelsPage() {
  const [params, setParams] = useSearchParams();
  const status = params.get('status') ?? 'all';
  const exceptionType = params.get('exceptionType') ?? 'all';
  const query = params.get('query') ?? '';
  const { data = [], isLoading } = useQuery({
    queryKey: ['parcels', status, exceptionType, query],
    queryFn: () => getParcels({ status, exceptionType, query })
  });

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (!value || value === 'all') next.delete(key);
    else next.set(key, value);
    setParams(next);
  };

  return (
    <Card
      className="content-card"
      title="快递管理"
      extra={
        <Space>
          <Input.Search
            placeholder="搜索单号、商品、收件人"
            allowClear
            defaultValue={query}
            onSearch={(value) => update('query', value)}
            style={{ width: 260 }}
          />
          <Select
            value={status}
            onChange={(value) => update('status', value)}
            style={{ width: 140 }}
            options={[
              { value: 'all', label: '全部状态' },
              { value: 'pending', label: '待揽收' },
              { value: 'transit', label: '运输中' },
              { value: 'delivering', label: '派送中' },
              { value: 'signed', label: '已签收' },
              { value: 'exception', label: '异常' }
            ]}
          />
          <Select
            value={exceptionType}
            onChange={(value) => update('exceptionType', value)}
            style={{ width: 160 }}
            options={[
              { value: 'all', label: '全部异常' },
              { value: '物流长时间未更新', label: '物流未更新' },
              { value: '手机号异常', label: '手机号异常' },
              { value: '地址异常', label: '地址异常' },
              { value: '派送失败', label: '派送失败' },
              { value: '拒收风险', label: '拒收风险' },
              { value: '退回中', label: '退回中' }
            ]}
          />
        </Space>
      }
    >
      <ParcelTable parcels={data} loading={isLoading} />
    </Card>
  );
}

export default ParcelsPage;
