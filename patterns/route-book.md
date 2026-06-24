# 路书内容中枢 — 组件模式与 Token

> 适用：`kysx-front`（Nuxt4 + @nuxt/ui v4）。2026-06-03 随路书内容中枢落地。
> 原则：不新增颜色值，复用 `tokens/alpine-light.md` 的 `--ui-*` / `--token-*` 与 @nuxt/ui `color` prop。
> 本文件记录的是**组件级模式 token**（壳、卡片密度、tab、时间轴、事故类型配色映射），保证后续路书相关页面视觉一致。

## 1. 页面壳（与 `areas/index.vue` 一致）

```
最外层：app-page-shell min-h-screen bg-[var(--ui-bg)] text-[var(--ui-text)]
主区：  mx-auto w-full max-w-[1400px]（列表） / max-w-5xl（详情） px-4~5
眉标：  text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--ui-text-muted)]
标题：  text-2xl md:text-3xl font-semibold tracking-tight
```

## 2. 卡片 / 面板

| 用途 | 类 |
|---|---|
| 基础卡片/面板 | `rounded-lg border border-white/10 bg-white/5 p-4` |
| 卡片内嵌块（详情字段块） | `rounded-lg border border-white/10 bg-white/[0.04] p-4` |
| 可点击卡片 hover | `hover:border-white/20 hover:bg-white/[0.07]`（列表）/ `bg-white/[0.06]`（静态强调） |
| 次要文本 | `text-[var(--ui-text-muted)]` |
| 卡片正文行高 | `text-[13px] leading-relaxed`；多行截断 `line-clamp-2` |

## 3. 分段 Tab（路线详情：概览 / 攀登报告 / 事故报告）

不使用 UTabs（v4 slot API 不稳定），用轻量分段控件，token 化高亮：

```
容器：  flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 p-1
按钮：  flex-1 rounded-md px-3 py-2 text-[13px] font-medium
激活：  bg-white/[0.1] text-[var(--ui-text)]
非激活：text-[var(--ui-text-muted)] hover:text-[var(--ui-text)]
计数：  <UBadge color="neutral" variant="soft" size="sm">{count}</UBadge>
```

## 4. 攀登报告时间轴

同一路线多份带日期报告 → 左竖线时间轴（PRD §5.2 同线多报告）：

```
列表：ol relative ml-2 grid gap-4 border-l border-white/10 pl-5
节点：absolute -left-[26px] top-5 size-2.5 rounded-full bg-primary ring-4 ring-[var(--ui-bg)]
日期：text-[12px] text-[var(--ui-text-muted)]，右上角
标签：风格/人数/用时/季节 → <UBadge>（见下表）
```

## 5. 徽章配色映射（语义 token，非 EAWS）

> ⚠️ 禁止借用 EAWS danger token（`danger-*`）表达非危险等级语义。事故/报告标签一律用通用语义色。

| 场景 | color | variant |
|---|---|---|
| 难度 grade | `primary` | `soft` |
| 路线类型 / 季节 / 段数 / 风格 / 人数 | `neutral` | `soft`（强调）/ `outline`（弱） |
| 原文链接 | `primary` 文本链接 + `i-lucide-external-link` | — |

事故类型 → 徽章 color（`INCIDENT_TYPE_LABELS` 同源，见 `app/types/crag.ts`）：

| 事故类型 | 值 | color |
|---|---|---|
| 滑坠 | fall | `error` |
| 雪崩 | avalanche | `error` |
| 落石 | rockfall | `warning` |
| 高反 | altitude_sickness | `warning` |
| 冰崩 | icefall | `info` |
| 其他 | other | `neutral` |

## 6. 加载 / 空状态

- 加载：卡片骨架用 `loading-shimmer`（`main.css`）占位，保持卡片网格结构。
- 空态：`flex flex-col items-center justify-center` + `<UIcon class="size-9~10 text-[var(--ui-text-muted)]">` + 说明文案。
  - 路线列表空：`i-lucide-mountain`；攀登报告空：`i-lucide-notebook-pen`；事故空：`i-lucide-triangle-alert`。

## 7. 关联

- IA 决策：`kysx-front/project-brain/decisions/2026-06-03-route-book-ia-content-hub.md`
- 内容模型：`D:\本机数据\路书系统\PRD.md` §5、`路书卡模板-v0.2.md`
- 颜色 token 源：`kysx-design-system/tokens/alpine-light.md`、`ai-rules/SYSTEM.md`
