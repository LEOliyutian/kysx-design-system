# Konyu Design Principles

## Core Philosophy

Konyu is a **Mountain Risk OS** — a professional alpine risk operating system, not a consumer weather app or SaaS dashboard.

The interface should feel:
- calm
- precise
- trustworthy
- field-ready
- information-dense
- operational

Never playful.
Never trendy.
Never social-media styled.

---

## Information Hierarchy

Critical information must dominate visually.

Danger levels, avalanche problems, terrain exposure, and weather shifts should always have the highest visual priority.

Decorative UI must never compete with operational information.

The five EAWS danger levels are the highest-priority visual elements in the entire system. No other element may use their color range decoratively.

---

## Visual Tone

The UI should resemble:
- Alpine forecasting tools (EAWS, Avalanche Canada)
- GIS and mapping systems (ArcGIS, SwissTopo, QGIS)
- Aviation weather interfaces (Windy Pro, aviation METARs)
- Expedition and rescue equipment dashboards
- Mountain rescue coordination systems
- AIARE field observation cards

NOT:
- Startup landing pages
- Crypto or fintech dashboards
- Gaming UI
- Glossy SaaS apps
- Social media interfaces
- Consumer lifestyle apps

---

## Color Philosophy

Colors are semantic. Every color has operational meaning.

**Red is reserved for operational danger only.**
Red in this system means: people may die. Do not use it decoratively.

Danger level colors correspond exactly to EAWS international standards.
They are fixed. They are not brandable. They are not themeable.

```
Level 1 Low          #78b943  green
Level 2 Moderate     #f5d327  yellow
Level 3 Considerable #f08533  orange
Level 4 High         #d64545  red
Level 5 Extreme      #5e2d79  purple
```

Avoid:
- Excessive gradients that obscure data
- Oversaturated color palettes for decorative purposes
- Using danger colors as UI accent colors

---

## Layout Philosophy

Layouts should feel:
- stable — no dancing, shifting, or floating elements
- structured — visible hierarchy and containment
- grid-based — predictable alignment
- breathable but dense — maximum information with minimum clutter

Avoid:
- Oversized padding and empty SaaS whitespace
- Floating cards with heavy drop shadows
- Asymmetric decorative layouts
- Trendy scroll-jacking or parallax effects

Map panels and forecasting modules are primary UI elements.
They should occupy the largest screen real estate.
Navigation and chrome are secondary.

---

## Typography

Typography should prioritize:
- Rapid scanning — users need to extract information in seconds
- Clarity in bright snow environments — high contrast, clear letterforms
- Operational readability — field workers read this in adverse conditions
- Numerical legibility — danger levels, elevations, temperatures, coordinates

Use monospace or tabular figures for numerical data.
Enable `tabular-nums` for columns of numbers.

Avoid:
- Decorative typefaces
- Thin weights in critical information areas
- Excessive type size variation (keep hierarchy tight)
- Italic for anything other than editorial content

---

## Motion

Animations should be subtle and functional.

Motion communicates:
- State change (loading complete, data updated)
- Alert (new warning issued)
- Expansion (panel opening, detail revealing)
- Terrain interaction (map layer toggle, zone selection)

No playful motion.
No bouncing.
No exaggerated spring physics.
No celebratory animations.
No attention-seeking micro-interactions.

Standard transition: `220ms cubic-bezier(0.22, 1, 0.36, 1)`
This is the only approved easing for UI transitions.

---

## Data Visualization

Charts and maps are operational tools, not infographics.

They should prioritize:
- Clarity — one clear reading, not multiple interpretations
- Layering — terrain, danger zones, aspects, events can coexist
- Terrain readability — topography must remain legible under overlays
- Snowpack interpretation — crystal types, layer strengths, test results

Avoid:
- 3D pie charts or any 3D chart type
- Animation in charts unless showing temporal change
- Decorative fills or textures that compete with data

---

## Environmental Context

This interface exists in extreme operating conditions:
- Snow glare — high ambient light, reflective surfaces
- Low visibility — fog, storm, white-out conditions
- Mobile gloves usage — input precision is reduced
- Cold-weather operations — slower fine motor control
- Outdoor brightness — screens at maximum brightness

Design decisions must reflect field reality:

| Constraint | Design Response |
|-----------|----------------|
| Snow glare | High contrast; dark background preferred |
| Gloved hands | Touch targets minimum 44px; prefer 56px |
| Cold weather | Large tap areas; no drag-only interactions |
| Outdoor brightness | Never rely on subtle color differences |
| Time pressure | Critical data scannable in < 2 seconds |

---

## AI Enforcement Note

This file is read by AI assistants (Claude, Cursor, Copilot, GPT) before generating any UI for this project.

If generated UI resembles a startup landing page, a crypto dashboard, or a social app — it violates these principles and must be rejected and regenerated.

The correct aesthetic reference is: a Garmin GPS device merged with an EAWS forecast bulletin merged with a military operational interface.

Functional. Dense. Trustworthy. Precise.
