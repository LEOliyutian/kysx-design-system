# 旷域 Iconography

## Single System

- Primary icon family: Lucide via `i-lucide-*`
- Single source of truth: [kysx-front/app/constants/icons.ts](/Users/jianglin/Documents/New project/kysx-front/app/constants/icons.ts)
- Rule: new product UI icons should be added to the registry first, then consumed by semantic name

## Why

- Keeps header, workbench, classroom, quiz, forecast, and map tools visually consistent
- Prevents mixed icon styles such as mask SVG, filled glyphs, and Lucide outline icons appearing together
- Makes icon meaning reusable across pages instead of re-picking a different symbol every time

## Size Standard

- `xs`: 14px for inline status and helper text
- `sm`: 16px for list rows and compact labels
- `md`: 18px for toolbar, header, and primary navigation actions
- `lg`: 20px for emphasis cards and launcher tiles

## Usage Standard

- Navigation uses directional icons only from `APP_ICONS.nav`
- Shell-level entry points use `APP_ICONS.shell`
- Create/edit/delete/publish behaviors use `APP_ICONS.actions`
- Domain objects such as route, classroom, quiz, forecast, weather, and avalanche use `APP_ICONS.content`
- Status and feedback use `APP_ICONS.feedback` or `APP_ICONS.trends`

## Shape Standard

- Icons stay outline-based; do not mix in filled icon packs for product UI
- Default button/icon containers should use restrained corners, not pills, unless the control is a chip, tag, or count badge
- Header and toolbar icon buttons should remain square-leaning with `5-10px` radii

## Migration Note

- Core shared surfaces now use the registry: header, manage workbench, area manage panel, classroom hero, and quiz hero
- Remaining pages can migrate incrementally by replacing raw `i-lucide-*` strings with semantic constants from the registry
