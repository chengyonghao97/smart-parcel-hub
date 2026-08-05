import { Button, Space, Table, Typography } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useNavigate } from 'react-router-dom';
import type { Parcel } from '../types';
import { ParcelStatusTag, RiskTag } from './StatusTag';

interface ParcelTableProps {
  parcels: Parcel[];
  loading?: boolean;
  onHandle?: (id: string) => void;
  onResolve?: (parcel: Parcel) => void;
  compact?: boolean;
  detailPathBase?: string;
}

export function ParcelTable({ parcels, loading, onHandle, onResolve, compact, detailPathBase = '/parcels' }: ParcelTableProps) {
  const navigate = useNavigate();
  const columns: ColumnsType<Parcel> = [
    {
      title: '快递信息',
      dataIndex: 'trackingNo',
      width: 220,
      render: (_, record) => (
        <Space direction="vertical" size={2}>
          <Typography.Text strong>{record.itemName}</Typography.Text>
          <Typography.Text type="secondary">{record.trackingNo}</Typography.Text>
        </Space>
      )
    },
    { title: '快递公司', dataIndex: 'company', width: 120 },
    {
      title: '状态',
      width: 110,
      render: (_, record) => <ParcelStatusTag parcel={record} />
    },
    {
      title: '风险',
      width: 100,
      render: (_, record) => <RiskTag risk={record.riskLevel} />
    },
    { title: '异常类型', dataIndex: 'exceptionType', width: 140 },
    {
      title: '最新节点',
      dataIndex: 'latestNode',
      ellipsis: true
    },
    ...(!compact
      ? [
          {
            title: '更新时间',
            dataIndex: 'latestUpdatedAt',
            width: 160
          }
        ]
      : []),
    {
      title: '操作',
      width: compact ? 96 : 180,
      fixed: compact ? undefined : 'right',
      render: (_, record) => (
        <Space wrap>
          <Button type="link" onClick={() => navigate(`${detailPathBase}/${record.id}`)}>
            详情
          </Button>
          {onResolve && !record.handled && ['手机号异常', '地址异常'].includes(record.exceptionType) ? (
            <Button type="link" onClick={() => onResolve(record)}>
              {record.exceptionType === '手机号异常' ? '同步手机号' : '修改地址'}
            </Button>
          ) : null}
          {onHandle && !record.handled ? (
            <Button type="link" onClick={() => onHandle(record.id)}>
              标记处理
            </Button>
          ) : null}
        </Space>
      )
    }
  ];

  return (
    <Table
      rowKey="id"
      loading={loading}
      columns={columns}
      dataSource={parcels}
      pagination={compact ? false : { pageSize: 8 }}
      scroll={{ x: compact ? 760 : 1120 }}
    />
  );
}
