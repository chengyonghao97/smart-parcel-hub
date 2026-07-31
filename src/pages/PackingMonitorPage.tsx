import { CheckCircleOutlined, EyeOutlined, PlayCircleOutlined, VideoCameraOutlined, WarningOutlined } from '@ant-design/icons';
import { Button, Segmented, Tag, Typography, message } from 'antd';
import { useState } from 'react';

const tasks = [
  { id: 'YF2607130091', item: '蓝牙耳机 · 1 件', station: '工位 02', status: '录制中', time: '20:18:32' },
  { id: 'YF2607130107', item: '护肤套装 · 2 件', station: '工位 01', status: '待打包', time: '20:26 预约' },
  { id: 'YF2607130084', item: '相机镜头 · 1 件', station: '工位 03', status: '已完成', time: '19:52:08' },
  { id: '待认领录像', item: '未识别面单', station: '工位 04', status: '异常', time: '19:41:22' }
];

function PackingMonitorPage() {
  const [active, setActive] = useState(tasks[0]);
  return <main className="v2-page merchant-page packing-page">
    <section className="v2-page-head merchant-inner-head"><div><Typography.Text className="v2-kicker">打包留证</Typography.Text><Typography.Title level={2}>每一次装箱，都和订单准确关联</Typography.Title><Typography.Paragraph>当前为预制演示录像，不读取本机摄像头，也不会采集真实员工画面。</Typography.Paragraph></div><Tag color="blue" icon={<VideoCameraOutlined />}>演示录像 · 模拟保存 30 日</Tag></section>
    <section className="packing-status-band"><div><span className="live-dot" />2 个工位录制中</div><div><CheckCircleOutlined />18 单今日完成</div><div><WarningOutlined />1 段录像待认领</div><Segmented options={['工位总览', '录像检索', '异常记录']} /></section>
    <section className="packing-layout">
      <div className="packing-viewer">
        <div className="viewer-toolbar"><span><i className="record-dot" />预制演示 · {active.station}</span><b>{active.time}</b></div>
        <div className="demo-video-scene">
          <div className="packing-table-visual"><span className="demo-box box-base" /><span className="demo-box box-item"><b>01</b></span><span className="demo-tape" /><span className="demo-label">YF<br />260713</span></div>
          <div className="camera-corner tl" /><div className="camera-corner tr" /><div className="camera-corner bl" /><div className="camera-corner br" />
          <button onClick={() => message.info('正在播放预制演示录像')}><PlayCircleOutlined /><span>播放演示录像</span></button>
        </div>
        <div className="evidence-strip"><span><i className="evidence-shot shot1" /><b>商品展示</b><small>20:18:42</small></span><span><i className="evidence-shot shot2" /><b>数量确认</b><small>20:19:06</small></span><span><i className="evidence-shot shot3" /><b>封箱完成</b><small>20:21:18</small></span><span><i className="evidence-shot shot4" /><b>面单核验</b><small>20:21:44</small></span></div>
      </div>
      <aside className="packing-task-panel"><div className="panel-heading"><div><span className="panel-eyebrow">当前队列</span><h3>打包任务</h3></div><EyeOutlined /></div>{tasks.map((task) => <button className={active.id === task.id ? 'active' : ''} onClick={() => setActive(task)} key={task.id}><span className={`task-status ${task.status}`} /> <p><b>{task.id}</b><small>{task.item} · {task.station}</small></p><Tag bordered={false} color={task.status === '异常' ? 'error' : task.status === '已完成' ? 'success' : task.status === '录制中' ? 'processing' : 'default'}>{task.status}</Tag></button>)}</aside>
    </section>
  </main>;
}

export default PackingMonitorPage;
