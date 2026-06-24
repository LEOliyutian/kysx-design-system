# Tailwind v4 写法约束（后端：kysx-backend）

## Tailwind v4 与 v3 的关键差异

```css
/* v4：@theme inline 注册颜色变量为工具类 */
@theme inline {
  --color-primary: var(--primary);  /* → bg-primary, text-primary, border-primary */
}

/* v4：自定义 variant */
@custom-variant dark (&:is([data-theme='dark'] *));

/* v4：不再需要 tailwind.config.js 的 colors 扩展，直接用 CSS 变量 */
```

## 类名写法顺序

遵循以下顺序编写类名（可读性，不影响功能）：

```
布局 → 尺寸 → 间距 → 排版 → 颜色 → 边框 → 特效 → 响应式 → 状态
```

```tsx
// 示例
<div className="flex items-center gap-2 w-full p-4 text-sm text-foreground bg-card border border-border rounded-lg shadow-sm hover:bg-accent md:p-6">
```

## cn() 函数

路径：`@/utilities/cn`（基于 `tailwind-merge` + `clsx`）

```tsx
import { cn } from '@/utilities/cn'

// 基础用法
cn('base-class', conditionalClass && 'conditional', className)

// 合并冲突类（tailwind-merge 处理）
cn('px-2 py-1', 'p-4')  // → 'p-4'（后者胜出）
```

## 动画

项目通过 `tw-animate-css` 扩展了动画工具类：

```tsx
// 进入动画（来自 tw-animate-css）
<div className="animate-in fade-in slide-in-from-top-2 duration-200">

// 退出动画
<div className="animate-out fade-out slide-out-to-bottom-2 duration-150">
```

## 容器

```tsx
// 使用项目定义的 .container（非 Tailwind 默认 container）
<div className="container">  // 自定义：fluid + max-width + padding-inline
```

## 常用组合模式

```tsx
// 卡片
<div className="bg-card text-card-foreground border border-border rounded-lg p-4 shadow-sm">

// 输入框
<input className="bg-background border border-input rounded-md px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-ring outline-none">

// 主操作按钮
<button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-md px-4 py-2 text-sm font-medium">

// 危险操作按钮
<button className="bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded-md px-4 py-2 text-sm font-medium">

// 分割线
<hr className="border-border">

// 占位文字
<span className="text-muted-foreground text-sm">

// 徽章/状态
<span className="bg-success/20 text-success rounded-full px-2 py-0.5 text-xs font-medium">成功</span>
<span className="bg-warning/20 text-warning rounded-full px-2 py-0.5 text-xs font-medium">警告</span>
<span className="bg-error/20 text-error rounded-full px-2 py-0.5 text-xs font-medium">错误</span>
```

## 暗色模式写法

```tsx
// 后端使用 data-theme='dark' 触发暗色，Tailwind 变体为 dark:
<div className="bg-white dark:bg-card text-black dark:text-foreground">

// 透明度修饰符
<div className="border border-border/50 dark:border-border">
```

## 禁止事项

```tsx
// 禁止：硬编码颜色
<div className="bg-[#f5f5f5]">              ✗
<div className="text-[rgb(51,51,51)]">       ✗
<div className="border-[hsl(0,0%,85%)]">     ✗

// 禁止：使用 Tailwind 原始色板（应用层）
<div className="bg-gray-100">                ✗  (应用 bg-background 或 bg-muted)
<div className="text-gray-500">              ✗  (应用 text-muted-foreground)
<div className="bg-red-500">                 ✗  (应用 bg-destructive)

// 例外：图表色和品牌推广元素可以使用原始色板
```
