# Strat-OS

**Executive Business Intelligence Sandbox**  
高管级商业智能分析沙盘 - MBB 框架驱动的战略尽调平台

---

## 📊 项目概述

**Strat-OS** 是一款面向高管和战略分析师的商业智能分析工具，采用 McKinsey、BCG、Bain 等顶级咨询公司的分析框架，提供：

- **全网深度情报侦察**：四维度并发搜索（市场规模、供应链、竞品、客户痛点）
- **多专家系统对抗**：红蓝军视角辩论（产业链专家 vs 风控总监）
- **高管决策内参**：三大关键洞察（钱往哪流、痛点在哪、杠杆在哪）

---

## 🎯 核心功能

### ✅ 已完成功能

#### 1. **零状态首页（Home Screen）**
- 深色 McKinsey Blue 主题（#051C2C）
- 公司/赛道名称输入
- 9 个分析场景选择：
  - 市场进入策略
  - 竞争格局对标
  - 并购标的筛查
  - 单体经济模型分析
  - 供应链与成本优化
  - 产品 GTM 策略
  - 宏观周期研判
  - 商业模式诊断
  - 组织架构与人效评估
- 优雅的启动按钮与动画效果

#### 2. **Step 1: 全网情报侦察**
- **顶部 Stepper 导航**：3 步可视化进度条
- **四维度并发搜索**（Serper API 驱动）：
  - 📊 宏观市场规模
  - 🏭 产业链供应商
  - ⚔️ 竞争对手分析
  - 💡 客户痛点洞察
- **2x2 高级网格 UI**：
  - 毛玻璃卡片效果（backdrop-blur）
  - 严格防文字溢出（line-clamp-3/4）
  - 优雅链接美化（🔗 查看原文）
  - 居中布局（max-w-6xl mx-auto）

#### 3. **Step 2: MoE 红蓝竞技场（Kimi 蓝军分析引擎）** - NEW in v1.1.0
- **双栏对抗布局**：左蓝军 + 右红军（max-w-5xl mx-auto）
- **🟦 蓝军（Kimi）- 产业链专家视角**：
  - 真实 Kimi API (moonshot-v1-8k) 集成
  - 基于 Step 1 四维度情报数据深度分析
  - MBB 战略咨询师系统提示词（防幻觉）
  - 结构化输出：【宏观驱动力】【产业链价值分布】【竞争格局壁垒】【用户痛点】
  - 优雅格式化渲染（蓝色标题 + 编号列表）
  - 滚动容器（max-h-500px）
- **🟥 红军（DeepSeek）- 风控总监视角**：
  - 等待状态（Stage 3 预告）
  - Pulse 动画效果

#### 4. **Step 3: 高管决策内参**（静态骨架）
- **红蓝竞技场**：蓝军（产业链专家）vs 红军（风控总监）
- **高管决策内参**：三大关键维度骨架
- Loading 动画占位符

---

## 🛠️ 技术栈

### 前端
- **React**（通过 Hono JSX）
- **Tailwind CSS**（CDN）
- **Lucide React**（图标库）

### 后端
- **Hono Framework**（轻量级 Web 框架）
- **Cloudflare Workers/Pages**（边缘计算平台）
- **Serper API**（Google 搜索数据源）

### 开发工具
- **Vite**（构建工具）
- **Wrangler**（Cloudflare CLI）
- **PM2**（进程管理）
- **TypeScript**

---

## 🚀 本地开发

### 1. 安装依赖
```bash
npm install
```

### 2. 配置环境变量
创建 `.dev.vars` 文件：
```
SERPER_API_KEY=your_serper_api_key_here
MOONSHOT_API_KEY=your_moonshot_api_key_here
```

### 3. 构建项目
```bash
npm run build
```

### 4. 启动开发服务器
```bash
# 方式 1: 使用 PM2（推荐）
pm2 start ecosystem.config.cjs

# 方式 2: 直接运行
npm run dev:sandbox
```

