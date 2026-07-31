import { Card, message } from 'antd';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getParcels, markHandled } from '../api/mockApi';
import { ParcelTable } from '../components/ParcelTable';

function ExceptionsPage() {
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
    <Card className="content-card" title="异常处理" extra="按紧急程度优先处理拒收、退回、派送失败类异常">
      <ParcelTable
        parcels={[...data].sort((a, b) => (a.riskLevel === 'urgent' ? -1 : 1) - (b.riskLevel === 'urgent' ? -1 : 1))}
        loading={isLoading}
        onHandle={(id) => mutation.mutate(id)}
      />
    </Card>
  );
}

export default ExceptionsPage;
