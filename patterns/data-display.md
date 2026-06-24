# 数据展示模式

## 状态徽章

```tsx
// 雪崩风险等级（项目核心业务场景）
const riskLevelConfig = {
  low:      { label: '低', token: 'success' },
  moderate: { label: '中', token: 'warning' },
  high:     { label: '高', token: 'error' },
  extreme:  { label: '极高', token: 'destructive' },
}

// 后端（React）
<span className="bg-success/20 text-success rounded-full px-2 py-0.5 text-xs font-medium">低</span>
<span className="bg-warning/20 text-warning rounded-full px-2 py-0.5 text-xs font-medium">中</span>
<span className="bg-error/20 text-error rounded-full px-2 py-0.5 text-xs font-medium">高</span>

// 前端（Vue / @nuxt/ui）
<UBadge color="success" variant="soft">低</UBadge>
<UBadge color="warning" variant="soft">中</UBadge>
<UBadge color="error" variant="soft">高</UBadge>
```

## 数据卡片

```tsx
// 后端
<div className="bg-card text-card-foreground border border-border rounded-lg p-4 shadow-sm">
  <p className="text-sm text-muted-foreground">降雪量</p>
  <p className="text-2xl font-semibold mt-1">32 cm</p>
  <p className="text-xs text-muted-foreground mt-1">过去24小时</p>
</div>

// 前端
<UCard>
  <div class="space-y-1">
    <p class="text-sm text-[--ui-text-muted]">降雪量</p>
    <p class="text-2xl font-semibold">32 cm</p>
    <p class="text-xs text-[--ui-text-muted]">过去24小时</p>
  </div>
</UCard>
```

## 表格

```tsx
// 后端
<div className="overflow-hidden rounded-lg border border-border">
  <table className="w-full text-sm">
    <thead className="bg-muted/50">
      <tr>
        <th className="px-4 py-3 text-left text-muted-foreground font-medium">日期</th>
        <th className="px-4 py-3 text-left text-muted-foreground font-medium">等级</th>
      </tr>
    </thead>
    <tbody className="divide-y divide-border">
      <tr className="hover:bg-accent/50 transition-colors">
        <td className="px-4 py-3">2026-01-15</td>
        <td className="px-4 py-3">...</td>
      </tr>
    </tbody>
  </table>
</div>
```

## 骨架屏

```tsx
// 后端（使用 Tailwind 动画）
<div className="animate-pulse space-y-3">
  <div className="h-4 bg-muted rounded w-3/4"></div>
  <div className="h-4 bg-muted rounded w-1/2"></div>
</div>

// 前端（使用 main.css 定义的 shimmer）
<div class="space-y-3">
  <div class="loading-shimmer rounded h-4 w-3/4"></div>
  <div class="loading-shimmer rounded h-4 w-1/2"></div>
</div>
```

## 空状态

```tsx
// 后端
<div className="flex flex-col items-center justify-center py-12 text-center">
  <Icon name="..." className="size-10 text-muted-foreground mb-3" />
  <p className="text-sm text-muted-foreground">暂无数据</p>
</div>
```
