# Component Rules

> 每个组件类型的具体规范。写任何组件前，找到对应类型，严格遵守。

---

## Cards — 普通数据卡片

```
Appearance:
- Border (1px divider color), not shadow — border signals containment, shadow signals floating
- Flat or very subtle background elevation (panel token)
- No gradient backgrounds
- No rounded corners larger than --radius

Content:
- Information density first — pack relevant data without decorative spacer
- Header: bold label + optional secondary info
- Body: structured data, not prose
- Footer: actions (if any) aligned right

Avoid:
- Hover glow effects
- Animated border on hover
- Decorative illustrations inside cards
- Empty space in cards used for aesthetics
```

---

## Danger Panels — 雪崩危险等级面板

**这是整个系统最高优先级的 UI 元素。**

```
Structure (required elements):
1. Danger level color — fills left border (8px) or full background at low opacity
2. Level number (1–5) — large, bold, immediately visible
3. Level label (低/中/较高/高/极高) — medium weight
4. Elevation zones — ALP / NTL / BTL with individual danger levels
5. Trend indicator (↑ → ↓) — if available

Visual requirements:
- Scannable in < 2 seconds
- Color must be from tokens/avalanche.json exactly — no custom colors
- High contrast: WCAG AA minimum
- Level number must be large (text-3xl minimum)
- Never truncate danger level label

Layout:
- Full-width panel preferred over card in corner
- Elevation zone breakdown shown in columns or rows
- Do not hide danger levels behind accordion/collapse by default

Avoid:
- Decorative icons that are not EAWS standard symbols
- Animations on the danger panel (it's not a notification)
- Using danger panel color as decorative background elsewhere on page
```

---

## Forecast Modules — 预报展示模块

```
Structure:
- Compact — no single-column full-width layouts for metadata
- Scan-friendly — numbers and labels aligned, consistent spacing
- Layered hierarchy:
  Level 1: Danger levels (most prominent)
  Level 2: Avalanche problems (type + aspect + elevation)
  Level 3: Weather summary
  Level 4: Snowpack description
  Level 5: Full text notes (collapsible if long)

Required fields always visible:
- forecast_date
- danger_alp / danger_tl / danger_btl (all three elevation zones)
- primary avalanche problem type
- valid time range

Data display:
- Dates in YYYY-MM-DD format, never relative ("2 days ago")
- Temperatures in °C with sign (+5°C / -12°C)
- Snow depth in cm (no decimals for whole values)
- Wind speed in km/h

Avoid:
- Hiding elevation zones behind tabs
- Using chart animation for static forecast data
- Generic "refresh to update" messages — show data timestamp instead
```

---

## Observation Forms — 野外观测表单

```
Field design:
- Large touch targets (min 44px height for all inputs)
- No floating labels — label always above field (snow glare visibility)
- Clear placeholder text in muted color
- Validation errors shown immediately below field, not in toast

Field order follows standard AIARE observation card:
1. Location / GPS / Elevation
2. Date / Time / Observer
3. Weather conditions
4. Snow surface
5. Snow profile layers (repeat group)
6. Stability tests (repeat group)
7. Photos
8. Conclusion

Special inputs:
- Aspect selector: compass rose UI, not dropdown
- Grain type: visual icon picker, not text dropdown
- GPS coordinates: show formatted (32.7643° N, 102.3521° E)

Avoid:
- Multi-step wizard for simple observations
- Auto-saving without clear confirmation
- Requiring network connection to fill form (offline-friendly design)
```

---

## Sidebars — 侧边导航/工具面板

```
Character: tool-oriented, GIS-inspired, dense

Structure:
- Top: primary navigation (pages)
- Middle: contextual tools (layer toggles, filters)
- Bottom: user info + settings
- Collapsible sections with chevron toggle, not cards

Visual:
- Background: sidebar token (slightly distinct from surface)
- Active item: sidebar-action token with strong left border (3px)
- Hover: sidebar-hover token
- Icons: lucide-react (size 16), monochrome unless status-coded

Width:
- Collapsed: 48–56px (icon only)
- Expanded: 240–280px
- No animated width transition longer than 200ms

Avoid:
- Decorative illustrations in sidebar
- Sidebar cards with elevation
- Bottom navigation bar on tablet-size screens (use sidebar)
```

---

## Maps — 地图视图

```
Base layer: Mapbox terrain style, no custom cartoon basemap
Overlays:
- Danger zones: solid fill at 40–60% opacity using avalanche.json colors
- Avalanche paths: outlined polygon, no fill
- Observation points: standard markers (circle + icon)
- Weather stations: distinct symbol from observation markers

Floating UI over map:
- UCard with shadow-lg (shadow is acceptable on floating map panels)
- Position: top-right for controls, bottom-right for legend
- Bottom sheet on mobile for details

Avoid:
- Oversaturated custom map style
- Animated pulsing markers for anything except active alerts
- Decorative 3D building layer on terrain views
- Blocking the map with large modals
```

---

## Status Indicators — 系统状态指示器

```
Status tokens: status-ok / status-caution / status-error (not EAWS colors)

Format: icon + label, never color alone
- ✓ 系统正常
- ⚠ 数据过期（12小时前）
- ✗ API 连接失败

Avoid:
- Using danger-level colors for system status
- Toast notifications that auto-dismiss for critical errors
- Spinner without time estimate for operations > 3 seconds
```
