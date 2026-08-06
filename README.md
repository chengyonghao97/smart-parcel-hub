# 快递智管家（Smart Parcel Hub）

> 个人的一站式快递总管，商家的智能物流决策助手。

快递智管家是一款面向个人用户与商家用户的智能物流管理平台前端 Demo。项目通过统一包裹视图、异常风险提醒、智能承运商推荐和商家履约管理，探索如何让个人管理快递更清楚，让商家发货更省心。

本项目用于前端作品集展示，目前所有业务数据、物流轨迹、AI 回复及下单操作均为模拟数据，不会连接真实的物流、支付、短信或 AI 服务。

## 项目地址

- 在线 Demo：[点击体验](https://smart-parcel-hub.vercel.app)
- GitHub 仓库：[查看源代码](https://github.com/chengyonghao97/smart-parcel-hub)

> 在线页面和仓库代码均用于求职作品集展示，项目中的用户、订单、运单及分析结果均为模拟数据。

## 页面展示

### 核心交互：紧急异常提醒

![紧急异常提醒弹窗](./docs/screenshots/urgent-exception-modal.png)

弹窗聚合紧急与关注事项，展示异常影响、当前建议、联系对象和下一步处理入口，让用户不必先理解复杂物流状态，也能快速采取行动。

### 个人版

![个人版首页](./docs/screenshots/personal-home.png)

#### 寄快递：智能比价

![个人版寄快递智能比价](./docs/screenshots/send-smart-compare.png)

一次填写寄收信息后，可同时对比多家快递的价格、预计送达时间和上门速度，并在右侧确认预约时间、保价及预估费用。

<table>
  <tr>
    <td width="50%">
      <img src="./docs/screenshots/my-parcels.png" alt="我的快递" />
      <br /><sub><b>我的快递：</b>集中查看跨平台包裹、状态与待处理事项。</sub>
    </td>
    <td width="50%">
      <img src="./docs/screenshots/exceptions.png" alt="异常提醒" />
      <br /><sub><b>异常提醒：</b>按风险展示异常原因、最新节点与处理入口。</sub>
    </td>
  </tr>
</table>

### 商家版

<table>
  <tr>
    <td width="50%">
      <img src="./docs/screenshots/merchant-home.png" alt="商家版首页" />
      <br /><sub><b>商家工作台：</b>汇总待发货、取件安排、异常与成本指标。</sub>
    </td>
    <td width="50%">
      <img src="./docs/screenshots/merchant-recommend.png" alt="智能选快递" />
      <br /><sub><b>智能选快递：</b>综合价格、时效与稳定性模拟生成承运组合。</sub>
    </td>
  </tr>
</table>

## 项目亮点

- 双角色工作台：支持个人版与商家版一键切换，并根据角色展示不同的业务导航。
- 快递统一管理：集中查看包裹状态、物流轨迹、风险等级和待处理事项。
- 异常处理辅助：识别派送失败、地址异常、退回中、物流长时间未更新等场景，并提供处理建议与工单草稿。
- 商家物流决策：展示智能选快递、批量寄件、取件约车、发货订单和物流分析等完整流程。
- 打包留证演示：模拟打包任务、订单关联与监控记录，覆盖高价值商品的售后取证场景。
- 数据可视化：通过图表呈现物流成本、承运表现与异常趋势。
- Mock API 分层：页面通过异步 Mock API 获取数据，便于后续替换为真实后端接口。
- 按需加载：个人版与商家版页面使用路由懒加载，进入对应功能时再下载页面代码。

## 功能概览

### 个人版

- 首页与待办概览
- 我的快递与包裹详情
- 快递单号查询
- 寄快递与收快递
- 异常提醒和风险分级
- AI 客服演示
- 授权与隐私中心

### 商家版

- 商家经营工作台
- 智能承运商推荐与方案对比
- 批量寄件
- 上门取件与大货约车
- 发货订单管理
- 打包留证
- 物流数据分析
- 开发者中心

## 技术栈

| 分类 | 技术 |
| --- | --- |
| 前端框架 | React 18、TypeScript |
| 构建工具 | Vite 6 |
| UI 组件 | Ant Design 5、Ant Design Icons |
| 路由 | React Router 6 |
| 数据请求 | TanStack Query 5 |
| 数据可视化 | Apache ECharts 5 |
| 包管理 | pnpm |

## 快速开始

### 环境要求

- Node.js 18 或更高版本
- pnpm

### 安装与运行

```bash
git clone https://github.com/chengyonghao97/smart-parcel-hub.git
cd smart-parcel-hub
pnpm install
pnpm dev
```

启动后，根据终端提示在浏览器中打开本地地址，默认通常为 `http://localhost:5173`。

### 构建与预览

```bash
pnpm build
pnpm preview
```

## 可用命令

| 命令 | 说明 |
| --- | --- |
| `pnpm dev` | 启动本地开发服务器 |
| `pnpm build` | 执行 TypeScript 类型检查并生成生产构建 |
| `pnpm preview` | 本地预览生产构建 |

## 项目结构

```text
smart-parcel-hub/
├─ docs/                 # PRD、项目待办与市场研究资料
├─ src/
│  ├─ api/               # Mock API
│  ├─ components/        # 通用业务组件
│  ├─ data/              # 演示数据
│  ├─ pages/             # 个人版与商家版页面
│  ├─ App.tsx            # 应用布局、导航与路由
│  ├─ main.tsx           # 应用入口
│  ├─ styles.css         # 全局样式
│  └─ types.ts           # TypeScript 类型定义
├─ index.html
├─ package.json
└─ vite.config.ts
```

## 实现说明

当前版本以产品原型和前端交互展示为主：

- 包裹、订单、物流事件与统计数据来自本地模拟数据。
- API 使用 Promise 和延迟模拟异步请求，数据仅保存在当前页面会话中。
- AI 分析和客服回复为规则化演示内容，不调用真实大模型。
- 提交订单、导出、通知和开发者接口均不产生真实业务操作。

如需接入生产环境，应补充用户认证、服务端 API、数据库、权限控制、隐私合规、错误监控以及物流服务商接口。

## 产品文档

- [第二版产品需求文档](./docs/PRD-V2.md)
- [第一版产品需求文档](./docs/PRD.md)
- [项目完成状态与后续计划](./docs/PROJECT-TODO.md)
- [项目研究资料](./docs/research/README.md)

## 可选后续优化

- 进一步统一加载、空状态、异常重试和无障碍体验
- 增加自动化测试与持续集成
- 如果将来开发真实产品，再接入认证、后端服务和物流数据接口

## 声明

本仓库是用于学习、产品验证和求职展示的非商业 Demo。页面中的企业、用户、运单、价格、物流轨迹及分析结果均为虚构或模拟内容，不代表任何真实服务承诺。
