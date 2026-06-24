# Visual Reference Library

> AI 读这个文件了解本项目的视觉参照系。
> 截图 > 文字描述。每个参考说明"从这里学什么"。

---

## 核心参照系

这些系统定义了 Konyu 的视觉 DNA。

### FATMAP / Fatmap Terrain
**学什么**：
- 海拔带色彩编码（高度层渐变）
- 三维地形与数据叠加的共存方式
- 信息密度——同屏展示大量地形数据而不混乱
- 搜索 + 地图 + 侧面板的布局范式

**截图位置**：`references/screenshots/fatmap/`

---

### Garmin inReach / Garmin Explore
**学什么**：
- 户外设备 UI 的操作导向设计
- 大触控目标，高对比度
- 简洁但信息密集的数据展示
- 字体和数字的强可读性
- 在亮光/户外条件下的设计决策

**截图位置**：`references/screenshots/garmin/`

---

### Windy Pro / Windy.com
**学什么**：
- 气象数据的多层可视化
- 图层切换的 UI 模式（风/降水/温度层）
- 暗色背景下的地图 + 数据叠加
- 时间轴控件的设计

**截图位置**：`references/screenshots/windy/`

---

### ArcGIS Dashboard
**学什么**：
- GIS 风格的操作面板布局
- 数据卡片、图表、地图的多面板协同
- 专业数据系统的视觉稳重感
- 侧边栏的工具面板模式

**截图位置**：`references/screenshots/arcgis/`

---

### SwissTopo / Swisstopo App
**学什么**：
- 地形图的精确视觉语言（等高线、坡度色）
- 高精度数据的极简 UI
- 瑞士设计的严谨网格感
- 图层控制面板

**截图位置**：`references/screenshots/swisstopo/`

---

### Avalanche Canada Bulletin
**学什么**：
- EAWS 危险等级的标准展示方式（行业基准）
- 危险等级 + 海拔带 + 雪崩类型的信息层次
- 玫瑰图（危险方位图）的标准样式
- 预报文本的结构化呈现

**网址**：avalanche.ca
**截图位置**：`references/screenshots/avalanche-canada/`

---

### EAWS Avalanche.org
**学什么**：
- 欧洲雪崩预警标准的视觉规范
- 危险等级图标和颜色的权威来源
- 多国公告的统一展示格式

**网址**：avalanches.org
**截图位置**：`references/screenshots/eaws/`

---

### AIARE Field Observation Card
**学什么**：
- 纸质野外观测卡——信息密度的极限形态
- 在极小空间内结构化大量专业数据
- 字段顺序（行业最佳实践）
- 简写和符号系统（无网络时可用）

**这是表单设计的最终参照**——如果数字化表单的信息密度低于纸质卡，UI 设计失败。

**截图位置**：`references/screenshots/aiare-field-card/`

---

## 反面参照系（不得参考）

以下系统明确不是参照：

| 系统 | 为什么排除 |
|------|-----------|
| 任何消费类天气 App | 不够专业，信息密度低，偏向娱乐性 |
| SaaS 后台模板 | 白屏空旷，图标装饰性强，非操作导向 |
| 加密/金融 Dashboard | 深色炫酷风格，颜色语义与 EAWS 冲突 |
| 游戏 UI | 过于娱乐化，字体和配色与专业操作不符 |
| 社交媒体 App | 信息稀疏，卡片过大，动效过多 |

---

## 截图添加规范

开发者手动添加截图时：

```
references/
└── screenshots/
    ├── fatmap/
    │   ├── terrain-overview.png    ← 地形全局视图
    │   ├── danger-overlay.png      ← 危险区叠加
    │   └── sidebar-layers.png      ← 图层控制面板
    ├── garmin/
    │   └── field-device-ui.png
    ├── ...
    └── aiare-field-card/
        ├── front.jpg               ← 正面（观测数据）
        └── back.jpg                ← 背面（判断框架）
```

**添加截图后**，在对应参考条目中更新"已有截图"状态。

---

## 给 AI 的说明

截图由人类开发者手动采集，AI 无法直接访问这些图片（unless Pencil MCP 工具可以读取）。

但这个 INDEX.md 本身就是一份视觉指令：
- 读到"FATMAP"→ 想象三维地形 + 数据叠加的密集 GIS 界面
- 读到"Garmin inReach"→ 想象户外操作设备，高对比度，大按钮
- 读到"AIARE Field Card"→ 想象最极致的信息密度，纸张大小装下所有数据

如果生成的 UI 和这些系统看起来完全不像，重新生成。
