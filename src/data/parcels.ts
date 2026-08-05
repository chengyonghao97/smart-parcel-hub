import type { AIAnalysis, ExceptionType, LogisticsEvent, Parcel, ParcelStatus, RiskLevel } from '../types';

const statusTextMap: Record<ParcelStatus, string> = {
  pending: '待揽收',
  transit: '运输中',
  delivering: '派送中',
  signed: '已签收',
  exception: '异常'
};

function events(parcelId: string, latest: string, middle: string, first: string): LogisticsEvent[] {
  return [
    {
      id: `${parcelId}-E3`,
      parcelId,
      time: '2026-07-05 09:35',
      location: '本地配送站',
      description: latest,
      eventType: latest.includes('失败') ? 'delivery_failed' : 'updated'
    },
    {
      id: `${parcelId}-E2`,
      parcelId,
      time: '2026-07-04 18:20',
      location: '区域中转场',
      description: middle,
      eventType: 'transfer'
    },
    {
      id: `${parcelId}-E1`,
      parcelId,
      time: '2026-07-03 11:10',
      location: '始发网点',
      description: first,
      eventType: 'picked'
    }
  ];
}

function ai(parcelId: string, type: ExceptionType, risk: RiskLevel, latestNode: string): AIAnalysis {
  const base = {
    parcelId,
    riskLevel: risk,
    summary: '该包裹当前物流状态正常，可继续关注后续更新。',
    reason: '物流节点仍在正常推进中。',
    suggestion: '无需额外处理，等待下一次物流更新即可。',
    customerReply: '您好，您的快递当前正在正常运输中，我们会持续关注后续物流变化。',
    ticketDraft: '暂无需生成工单。'
  };

  const map: Partial<Record<ExceptionType, Omit<AIAnalysis, 'parcelId' | 'riskLevel'>>> = {
    物流长时间未更新: {
      summary: '该包裹超过 48 小时没有新的物流节点。',
      reason: '可能滞留在中转场、车辆排班延迟或节点未及时回传。',
      suggestion: '建议联系快递公司发起催查，并提醒用户保留订单和物流截图。',
      customerReply: '您好，您的快递物流较长时间未更新，我们建议先发起快递催查，同时继续关注下一次节点变化。',
      ticketDraft: `请核查运单 ${parcelId} 长时间未更新的原因，并反馈当前所在网点和预计送达时间。`
    },
    手机号异常: {
      summary: '该包裹可能因手机号异常导致末端配送失败。',
      reason: latestNode,
      suggestion: '建议用户核对手机号，并同步联系快递员或网点更新联系方式。',
      customerReply: '您好，快递员可能无法通过当前手机号联系到您，请核对手机号并尽快联系配送网点。',
      ticketDraft: `请协助更新运单 ${parcelId} 的收件人联系方式，并安排再次派送。`
    },
    地址异常: {
      summary: '该包裹可能因地址不完整或地址错误导致无法派送。',
      reason: latestNode,
      suggestion: '建议补充街道、门牌号、收件备注，并联系网点改派。',
      customerReply: '您好，您的收货地址可能不够完整，请补充详细门牌信息后联系快递网点处理。',
      ticketDraft: `请核实运单 ${parcelId} 的收货地址异常原因，并协助改派。`
    },
    派送失败: {
      summary: '该包裹出现派送失败，需要尽快处理以避免退回。',
      reason: latestNode,
      suggestion: '建议预约再次派送、到驿站自取，或联系商家协助处理。',
      customerReply: '您好，您的快递本次派送失败，建议尽快联系快递员预约再次派送或到驿站自取。',
      ticketDraft: `请协助查询运单 ${parcelId} 派送失败原因，并安排再次派送。`
    },
    拒收风险: {
      summary: '该包裹存在拒收或退回风险，可能引发退款和售后纠纷。',
      reason: latestNode,
      suggestion: '建议先确认是否为用户主动拒收，再跟踪退回物流并记录沟通证据。',
      customerReply: '您好，我们看到该快递存在拒收风险。请确认是否仍需要该包裹，以便我们协助改派、退回或售后处理。',
      ticketDraft: `请核实运单 ${parcelId} 的拒收原因、退回状态和责任归属，并保留物流证明。`
    },
    退回中: {
      summary: '该包裹已进入退回链路，需要持续跟踪退回签收。',
      reason: latestNode,
      suggestion: '建议建立退回跟踪任务，确认退回地址和最终签收状态。',
      customerReply: '您好，该快递已进入退回流程，我们会继续跟踪退回状态并同步后续处理方案。',
      ticketDraft: `请跟踪运单 ${parcelId} 的退回路径，并在退回签收后同步处理结果。`
    }
  };

  return { ...base, ...(map[type] ?? {}) };
}

