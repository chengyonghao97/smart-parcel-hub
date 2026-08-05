export type MerchantOrderStatus = '待确认' | '待取件' | '已揽收' | '运输中' | '已签收' | '异常';
export type MerchantRiskLevel = '一般' | '关注' | '紧急';

export interface MerchantOrder {
  id: string;
  trackingNo: string;
  carrier: string;
  transportType: '快递' | '大件' | '零担' | '整车';
  serviceType: string;
  receiver: string;
  phoneMasked: string;
  destination: string;
  goods: string;
  quantity: string;
  amount: string;
  status: MerchantOrderStatus;
  latestNode: string;
  latestUpdatedAt: string;
  exceptionType?: string;
  riskLevel?: MerchantRiskLevel;
  impact?: string;
  suggestion?: string;
  contactTarget?: string;
  handled?: boolean;
}

export const merchantOrders: MerchantOrder[] = [
  {
    id: 'YF2607130086',
    trackingNo: 'ZT908621735CN',
    carrier: '中通快递',
    transportType: '快递',
    serviceType: '标准快递',
    receiver: '陈女士',
    phoneMasked: '136****4821',
    destination: '浙江省杭州市余杭区',
    goods: '夏季女装',
    quantity: '1 件',
    amount: '¥ 5.20',
    status: '待取件',
    latestNode: '快递员已接单，预计 10:30 上门',
    latestUpdatedAt: '今天 09:42'
  },
  {
    id: 'YF2607130091',
    trackingNo: 'SF147203985CN',
    carrier: '顺丰速运',
    transportType: '快递',
    serviceType: '顺丰标快',
    receiver: '王先生',
    phoneMasked: '189****0736',
    destination: '北京市朝阳区',
    goods: '蓝牙键盘',
    quantity: '1 件',
    amount: '¥ 13.60',
    status: '已揽收',
    latestNode: '快件已进入杭州转运中心',
    latestUpdatedAt: '今天 09:18'
  },
  {
    id: 'YF2607130102',
    trackingNo: 'DB692104733CN',
    carrier: '德邦快递',
    transportType: '大件',
    serviceType: '大件快递 3.60',
    receiver: '刘女士',
    phoneMasked: '158****6142',
    destination: '四川省成都市武侯区',
    goods: '组合边柜',
    quantity: '3 件',
    amount: '¥ 146.00',
    status: '运输中',
    latestNode: '车辆已从杭州分拨中心发出',
    latestUpdatedAt: '昨天 17:42'
  },
  {
    id: 'YF2607130118',
    trackingNo: 'LTL2607130118',
    carrier: '安能物流',
    transportType: '零担',
    serviceType: '定时达',
    receiver: '良渚物流园 3 号库',
    phoneMasked: '177****9031',
    destination: '江苏省苏州市吴中区',
    goods: '门店展示架',
    quantity: '18 箱',
    amount: '¥ 944.00',
    status: '待确认',
    latestNode: '等待商家确认车型与装载要求',
    latestUpdatedAt: '今天 08:56'
  },
  {
    id: 'YF2607130121',
    trackingNo: 'JDVA018629314',
    carrier: '京东物流',
    transportType: '快递',
    serviceType: '特惠送',
    receiver: '周女士',
    phoneMasked: '137****2058',
    destination: '广东省深圳市南山区',
    goods: '美妆套装',
    quantity: '2 件',
    amount: '¥ 8.80',
    status: '异常',
    latestNode: '派送网点反馈门牌号不完整，暂无法派送',
    latestUpdatedAt: '今天 09:35',
    exceptionType: '收件地址不完整',
    riskLevel: '紧急',
    impact: '今日无法完成派送，可能引发退款或平台时效考核。',
    suggestion: '在 12:00 前向买家核实门牌号，并同步承运网点更新地址。',
    contactTarget: '先联系买家，信息确认后联系京东配送网点',
    handled: false
  },
  {
    id: 'YF2607130127',
    trackingNo: 'YT738105629CN',
    carrier: '圆通速递',
    transportType: '快递',
    serviceType: '标准快递',
    receiver: '赵先生',
    phoneMasked: '135****7749',
    destination: '广东省广州市天河区',
    goods: '运动水杯',
    quantity: '4 件',
    amount: '¥ 11.60',
    status: '异常',
    latestNode: '华南分拨中心受天气影响，班次顺延',
    latestUpdatedAt: '今天 09:21',
    exceptionType: '干线运输延误',
    riskLevel: '关注',
    impact: '预计晚到 1 天，可能影响店铺物流体验分。',
    suggestion: '主动向买家发送延误说明，并观察今晚班次是否恢复。',
    contactTarget: '圆通商家客服',
    handled: false
  },
  {
    id: 'YF2607130133',
    trackingNo: 'STO630985214CN',
    carrier: '申通快递',
    transportType: '快递',
    serviceType: '标准快递',
    receiver: '孙女士',
    phoneMasked: '186****3304',
    destination: '福建省厦门市思明区',
    goods: '护肤礼盒',
    quantity: '1 件',
    amount: '¥ 6.30',
    status: '异常',
    latestNode: '快递员三次拨打收件电话均未接通',
    latestUpdatedAt: '今天 09:06',
    exceptionType: '收件电话无法接通',
    riskLevel: '紧急',
    impact: '超过网点保管期后可能退回，产生逆向运费。',
    suggestion: '通过订单消息联系买家确认备用电话，并在今日内反馈网点。',
    contactTarget: '先联系买家，再联系申通末端网点',
    handled: false
  },
  {
    id: 'YF2607130140',
    trackingNo: 'ZTO852730194CN',
    carrier: '中通快递',
    transportType: '快递',
    serviceType: '标准快递',
    receiver: '何先生',
    phoneMasked: '188****5190',
    destination: '广东省佛山市顺德区',
    goods: '男士衬衫',
    quantity: '2 件',
    amount: '¥ 7.20',
    status: '异常',
    latestNode: '华南线路货量积压，快件仍在中转场等待分拨',
    latestUpdatedAt: '今天 08:47',
    exceptionType: '中转场积压',
    riskLevel: '关注',
    impact: '预计晚到 1 天，可能触发买家催物流。',
    suggestion: '批量发送物流说明；超过 24 小时未更新再发起催件。',
    contactTarget: '中通商家客服',
    handled: true
  },
  {
    id: 'YF2607130148',
    trackingNo: 'SF159027346CN',
    carrier: '顺丰速运',
    transportType: '快递',
    serviceType: '顺丰标快',
    receiver: '郭女士',
    phoneMasked: '159****8824',
    destination: '上海市浦东新区',
    goods: '相机镜头',
    quantity: '1 件',
    amount: '¥ 23.00',
    status: '异常',
    latestNode: '外包装受压，网点已暂停派送并等待核验',
    latestUpdatedAt: '今天 08:15',
    exceptionType: '疑似货损',
    riskLevel: '紧急',
    impact: '高价值货物存在理赔风险，不应直接继续派送。',
    suggestion: '立即要求网点留存外包装影像，核对发货留证录像并发起查验。',
    contactTarget: '顺丰理赔专席与平台售后负责人',
    handled: false
  },
  {
    id: 'YF2607130156',
    trackingNo: 'FTL2607130156',
    carrier: '跨越速运',
    transportType: '整车',
    serviceType: '4.2 米厢式货车',
    receiver: '宁波华展仓储中心',
    phoneMasked: '180****1169',
    destination: '浙江省宁波市北仑区',
    goods: '电商活动物料',
    quantity: '6 托',
    amount: '¥ 1,860.00',
    status: '异常',
    latestNode: '原预约车辆临时故障，承运方正在调度替代车辆',
    latestUpdatedAt: '今天 07:58',
    exceptionType: '预约车辆异常',
    riskLevel: '紧急',
    impact: '可能错过仓库预约入场时段并产生等仓费用。',
    suggestion: '要求承运方 30 分钟内确认替代车牌，同时联系仓库保留入场时段。',
    contactTarget: '跨越调度专员与收货仓预约岗',
    handled: false
  },
  {
    id: 'YF2607130164',
    trackingNo: 'YUNDA760315298CN',
    carrier: '韵达快递',
    transportType: '快递',
    serviceType: '标准快递',
    receiver: '蒋先生',
    phoneMasked: '133****4027',
    destination: '湖北省武汉市洪山区',
    goods: '儿童绘本',
    quantity: '6 册',
    amount: '¥ 6.80',
    status: '异常',
    latestNode: '揽收后超过 36 小时无新的物流轨迹',
    latestUpdatedAt: '昨天 20:30',
    exceptionType: '物流长时间未更新',
    riskLevel: '关注',
    impact: '存在漏扫或滞留可能，继续不更新将影响发货时效。',
    suggestion: '向承运商发起催查，4 小时内无反馈则升级工单。',
    contactTarget: '韵达始发网点',
    handled: false
  },
  {
    id: 'YF2607130172',
    trackingNo: 'DB692104988CN',
    carrier: '德邦快递',
    transportType: '大件',
    serviceType: '大件快递 3.60',
    receiver: '唐女士',
    phoneMasked: '181****6250',
    destination: '重庆市渝北区',
    goods: '折叠餐桌',
    quantity: '2 件',
    amount: '¥ 96.00',
    status: '异常',
    latestNode: '收件人表示暂不接收，网点等待商家指令',
    latestUpdatedAt: '昨天 18:12',
    exceptionType: '拒收待确认',
    riskLevel: '紧急',
    impact: '若直接退回将产生大件逆向运费，并可能形成交易纠纷。',
    suggestion: '先联系买家确认拒收原因，再决定二次派送、改址或退回。',
    contactTarget: '先联系买家和店铺售后，再回复德邦网点',
    handled: false
  }
];

export const merchantExceptionOrders = merchantOrders.filter((order) => Boolean(order.exceptionType));
