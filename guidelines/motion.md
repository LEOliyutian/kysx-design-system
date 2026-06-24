# 动效指南

## 核心原则

动效服务于功能，不做纯装饰。雪崩风险管理平台的使用场景包括现场操作，
动效应该**快速、不阻塞操作**。

## 标准时长

| 场景 | 时长 | 说明 |
|------|------|------|
| 微交互（hover、focus） | 100-150ms | 即时感 |
| 页面切换、面板展开 | 220ms | 项目标准值 |
| 骨架屏扫光 | 1.2s 循环 | 进度感 |

**禁止**使用超过 400ms 的过渡动画，除非是有意义的引导序列。

## 缓动函数

项目标准：`cubic-bezier(0.22, 1, 0.36, 1)`（expo 缓出）

特点：快速开始、缓慢结束，感觉流畅自然。

```css
/* 标准过渡 */
transition: opacity 220ms cubic-bezier(0.22, 1, 0.36, 1),
            transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
```

## 主题切换防闪烁

html 初始 `opacity: 0`，等待 `data-theme` 属性设置后才显示（opacity: initial）。
**不要移除这个机制**——它防止了主题切换时的 FOUC（无样式内容闪烁）。

## tw-animate-css 可用动画（后端）

```tsx
// 进入
className="animate-in fade-in duration-200"
className="animate-in slide-in-from-top-2 duration-220"
className="animate-in zoom-in-95 duration-150"

// 退出
className="animate-out fade-out duration-150"
className="animate-out slide-out-to-bottom-2 duration-200"
```

## Nuxt 页面过渡（前端）

项目已配置 `content-fade` 过渡效果（`main.css`）：

```vue
<!-- nuxt.config.ts 中启用 -->
app: {
  pageTransition: { name: 'content-fade', mode: 'out-in' }
}
```

导航切换时 `.app-page-shell` 内容（除 header 外）会淡出，再淡入新页面。

## 减少动效偏好

尊重用户的 `prefers-reduced-motion` 设置：

```css
@media (prefers-reduced-motion: reduce) {
  .loading-shimmer::after {
    animation: none;
  }
}
```

对于关键动画，建议在 globals.css 中添加此 media query。
