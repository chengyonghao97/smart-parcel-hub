import {
  CheckCircleOutlined,
  EyeOutlined,
  PlayCircleOutlined,
  SearchOutlined,
  VideoCameraOutlined,
  WarningOutlined
} from '@ant-design/icons';
import { Button, DatePicker, Input, Segmented, Space, Table, Tag, Typography, message } from 'antd';
import { useMemo, useState } from 'react';

type PackingView = '录制工位' | '录像查询' | '异常复核';

const tasks = [
  { id: 'YF2607130091', item: '蓝牙耳机 · 1 件', station: '工位 02', status: '录制中', time: '20:18:32' },
  { id: 'YF2607130107', item: '护肤套装 · 2 件', station: '工位 01', status: '待打包', time: '20:26 预约' },
  { id: 'YF2607130084', item: '相机镜头 · 1 件', station: '工位 03', status: '已完成', time: '19:52:08' }
];

const recordings = [
  { id: 'YF2607130091', item: '蓝牙耳机 · 1 件', station: '工位 02', recordedAt: '2026-07-13 20:18:32', duration: '03:26', status: '录像完整' },
  { id: 'YF2607130084', item: '相机镜头 · 1 件', station: '工位 03', recordedAt: '2026-07-13 19:52:08', duration: '04:12', status: '录像完整' },
  { id: 'YF2607130076', item: '运动鞋 · 2 双', station: '工位 01', recordedAt: '2026-07-13 18:36:45', duration: '02:48', status: '录像完整' },
  { id: 'YF2607120189', item: '护肤礼盒 · 1 件', station: '工位 04', recordedAt: '2026-07-12 16:20:11', duration: '03:09', status: '录像完整' }
];

const abnormalRecordings = [
  { key: 1, id: 'YF2607130068', station: '工位 01', time: '2026-07-13 17:08:36', reason: '封箱完成画面被遮挡，留证关键帧不完整', risk: '需复核' },
  { key: 2, id: 'YF2607130059', station: '工位 03', time: '2026-07-13 16:42:10', reason: '录像在封箱前意外中断，需要核对现场记录', risk: '录像不完整' }
];

