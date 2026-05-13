# AdminPanel - Dashboard

一个基于 Next.js 16 + Tailwind CSS v4 构建的简约仪表盘页面，展示订单数据的筛选、排序与分页。

## 技术栈

| 类别 | 选型 |
|------|------|
| 框架 | Next.js 16 (App Router) |
| 语言 | TypeScript |
| 样式 | Tailwind CSS v4 |
| 图标 | lucide-react |
| 数据 | Mock（本地生成，无外部依赖） |

## 目录结构

```
src/
├── app/
│   ├── layout.tsx            # 根布局（侧边栏 + 顶栏 + 内容区）
│   ├── page.tsx              # 仪表盘主页面
│   └── globals.css           # 全局样式 & 设计 Token
├── components/
│   ├── cards/
│   │   ├── StatCard.tsx      # 单个统计指标卡片
│   │   └── SummaryCards.tsx  # 统计卡片网格（容器）
│   ├── form/
│   │   ├── FilterForm.tsx    # 搜索 + 状态筛选组合
│   │   └── SearchInput.tsx   # 搜索框（内置防抖）
│   ├── layout/
│   │   ├── Header.tsx        # 顶部导航栏
│   │   └── Sidebar.tsx       # 左侧导航栏
│   ├── table/
│   │   ├── DataTable.tsx     # 数据表格容器（组装入口）
│   │   ├── TableHeader.tsx   # 可排序的表格列头
│   │   ├── TableRow.tsx      # 单行数据展示
│   │   ├── Pagination.tsx    # 分页控件
│   │   └── EmptyState.tsx    # 空数据占位
│   └── ui/
│       ├── Badge.tsx         # 状态标签
│       └── Button.tsx        # 按钮（primary / secondary / ghost）
├── hooks/
│   └── useTable.ts           # 表格核心逻辑（排序 / 筛选 / 分页）
├── lib/
│   ├── types.ts              # 全部 TypeScript 类型定义
│   └── mock-data.ts          # Mock 数据 & 统计计算
```

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

浏览器打开 `http://localhost:3000` 即可查看。

## 功能清单

- **统计卡片** — 总收入、总订单、客单价、待处理数，带趋势指示
- **搜索筛选** — 关键词搜索（防抖 300ms）+ 订单状态 Tab 切换
- **排序** — 点击列头切换升序/降序，当前排序列高亮显示
- **分页** — 支持切换每页条数（5/10/20/50），首/末/前/后翻页
- **空状态** — 筛选无结果时展示 EmptyState + 一键清空筛选

## 如何修改

### 替换数据源

修改 `src/lib/mock-data.ts` 中的 `generateOrders()` 函数，改为 fetch API：

```ts
// src/lib/mock-data.ts

export async function fetchOrders(): Promise<Order[]> {
  const res = await fetch('/api/orders');
  return res.json();
}

export function computeStats(orders: Order[]): SummaryStats { ... }
```

然后在 `src/app/page.tsx` 中将 `useMemo(generateOrders, [])` 替换为 `useEffect` + `fetchOrders`。

### 添加新的筛选条件

1. 在 `src/lib/types.ts` 的 `FilterState` 中添加新字段
2. 在 `src/hooks/useTable.ts` 中添加对应的筛选逻辑
3. 在 `src/components/form/FilterForm.tsx` 中添加 UI 控件

### 修改表格列

编辑 `src/components/table/DataTable.tsx` 中的 `COLUMNS` 数组即可。

### 切换主题色

编辑 `src/app/globals.css` 中的 CSS 变量（`--color-accent` 等）。

## 设计原则

- **分层清晰** — UI 组件 / 业务逻辑 / 数据层各司其职
- **纯函数优先** — `useTable` hook 不与任何 DOM 耦合，可复用到其他页面
- **组件原子化** — Button / Badge 等基础组件独立封装，支持 variant/size 扩展
- **类型安全** — 所有组件 props 有完整 TypeScript 类型，`STATUS_STYLES` 使用 `Record<OrderStatus, ...>` 保证穷举

## License

MIT
