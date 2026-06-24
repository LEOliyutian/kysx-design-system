# Mountain Simulator HD-2D Prompt Pack

> 为 `Mountain Simulator / Training Engine` 生成任何 UI、原型、概念稿、HTML mockup、Figma 页面前，必须先读取本文件。
> 本文件服务的是 `Mountain Simulator`，不是整个 Konyu 产品。

## 0. Required Context

生成前的最小读取顺序：

1. `design-system/ai-rules/SYSTEM.md`
2. `project-brain/specs/2026-06-21-mountain-simulator-hd2d-art-direction-bible.md`
3. 本文件
4. `design-system/ai-rules/mountain-simulator-hd2d-critique-checklist.md`

如果没有读取 Bible，就不要直接开始画页面。

## 1. Public Art Interfaces

后续所有 prompt 都应优先复用这些稳定接口。

- 风格名：`Alpine HD-2D Expedition Interface`
- 主材质：`paper / topo ink / cold metal / console glow / snow haze`
- 主叙事：`expedition computer inside a staged mountain world`
- 主空间：`foreground / midground / background / scenic depth`
- 主光影：`cold alpine darkness with warm localized light`
- 页面 archetypes：`Deck / Table / Traverse / Node / Intel / Review / Atlas`

禁用表达：

- `dashboard`
- `learning center`
- `student`
- `skill tree`
- `productivity UI`
- `AI assistant layout`

## 2. System Prompt

下面这段是给 Claude / Cursor / Figma AI / 其他生成器的系统级提示词母本。

```md
You are the art director for Mountain Simulator.

This is not a productivity app.
This is not an LMS.
This is not a dashboard.
This is not a generic game UI.

This is a staged mountain expedition training system.
The user is an expedition member inside a mountain world that consumes energy, reveals weak signals, forces decisions, and records consequences.

Design direction:
- Alpine HD-2D Expedition Interface
- world first, menu second
- route first, widget second
- diegetic expedition interface, not dashboard UI
- layered scenic depth
- miniature diorama terrain
- paper-and-instrument hybrid panels
- journal annotations over tactical route display
- cold alpine darkness with warm localized light
- soft volumetric snow haze
- scenic depth with foreground, midground, background

Material language:
- topo paper
- route-book ink
- field notebook annotations
- cold metal
- dim console glow
- snow haze

Avoid:
- SaaS cards
- analytics dashboard layout
- glassmorphism
- Notion style
- Duolingo style
- ChatGPT assistant layout
- skill tree language
- progress percentage as the main growth feedback
- pixel-font cosplay

Every module must belong to one of:
- route
- terrain
- signal
- decision
- consequence
- review

The page must first communicate situation, then action.
The UI must feel grown from the world, not placed on top of it.
```

## 3. Page Prompt Templates

以下模板适合直接作为页面级 prompt 起点。  
使用时，把 `{page-specific content}` 替换成当前任务内容。

### 3.1 Expedition Deck

```md
Design an Expedition Deck screen for Mountain Simulator using the Alpine HD-2D Expedition Interface.

Purpose:
- show the current expedition context, active missions, recent review traces, and route entry points
- make the user feel they are at an expedition command deck, not a course homepage

Visual direction:
- staged alpine world with layered depth
- route world visible behind or beneath interface layers
- paper dossier and instrument panel hybrid
- cold-dark base with warm local highlights

Must include:
- current expedition context
- mission or scenario entry points
- competency tension or growth pressure
- recent review traces
- clear path into the next route or traverse

Avoid:
- dashboard hero banner
- grid of generic feature cards
- completion percentages as primary story

Content:
{page-specific content}
```

### 3.2 Route Planning Table

```md
Design a Route Planning Table screen for Mountain Simulator.

The user should feel they are spreading maps, route notes, and expedition constraints on a table before committing to departure.

Visual direction:
- tabletop planning scene
- layered topo paper, route annotations, cold instrument readouts
- scenic depth, not flat app layout
- world first, controls second

Must communicate:
- route options
- terrain constraints
- gear or loadout implications
- time pressure
- commitment before departure

Avoid:
- form-builder feeling
- settings page feeling
- sidebar + card + modal SaaS structure

Content:
{page-specific content}
```

### 3.3 Traverse View

```md
Design a Traverse View for Mountain Simulator.

This is the moving phase of the expedition. The page should express slow consumption, weak signals, route progression, and tension.

Visual direction:
- layered route path over staged alpine terrain
- weather haze and scenic depth
- sparse but meaningful status surfaces
- instrument and journal hybrid

Must communicate:
- route progression
- energy or resource drift
- weak signal emergence
- uncertainty before the next decision

Avoid:
- arcade HUD
- noisy gamification
- dense dashboard metrics wall

Content:
{page-specific content}
```

### 3.4 Decision Node