function PackingMonitorPage() {
  const [view, setView] = useState<PackingView>('录制工位');
  const [active, setActive] = useState(tasks[0]);
  const [orderQuery, setOrderQuery] = useState('');
  const [timeRange, setTimeRange] = useState<[number, number] | null>(null);
  const [handledAbnormalIds, setHandledAbnormalIds] = useState(() => new Set<string>());
  const pendingAbnormalCount = abnormalRecordings.filter((recording) => !handledAbnormalIds.has(recording.id)).length;

  const filteredRecordings = useMemo(() => recordings.filter((recording) => {
    const matchesOrder = !orderQuery.trim() || recording.id.toLowerCase().includes(orderQuery.trim().toLowerCase());
    const recordedAt = new Date(recording.recordedAt.replace(' ', 'T')).getTime();
    const matchesStart = !timeRange?.[0] || recordedAt >= timeRange[0];
    const matchesEnd = !timeRange?.[1] || recordedAt <= timeRange[1];
    return matchesOrder && matchesStart && matchesEnd;
  }), [orderQuery, timeRange]);

  return <main className="v2-page merchant-page packing-page">
    <section className="v2-page-head merchant-inner-head"><div><Typography.Text className="v2-kicker">发货留证</Typography.Text><Typography.Title level={2}>扫描运单自动录像，售后按单号快速举证</Typography.Title><Typography.Paragraph>录像从扫描运单开始便与订单绑定，完成封箱后自动提取关键画面。当前仅使用预制演示，不读取本机摄像头。</Typography.Paragraph></div><Tag color="blue" icon={<VideoCameraOutlined />}>演示录像 · 模拟保存 30 日</Tag></section>
    <section className="evidence-flow-band" aria-label="发货留证流程">
      {['扫描运单', '自动开始录像', '完成封箱', '提取关键画面', '按单号查询举证'].map((step, index) => <span key={step}><b>{index + 1}</b><small>{step}</small></span>)}
    </section>
    <section className="packing-status-band"><div><span className="live-dot" />2 个工位录制中</div><div><CheckCircleOutlined />18 段录像已绑定订单</div><div><WarningOutlined />{pendingAbnormalCount} 段录像需复核</div><Segmented value={view} onChange={(value) => setView(value as PackingView)} options={['录制工位', '录像查询', '异常复核']} /></section>

    {view === '录制工位' ? <section className="packing-layout">
      <div className="packing-viewer">
        <div className="viewer-toolbar"><span><i className={active.status === '待打包' ? 'standby-dot' : 'record-dot'} />订单 {active.id} · {active.status === '待打包' ? '等待扫描' : '已绑定'} · {active.station}</span><b>{active.time}</b></div>
        {active.status === '待打包' ? (
          <div className="demo-video-scene packing-waiting-scene">
            <div className="packing-waiting-content"><VideoCameraOutlined /><h3>等待扫描运单</h3><p>扫描后将自动开始录像。</p><small>当前尚未生成录像与关键留证画面</small></div>
          </div>
        ) : (
          <>
            <div className="demo-video-scene">
              <div className="packing-table-visual"><span className="demo-box box-base" /><span className="demo-box box-item"><b>01</b></span><span className="demo-tape" /><span className="demo-label">YF<br />260713</span></div>
              <div className="camera-corner tl" /><div className="camera-corner tr" /><div className="camera-corner bl" /><div className="camera-corner br" />
              <button onClick={() => message.info(`正在播放订单 ${active.id} 的预制发货录像`)}><PlayCircleOutlined /><span>播放发货录像</span></button>
            </div>
            <div className="evidence-strip"><span><i className="evidence-shot shot1" /><b>商品展示</b><small>20:18:42</small></span><span><i className="evidence-shot shot2" /><b>数量确认</b><small>20:19:06</small></span><span><i className="evidence-shot shot3" /><b>封箱完成</b><small>20:21:18</small></span><span><i className="evidence-shot shot4" /><b>面单核验</b><small>20:21:44</small></span></div>
          </>
        )}
      </div>
      <aside className="packing-task-panel"><div className="panel-heading"><div><span className="panel-eyebrow">当前队列</span><h3>订单录像</h3></div><EyeOutlined /></div>{tasks.map((task) => <button className={active.id === task.id ? 'active' : ''} onClick={() => setActive(task)} key={task.id}><span className={`task-status ${task.status}`} /> <p><b>{task.id}</b><small>{task.item} · {task.station}</small></p><Tag bordered={false} color={task.status === '已完成' ? 'success' : task.status === '录制中' ? 'processing' : 'default'}>{task.status}</Tag></button>)}</aside>
    </section> : null}

    {view === '录像查询' ? <section className="packing-record-panel">
      <div className="packing-record-head"><div><span className="panel-eyebrow">录像查询</span><h3>按订单号快速找到发货凭证</h3><p>每段录像在扫描运单时已经绑定订单，演示数据不包含真实录像文件。</p></div></div>
      <div className="packing-search-toolbar">
        <Input allowClear prefix={<SearchOutlined />} value={orderQuery} onChange={(event) => setOrderQuery(event.target.value)} placeholder="输入完整或部分订单号" />
        <DatePicker.RangePicker showTime onChange={(dates) => setTimeRange(dates?.[0] && dates[1] ? [dates[0].valueOf(), dates[1].valueOf()] : null)} />
        <Button type="primary" icon={<SearchOutlined />} onClick={() => message.info(`已找到 ${filteredRecordings.length} 条模拟录像`)}>检索录像</Button>
      </div>
      <Table rowKey="id" pagination={false} dataSource={filteredRecordings} columns={[
        { title: '订单号', dataIndex: 'id', render: (value) => <b>{value}</b> },
        { title: '商品', dataIndex: 'item' },
        { title: '打包工位', dataIndex: 'station' },
        { title: '录制时间', dataIndex: 'recordedAt' },
        { title: '录像时长', dataIndex: 'duration' },
        { title: '状态', dataIndex: 'status', render: (value) => <Tag color="success">{value}</Tag> },
        { title: '操作', render: (_, record) => <Button type="link" onClick={() => message.info(`正在播放 ${record.id} 的预制演示录像`)}>查看录像</Button> }
      ]} />
    </section> : null}

    {view === '异常复核' ? <section className="packing-record-panel abnormal-record-panel">
      <div className="packing-record-head"><div><span className="panel-eyebrow">异常复核</span><h3>订单已绑定，但录像质量需要确认</h3><p>所有异常都能通过订单号定位，这里只处理录像中断或关键画面不完整等情况。</p></div><Tag color={pendingAbnormalCount > 0 ? 'warning' : 'success'}>{pendingAbnormalCount} 条待复核</Tag></div>
      <Table rowKey="key" pagination={false} dataSource={abnormalRecordings} columns={[
        { title: '关联订单', dataIndex: 'id', render: (value) => <b>{value}</b> },
        { title: '工位', dataIndex: 'station' },
        { title: '发现时间', dataIndex: 'time' },
        { title: '异常原因', dataIndex: 'reason' },
        { title: '状态', render: (_, record) => <Tag color={handledAbnormalIds.has(record.id) ? 'success' : 'warning'}>{handledAbnormalIds.has(record.id) ? '已处理' : record.risk}</Tag> },
        { title: '操作', render: (_, record) => <Space><Button type="link" onClick={() => message.info(`正在播放 ${record.id} 的异常演示录像`)}>查看录像</Button>{!handledAbnormalIds.has(record.id) ? <Button type="link" onClick={() => { setHandledAbnormalIds((current) => new Set(current).add(record.id)); message.success('该模拟异常录像已标记处理'); }}>标记已处理</Button> : null}</Space> }
      ]} />
    </section> : null}
  </main>;
}

export default PackingMonitorPage;
