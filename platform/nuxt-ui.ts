/**
 * Nuxt UI v4 主题配置适配层
 * 项目：kysx-front
 * 用法：在 nuxt.config.ts 的 ui.theme 中引用，或直接复制内容
 *
 * 维护说明：
 * - @nuxt/ui v4 的颜色体系基于 CSS 变量 --ui-* 前缀
 * - 暗色模式使用 .dark 类（不是 data-theme），由 @nuxt/ui 自动管理
 * - 品牌色 (primary) 当前映射为蓝色系，与后端 shadcn 中性灰体系不同
 * - 如需统一两端品牌色，需要在此处和后端 primary token 同步调整
 */

export const nuxtUiTheme = {
  colors: {
    /**
     * primary 映射：@nuxt/ui 中 primary 对应品牌主色
     * 当前项目中 map 端使用蓝色系作为主色（见 main.css 的 blue 色板）
     * 与后端 Next.js 端的中性灰 primary 不同——这是有意为之的平台差异
     */
    primary: 'blue',
  },
}

/**
 * nuxt.config.ts 中的使用方式：
 *
 * import { nuxtUiTheme } from './design-system/platform/nuxt-ui'
 *
 * export default defineNuxtConfig({
 *   modules: ['@nuxt/ui'],
 *   ui: {
 *     theme: nuxtUiTheme
 *   }
 * })
 */

/**
 * @nuxt/ui CSS 变量说明（v4 前缀）：
 * --ui-bg          → background
 * --ui-text        → foreground
 * --ui-text-muted  → muted-foreground
 * --ui-border      → border
 * --ui-primary     → primary
 *
 * 这些变量由 @nuxt/ui 自动生成，不需要手动定义。
 * shimmer 动画中的 var(--ui-text-muted) 即来自此体系。
 *
 * 如果需要自定义具体颜色值，在 app/assets/css/main.css 的 :root 中覆盖 --ui-* 变量。
 */
