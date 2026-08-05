import { Card, message } from 'antd';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { getParcels, markHandled } from '../api/mockApi';
import { ParcelTable } from '../components/ParcelTable';
import { RecipientInfoSyncModal } from '../components/RecipientInfoSyncModal';
import type { Parcel } from '../types';

function ExceptionsPage() {
  const [resolvingParcel, setResolvingParcel] = useState<Parcel>();
  const queryClient = useQueryClient();
  const { data = [], isLoading } = useQuery({
    queryKey: ['parcels', 'exceptions'],
    queryFn: () => getParcels({ status: 'exception' })
  });
  const mutation = useMutation({
    mutationFn: markHandled,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['parcels'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      queryClient.invalidateQueries({ queryKey: ['urgent-exceptions'] });
      message.success('异常已标记处理');
    }
  });

  return (
    <Card
      className="content-card"
      title="异常处理"
      extra="手机号和地址异常可直接修改同步，其他异常按风险建议处理"
    >
      <ParcelTable
        parcels={[...data].sort((a, b) => (a.riskLevel === 'urgent' ? -1 : 1) - (b.riskLevel === 'urgent' ? -1 : 1))}
        loading={isLoading}
        onHandle={(id) => mutation.mutate(id)}
        onResolve={setResolvingParcel}
      />
      <RecipientInfoSyncModal
        parcel={resolvingParcel}
        open={Boolean(resolvingParcel)}
        onCancel={() => setResolvingParcel(undefined)}
      />
    </Card>
  );
}

export default ExceptionsPage;
