# 布局模式

## 页面容器

```tsx
// 后端（Next.js）
<div className="container">           // 流式容器，最大宽度由断点控制
<div className="container mx-auto">   // 不需要额外 mx-auto，container 已包含

// 前端（Nuxt）
<div class="container mx-auto px-4 md:px-6">
```

## 常用网格布局

```tsx
// 12列网格（后端使用 @source inline 预声明了这些类）
<div className="grid grid-cols-12 gap-4">
  <div className="col-span-12 lg:col-span-8">主内容</div>
  <div className="col-span-12 lg:col-span-4">侧边</div>
</div>

// 响应式卡片网格
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
```

## 侧边栏布局

项目后端有完整的侧边栏 token（sidebar-*），布局结构：

```
[sidebar]  [main content]
bg-sidebar  bg-background
```

## Flex 常用模式

```tsx
// 水平居中对齐行
<div className="flex items-center gap-2">

// 两端对齐
<div className="flex items-center justify-between">

// 垂直堆叠
<div className="flex flex-col gap-4">

// 全高填充（body 已设 min-h-[100vh] flex flex-col）
<main className="flex-1">
```

## 地图页面特殊布局

地图页面是全屏画布 + 浮动 UI 叠加：

```vue
<!-- 全屏地图容器 -->
<div class="relative w-full h-screen">
  <div id="map" class="absolute inset-0" />

  <!-- 叠加工具栏 -->
  <div class="absolute top-4 left-4 z-10 flex flex-col gap-2">
    <UCard class="shadow-lg">...</UCard>
  </div>

  <!-- 叠加信息面板 -->
  <div class="absolute bottom-4 right-4 z-10 w-80">
    <UCard class="shadow-lg">...</UCard>
  </div>
</div>
```
