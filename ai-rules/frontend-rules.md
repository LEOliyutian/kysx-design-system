# Frontend Rules

> 适用于所有 AI（Claude、Cursor、Copilot、GPT）在 KYSX 项目中生成任何 UI 代码。
> 违反这些规则的输出必须被拒绝并重新生成。

---

## 绝对禁止（Absolute Prohibitions）

```
NEVER hardcode colors — always use semantic tokens from tokens/colors.json, tokens/color.json, or tokens/avalanche.json
NEVER hardcode spacing values — always use spacing scale from tokens/spacing.json
NEVER generate trendy startup UI
NEVER apply glassmorphism
NEVER use frosted glass effects (backdrop-filter: blur on decorative panels)
NEVER use excessive gradients on non-map elements
NEVER use oversized border-radius (pill buttons, round cards)
NEVER add celebratory or playful animations
NEVER use oversized padding that wastes operational screen space
NEVER use light, thin font weights for critical data
NEVER use danger colors (red, orange, yellow, purple from EAWS scale) for decorative purposes
```

---

## 布局原则

```
Operational layouts over decorative layouts
Maps and forecasting panels are primary UI elements — give them the most space
Sidebars are tool panels, not decorative chrome
Avoid oversized hero sections, splash screens, or landing page layouts
Grid-based containment — elements should align to a visible grid
Information density: show more data per screen area, not less
Breathable but dense — space serves readability, not aesthetics
```

---

## 色彩规则

```
Red (#d64545) is reserved for danger-high (EAWS Level 4) only
Purple (#5e2d79) is reserved for danger-extreme (EAWS Level 5) only
Orange (#f08533) is reserved for danger-considerable (EAWS Level 3) only
Yellow (#f5d327) is reserved for danger-moderate (EAWS Level 2) only
Green (#78b943) is reserved for danger-low (EAWS Level 1) only

All default UI colors must come from tokens/colors.json
Use tokens/color.json only when maintaining backend shadcn compatibility
Use status-ok, status-caution, status-error for system feedback (not EAWS danger colors)
Use operational-alert for dangerous UI actions (delete, override)
```

---

## 环境约束规则

```
Touch targets must be minimum 44px (prefer 56px for gloved hand use)
Never rely on subtle color differences for critical information
Contrast ratio must be WCAG AA minimum (4.5:1 for text)
Prefer dark backgrounds — users operate in bright outdoor environments
All critical information must be readable without color (use icons + text alongside color)
Never use tooltip-only critical information (glare conditions, can't hover on mobile)
```

---

## 平台差异规则

### Next.js 后端（React / `kysx-backend`）
```
Use cn() from @/utilities/cn for className composition
Use shadcn/ui components from src/components/ui/
Use tailwind dark: variant for dark mode (triggered by [data-theme='dark'])
Use lucide-react for icons (size prop, not w-* h-*)
```

### Nuxt 前端（Vue / `kysx-front`）
```
Use @nuxt/ui components (UButton, UCard, UBadge, etc.) over raw HTML
Use color prop on @nuxt/ui components, not hardcoded classes
Use i-lucide-* icon classes via @iconify-json/lucide
Dark mode managed by @nuxt/ui automatically (.dark class)
```

---

## 输出验证

生成 UI 后，自问：

1. 这看起来像 GIS 操作系统还是 SaaS 网站？
2. 如果有人死亡，危险等级颜色是否立即可见？
3. 戴手套的用户能否点击所有按钮？
4. 在强阳光下屏幕亮度调最高，能否读清关键数据？
5. 所有颜色都来自 semantic token，还是有硬编码？

如果任一问题答案不满意，重新生成。
