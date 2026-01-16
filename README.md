# 🍜 菜单翻译官 - Menu Translator Pro

![](https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6)

一个智能菜单翻译应用，使用 Google Gemini AI 快速识别和翻译中文菜单。

## ✨ 功能特点

- 📸 **拍照翻译**: 拍摄或上传菜单照片，即时获得英文翻译
- 🤖 **AI 识别**: 使用 Google Gemini 2.0 Flash 准确识别菜品
- 🔊 **语音播报**: 文字转语音功能，帮助发音
- ⭐ **收藏功能**: 保存喜欢的菜品
- 📱 **响应式设计**: 完美适配手机和桌面端
- 🌓 **深色模式**: 支持浅色/深色主题

## 🏗️ 项目架构

```
menu-translator-pro/
├── 前端 (React + Vite)
│   ├── App.tsx                    # 主应用
│   ├── components/                # React 组件
│   ├── services/                  # API 服务
│   └── types.ts                   # TypeScript 类型
│
├── 后端选项 (三选一)
│   ├── server/                    # Node.js Express
│   ├── server-python/             # Python Flask
│   └── server-python-fastapi/     # Python FastAPI ⭐ 推荐
│
└── 文档
    ├── BACKEND_SUMMARY.md         # 后端完整总结
    ├── BACKEND_COMPARISON.md      # 后端对比分析
    ├── PYTHON_QUICKSTART.md       # Python 快速启动
    └── QUICK_REFERENCE.md         # 快速参考卡片
```

## 🚀 快速开始

### 前置要求

- **前端**: Node.js 16+
- **后端**: 选择以下之一
  - Node.js 16+ (Express)
  - Python 3.8+ (Flask)
  - Python 3.9+ (FastAPI) ⭐ 推荐
- **API Key**: [Gemini API Key](https://aistudio.google.com/apikey)

### 1️⃣ 启动后端

#### 🔥 FastAPI 后端 (推荐)

```bash
cd server-python-fastapi
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
# 编辑 .env 文件，填入 GEMINI_API_KEY
python app.py
```

**API 文档**: http://localhost:8787/docs

#### 或使用其他后端

**Node.js**:
```bash
cd server
npm install
cp env.example .env  # 配置 GEMINI_API_KEY
npm run dev
```

**Flask**:
```bash
cd server-python
./run.sh
```

### 2️⃣ 启动前端

```bash
# 返回项目根目录
npm install
npm run dev
```

访问: **http://localhost:3000**

## 📡 API 端点

| 端点 | 方法 | 描述 |
|------|------|------|
| `/healthz` | GET | 健康检查 |
| `/api/translate` | POST | 翻译菜单图片 |
| `/api/tts` | POST | 文字转语音 |

所有三个后端实现提供**完全相同的 API**。

## 🎯 后端选择指南

| 场景 | 推荐后端 |
|------|----------|
| 🎓 学习 Python Web 开发 | Flask |
| 🚀 生产环境部署 | FastAPI ⭐ |
| 💻 全栈 JavaScript 项目 | Node.js Express |
| 📚 需要自动 API 文档 | FastAPI |
| ⚡ 需要最佳性能 | FastAPI |

查看详细对比: [BACKEND_COMPARISON.md](./BACKEND_COMPARISON.md)

## 📊 后端性能对比

| 后端 | 请求/秒 | 特点 |
|------|---------|------|
| **FastAPI** | ~15,000 | ⚡ 极快 + 📚 自动文档 + ✅ 类型验证 |
| **Express** | ~12,000 | 🔄 异步 I/O + 📦 生态丰富 |
| **Flask** | ~5,000 | 📖 简单易学 + 🔧 灵活扩展 |

## 🎨 技术栈

### 前端
- **框架**: React 18
- **构建工具**: Vite
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **UI**: Material Symbols

### 后端
- **Node.js**: Express + Google Gen AI
- **Python**: Flask / FastAPI + google-generativeai
- **AI**: Google Gemini 2.0 Flash

## 📖 完整文档

- 📚 [后端完整总结](./BACKEND_SUMMARY.md) - 三个后端的详细说明
- 📊 [后端对比分析](./BACKEND_COMPARISON.md) - Node.js vs Python
- 🚀 [Python 快速启动](./PYTHON_QUICKSTART.md) - 10秒启动指南
- ⚡ [FastAPI 文档](./server-python-fastapi/README.md) - FastAPI 详细文档
- 🔧 [Flask 文档](./server-python/README.md) - Flask 详细文档
- 🎯 [快速参考](./QUICK_REFERENCE.md) - 常用命令速查

## 🔧 开发工具

### FastAPI 特有功能

访问 FastAPI 后端时，您可以使用：

- **Swagger UI**: http://localhost:8787/docs
  - 交互式 API 测试
  - 自动生成的文档
  - 请求/响应示例

- **ReDoc**: http://localhost:8787/redoc
  - 优雅的 API 文档
  - 易于阅读的格式

## 🐳 Docker 部署

```bash
# FastAPI
cd server-python-fastapi
docker build -t menu-translator .
docker run -p 8787:8787 -e GEMINI_API_KEY=xxx menu-translator

# 或使用 Docker Compose
docker-compose up -d
```

查看详细部署指南: [DOCKER_DEPLOY.md](./server-python/DOCKER_DEPLOY.md)

## 🌐 生产部署

### 推荐部署方案

**方案 1: Vercel (全栈)**
- 前端 + Node.js 后端
- 一键部署
- 自动 HTTPS

**方案 2: 分离部署**
- 前端: Vercel / Netlify
- 后端: Google Cloud Run (FastAPI)

**方案 3: Docker 容器化**
- 前端 + FastAPI 后端
- 部署到任意云平台

## 🧪 测试

### 健康检查
```bash
curl http://localhost:8787/healthz
```

### 使用 FastAPI 文档测试
1. 启动 FastAPI 后端
2. 访问 http://localhost:8787/docs
3. 在交互式界面中测试所有 API

### 使用测试脚本
```bash
cd server-python
python test_api.py
```

## 🔑 环境变量

在后端目录中创建 `.env` 文件：

```bash
GEMINI_API_KEY=your_gemini_api_key_here
PORT=8787
```

获取 API Key: [Google AI Studio](https://aistudio.google.com/apikey)

## 🤝 贡献

欢迎贡献！当前已实现的后端：
- ✅ Node.js Express
- ✅ Python Flask
- ✅ Python FastAPI

未来可以添加：
- Go + Gin
- Rust + Actix
- Java + Spring Boot

## 📝 项目亮点

本项目的特色：

1. **三种后端实现** - 提供 Node.js、Flask、FastAPI 三个版本
2. **完全兼容的 API** - 可以无缝切换后端
3. **详细的文档** - 包含对比分析和部署指南
4. **生产就绪** - 所有后端都可用于生产环境
5. **自动 API 文档** - FastAPI 版本提供交互式文档
6. **类型安全** - TypeScript 前端 + Pydantic 后端

## 📄 许可证

MIT License

## 🙏 致谢

- [Google Gemini](https://ai.google.dev/) - AI 模型支持
- [FastAPI](https://fastapi.tiangolo.com/) - 现代 Python Web 框架
- [React](https://react.dev/) - 用户界面框架
- [Vite](https://vitejs.dev/) - 前端构建工具

---

**Made with ❤️ by AI Studio**

🔗 在线体验: [AI Studio Apps](https://ai.studio/apps/drive/1jio2R33uTTjklT1ZNOvi4DgPHx_jQWbN)
