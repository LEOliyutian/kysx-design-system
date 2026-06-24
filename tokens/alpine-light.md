# Alpine Light — 全项目浅色设计系统（Design Tokens）

> Konyu 吉克普林雪崩风险管理平台 · 单一浅色主题。
> 风格：Data-Dense Dashboard（数据密集仪表盘）+ 经典编排美学。
> 适配：户外 / 高山 / 安全 / GIS / 数据可视化。无明暗切换，全站浅色。
> 由 ui-ux-pro-max 设计引擎推荐（蓝色数据 + 琥珀高亮）+ CJK 安全字体化。

---

## 设计理念

- **冷静、精确、可信**：安全决策平台，信息密度高，颜色克制，对比清晰。
- **深阿尔卑斯蓝为骨**：专业、可信赖、与地图/GIS 视觉语言天然契合。
- **暖琥珀为点睛**：仅用于高亮/激活/关键 CTA，与蓝色形成经典冷暖对比。
- **冷 slate 中性**：极浅冷蓝灰背景 + 纯白卡片，层次分明不刺眼。
- **衬线标题 + 无衬线正文**：经典编排，提升审美高度，同时保持数据可读。

---

## 1. 调色板（Color — 具体值）

### 1.1 品牌 / 主色（深阿尔卑斯蓝）
| Token | Hex | 用途 |
|-------|-----|------|
| `--brand-50`  | #eff6ff | 主色超浅底（选中行、tag 底） |
| `--brand-100` | #dbeafe | 浅底 / hover 底 |
| `--brand-200` | #bfdbfe | 边框强调 |
| `--brand-300` | #93c5fd | 禁用主色 |
| `--brand-400` | #60a5fa | 次级强调 |
| `--brand-500` | #3b82f6 | 链接 / 交互文字 |
| `--brand-600` | #2563eb | 主操作 hover |
| **`--brand-700`** | **#1d4ed8** | **主操作 / 品牌主色（默认）** |
| `--brand-800` | #1e40af | 主操作 active / 深强调 |
| `--brand-900` | #1e3a8a | 标题强调蓝 |

> 经典取舍：主色用 `brand-700 #1d4ed8`（沉稳深蓝），而非亮蓝 500，更显经典与权威。

### 1.2 强调 / 高亮（暖琥珀）
| Token | Hex | 用途 |
|-------|-----|------|
| `--accent-400` | #fbbf24 | 高亮浅 |
| **`--accent-500`** | **#f59e0b** | **高亮 / 激活 / 关键 CTA（克制使用）** |
| `--accent-600` | #d97706 | accent hover / 警示文字 |

### 1.3 中性（冷 slate）
| Token | Hex | 用途 |
|-------|-----|------|
| `--bg`            | #f8fafc | 页面画布背景（slate-50） |
| `--surface`       | #ffffff | 卡片 / 面板 / 浮层 |
| `--surface-muted` | #f1f5f9 | 弱化区 / 次级背景（slate-100） |
| `--surface-hover` | #f1f5f9 | 可点区 hover 底 |
| `--border`        | #e2e8f0 | 分割线 / 卡片边框（slate-200） |
| `--border-strong` | #cbd5e1 | 输入框 / 强分隔（slate-300） |
| `--text`          | #0f172a | 主文字（slate-900，4.5:1+） |
| `--text-secondary`| #334155 | 次要文字（slate-700） |
| `--text-muted`    | #475569 | 辅助文字 / 标签（slate-600，正文弱化下限） |
| `--text-dimmed`   | #94a3b8 | 仅非关键（时间戳、占位，slate-400） |

> 无障碍下限：正文弱化不得浅于 `--text-muted #475569`；`--text-dimmed` 仅用于非信息性元素。

### 1.4 语义状态（系统态，非危险等级）
| Token | Hex | 用途 |
|-------|-----|------|
| `--success` | #059669 | 成功 / 连接正常 / 验证通过（emerald-600） |
| `--warning` | #d97706 | 谨慎 / 数据过期 / 待确认（amber-600） |
| `--error`   | #dc2626 | 错误 / API 失败 / 表单错误（red-600） |
| `--info`    | #2563eb | 信息提示（blue-600） |

状态徽章写法：`bg-{state}/12 text-{state}`（浅底深字）。

### 1.5 EAWS 危险等级（领域固定色，国际标准，禁改）
| 等级 | Token | Hex |
|------|-------|-----|
| 1 低   | `--danger-low`          | #78b943 |
| 2 中   | `--danger-moderate`     | #f5d327 |
| 3 较高 | `--danger-considerable` | #f08533 |
| 4 高   | `--danger-high`         | #d64545 |
| 5 极高 | `--danger-extreme`      | #5e2d79 |

> 危险等级色只用于危险等级；不得用于普通 UI；必须同时有文字/图标（颜色非唯一信息载体）。

### 1.6 图表色（数据可视化，允许直接引用）
| Token | Hex |
|-------|-----|
| `--chart-1` | #2563eb（蓝·气温/主序列） |
| `--chart-2` | #0d9488（青·降雪，teal-600） |
| `--chart-3` | #f59e0b（琥珀·风速） |
| `--chart-4` | #7c3aed（紫·第四序列，violet-600） |
| `--chart-5` | #db2777（玫红·第五序列，pink-600） |

---

## 2. 字体排印（Typography — CJK 安全的经典搭配）

| 角色 | 字体栈 | 用途 |
|------|--------|------|
| Display / 标题 | `'Noto Serif SC', 'Songti SC', 'SimSun', serif` | 页面大标题、区块标题——经典衬线，提升审美 |
| Body / UI | `'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', system-ui, sans-serif` | 正文、控件、表格——清晰高可读 |
| 数值 / Mono | `'JetBrains Mono', 'SF Mono', ui-monospace, monospace` | 坐标、海拔、难度等级、代码——等宽对齐 |

