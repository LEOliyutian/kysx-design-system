# KYSX Design System

> 这是 AI 与人类协作进行设计工作的主入口。第一次接触这个目录时，请先读完这个文件再动手。

## 先读索引

如果你是第一次进入这个目录，建议先看：

1. `00-index/INDEX.md`
2. `00-index/system-map.md`
3. `00-index/current-entry.md`

这个目录和 `kysx-brain` 的分工是：

- `kysx-brain`：项目知识、产品方向、设计决策背景
- `kysx-design-system`：设计规则、token、模式、平台适配

## 项目结构

```
kysx-design-system/
├── README.md                    ← 你在这里。AI 必读入口
├── tokens/                      ← 单一真相源（JSON）
│   ├── color.json               ← 所有颜色 token（OKLCh 格式，含亮/暗值）
│   ├── typography.json          ← 字体、字号、行高
│   ├── spacing.json             ← 间距、圆角、断点
│   └── motion.json              ← 动效时长、缓动、命名动画
├── themes/                      ← CSS 变量赋值（从 tokens 衍生）
│   ├── light.css                ← :root 亮色主题
│   └── dark.css                 ← [data-theme='dark'] 暗色主题
├── platform/                    ← 各项目消费 token 的适配层
│   ├── next-tailwind.css        ← 后端 globals.css 的变量块（可直接同步）
│   └── nuxt-ui.ts               ← 前端 nuxt.config.ts 的 ui.theme 配置
├── patterns/                    ← 设计模式规格（含代码示例）
│   ├── layout.md
│   ├── forms.md
│   └── data-display.md
├── guidelines/                  ← 设计原则（人读）
│   ├── color-usage.md
│   ├── typography.md
│   └── motion.md
└── ai-rules/                    ← AI 执行规则（机读，强制约束）
    ├── SYSTEM.md                ← 设计工作系统提示（每次必读）
    ├── color-rules.md           ← 颜色决策树和 do/don't
    ├── component-checklist.md   ← 写组件前的逐项检查单
    ├── mountain-simulator-hd2d-prompt-pack.md
    │                           ← Simulator 专用 HD-2D 生成规则
    ├── mountain-simulator-hd2d-critique-checklist.md
    │                           ← Simulator 专用审稿清单
    ├── tailwind-conventions.md  ← 后端 Tailwind v4 写法约束
    └── nuxtui-conventions.md    ← 前端 @nuxt/ui 写法约束
```

## 两个代码项目

| 属性 | 后端（管理端） | 前端（地图端） |
|------|------------|------------|
| 路径 | `kysx-backend/` | `kysx-front/` |
| 框架 | Next.js 15 + React 19 | Nuxt 4 + Vue 3 |
| 样式 | Tailwind v4 + shadcn/ui | @nuxt/ui v4 |
| 暗色模式触发 | `[data-theme='dark']` | `.dark` 类 |
| 颜色变量入口 | `src/app/(frontend)/globals.css` | `app/assets/css/main.css` |
| 组件工具函数 | `cn()` (tailwind-merge) | @nuxt/ui `color` prop |

## AI 工作流程

### 开始设计 / UI 任务前

1. 读 `ai-rules/SYSTEM.md`（核心约束）
2. 读 `tokens/colors.json`（了解默认 UI 语义 token）
3. 如需兼容后端变量体系，再读 `tokens/color.json`
4. 读对应平台的约束文件：
   - 后端 → `ai-rules/tailwind-conventions.md`
   - 前端 → `ai-rules/nuxtui-conventions.md`
5. 对照 `ai-rules/component-checklist.md` 逐项确认

### 开始 Mountain Simulator 相关设计前

除上述通用流程外，必须额外读取：

1. `project-brain/specs/2026-06-21-mountain-simulator-hd2d-art-direction-bible.md`
2. `ai-rules/mountain-simulator-hd2d-prompt-pack.md`
3. `ai-rules/mountain-simulator-hd2d-critique-checklist.md`

这三份文件只服务 `Mountain Simulator / Training Engine`，不作为全产品总规则替代物。

### 添加新颜色 token

1. 在 `tokens/color.json` 添加（含 value 和 dark 字段）
2. 更新 `themes/light.css` 和 `themes/dark.css`
3. 更新 `platform/next-tailwind.css` 的对应项目
4. 在后端 `globals.css` 的 `:root`、`[data-theme='dark']`、`@theme inline` 三处同步

### 修改断点 / 间距

1. 修改 `tokens/spacing.json`
2. 同步后端 `globals.css` 的 `@theme` 块
3. 同步后端 `src/cssVariables.js`（JS 端断点常量）

## 强制约束摘要

- **禁止** 硬编码任何颜色值（hex / rgb / hsl）
- **禁止** 使用 `bg-gray-*`、`text-gray-*` 等原始色板（应用层）
- **必须** 使用语义 token（`bg-primary`、`text-muted-foreground` 等）
- **必须** 支持暗色模式（使用 `dark:` 变体或 @nuxt/ui color props）
- **必须** 移动优先的响应式写法

完整规则见 `ai-rules/SYSTEM.md`。

## Token 是单一真相源

默认 UI 语义 token 以 `tokens/colors.json` 为准。
后端兼容映射以 `tokens/color.json` 为桥接层。
`themes/*.css`、`platform/*.css` 都只是从 token 衍生出来的同步副本。
**如果项目内变量与 token 不一致，以 token 为准，并把副本同步回去。**
