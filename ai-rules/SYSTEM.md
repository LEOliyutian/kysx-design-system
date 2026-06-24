# AI 设计工作系统提示

> 执行任何 UI 设计或组件开发任务前，必须先读取此文件。

## 项目概览

这是 KYSX 项目的设计执行规则中心，当前服务两个主要 Web 代码仓库：

| 项目 | 路径 | 技术栈 | 暗色模式 |
|------|------|--------|---------|
| 后台+前台 | `kysx-backend/` | Next.js 15 + React 19 + Tailwind v4 + shadcn/ui | `[data-theme='dark']` |
| 地图前端 | `kysx-front/` | Nuxt 4 + Vue 3 + @nuxt/ui | `.dark` 类 |

## 强制规则（违反即需重写）

### 颜色
- **禁止** 硬编码 hex、rgb、hsl、oklch 颜色值
- **必须** 使用语义 token（`text-on-surface`、`bg-panel`、`border-divider` 等）
- EAWS 危险等级色用专属 token：`bg-danger-{low|moderate|considerable|high|extreme}`
- 只有图表色（chart-1 到 chart-5）允许直接引用具体色板
- 错误示例：`text-[#333]`、`bg-[rgb(255,255,255)]`、`bg-destructive`（shadcn 遗留名，禁止使用）
- 正确示例：`text-on-surface`、`bg-surface`、`bg-operational-alert`

### 暗色模式
- 后端组件：使用 `dark:` 变体（Tailwind v4 自定义 variant `dark: (&:is([data-theme='dark'] *))`）
- 前端组件：使用 `dark:` 变体（@nuxt/ui 自动管理 `.dark` 类）
- **禁止** 在组件内手动检测主题，不得使用 `useColorMode()` 的值来条件渲染颜色

### 响应式
- 移动优先：先写 mobile 样式，再用断点类扩展
- 断点顺序：`sm:` → `md:` → `lg:` → `xl:` → `2xl:`
- 断点值：sm=40rem / md=48rem / lg=64rem / xl=80rem / 2xl=86rem

## 后端组件规范（Next.js + React + Tailwind v4）

### 样式写法
```tsx
// 正确：使用 cn() 合并类名
import { cn } from '@/utilities/cn'

<div className={cn('flex items-center gap-2 bg-panel text-on-panel', className)}>

// 正确：条件类名
<Button className={cn('bg-action text-on-action', isActive && 'ring-2 ring-focus-ring')}>

// 错误：不用 cn() 直接拼接字符串
<div className={`flex ${isActive ? 'bg-action' : 'bg-subtle'}`}>
```

### 组件结构
- 使用 shadcn/ui 组件优先（`@/components/ui/`）
- 自定义组件放 `src/components/`，文件名 PascalCase
- Props 类型定义在同文件顶部，使用 TypeScript interface

### 图标
- 统一使用 `lucide-react`
- 尺寸使用 `size` prop：`<Icon size={16} />`

## 前端组件规范（Nuxt + Vue + @nuxt/ui）

### 样式写法
```vue
<!-- 正确：使用 @nuxt/ui 组件 props -->
<UButton color="primary" variant="solid">操作</UButton>
<UBadge color="success">成功</UBadge>

<!-- 正确：需要自定义时用 Tailwind + 语义 token -->
<div class="bg-panel text-on-panel rounded-lg p-4">

<!-- 错误：绕过体系硬编码颜色 -->
<div class="bg-blue-500 text-white">
```

### 组件结构
- 使用 `<script setup lang="ts">` 语法
- 优先使用 @nuxt/ui 组件：UButton、UCard、UModal、UForm 等
- 图标使用 `@iconify-json/lucide`，通过 `i-lucide-*` 类名

## 语义 Token 使用场景

| Token | 使用场景 |
|-------|---------|
| `surface` / `on-surface` | 主界面背景和主文字（最高层级） |
| `panel` / `on-panel` | 操作面板、预报卡片、数据模块背景 |
| `overlay` / `on-overlay` | 下拉菜单、弹出层、工具提示 |
| `action` / `on-action` | 主操作按钮（提交、保存、确认） |
| `secondary-action` / `on-secondary-action` | 次要操作（取消、返回） |
| `subtle` / `on-subtle` | 辅助背景、非关键信息区、禁用状态标签 |
| `hover` / `on-hover` | 可点击区域的 hover 高亮 |
| `divider` | 面板边框、列表分隔线 |
| `field-border` | 输入框边框 |
| `focus-ring` | 键盘焦点环（不得移除） |
| `operational-alert` / `on-operational-alert` | 危险操作按钮（删除、强制覆盖）|
| `status-ok` | 系统状态正常、验证通过 |
| `status-caution` | 数据过期、连接缓慢、待确认 |
| `status-error` | API 失败、表单错误、网络中断 |
| `sidebar` / `on-sidebar` | 侧边导航栏背景和文字 |
| `sidebar-action` / `on-sidebar-action` | 侧边栏活动/选中项 |
| `sidebar-hover` | 侧边栏 hover 高亮 |
| `sidebar-divider` | 侧边栏分割线 |

## EAWS 危险等级 Token（只读，禁止修改值）

```tsx
// 危险等级专属 token — 对应 EAWS 国际标准 hex 值
<div className="bg-danger-low">          {/* Level 1 Low         #78b943 */}
<div className="bg-danger-moderate">     {/* Level 2 Moderate    #f5d327 */}
<div className="bg-danger-considerable"> {/* Level 3 Considerable #f08533 */}
<div className="bg-danger-high">         {/* Level 4 High        #d64545 */}
<div className="bg-danger-extreme">      {/* Level 5 Extreme     #5e2d79 */}

// 禁止：bg-[#d64545]、bg-destructive、任何绕过 token 的写法
// 禁止：将 EAWS 颜色用于非危险等级含义的 UI 元素
```

## 读取顺序建议

1. `ai-rules/SYSTEM.md`（本文件）
2. `tokens/colors.json`（默认 UI 语义 token）
3. `tokens/color.json`（后端 shadcn/Tailwind 兼容 token）
4. `tokens/avalanche.json`（雪崩域 token：危险等级、雪崩问题、地形等）
5. 对应平台的 conventions 文件：
   - 后端任务 → `ai-rules/tailwind-conventions.md`
   - 前端任务 → `ai-rules/nuxtui-conventions.md`
6. `ai-rules/component-checklist.md`（动手前的检查清单）

## Mountain Simulator 追加规则

如果任务明确属于 `Mountain Simulator / Training Engine`，在通用规则之外必须追加读取：

1. `project-brain/specs/2026-06-21-mountain-simulator-hd2d-art-direction-bible.md`
2. `ai-rules/mountain-simulator-hd2d-prompt-pack.md`
3. `ai-rules/mountain-simulator-hd2d-critique-checklist.md`

这组规则用于约束 `Simulator` 的 `Alpine HD-2D Expedition Interface`，目标是防止结果滑成通用 dashboard、学习中心或伪 JRPG 套皮。
