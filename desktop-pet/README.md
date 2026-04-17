# 🐧 Tomorin 3D 桌面宠物

一个基于 Electron 的 3D 桌面宠物应用，参考网页版功能重新开发。

## ✨ 功能特性

### 🌤️ 天气系统
- 自动获取本地天气
- 支持搜索任意城市天气
- 每 30 分钟自动刷新
- 显示温度、湿度、风速、体感温度

### 🎵 语音互动
- 点击互动按钮播放随机语音
- 5 种不同的语音文件
- 配合台词显示效果

### 🐧 3D 模型显示
- 使用 MMD 模型 (.pmx 格式)
- 准备集成 Three.js 进行 3D 渲染

### 🎽 天气配件系统
- ☀️ 晴天 → 太阳镜
- 🌧️ 雨天 → 雨伞 + 雨衣
- ❄️ 雪天 → 围巾 + 耳罩 + 帽子
- ⛈️ 雷雨 → 雨伞
- 🌫️ 雾天 → 围巾

### 🎨 视觉效果
- 深夜蓝渐变主题
- 毛玻璃效果卡片
- 雨滴/雪花粒子特效
- 流畅的对话气泡动画

## 🚀 快速开始

### 安装依赖
```bash
npm install
```

### 启动应用
```bash
npm start
```

### 打包应用
```bash
npm run build
```

## 📁 项目结构

```
desktop-pet/
├── main.js              # Electron 主进程
├── package.json         # 项目配置
├── renderer/           # 渲染进程文件
│   ├── index.html      # 主页面
│   ├── app.js         # 应用逻辑
│   └── icon.png       # 应用图标
├── models/            # 3D 模型文件
│   ├── Adelie.png
│   └── Adelie_Tomori.pmx
└── sounds/            # 语音文件
    ├── voice1.mp3
    ├── voice2.mp3
    ├── voice3.mp3
    ├── voice4.mp3
    └── voice5.mp3
```

## 🎮 使用方法

1. **查看天气**：启动后自动显示本地天气
2. **搜索天气**：输入城市名称点击搜索
3. **互动语音**：点击"互动"按钮播放语音并显示台词
4. **天气配件**：配件会根据天气自动变化
5. **粒子特效**：雨天和雪天会有粒子效果

## 🔧 配置说明

### OpenWeatherMap API
在 `renderer/app.js` 中替换 API key：

```javascript
const API_KEY = 'your_actual_api_key'; // 替换为你的 OpenWeatherMap API key
```

### 3D 模型集成
当前使用占位符，需要集成 Three.js 和 MMDLoader 来渲染 3D 模型。

## 📝 开发计划

### 已完成 ✅
- 基础 Electron 应用架构
- 天气显示和搜索功能
- 语音播放系统
- 天气配件切换
- 粒子特效
- 对话气泡系统

### 待开发 🚧
- 3D 模型渲染 (Three.js + MMDLoader)
- 模型动画和表情变化
- 更多互动功能
- 窗口透明度和拖拽优化
- 系统托盘图标
- 更多天气效果

## 🎯 技术栈

- **桌面框架**: Electron
- **前端技术**: 原生 HTML/CSS/JavaScript
- **HTTP 请求**: Axios
- **3D 渲染**: Three.js (待集成)
- **模型格式**: MMD (.pmx)

## 🐛 故障排除

### 应用无法启动
1. 检查 Node.js 是否安装
2. 确保依赖已安装 (`npm install`)
3. 检查防火墙设置

### 天气不显示
1. 检查网络连接
2. 确认 OpenWeatherMap API key 已配置
3. 查看控制台错误信息

### 语音无法播放
1. 检查语音文件是否存在
2. 查看浏览器控制台错误
3. 确认系统音量设置

## 🎨 自定义

### 添加新的语音
将 `.mp3` 文件放入 `sounds/` 目录，然后在 `app.js` 中添加到 `voiceFiles` 数组。

### 修改台词
在 `app.js` 的 `dialogues` 对象中添加或修改台词。

### 修改样式
编辑 `renderer/index.html` 中的 `<style>` 标签内容。

## 📄 许可证

GPL-3.0

## 🙏 致谢

- 参考项目: DyberPet
- 3D 模型: Adelie_Tomorin
- 天气数据: OpenWeatherMap

---

🐧 享受你的 Tomorin 桌面宠物！