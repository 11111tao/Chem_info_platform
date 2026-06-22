
<p align="center">
  <img src="public/icon.png" alt="ChemSearch Logo" width="80" height="80" style="border-radius: 16px;" />
</p>

<h1 align="center">🧪 ChemSearch</h1>

<p align="center">
  <strong>面向学习场景的化学信息查询与 AI 辅助解释平台</strong>
</p>

<p align="center">
  <em>ChemSearch — A Chemical Information Retrieval & AI-Assisted Learning Platform</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.2-blue?style=flat-square&logo=next.js" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/数据源-PubChem-orange?style=flat-square" alt="Data: PubChem" />
  <img src="https://img.shields.io/badge/AI-Kimi/Moonshot-FF6B6B?style=flat-square" alt="AI: Kimi" />
</p>

---

## 📋 目录

- [项目简介](#-项目简介)
- [为什么做这个项目](#-为什么做这个项目)
- [核心功能](#-核心功能)
- [技术栈](#-技术栈)
- [项目架构](#-项目架构)
- [快速开始](#-快速开始)
- [API 密钥配置](#-api-密钥配置)
- [项目结构](#-项目结构)
- [化学信息学体现](#-化学信息学体现)
- [项目亮点](#-项目亮点)
- [当前状态与未来扩展](#-当前状态与未来扩展)
- [许可证](#-许可证)

---

## 📖 项目简介

**ChemSearch** 是一个面向化学教学演示的化学信息查询平台。用户可以输入**化合物名称**、**分子式**或 **CAS 号**，系统会查询 PubChem 的公开数据，展示化学物质的基础性质、结构标识和安全信息，并结合 **AI 助手**生成更适合学习理解的解释。

> 一句话概括：一个把 **"化学数据库检索"** 和 **"智能辅助学习"** 结合起来的小型化学信息学应用。

---

## 🎯 为什么做这个项目

在学习化学或做基础资料查询时，常见问题有：

- 🔹 化学数据分散在多个网站中，不方便快速查看
- 🔹 很多数据库给出的信息偏专业、偏原始，对初学者不够友好
- 🔹 同一个化合物往往有多个名字、多种表示方法，容易混淆
- 🔹 查到 "分子量、InChI、SMILES、GHS 危险说明" 后，不一定知道这些字段意味着什么

**ChemSearch** 的目标不是重新发明一个化学数据库，而是做一个 **"面向学习场景的统一入口"**：

1. 前端提供一个简洁的搜索入口
2. 后端对接权威公开数据库 **PubChem**
3. 把零散字段整理成统一的数据结构
4. 在展示客观数据的基础上，引入 **AI** 进行启发式讲解

---

## ✨ 核心功能

### 🔍 首页搜索

输入化合物名称、分子式或 CAS 号，一键检索。

| 搜索方式 | 示例 |
|---------|------|
| 化合物名称 | `Aspirin`、`Caffeine` |
| 分子式 | `C9H8O4`、`C8H10N4O2` |
| CAS 号 | `50-78-2`、`58-08-2` |

### 📋 搜索结果页

调用 PubChem 接口，以卡片形式展示候选化合物列表，包括：
- 化合物名称（IUPAC 名称 + 常用名）
- CID（PubChem 化合物编号）
- 分子式
- 分子量

### 🔬 化合物详情页

展示完整的化学信息，分为多个模块：

- **化学标识符** — IUPAC 名称、分子式、Canonical SMILES、Isomeric SMILES、InChI、InChIKey、CAS 号
- **理化性质** — 分子量、精确质量、电荷、复杂度
- **安全信息** — GHS 象形图、信号词、危险声明（数据来源：PubChem PUG-View）
- **数据溯源** — 标注数据来源和更新时间，提供 PubChem 原始链接

### 🤖 AI 助教

详情页内置 AI 问答助手，用户可以自由提问，例如：
- "这个分子为什么会有这样的气味？"
- "这个化合物有什么典型用途？"
- "它的危险性该怎么理解？"

AI 回复分为两个层次：

| 模块 | 说明 |
|------|------|
| **客观依据** (Basis) | 基于当前化合物的结构化数据来回答 |
| **启发解释** (Explanation) | 把专业信息转化为更易理解的语言 |

AI 的提示词中会注入当前化合物的完整 JSON 数据，并要求按固定 JSON 格式输出，以此减少 AI 幻觉，增强回答的可控性和可靠性。

---

## 🛠 技术栈

| 层级 | 技术 | 用途 |
|------|------|------|
| **前端框架** | [Next.js 16](https://nextjs.org/) + [React 19](https://react.dev/) | 页面路由、服务端渲染、客户端交互 |
| **开发语言** | [TypeScript 5](https://www.typescriptlang.org/) | 类型安全，结构化化学数据建模 |
| **样式方案** | [Tailwind CSS 4](https://tailwindcss.com/) | 实用类优先的快速样式开发 |
| **UI 组件** | [Base UI React](https://base-ui.com/) + shadcn/ui 风格 | 可定制的组件基础设施 |
| **图标** | [lucide-react](https://lucide.dev/) | 统一图标风格 |
| **化学数据** | [PubChem PUG REST API](https://pubchem.ncbi.nlm.nih.gov/docs/pug-rest) | 化合物搜索、性质、同义词 |
| **安全数据** | [PubChem PUG-View](https://pubchem.ncbi.nlm.nih.gov/docs/pug-view) | GHS 安全分类数据 |
| **AI 能力** | [Moonshot / Kimi API](https://platform.moonshot.cn/) | 智能化学问答 |
| **架构模式** | Next.js App Router、Server/Client 组件协作 | 前后端一体化 |

---

## 🏗 项目架构

### 整体链路

```
用户输入 → 前端页面 → PubChem API / 服务端 API → 数据整理 → 页面展示 → AI 辅助解释
```

### 搜索链路

```
用户输入关键词 → 搜索页面 → PubChem 名称搜索 → 获取 CID 列表 → 批量获取性质 → 卡片展示
```

### 详情链路

```
进入详情页 → 服务端获取性质/同义词/安全信息 → 整合为 ChemicalEntity → 分模块展示
```

### AI 链路

```
用户提问 → 前端发送(问题 + 化合物 JSON) → 服务端转发 Kimi API → 结构化 JSON 返回 → 双面板展示
```

### 数据模型

项目将化学实体抽象为统一的 TypeScript 类型 `ChemicalEntity`，按职责划分为：

```
ChemicalEntity
├── identifiers    — IUPAC 名称、SMILES、InChI、InChIKey、CAS 号
├── properties     — 分子量、精确质量、电荷、复杂度
├── safety         — GHS 象形图、信号词、危险声明
└── metadata       — 数据来源 (PubChem/ChemSpider/Mixed/Mock)、时间戳
```

---

## 🚀 快速开始

### 前置条件

- Node.js ≥ 18
- npm / pnpm / yarn

### 安装与运行

```bash
# 1. 克隆仓库
git clone https://github.com/11111tao/Chem_info_platform.git
cd Chem_info_platform

# 2. 安装依赖
npm install

# 3. 启动开发服务器
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 即可使用。

> 无需配置任何 API 密钥即可体验核心搜索功能。AI 问答功能在未配置密钥时会自动使用模拟响应，不影响整体链路演示。

### 构建生产版本

```bash
npm run build
npm start
```

---

## 🔑 API 密钥配置

AI 问答功能依赖 Moonshot / Kimi API。如需启用真实的 AI 能力，在项目根目录创建 `.env.local`：

```env
MOONSHOT_API_KEY=your_api_key_here
```

未配置时，AI 功能会自动降级为模拟响应模式（mock 数据），演示链路不受影响。

---

## 📁 项目结构

```
src/
├── app/
│   ├── api/ai/ask/route.ts       # AI 问答 API 端点
│   ├── compound/[cid]/
│   │   ├── loading.tsx           # 详情页加载骨架屏
│   │   └── page.tsx              # 化合物详情页
│   ├── search/page.tsx           # 搜索结果页
│   ├── page.tsx                  # 首页搜索
│   ├── layout.tsx                # 根布局
│   └── globals.css               # 全局样式
├── components/
│   ├── chemistry/
│   │   └── ai-assistant.tsx      # AI 问答组件
│   ├── layout/
│   │   └── header.tsx            # 顶部导航
│   └── ui/                       # 通用 UI 组件
│       ├── badge.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       └── skeleton.tsx
├── lib/
│   ├── mock-data.ts              # 演示用模拟数据
│   └── utils.ts                  # 工具函数 (cn)
├── services/
│   ├── llm/
│   │   ├── providers/moonshot.ts # Kimi API 实现
│   │   └── types.ts              # LLM 类型定义
│   └── pubchem-client.ts         # PubChem API 客户端
└── types/
    └── core.d.ts                 # 核心类型 (ChemicalEntity)
```

---

## 🧪 化学信息学体现

这个项目与"化学信息学"课程主题紧密相关，主要体现在以下方面：

| 概念 | 项目体现 |
|------|----------|
| **结构化表示** | 将化学实体抽象为统一的 `ChemicalEntity` 数据结构 |
| **标准化标识** | 使用 IUPAC、SMILES、InChI、InChIKey、CAS 等多种标识方式 |
| **数据库检索** | 通过 PubChem 开放接口进行化学信息查询 |
| **数据整合** | 将多个接口返回的信息整理为统一展示页面 |
| **知识解释** | 接入 AI 将结构化数据转化为学习友好的语言 |
| **可追溯性** | 页面保留数据来源链接，强调信息可溯源 |

---

## 🌟 项目亮点

1. **数据真实权威** — 直接对接 PubChem，而非手动捏造数据
2. **专业与易懂兼顾** — 既展示 SMILES、InChI 等专业字段，又通过 AI 辅助理解
3. **类型安全** — TypeScript 严格建模化学数据结构，减少字段错误
4. **安全设计** — API Key 存放于服务端，不暴露给浏览器
5. **优雅降级** — 无 AI 密钥时自动走 mock 响应，演示链路完整
6. **无外部服务依赖** — PubChem 客户端纯 HTTP 请求实现，无需第三方 SDK

---

## 📌 当前状态与未来扩展

### ✅ 已完成

- 首页搜索（支持名称 / 分子式 / CAS 号）
- 搜索结果展示（卡片列表）
- 化合物详情展示（标识符、性质、安全信息）
- PubChem 数据对接（PUG REST + PUG-View）
- AI 问答链路（含 mock 降级）
- 数据来源与可追溯展示

### 🔮 可扩展方向

- 分子 2D / 3D 结构渲染（RDKit.js 等）
- 子结构搜索与相似性搜索
- 反应信息与药物信息整合
- 实验室安全学习模块
- 更多数据源接入（如 ChemSpider）
- 用户系统与查询历史

---

## 📄 许可证

本项目仅供教学演示和学习使用。化学数据来源于 [PubChem](https://pubchem.ncbi.nlm.nih.gov/)，请遵守其数据使用政策。

---

<p align="center">
  <sub>化学信息学课程项目 — ChemSearch</sub>
  <br>
  <sub>Built with Next.js · React · TypeScript · Tailwind CSS · PubChem · Kimi API</sub>
</p>
