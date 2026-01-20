# 贡献指南

感谢您考虑为项目管理系统做出贡献！我们欢迎各种形式的贡献。

## 🤝 如何贡献

### 报告Bug

1. 在 [Issues](https://github.com/YOUR_USERNAME/project-manager-system/issues) 中搜索是否已存在相同问题
2. 如果没有，创建新的Issue，包含：
   - 清晰的标题
   - 详细的bug描述
   - 复现步骤
   - 期望行为
   - 实际行为
   - 截图或错误日志
   - 环境信息（浏览器、操作系统）

### 提出新功能

1. 在Issues中讨论新功能的想法
2. 等待维护者反馈
3. 讨论实现方案后开始开发

### 提交代码

1. **Fork 本仓库**
   ```bash
   # 在GitHub上点击Fork按钮
   ```

2. **克隆到本地**
   ```bash
   git clone https://github.com/YOUR_USERNAME/project-manager-system.git
   cd project-manager-system
   ```

3. **安装依赖并构建**
   ```bash
   npm install
   npm run build
   ```

4. **创建功能分支**
   ```bash
   git checkout -b feature/AmazingFeature
   ```

5. **进行开发**
   - 遵循现有代码风格
   - 添加必要的注释
   - 确保代码通过测试
   - 更新相关文档

6. **测试更改**
   - 在浏览器中测试功能
   - 确保响应式布局正常
   - 检查控制台是否有错误

7. **提交更改**
   ```bash
   git add .
   git commit -m "Add some AmazingFeature"
   ```

   **提交消息格式**:
   ```
   <type>(<scope>): <subject>

   <body>

   <footer>
   ```

   **Type类型**:
   - `feat`: 新功能
   - `fix`: 修复bug
   - `docs`: 文档更新
   - `style`: 代码格式（不影响功能）
   - `refactor`: 重构
   - `perf`: 性能优化
   - `test`: 测试
   - `chore`: 构建/工具更新

8. **推送到分支**
   ```bash
   git push origin feature/AmazingFeature
   ```

9. **创建Pull Request**
   - 在GitHub上点击 "Compare & pull request"
   - 填写PR描述模板
   - 等待代码审查

## 📋 开发规范

### 代码风格

**JavaScript**:
- 使用ES6+语法
- 函数命名使用camelCase
- 常量使用UPPER_SNAKE_CASE
- 添加必要的注释

**CSS**:
- 使用BEM命名规范
- 优先使用Tailwind工具类
- 自定义样式放在 `css/custom.css`
- 使用CSS变量定义颜色和尺寸

**HTML**:
- 使用语义化标签
- 保持适当的缩进
- 添加有意义的注释

### 项目结构

```
project-manager-system/
├── index.html          # 主页面
├── css/
│   ├── styles.css      # Tailwind入口
│   └── custom.css      # 自定义样式
├── js/
│   └── app.js          # 应用逻辑
├── assets/
│   └── css/
│       └── output.css  # 构建的CSS
├── node_modules/       # 依赖
├── package.json        # 项目配置
├── tailwind.config.js  # Tailwind配置
├── README.md           # 项目文档
└── LICENSE             # 许可证
```

### 提交前检查清单

- [ ] 代码通过构建（`npm run build`）
- [ ] 在浏览器中测试功能
- [ ] 检查控制台无错误
- [ ] 响应式布局正常
- [ ] 更新相关文档
- [ ] 遵循代码风格
- [ ] 添加必要的注释

## 🐛 调试技巧

### 浏览器开发者工具

1. 打开开发者工具（F12）
2. **Console** 查看JavaScript错误
3. **Network** 检查资源加载
4. **Elements** 检查DOM和CSS
5. **Application** 查看LocalStorage数据

### 常见问题

**问题**: 样式没有生效
- 检查是否运行了 `npm run build`
- 确认 `assets/css/output.css` 文件存在

**问题**: Lucide图标不显示
- 确认调用了 `lucide.createIcons()`
- 检查控制台是否有错误

**问题**: Excel导入失败
- 确认Excel格式正确
- 检查控制台查看具体错误信息
- 参考 [测试数据](README.md#下载测试数据) 格式

## 📝 Pull Request模板

创建PR时，请填写以下信息：

```markdown
## 📋 变更描述
简要描述此PR的目的和内容

## 🔍 变更类型
- [ ] Bug修复
- [ ] 新功能
- [ ] 代码重构
- [ ] 文档更新
- [ ] 性能优化
- [ ] 其他

## ✅ 更改内容
- 列出所有修改的文件
- 说明主要改动点

## 🧪 测试情况
- [ ] 在Chrome测试通过
- [ ] 在Firefox测试通过
- [ ] 在Safari测试通过
- [ ] 响应式布局测试通过
- [ ] 所有功能正常工作

## 📸 截图/演示
如有UI更改，请提供截图或GIF演示

## 🔗 相关Issue
关闭相关Issue: #issue_number
```

## 💬 交流方式

- GitHub Issues: [提交问题](https://github.com/YOUR_USERNAME/project-manager-system/issues)
- GitHub Discussions: [参与讨论](https://github.com/YOUR_USERNAME/project-manager-system/discussions)

## 📜 行为准则

- 尊重所有贡献者
- 使用友好和包容的语言
- 接受建设性批评
- 专注于对社区最有利的事情

感谢您的贡献！🎉
