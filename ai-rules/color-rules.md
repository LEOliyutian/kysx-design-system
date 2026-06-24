# 颜色使用规则

## 语义层是强制边界

Token 名称体现"用途"，不体现"颜色值"。

```
✓ bg-destructive     → 危险操作
✗ bg-red-500         → 这是颜色描述，不是语义
```

## 决策树：选哪个 token？

```
文字颜色
├── 主要内容文字 → text-foreground
├── 辅助/次要文字、占位符 → text-muted-foreground
├── 在彩色背景上（primary、destructive等）→ 用对应的 *-foreground
└── 状态文字（成功、警告、错误）→ text-success / text-warning / text-error

背景颜色
├── 页面背景 → bg-background
├── 卡片、面板 → bg-card
├── 输入框 → bg-background（带 border-input）
├── 弹出层（dropdown、popover）→ bg-popover
├── hover 高亮 → bg-accent
├── 弱化内容区域 → bg-muted
└── 侧边栏 → bg-sidebar

边框颜色
├── 通用分割线、卡片边框 → border-border
├── 输入框边框 → border-input
└── 焦点环 → ring-ring（配合 focus-visible:ring-2）
```

## 透明度修饰符用法

```tsx
// 合法：在 token 上使用透明度
<div className="bg-primary/10">          // 主色 10% 透明
<div className="border-border/50">       // 边框 50% 透明
<div className="bg-destructive/20">      // 危险色背景浅色版

// 状态徽章标准写法
<span className="bg-success/20 text-success">成功</span>
<span className="bg-warning/20 text-warning">警告</span>
<span className="bg-error/20 text-error">错误</span>
```

## 亮/暗色主题的 token 对应关系

| Token | 亮色值（OKLCh） | 暗色值（OKLCh） | 视觉感受 |
|-------|----------------|----------------|---------|
| background | oklch(1 0 0) | oklch(0.145 0 0) | 白 / 近黑 |
| foreground | oklch(0.145 0 0) | oklch(0.985 0 0) | 近黑 / 近白 |
| muted-foreground | oklch(0.556 0 0) | oklch(0.708 0 0) | 中灰 / 浅灰 |
| primary | oklch(0.205 0 0) | oklch(0.922 0 0) | 深灰 / 浅灰（中性风格）|
| destructive | oklch(0.577 0.245 27.325) | oklch(0.704 0.191 22.216) | 红 / 浅红 |
| success | oklch(0.596 0.163 163.225) | 同左 | 绿 |
| warning | oklch(0.828 0.189 84.429) | 同左 | 黄 |
| border | oklch(0.922 0 0) | oklch(1 0 0 / 10%) | 浅灰 / 半透明白 |

完整值见：`tokens/color.json`

## 平台颜色体系差异

后端（Next.js）与前端（Nuxt/Map）的品牌色存在有意差异：

| 项目 | primary 色 | 原因 |
|------|-----------|------|
| kysx-backend | 中性灰（oklch 0.205） | shadcn/ui 默认风格 |
| kysx-front | 蓝色系（--color-blue-*） | 地图/户外产品视觉语言 |

如需统一品牌色，需要同时修改：
1. `tokens/color.json` 的 primary 值
2. `themes/light.css` 和 `themes/dark.css`
3. `platform/nuxt-ui.ts` 的 primary 配置
4. 后端 `globals.css` 的 --primary 变量
