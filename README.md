# 项目管理系统 (Project Management System)

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Status](https://img.shields.io/badge/status-active-success)
![License](https://img.shields.io/badge/license-MIT-green)

**一个现代化的项目进度管理与可视化系统**

功能完备 · 界面精美 · 实时可视化 · Excel 导入导出

</div>

---

## ✨ 功能特性

### 📊 核心功能

- **项目与任务管理**
  - 创建、编辑、删除项目和任务
  - 任务状态跟踪(待办/进行中/已完成)
  - 优先级管理(高/中/低)
  - 进度百分比追踪(0-100%)
  - 团队成员分配

- **甘特图可视化**
  - 📅 日/周/月三种视图模式
  - 实时渲染任务时间线
  - 进度条可视化
  - 今日指示线
  - 周末高亮显示
  - 高分辨率 Canvas 渲染

- **数据指标面板**
  - 项目总数统计
  - 任务总数统计
  - 完成率计算
  - 进行中任务数
  - 团队规模统计
  - 支持全局/项目视图切换

- **Excel 导入导出**
  - 一键导入项目数据
  - 模板下载
  - 测试数据下载
  - 数据预览与验证
  - 导出为 Excel 格式

### 🎨 设计特点

- **现代化 UI 设计**
  - 浅色主题 (#F0F4F8 背景)
  - 紫色渐变强调色 (#6366F1 → #8B5CF6)
  - 玻璃态卡片效果 (Glass Morphism)
  - 流畅过渡动画

- **精致字体系统**
  - **Space Grotesk** - 标题和数字(几何现代感)
  - **Outfit** - UI 文本(清晰易读)
  - **Noto Sans SC** - 中文支持

- **交互体验**
  - 悬停提升效果
  - 错位动画延迟
  - 实时筛选搜索
  - 响应式布局

---

## 🚀 快速开始

### 方式 1: 使用预构建版本(推荐)

1. **下载项目**
   ```bash
   git clone https://github.com/your-username/project-manager-system.git
   cd project-manager-system
   ```

2. **安装依赖并构建**
   ```bash
   npm install
   npm run build
   ```

3. **打开应用**
   - 直接在浏览器中打开 `index.html`
   - 或使用 Live Server 扩展

4. **开始使用**
   - 创建项目和任务
   - 导入 Excel 数据(可选)
   - 查看甘特图可视化

### 方式 2: 本地服务器

```bash
# 使用 Python 3
python -m http.server 8000

# 使用 Node.js (需要安装 http-server)
npx http-server -p 8000
```

然后访问: `http://localhost:8000`

---

## 📖 使用指南

### 创建项目

1. 点击左上角 **"新建项目"** 按钮
2. 填写项目名称和分类
3. 选择项目颜色
4. 点击确认

### 添加任务

1. 选择目标项目
2. 点击中间面板的 **"+ 添加任务"** 按钮
3. 填写任务信息:
   - 任务名称
   - 开始/结束日期
   - 负责人
   - 优先级
   - 初始进度
4. 点击确认

### Excel 导入格式

**必需列**:
- `项目名称` - 项目名称
- `任务名称` - 任务名称
- `开始日期` - 格式: YYYY-MM-DD
- `结束日期` - 格式: YYYY-MM-DD
- `负责人` - 团队成员姓名
- `状态` - 待办/进行中/已完成
- `优先级` - 高/中/低
- `进度` - 0-100 数字
- `分类` - 项目分类

**示例**:

| 项目名称 | 任务名称 | 开始日期 | 结束日期 | 负责人 | 状态 | 优先级 | 进度 | 分类 |
|---------|---------|---------|---------|-------|------|-------|------|------|
| 电商平台重构 | 需求分析 | 2025-01-20 | 2025-01-25 | 张三 | 进行中 | 高 | 60 | 研发 |
| 移动端开发 | UI 设计 | 2025-01-22 | 2025-01-28 | 李四 | 待办 | 中 | 0 | 设计 |

**步骤**:
1. 点击 **"导入"** → **"下载模板"**
2. 填写数据
3. 点击 **"选择文件"** 上传
4. 预览并确认导入

### 甘特图视图

- **日视图**: 显示单日任务详情
- **周视图**: 显示 7 天时间线
- **月视图**: 显示完整项目周期

**操作**:
- 悬停查看任务详情
- 点击右上角切换视图模式
- 滚动查看不同时间段

### 指标面板

**指标说明**:
- **项目总数**: 当前范围内的项目数量(全部项目或选中项目)
- **任务总数**: 所有任务数量(含已完成)
- **完成率**: 已完成任务 / 总任务 × 100%
- **进行中**: 状态为"进行中"的任务数量
- **团队规模**: 参与任务的成员总数

**视图切换**:
- 点击项目: 显示该项目指标
- 点击刷新按钮: 显示全部项目指标

---

## 🛠️ 技术栈

- **前端框架**: 原生 HTML5 + JavaScript (ES6+)
- **样式框架**: Tailwind CSS (本地构建)
- **图标库**: Lucide Icons (本地化)
- **图表渲染**: HTML5 Canvas
- **数据处理**: SheetJS/XLSX (本地化)
- **数据持久化**: LocalStorage
- **字体**: Google Fonts (Space Grotesk, Outfit, Noto Sans SC)
- **包管理**: NPM

**本地化说明**: 所有依赖已通过 NPM 安装到 `node_modules/`,无外部 CDN 依赖。

---

## 📁 项目结构

```
project-manager-system/
├── index.html          # 主 HTML 文件
├── css/
│   ├── styles.css      # Tailwind CSS 入口
│   └── custom.css      # 自定义样式系统 (颜色、动画、组件)
├── js/
│   └── app.js          # JavaScript 逻辑 (861 行)
├── assets/
│   └── css/
│       └── output.css  # 构建生成的 Tailwind CSS
├── node_modules/       # NPM 依赖包
├── package.json        # 项目配置
├── tailwind.config.js  # Tailwind 配置
├── README.md           # 项目文档
└── .gitignore          # Git 忽略配置
```

**模块化架构**: CSS、JavaScript 和 HTML 分离,使用 NPM 管理依赖。

### 文件说明
- **index.html** - 页面结构和布局,引用本地资源
- **css/styles.css** - Tailwind CSS 入口文件
- **css/custom.css** - 自定义样式系统(颜色变量、动画、玻璃态卡片等)
- **js/app.js** - 业务逻辑、数据管理、甘特图渲染、Excel 处理
- **assets/css/output.css** - 构建生成的 Tailwind CSS (运行 `npm run build` 生成)

### NPM 脚本
- `npm install` - 安装所有依赖
- `npm run build` - 构建 Tailwind CSS
- `npm run watch` - 监听模式,自动重新构建

---

## 🎯 开发路线图

### 已完成 ✅

- [x] 项目与任务 CRUD
- [x] 甘特图可视化(日/周/月视图)
- [x] Excel 导入导出
- [x] 数据指标面板(项目联动)
- [x] 响应式设计
- [x] 移动端H5完整适配(6个断点)
- [x] 触摸交互优化
- [x] 横屏模式支持
- [x] LocalStorage 持久化
- [x] 高分辨率 Canvas 渲染
- [x] CSS/JS/HTML 模块化分离
- [x] 外链资源本地化(零 CDN 依赖)

### 计划中 🚧

- [ ] 任务拖拽调整时间
- [ ] 甘特图导出为图片
- [ ] 项目模板系统
- [ ] 多语言支持(英文)
- [ ] 暗色主题切换
- [ ] 云端同步功能
- [ ] 团队协作功能

---

## 🌐 浏览器支持

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

---

## 📱 响应式设计 & 移动端适配

### 完整的响应式断点

系统支持以下屏幕尺寸的完美适配:

| 屏幕类型 | 分辨率范围 | 布局特点 |
|---------|-----------|---------|
| **超大屏** | ≥1400px | 5列指标面板，完整三栏布局 |
| **大屏** | 1024-1399px | 5列指标面板，优化间距 |
| **平板横屏** | 768-1023px | 3列指标面板，图标模式 |
| **平板竖屏** | 576-767px | 2列指标面板，单列布局 |
| **手机大屏** | 414-575px | 2列指标面板，紧凑布局 |
| **手机小屏** | ≤413px | 2列指标面板，极简布局 |

### 移动端优化特性

**H5 适配**:
- 触摸优化 - 增大触摸目标 (最小44px)
- 单列布局 - 自动切换为垂直滚动
- 优先显示 - 甘特图置顶，关键信息优先
- 响应式间距 - 动态调整内边距和间距
- 字体缩放 - 根据屏幕尺寸自动调整

**触摸交互**:
- 移除悬停效果，使用 active 状态反馈
- 加快过渡动画 (150ms)
- 禁用不必要的变换效果

**横屏模式**:
- 自动检测横屏状态
- 优化垂直空间利用
- 减小指标面板高度

**打印友好**:
- 隐藏交互元素
- 简化样式
- 黑白打印优化

### 响应式测试

建议在以下设备和浏览器中测试:
- iPhone SE (375px)
- iPhone 12/13/14 (390px)
- iPhone 14 Pro Max (430px)
- iPad (768px)
- iPad Pro (1024px)
- Desktop (1920px)

---

## 🤝 贡献指南

欢迎贡献代码、报告 Bug 或提出新功能建议!

详细的贡献指南请查看: [CONTRIBUTING.md](CONTRIBUTING.md)

快速开始:
1. Fork 本仓库
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

**GitHub发布指南**: 查看 [DEPLOYMENT.md](DEPLOYMENT.md)

---

## 📝 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件

---

## 📋 更新日志

查看详细的版本更新记录: [CHANGELOG.md](CHANGELOG.md)

---

## 📧 联系方式

- 项目主页: [GitHub Repository](https://github.com/your-username/project-manager-system)
- 问题反馈: [Issues](https://github.com/your-username/project-manager-system/issues)

---

## 🎉 致谢

感谢以下开源项目:

- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)
- [SheetJS](https://sheetjs.com/)
- [Google Fonts](https://fonts.google.com/)

---

<div align="center">

**⭐ 如果这个项目对你有帮助,请给个 Star!**

Made with ❤️ by Project Manager System

</div>
