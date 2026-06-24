# @nuxt/ui 写法约束（前端：kysx-front）

## @nuxt/ui v4 核心概念

- 所有 UI 组件以 `U` 开头：`UButton`、`UCard`、`UModal`、`UForm` 等
- 颜色通过 `color` prop 指定，使用语义名称而非 hex 值
- 变体通过 `variant` prop 控制：`solid`、`outline`、`ghost`、`soft`、`link`
- 主题色板在 `nuxt.config.ts` 中通过 `ui.theme.colors` 配置
- 暗色模式由 `@nuxtjs/color-mode` 管理，切换 `.dark` 类

## 颜色 prop 可选值

```
primary    → 品牌主色（当前映射为 blue）
secondary  → 次要色
success    → 成功状态
warning    → 警告状态
error      → 错误状态
neutral    → 中性/灰色
```

## 常用组件写法

```vue
<!-- 按钮 -->
<UButton color="primary" variant="solid">主操作</UButton>
<UButton color="neutral" variant="outline">次要操作</UButton>
<UButton color="error" variant="ghost">取消</UButton>

<!-- 徽章 -->
<UBadge color="success" variant="soft">正常</UBadge>
<UBadge color="warning" variant="soft">警告</UBadge>
<UBadge color="error" variant="soft">危险</UBadge>

<!-- 卡片 -->
<UCard>
  <template #header>标题</template>
  内容
  <template #footer>底部</template>
</UCard>

<!-- 表单输入 -->
<UFormField label="字段名" name="fieldName">
  <UInput v-model="value" placeholder="请输入" />
</UFormField>

<!-- 弹窗 -->
<UModal v-model="isOpen" title="弹窗标题">
  内容区域
  <template #footer>
    <UButton @click="isOpen = false" color="neutral" variant="outline">取消</UButton>
    <UButton color="primary">确认</UButton>
  </template>
</UModal>
```

## 图标用法

项目使用 `@iconify-json/lucide`，通过 Tailwind 类名引用：

```vue
<!-- 图标类名格式：i-lucide-{icon-name} -->
<UIcon name="i-lucide-map-pin" class="size-4" />
<UIcon name="i-lucide-alert-triangle" class="size-5 text-warning" />

<!-- 在按钮中 -->
<UButton leading-icon="i-lucide-plus">添加</UButton>
```

## 自定义样式

当 @nuxt/ui 组件 props 无法满足需求时，按以下顺序尝试：

1. 使用组件的 `class` / `ui` prop 覆盖
2. 使用 Tailwind 工具类（必须是语义 token）
3. 最后才考虑自定义 CSS

```vue
<!-- 通过 ui prop 覆盖组件内部样式 -->
<UButton :ui="{ base: 'rounded-full' }">圆形按钮</UButton>

<!-- 通过 class 添加外部样式 -->
<UCard class="border-primary/30 shadow-lg">
```

## 地图相关特殊规则

Mapbox GL 元素不使用 @nuxt/ui 组件，但叠加的 UI（弹出框、工具栏）应使用：

```vue
<!-- 地图叠加 UI -->
<div class="absolute top-4 right-4 z-10">
  <UCard class="shadow-lg">
    <!-- 地图控件内容 -->
  </UCard>
</div>
```

## shimmer 骨架屏

项目已在 `main.css` 定义 shimmer 动画，直接使用类名：

```vue
<div class="loading-shimmer rounded-md h-4 w-full" />
<div class="loading-shimmer rounded-full h-10 w-10" />
```

## 禁止事项

```vue
<!-- 禁止：硬编码颜色 -->
<UButton class="bg-blue-500">                  ✗
<div class="text-[#1d4ed8]">                   ✗

<!-- 禁止：绕过组件体系直接写颜色 -->
<button class="bg-primary text-white">         ✗  (用 UButton color="primary")

<!-- 禁止：在组件内手动监听颜色模式切换颜色 -->
<div :class="isDark ? 'bg-gray-800' : 'bg-white'">   ✗  (用 @nuxt/ui 组件或 dark: 变体)
```