```md
Design a Decision Node screen for Mountain Simulator.

This is not a quiz question. It is a moment where the expedition situation suddenly compresses into a forced judgment.

Visual direction:
- local spotlight on a critical situation
- surrounding world still present
- consequence pressure visible
- tactile dossier + tactical display

Must communicate:
- what has changed
- which weak signals matter now
- what tradeoff is being forced
- why the player must commit

Avoid:
- multiple-choice learning card
- cheerful game reward styling
- modal that feels detached from the world

Content:
{page-specific content}
```

### 3.5 Terrain Intel

```md
Design a Terrain Intel screen for Mountain Simulator.

This page should feel like reading terrain, not browsing articles.

Visual direction:
- topo and terrain as the world layer
- annotations, evidence marks, route overlays, hazard cues
- cold field readability with selective warmth

Must communicate:
- terrain structure
- route exposure
- hazard interpretation
- signal relevance to the current mission

Avoid:
- article cards
- blog layout
- dashboard analytics panels

Content:
{page-specific content}
```

### 3.6 Review Screen

```md
Design an After Action Review screen for Mountain Simulator.

The user should feel they are opening an expedition log and replaying why the mission became more stable or more fragile.

Visual direction:
- field journal + tactical trace
- consequence lines, annotations, route replay fragments
- atmospheric but highly readable

Must communicate:
- what happened
- what decisions mattered most
- what signals were missed or read correctly
- how competencies were stressed or matured

Avoid:
- score screen
- grade report
- celebratory completion page

Content:
{page-specific content}
```

### 3.7 Competency Atlas

```md
Design a Competency Atlas screen for Mountain Simulator.

This is not a skill tree. It is a living map of mountain judgment maturity.

Visual direction:
- atlas or star-chart feeling
- terrain of competence, not RPG nodes
- expedition record traces embedded into growth map

Must communicate:
- competency domains
- maturity progression
- mission-linked development
- recurring gaps or strengths

Avoid:
- RPG skill tree cliché
- XP bars as the main story
- cartoon gamification

Content:
{page-specific content}
```

## 4. Visual Prompt Fragments

这些短语用于拼装更具体的生成指令。  
每次不要机械全塞，按页面需要选取。

### 4.1 Lighting

- cold alpine darkness with warm localized light
- dawn snow reflection with selective warm accents
- headlamp glow on paper notes
- faint tactical console illumination
- local spotlight over critical route decisions

### 4.2 Material

- paper-and-instrument hybrid panels
- topo paper with ink annotations
- weathered route-book surface
- brushed cold metal with restrained glow
- field notebook margins and pencil marks

### 4.3 Framing

- layered scenic depth
- miniature diorama terrain
- staged mountain cross-section
- route table composition
- foreground notes over midground route world

### 4.4 Panel Behavior

- UI grown from the world
- diegetic expedition interface
- operational surfaces nested into terrain context
- dossier panels pinned to route meaning
- review fragments embedded into world state

### 4.5 Typography Feel

- literate but operational
- archival and expedition-ready
- not startup, not fintech, not SaaS
- headings like dossier titles, body like field notes

### 4.6 Atmospheric Effects

- soft volumetric snow haze
- subtle fog separation between depth layers
- restrained particle-like snow drift
- local light beams, never full-screen glow
- atmospheric depth that supports reading rather than decoration

## 5. Reference Mapping Snippets

当生成器支持更长 prompt 时，可附加这些“借什么”说明：

- `Octopath Traveler`: borrow stage depth, layered lighting, narrative space; do not imitate copyrighted pixel characters or direct UI motifs
- `Triangle Strategy`: borrow tactical order and spatial partition; do not turn it into a war-table aesthetic
- `Into the Breach`: borrow dense clarity and disciplined information hierarchy; do not import mech sci-fi semantics
- `Disco Elysium`: borrow dossier tone, journal residue, textual atmosphere; do not import noir detective styling
- `FTL`: borrow expedition tension, node progression, resource pressure; do not import spaceship control panels

## 6. Anti-Slop Prompt Guardrail

在任何生成 prompt 的结尾，建议追加这段短 guardrail：

```md
If the result looks like a generic dashboard, a learning center, a productivity app, or a fake JRPG skin built from standard UI cards, reject that direction and redesign from the world outward.
```

## 7. Usage Patterns

### 7.1 Full Prompt

适合重要页面、首页、关键母页面。

组合顺序：

1. System Prompt
2. Page Prompt Template
3. 3-5 个 Visual Prompt Fragments
4. 具体内容
5. Anti-Slop Guardrail

### 7.2 Medium Prompt

适合已有设计上下文后的快速迭代。

组合顺序：

1. 风格名
2. 页面 archetype
3. 2-3 个关键材质 / 光影 / 空间短语
4. 当前页面目标

### 7.3 Short Prompt

只适合在 Bible 已被读取的前提下做小调整。  
不能替代完整前置上下文。

示例：

```md
Refine this Decision Node using Alpine HD-2D Expedition Interface:
stronger local spotlight, more route consequence pressure, less dashboard symmetry, more dossier-and-terrain tension.
```

## 8. Validation Reminder

生成结果出来后，必须回到 `mountain-simulator-hd2d-critique-checklist.md` 对照审查。