### 类型刻度（1.25 大三度模数）
| Token | px / rem | 用途 |
|-------|----------|------|
| `--text-xs`  | 12 / 0.75rem | 标签、时间戳 |
| `--text-sm`  | 14 / 0.875rem | 辅助、表格 |
| `--text-base`| 16 / 1rem | 正文（移动端最小 16） |
| `--text-lg`  | 20 / 1.25rem | 小标题 |
| `--text-xl`  | 25 / 1.563rem | 卡片标题 |
| `--text-2xl` | 31 / 1.953rem | 区块标题 |
| `--text-3xl` | 39 / 2.441rem | 页面标题 |
| `--text-4xl` | 49 / 3.052rem | Hero 展示 |

- 行高：正文 1.65；标题 1.2；密集表格 1.4。
- 字重：正文 400 / 中 500 / 半粗 600；标题 600–700。
- 行长：正文 65–75 字符（中文约 30–38 字）。
- 微标签（kicker）：`text-xs font-semibold uppercase tracking-[0.14em] text-brand-700/70`。

---

## 3. 间距 / 圆角 / 阴影 / 层级

### 间距（4px 基准）
`--space-1:4` `2:8` `3:12` `4:16` `5:20` `6:24` `8:32` `10:40` `12:48` `16:64`

### 圆角（克制，面板禁全圆）
| Token | 值 |
|-------|-----|
| `--radius-sm` | 6px |
| `--radius-md` | 8px |
| `--radius-base` | 10px（0.625rem，主圆角） |
| `--radius-lg` | 14px |
| `--radius-full` | 9999px（仅徽章/头像） |

### 阴影 / 高度（冷 slate 软投影）
| Token | 值 |
|-------|-----|
| `--shadow-xs` | 0 1px 2px rgba(15,23,42,.04) |
| `--shadow-sm` | 0 1px 3px rgba(15,23,42,.06), 0 1px 2px rgba(15,23,42,.04) |
| `--shadow-md` | 0 4px 12px rgba(15,23,42,.08) |
| `--shadow-lg` | 0 12px 28px rgba(15,23,42,.10) |
| `--focus-ring` | 0 0 0 3px rgba(37,99,235,.35) |

### Z 轴刻度
`base:0` `dropdown:10` `sticky:20` `overlay:30` `modal:40` `toast:50`

### 动效
- 微交互 150–200ms ease-out；标准 250ms；强调 350ms。
- 只动 `transform`/`opacity`；hover 用颜色/阴影，不用缩放（防布局抖动）。
- 必须尊重 `prefers-reduced-motion`。

---

## 4. 语义角色映射（@nuxt/ui --ui-* / 后端 token）

map 端（@nuxt/ui）`app.config.ts`：`primary: 'blue'`、`neutral: 'slate'` → 生成浅色 `--ui-*`：
| --ui-* | 对应本规范 |
|--------|-----------|
| `--ui-bg` | `--bg` #f8fafc |
| `--ui-bg-elevated` | `--surface` #fff |
| `--ui-bg-muted` | `--surface-muted` #f1f5f9 |
| `--ui-text` | `--text` #0f172a |
| `--ui-text-muted` | `--text-muted` #475569 |
| `--ui-text-dimmed` | `--text-dimmed` #94a3b8 |
| `--ui-border` | `--border` #e2e8f0 |
| `--ui-primary` | `--brand-700` #1d4ed8 |

---

## 5. 地图表面例外（Map Surface）

地图沉浸面分三类，浅色方案下的处理：
- **地图叠加 chrome**（控件、面板、弹层）→ 浅色 token（`--surface` 白底 + `--border` + `--shadow-md`），浮在影像上用 `bg-white/85 backdrop-blur`。
- **影像底图**（Cesium 卫星 / MapTiler）→ 影像本身，不计明暗；叠加 UI 走浅色 chrome。
- **数据地图**（echarts 中国总览）→ 浅色化：陆地 `--surface-muted`、省界 `--border`、区域填充 `--brand-500/16`、高亮 `--accent-500`、标签 `--text-muted`。
- **Topo 线路图**（crag，照片上画线）→ 照片上为保证线条对比，**允许局部深色**（照片本身偏暗），但容器 chrome 用浅色；属唯一可深色例外，需在组件注明。

---

## 6. 实施落点（写入代码的 token）

1. `konyu-web/app/assets/css/main.css` `@theme` → 写入 §1 全部 `--brand-*`/`--accent-*`/中性/语义/图表/圆角/阴影 CSS 变量 + §2 字体栈与刻度。
2. `konyu-web/app/app.config.ts` → 保持 `primary: blue` / `neutral: slate`（已是浅色基础）。
3. `konyu-web/nuxt.config.ts` → `colorMode.preference: 'light'`（单一浅色，无切换）。
4. `konyu-web/app/app.vue` → 锁定 light。
5. 后端 `design-system/themes/light.css` / `tokens/colors.json` → 后续同步品牌蓝（当前为中性灰，跨端品牌统一时调整）。
6. 字体：引入 Noto Serif SC（标题）、JetBrains Mono（数值）——经 `@nuxt/fonts` 或本地，避免外网阻塞。

---

## 7. 反模式（Avoid）

- ✗ emoji 作 icon（统一 lucide SVG）。
- ✗ 正文用浅于 `--text-muted` 的灰。
- ✗ 玻璃卡片浅色下用 `bg-white/10`（太透），改 `bg-white/85`。
- ✗ 边框用 `border-white/10`（浅色下不可见），改 `--border`。
- ✗ 危险等级色用于非危险 UI。
- ✗ hover 用 scale 位移；过度装饰；面板全圆角。