function makeParcel(
  index: number,
  patch: {
    company: string;
    platform: string;
    item: string;
    recipient: string;
    destination: string;
    status: ParcelStatus;
    risk: RiskLevel;
    exception: ExceptionType;
    latest: string;
    tags?: string[];
    handled?: boolean;
  }
): Parcel {
  const id = `PCL-${String(10000 + index)}`;
  const trackingNo = `${patch.company.slice(0, 2).toUpperCase()}${String(823456000 + index)}CN`;
  const parcelEvents = events(id, patch.latest, '快件到达区域中转场，等待下一站分拨', '快件已由商家交付快递公司');
  return {
    id,
    trackingNo,
    company: patch.company,
    sourcePlatform: patch.platform,
    sourcePlatformVerified: false,
    itemName: patch.item,
    recipient: patch.recipient,
    phoneMasked: `138****${String(2400 + index).slice(-4)}`,
    destination: patch.destination,
    status: patch.status,
    statusText: statusTextMap[patch.status],
    latestNode: patch.latest,
    latestUpdatedAt: parcelEvents[0].time,
    estimatedDeliveryAt: '2026-07-05 18:00',
    riskLevel: patch.risk,
    exceptionType: patch.exception,
    handled: patch.handled ?? false,
    tags: patch.tags ?? [],
    remark: patch.item,
    events: parcelEvents,
    ai: ai(id, patch.exception, patch.risk, patch.latest)
  };
}

export const initialParcels: Parcel[] = [
  makeParcel(1, { company: '顺丰速运', platform: '淘宝', item: '蓝牙耳机', recipient: '小程', destination: '上海市浦东新区', status: 'exception', risk: 'urgent', exception: '手机号异常', latest: '派送失败，收件人电话无法接通', tags: ['紧急', '需联系'] }),
  makeParcel(2, { company: '中通快递', platform: '京东', item: '空气炸锅', recipient: '陈女士', destination: '杭州市西湖区', status: 'exception', risk: 'urgent', exception: '拒收风险', latest: '收件人已向快递员表示拒收，网点等待退回指令', tags: ['拒收', '售后'] }),
  makeParcel(3, { company: '圆通速递', platform: '拼多多', item: '生鲜水果礼盒', recipient: '林先生', destination: '广州市天河区', status: 'exception', risk: 'urgent', exception: '退回中', latest: '快件已退回，正在返回发件网点', tags: ['生鲜', '损耗风险'] }),
  makeParcel(4, { company: '韵达快递', platform: '抖音商城', item: '运动鞋', recipient: '赵同学', destination: '成都市锦江区', status: 'exception', risk: 'watch', exception: '地址异常', latest: '收货地址不详，末端网点暂无法派送', tags: ['地址待补充'] }),
  makeParcel(5, { company: '京东物流', platform: '京东', item: '显示器支架', recipient: '王先生', destination: '北京市朝阳区', status: 'exception', risk: 'watch', exception: '物流长时间未更新', latest: '快件到达北京转运中心后超过 48 小时未更新', tags: ['催查'] }),
  makeParcel(6, { company: '申通快递', platform: '淘宝', item: '护肤套装', recipient: '刘女士', destination: '南京市鼓楼区', status: 'exception', risk: 'watch', exception: '派送失败', latest: '派送时客户不在，快件暂存驿站', tags: ['待自取'] }),
  makeParcel(7, { company: '顺丰速运', platform: '小红书店铺', item: '相机包', recipient: '周女士', destination: '深圳市南山区', status: 'delivering', risk: 'normal', exception: '无异常', latest: '快件正在派送中，请保持电话畅通' }),
  makeParcel(8, { company: '京东物流', platform: '京东', item: '咖啡豆', recipient: '吴先生', destination: '苏州市工业园区', status: 'transit', risk: 'normal', exception: '无异常', latest: '快件离开华东分拨中心' }),
  makeParcel(9, { company: '中通快递', platform: '淘宝', item: '儿童书籍', recipient: '郑女士', destination: '天津市和平区', status: 'signed', risk: 'normal', exception: '无异常', latest: '快件已签收，签收人为本人' }),
  makeParcel(10, { company: '圆通速递', platform: '拼多多', item: '厨房置物架', recipient: '孙先生', destination: '武汉市武昌区', status: 'pending', risk: 'normal', exception: '无异常', latest: '商家已通知快递公司揽收' }),
  makeParcel(11, { company: '韵达快递', platform: '淘宝', item: '瑜伽垫', recipient: '胡女士', destination: '长沙市岳麓区', status: 'transit', risk: 'normal', exception: '无异常', latest: '快件正在发往长沙分拨中心' }),
  makeParcel(12, { company: '申通快递', platform: '抖音商城', item: '智能台灯', recipient: '马先生', destination: '西安市雁塔区', status: 'delivering', risk: 'normal', exception: '无异常', latest: '快件已到达西安末端网点，准备派送' })
];
