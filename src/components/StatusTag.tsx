import { Tag } from 'antd';
import type { Parcel, RiskLevel } from '../types';

const riskColor: Record<RiskLevel, string> = {
  normal: 'green',
  watch: 'orange',
  urgent: 'red'
};

const riskText: Record<RiskLevel, string> = {
  normal: '正常',
  watch: '关注',
  urgent: '紧急'
};

export function RiskTag({ risk }: { risk: RiskLevel }) {
  return <Tag color={riskColor[risk]}>{riskText[risk]}</Tag>;
}

export function ParcelStatusTag({ parcel }: { parcel: Parcel }) {
  const color = parcel.status === 'exception' ? 'red' : parcel.status === 'signed' ? 'green' : 'blue';
  return <Tag color={color}>{parcel.statusText}</Tag>;
}
