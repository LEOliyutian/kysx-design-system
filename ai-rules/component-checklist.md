# 组件开发前检查清单

每次写新组件或修改已有组件前，逐项确认：

## 1. 确定平台

- [ ] 这是后端组件（React/Next.js）还是前端组件（Vue/Nuxt）？
- [ ] 已读取对应平台的 conventions 文件？
  - 后端 → `ai-rules/tailwind-conventions.md`
  - 前端 → `ai-rules/nuxtui-conventions.md`

## 2. 颜色检查

- [ ] 没有硬编码任何 hex/rgb/hsl 颜色值
- [ ] 所有颜色都使用语义 token（primary、foreground、muted 等）
- [ ] `tokens/color.json` 中存在所需的 token（没有使用不存在的 token）
- [ ] 成功/警告/错误状态使用了对应 token（success/warning/error），而非 green/yellow/red

## 3. 暗色模式检查

- [ ] 后端：使用了 `dark:` Tailwind 变体（而非手动检测主题）
- [ ] 前端：颜色通过 @nuxt/ui `color` prop 指定（自动支持暗色模式）
- [ ] 没有在组件内直接读取主题状态来条件渲染颜色

## 4. 响应式检查

- [ ] 移动优先：默认样式适配移动端
- [ ] 使用断点扩展到桌面：`sm:` `md:` `lg:` `xl:`
- [ ] 没有写死固定像素宽度（容器、列宽用百分比或 Tailwind 分数）

## 5. 后端特有检查（React 组件）

- [ ] 有合并 className 需求时使用了 `cn()` 函数
- [ ] 接受 `className` prop（允许外部覆盖样式）
- [ ] 优先复用 `src/components/ui/` 中的 shadcn 组件
- [ ] 图标使用 `lucide-react`

## 6. 前端特有检查（Vue 组件）

- [ ] 优先使用 @nuxt/ui 组件（UButton、UCard 等）而非自定义 HTML 元素
- [ ] 图标使用 `i-lucide-*` 类名（不是直接 import）
- [ ] 骨架屏使用 `.loading-shimmer` 类

## 7. 无障碍最低要求

- [ ] 交互元素（按钮、链接）有可访问的文字或 `aria-label`
- [ ] 颜色不是传达信息的唯一方式（搭配图标或文字）
- [ ] 表单输入有关联的 label

## 快速否决（有任一项立即重写）

- 出现 `style={{ color: '#...' }}` 或 `style="color: #..."`
- 出现 `bg-gray-*`、`text-gray-*`（应用层代码）
- 出现 `text-[#...]`、`bg-[rgb(...)]`
- 后端组件出现 `useTheme()` 或 `document.documentElement.dataset.theme`
- 前端组件出现 `.dark ? 'bg-gray-800' : 'bg-white'` 的条件写法