### 5. 访问应用
- 本地：http://localhost:3000
- Sandbox：https://3000-ie1vbfia5qypcnr4rcgr9-2b54fc91.sandbox.novita.ai

---

## 📡 API 接口

### POST `/api/intelligence`
**功能**: 四维度并发情报搜索（Serper API）

**请求体：**
```json
{
  "company": "宇树科技",
  "scenario": "市场进入策略"
}
```

**响应：**
```json
{
  "market_scale": {
    "query": "宇树科技 行业市场规模 趋势分析 市场进入策略",
    "results": [
      {
        "title": "...",
        "snippet": "...",
        "link": "https://..."
      }
    ]
  },
  "supply_chain": { ... },
  "competitors": { ... },
  "pain_points": { ... }
}
```

### POST `/api/blue-team` - NEW in v1.1.0
**功能**: 蓝军 Kimi 分析引擎

**请求体：**
```json
{
  "company": "宇树科技",
  "scenario": "市场进入策略",
  "intelligenceData": {
    "market_scale": { ... },
    "supply_chain": { ... },
    "competitors": { ... },
    "pain_points": { ... }
  }
}
```

**响应：**
```json
{
  "analysis": "【宏观驱动力】\n1. ...\n2. ...\n\n【产业链价值分布】\n1. ...",
  "usage": { ... }
}
```

### GET `/api/health`
健康检查接口

---

## 🎨 UI/UX 设计准则

### 核心原则
1. **深色模式优先**：全局 McKinsey Blue (#051C2C)
2. **严格宽度限制**：所有内容区必须居中（max-w-*xl mx-auto）
3. **防溢出强制规范**：
   - 文本：`break-words line-clamp-3`
   - 链接：优雅美化（禁止直接显示 URL）
4. **毛玻璃效果**：卡片使用 `bg-slate-800/50 backdrop-blur-sm`
5. **微交互动画**：hover、focus、loading 状态

### 色彩系统
- **主色**：#051C2C（McKinsey Blue）
- **强调色**：#00A6A6（Teal）
- **文本**：text-slate-200/300/400
- **边框**：border-slate-600/700

---

## 📂 项目结构

```
webapp/
├── src/
│   └── index.tsx           # Hono 主应用（后端 + HTML 渲染）
├── public/
│   └── static/
│       ├── app.js          # 前端 React 逻辑（SPA）
│       └── style.css       # 自定义 CSS（line-clamp 等）
├── dist/                   # 构建输出目录
│   ├── _worker.js          # Cloudflare Worker 脚本
│   └── static/             # 静态资源
├── .dev.vars               # 本地环境变量（不提交）
├── ecosystem.config.cjs    # PM2 配置
├── wrangler.jsonc          # Cloudflare 配置
├── vite.config.ts          # Vite 构建配置
└── package.json
```

---

## 🔮 后续开发计划

### 高优先级
1. **Step 2 实现**：调用 LLM API 实现红蓝军对抗辩论
2. **Step 3 实现**：整合多源情报生成高管内参
3. **数据持久化**：使用 Cloudflare D1 或 KV 存储历史分析

### 中优先级
4. **导出功能**：生成 PDF/PPT 格式的分析报告
5. **多场景模板**：针对 9 个场景定制搜索策略
6. **协作功能**：多人共享分析结果

### 低优先级
7. **移动端适配**：响应式布局优化
8. **数据可视化**：图表库集成（Chart.js/Recharts）
9. **国际化**：支持英文界面

---

## 🌐 部署

### 部署到 Cloudflare Pages
```bash
# 1. 构建项目
npm run build

# 2. 部署
npm run deploy:prod

# 3. 配置环境变量（在 Cloudflare Dashboard）
# Settings → Environment variables → Add variable
# Name: SERPER_API_KEY
# Value: your_api_key
```

---

## 📄 许可证

MIT License

---

## 📧 联系方式

- **项目名称**：Strat-OS
- **版本**：v1.0.0 MVP
- **最后更新**：2026-03-09

---

**Powered by MBB Framework · Serper API Intelligence · Cloudflare Edge Computing**
