# InvoiceShell

专为自由职业者和小型企业打造的一站式发票管理、客户管理、收支追踪 SaaS 平台。

## 功能特性

- **发票管理** — 创建、发送、跟踪发票，支持自动编号和状态管理
- **客户管理** — 集中管理客户信息，快速关联发票
- **支出追踪** — 分类记录业务支出，掌握资金流向
- **数据仪表盘** — 可视化收入、支出、利润等核心指标
- **用户认证** — 安全的注册登录系统
- **套餐定价** — 免费版 / 专业版 / 企业版三级定价

## 技术栈

| 层级 | 技术 |
|------|------|
| 框架 | Next.js 14 (App Router) |
| 语言 | TypeScript |
| 样式 | Tailwind CSS |
| 数据库 | SQLite (better-sqlite3) |
| 认证 | NextAuth.js (JWT) |
| 图标 | Lucide React |

## 快速开始

### 环境要求

- Node.js 18+
- npm 或 pnpm

### 安装

```bash
git clone https://github.com/ybq9430/invoiceshell.git
cd invoiceshell
npm install
```

### 配置

复制并修改环境变量：

```bash
cp .env.example .env.local
```

编辑 `.env.local`：

```
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-here
```

### 运行

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000)

## 项目结构

```
src/
├── app/
│   ├── page.tsx                 # 营销着陆页
│   ├── (auth)/
│   │   ├── login/               # 登录页
│   │   └── register/            # 注册页
│   ├── pricing/                 # 定价页
│   ├── dashboard/
│   │   ├── page.tsx             # 数据仪表盘
│   │   ├── invoices/            # 发票管理
│   │   ├── clients/             # 客户管理
│   │   ├── expenses/            # 支出管理
│   │   └── settings/            # 设置页
│   └── api/                     # REST API 接口
├── components/                  # 可复用 UI 组件
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Modal.tsx
│   ├── Sidebar.tsx
│   ├── StatCard.tsx
│   └── Providers.tsx
└── lib/
    ├── db.ts                    # SQLite 数据库
    ├── auth.ts                  # NextAuth 配置
    └── utils.ts                 # 工具函数
```

## API 接口

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/api/register` | 用户注册 |
| GET/POST | `/api/invoices` | 获取/创建发票 |
| GET/PATCH/DELETE | `/api/invoices/[id]` | 发票详情/更新/删除 |
| GET/POST | `/api/clients` | 获取/创建客户 |
| DELETE | `/api/clients/[id]` | 删除客户 |
| GET/POST | `/api/expenses` | 获取/创建支出 |
| DELETE | `/api/expenses/[id]` | 删除支出 |
| GET | `/api/stats` | 仪表盘统计数据 |

## 定价方案

| | 免费版 | 专业版 | 企业版 |
|---|---|---|---|
| 价格 | ¥0/月 | ¥49/月 | ¥149/月 |
| 发票 | 5 张/月 | 无限 | 无限 |
| 客户 | 10 个 | 无限 | 无限 |
| PDF 导出 | ✗ | ✓ | ✓ |
| 多用户 | ✗ | ✗ | ✓ |
| API 接口 | ✗ | ✗ | ✓ |

## 部署

### Vercel（推荐）

```bash
npm i -g vercel
vercel
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 后续规划

- [ ] Stripe 支付集成
- [ ] 发票 PDF 导出
- [ ] 邮件发送发票
- [ ] 多语言支持
- [ ] 自定义发票模板
- [ ] 数据导出 (CSV/Excel)

## 开源协议

MIT License
