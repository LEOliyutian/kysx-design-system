# Mountain Simulator HD-2D Critique Checklist

> 用于审查 `Mountain Simulator / Training Engine` 的页面、原型、Figma 画面、AI 生成稿、HTML mockup 是否真正符合 `Alpine HD-2D Expedition Interface`。
> 每项结果建议记录为：`pass / warn / fail`。

## 0. Required Context

审查前先读：

1. `project-brain/specs/2026-06-21-mountain-simulator-hd2d-art-direction-bible.md`
2. `design-system/ai-rules/mountain-simulator-hd2d-prompt-pack.md`

## 1. Identity Test

- [ ] 首屏看上去，用户像不像 `expedition member / mountain explorer / growing alpinist`？
- [ ] 页面有没有把用户误导成 `student / dashboard operator / productivity user`？
- [ ] 成长表达是不是围绕 `competency / mission / review / trace`，而不是 `skill tree / XP / completion`？

判定：

- `fail`：一眼像学习平台、工具后台或普通游戏菜单

## 2. World-First Test

- [ ] 页面是否先讲山地处境，再讲功能？
- [ ] 地图、路径、节点、地形、信号是否真实存在，而不是只剩表层 UI？
- [ ] 如果去掉标题，这页是否仍能看出是山地远征训练系统？

判定：

- `fail`：去掉标题后像通用 AI dashboard

## 3. Spatial Depth Test

- [ ] 是否存在前景 / 中景 / 背景的明显层次？
- [ ] 景深、雾、局部光束、空间切片是否在服务叙事，而不是纯装饰？
- [ ] 页面是否具有“舞台化山地空间”的感受，而不是纯平面铺排？

判定：

- `warn`：有轻微分层，但空间仍然太 web
- `fail`：基本是平面卡片编排

## 4. Material Language Test

- [ ] 是否能识别出 `paper / topo ink / cold metal / console glow / snow haze` 这套材质家族？
- [ ] 纸感与仪器感是否统一，而不是冲突？
- [ ] 有没有掉进“旧纸装饰 UI”或“科幻 HUD”两个极端？

判定：

- `fail`：材质来源像模板站或素材站，而不是同一个山地世界

## 5. Light And Mood Test

- [ ] 是否采用 `cold alpine darkness with warm localized light` 的主逻辑？
- [ ] 暖光是否只在叙事焦点处出现？
- [ ] 页面是否避免平均打亮的 web 质感？

判定：

- `warn`：整体方向对，但光线太均匀
- `fail`：像普通暗色 dashboard 或平均明亮网页

## 6. UI Growth Test

- [ ] UI 是否像从世界里长出来，而不是覆盖在世界上？
- [ ] 按钮、tabs、chips、bars 是否只是器官而不是主角？
- [ ] 面板位置和形态是否由世界关系决定，而不是由组件库默认布局决定？

判定：

- `fail`：明显是组件先行，世界后贴

## 7. Narrative Module Test

逐个模块检查，它是否能明确归类为：

- [ ] `route`
- [ ] `terrain`
- [ ] `signal`
- [ ] `decision`
- [ ] `consequence`
- [ ] `review`

规则：

- 任一关键模块若无法归类，标记 `warn`
- 若全页存在多个无法归类的功能件，标记 `fail`

## 8. Anti-Slop Test

检查是否出现以下偏航：

- [ ] sidebar + card + modal + progress ring 的通用 SaaS 结构
- [ ] 均匀圆角卡片墙
- [ ] 紫蓝科技渐变
- [ ] 玻璃拟态 dashboard
- [ ] Notion / Duolingo / ChatGPT 式布局
- [ ] pixel font 冒充游戏感
- [ ] 图标、数字、装饰多于处境叙事
- [ ] 完成度或积分成为主反馈

判定：

- 任一明显出现：至少 `warn`
- 多项同时出现：直接 `fail`

## 9. Screen Archetype Test

这页是否清楚属于以下 archetype 之一：

- [ ] `Expedition Deck`
- [ ] `Route Planning Table`
- [ ] `Traverse View`
- [ ] `Decision Node`
- [ ] `Terrain Intel`
- [ ] `Review Screen`
- [ ] `Competency Atlas`

规则：

- 可以混合，但主 archetype 必须清楚
- 若主 archetype 不清楚，通常说明页面正在 drift

## 10. Simulator Compatibility Test

与现有 simulator 方向对照：

- [ ] 是否兼容 route planning canvas？
- [ ] 是否兼容 node route？
- [ ] 是否兼容 auto traverse？
- [ ] 是否兼容 terrain intel？
- [ ] 是否兼容 signal bubble？
- [ ] 是否兼容 decision node？
- [ ] 是否兼容 expedition log？
- [ ] 是否兼容 review trace？

判定：

- `warn`：视觉方向成立，但很难接回现有系统
- `fail`：需要推翻现有 simulator 结构才能成立

## 11. Prompt Dependency Test

- [ ] 这版输出是否明显受益于 Bible + Prompt Pack？
- [ ] 如果只用一句“做个 HD-2D 页面”短 prompt，这个结果还能稳定复现吗？

解释：

- 如果答案是“不能”，说明这套文档体系有价值；
- 如果答案是“可以随便复现”，说明风格定义还不够具体，仍需补充。

## 12. Review Outcome Template

建议每次审查按以下模板记录：

```md
## Mountain Simulator HD-2D Review

Screen:
Archetype:
Reviewer:

### Pass
- ...

### Warn
- ...

### Fail
- ...

### Decision
- approve
- revise
- reject and regenerate

### Bible Follow-up
- add prohibition:
- add positive prompt:
- add archetype note:
- add failure example:
```

## 13. Failure Heuristics

以下一眼判断，可用来快速拦截失败稿：

- “把标题改成 AI Analytics Dashboard 也成立” -> `fail`
- “删掉地图后页面信息几乎不变” -> `fail`
- “像课程中心或成就页” -> `fail`
- “材质很多，但像贴滤镜，不像一个世界” -> `warn`
- “看起来好看，但没有处境压力” -> `warn`

## 14. Maintenance Rule

当某类问题重复出现两次以上，必须反向更新：

- Bible
- Prompt Pack
- 本 Checklist

维护优先级：

1. 先补禁令
2. 再补正向 prompt
3. 再补 archetype 说明
4. 最后补失败示例
