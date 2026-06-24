# 字体排版指南

## 字体策略

**后端（管理端）**：通过 `next/font` 动态加载，CSS 变量 `--font-sans` 和 `--font-mono` 在运行时注入。
**前端（地图端）**：静态定义中文优先字体栈，优先加载系统字体（零网络请求，快速渲染）。

## 中文排版优先级

前端字体栈：`'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', system-ui, sans-serif`

- macOS/iOS：PingFang SC
- Windows：Microsoft YaHei
- Linux/Android：Noto Sans SC（需预装）或 system-ui

## 标题层级

后端 globals.css 重置了所有标题的 font-weight 和 font-size（`font-weight: unset; font-size: unset`）。
**这意味着标题样式完全由 Tailwind 工具类控制**，h1-h6 标签只提供语义，不提供样式。

推荐标题大小：

```tsx
// 页面标题
<h1 className="text-3xl font-semibold text-foreground">页面标题</h1>

// 区块标题
<h2 className="text-xl font-semibold text-foreground">区块标题</h2>

// 卡片标题
<h3 className="text-base font-medium text-foreground">卡片标题</h3>

// 辅助标题
<h4 className="text-sm font-medium text-muted-foreground">辅助标题</h4>
```

## OpenType 特性

body 全局启用：`font-feature-settings: "ss01", "cv11"`

- ss01：备用字形集（针对数字、符号的优化形式）
- cv11：特定字符的变体形式

这由 globals.css 的 body 规则自动应用，无需手动设置。

## 代码和数字

数字密集型数据（传感器读数、坐标、风险数值）建议使用等宽字体：

```tsx
<span className="font-mono text-sm tabular-nums">32.5 cm</span>
<span className="font-mono text-xs text-muted-foreground">32.7643° N</span>
```

`tabular-nums` 确保数字等宽对齐，适合表格和数据列。
