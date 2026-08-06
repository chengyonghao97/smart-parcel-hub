import { initialParcels } from '../data/parcels';
import type { ChatMessage, DashboardSummary, Parcel } from '../types';

let parcels: Parcel[] = initialParcels.map((parcel) => ({ ...parcel, events: [...parcel.events], tags: [...parcel.tags] }));

const wait = <T,>(value: T, ms = 220) => new Promise<T>((resolve) => window.setTimeout(() => resolve(value), ms));

export async function getParcels(filters?: { status?: string; query?: string; exceptionType?: string }) {
  let result = [...parcels];
  if (filters?.status && filters.status !== 'all') {
    result = result.filter((parcel) => parcel.status === filters.status);
  }
  if (filters?.exceptionType && filters.exceptionType !== 'all') {
    result = result.filter((parcel) => parcel.exceptionType === filters.exceptionType);
  }
  if (filters?.query) {
    const query = filters.query.trim();
    result = result.filter((parcel) =>
      [parcel.trackingNo, parcel.itemName, parcel.recipient, parcel.company, parcel.destination]
        .join(' ')
        .includes(query)
    );
  }
  return wait(result);
}

export async function getParcel(id: string) {
  return wait(parcels.find((parcel) => parcel.id === id) ?? null);
}

export async function getDashboardSummary(): Promise<DashboardSummary> {
  return wait({
    total: parcels.length,
    pending: parcels.filter((parcel) => parcel.status === 'pending').length,
    transit: parcels.filter((parcel) => parcel.status === 'transit').length,
    delivering: parcels.filter((parcel) => parcel.status === 'delivering').length,
    signed: parcels.filter((parcel) => parcel.status === 'signed').length,
    exception: parcels.filter((parcel) => parcel.status === 'exception').length,
    urgent: parcels.filter((parcel) => parcel.riskLevel === 'urgent' && !parcel.handled).length
  });
}

export async function getUrgentExceptions() {
  return wait(
    parcels
      .filter((parcel) =>
        !parcel.handled
        && (parcel.riskLevel === 'urgent' || parcel.exceptionType === '地址异常')
      )
      .sort((a, b) => {
        const order = ['手机号异常', '退回中', '拒收风险', '地址异常', '派送失败', '物流长时间未更新'];
        return order.indexOf(a.exceptionType) - order.indexOf(b.exceptionType);
      })
      .slice(0, 4)
  );
}

export async function queryParcel(trackingNo: string) {
  const found = parcels.find((parcel) => parcel.trackingNo === trackingNo);
  if (found) return wait(found);
  const sample = parcels[0];
  const generated = {
    ...sample,
    id: `PCL-Q-${Date.now()}`,
    trackingNo,
    company: trackingNo.toUpperCase().startsWith('SF') ? '顺丰速运' : '智能识别快递',
    itemName: '手动查询包裹',
    remark: '手动查询包裹',
    status: 'transit',
    statusText: '运输中',
    riskLevel: 'normal',
    exceptionType: '无异常',
    latestNode: '系统已识别单号，展示模拟物流轨迹'
  } as Parcel;
  parcels = [generated, ...parcels];
  return wait(generated);
}

export async function updateParcel(id: string, values: Partial<Pick<Parcel, 'remark' | 'tags' | 'recipient' | 'phoneMasked' | 'destination'>>) {
  parcels = parcels.map((parcel) => (parcel.id === id ? { ...parcel, ...values } : parcel));
  return wait(parcels.find((parcel) => parcel.id === id));
}

export async function syncRecipientInfo(id: string, values: { phone?: string; destination?: string }) {
  const current = parcels.find((parcel) => parcel.id === id);
  if (!current) return wait(undefined);

  const phoneMasked = values.phone
    ? `${values.phone.slice(0, 3)}****${values.phone.slice(-4)}`
    : current.phoneMasked;
  const destination = values.destination?.trim() || current.destination;
  const syncedPhone = Boolean(values.phone);
  const latestNode = syncedPhone
    ? `新手机号已同步至${current.company}末端网点，等待配送人员确认再次派送`
    : `新收货地址已提交至${current.company}末端网点，等待配送人员确认改派`;

  parcels = parcels.map((parcel) => parcel.id === id ? {
    ...parcel,
    phoneMasked,
    destination,
    latestNode,
    latestUpdatedAt: '2026-07-05 10:02',
    handled: true,
    riskLevel: 'watch',
    tags: [...new Set([...parcel.tags, '信息已同步'])]
  } : parcel);
  return wait(parcels.find((parcel) => parcel.id === id));
}

export async function markHandled(id: string) {
  parcels = parcels.map((parcel) => (parcel.id === id ? { ...parcel, handled: true, riskLevel: 'watch' } : parcel));
  return wait(parcels.find((parcel) => parcel.id === id));
}

export async function draftTicket(id: string) {
  const parcel = parcels.find((item) => item.id === id);
  return wait(parcel?.ai.ticketDraft ?? '暂无工单草稿。');
}

export async function chatWithAssistant(question: string, currentParcelId?: string, history: ChatMessage[] = []) {
  const parcel = parcels.find((item) => item.id === currentParcelId) ?? parcels.find((item) => item.status === 'exception');
  const previousUserQuestions = history.filter((item) => item.role === 'user').length;
  const prefix = previousUserQuestions > 0 ? '继续结合上一轮问题来看，' : '';
  const answer = parcel
    ? `${prefix}${parcel.itemName} 当前状态为「${parcel.statusText}」，最新节点是「${parcel.latestNode}」。${parcel.ai.suggestion}`
    : '请先选择一个快递，或输入需要查询的快递单号。';
  return wait(answer, 320);
}
