export type ParcelStatus = 'pending' | 'transit' | 'delivering' | 'signed' | 'exception';
export type RiskLevel = 'normal' | 'watch' | 'urgent';
export type ExceptionType =
  | '物流长时间未更新'
  | '手机号异常'
  | '地址异常'
  | '派送失败'
  | '拒收风险'
  | '退回中'
  | '无异常';

export interface LogisticsEvent {
  id: string;
  parcelId: string;
  time: string;
  location: string;
  description: string;
  eventType: string;
}

export interface AIAnalysis {
  parcelId: string;
  summary: string;
  riskLevel: RiskLevel;
  reason: string;
  suggestion: string;
  customerReply: string;
  ticketDraft: string;
}

export interface Parcel {
  id: string;
  trackingNo: string;
  company: string;
  sourcePlatform: string;
  sourcePlatformVerified: boolean;
  itemName: string;
  recipient: string;
  phoneMasked: string;
  destination: string;
  status: ParcelStatus;
  statusText: string;
  latestNode: string;
  latestUpdatedAt: string;
  estimatedDeliveryAt: string;
  riskLevel: RiskLevel;
  exceptionType: ExceptionType;
  handled: boolean;
  tags: string[];
  remark: string;
  events: LogisticsEvent[];
  ai: AIAnalysis;
}

export interface DashboardSummary {
  total: number;
  pending: number;
  transit: number;
  delivering: number;
  signed: number;
  exception: number;
  urgent: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  parcelId?: string;
}
