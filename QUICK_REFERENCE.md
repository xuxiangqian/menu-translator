# 🚀 快速参考 - 菜单翻译官后端

## 一键启动 FastAPI 后端 (推荐)

```bash
cd server-python-fastapi
source venv/bin/activate
python app.py
```

访问: http://localhost:8787/docs

---

## 📋 三个后端对比

| 特性 | Node.js | Flask | FastAPI ⭐ |
|------|---------|-------|-----------|
| 性能 | ⚡⚡ 快 | ⚡ 普通 | ⚡⚡⚡ 极快 |
| 文档 | ❌ 手动 | ❌ 手动 | ✅ 自动生成 |
| 学习曲线 | 📈 中等 | 📉 简单 | 📈 中等 |
| 数据验证 | ⚠️ 手动 | ⚠️ 手动 | ✅ 自动 |
| 异步支持 | ✅ 原生 | ⚠️ 扩展 | ✅ 原生 |

---

## 🎯 快速选择指南

```
前端开发者 → Node.js Express
Python 初学者 → Python Flask  
生产部署 → Python FastAPI ⭐
```

---

## 📡 API 端点 (所有后端相同)

```
GET  /healthz           # 健康检查
POST /api/translate     # 翻译菜单图片
POST /api/tts          # 文字转语音
```

---

## 🔑 环境配置

所有后端都需要在 `.env` 文件中配置:

```bash
GEMINI_API_KEY=your_key_here
PORT=8787
```

获取 API Key: https://aistudio.google.com/apikey

---

## 💻 启动命令速查

### Node.js Express
```bash
cd server && npm install && npm run dev
```

### Python Flask
```bash
cd server-python && ./run.sh
```

### Python FastAPI
```bash
cd server-python-fastapi && source venv/bin/activate && python app.py
```

---

## 🧪 测试

### 健康检查
```bash
curl http://localhost:8787/healthz
```

### 使用 FastAPI 文档测试 (推荐)
1. 访问 http://localhost:8787/docs
2. 点击任意 API 端点
3. 点击 "Try it out"
4. 输入参数并执行

---

## 📦 生产部署

### FastAPI (推荐)
```bash
# 使用 Gunicorn
gunicorn app:app --workers 4 \
  --worker-class uvicorn.workers.UvicornWorker \
  --bind 0.0.0.0:8787

# 或使用 Docker
docker build -t menu-translator .
docker run -p 8787:8787 -e GEMINI_API_KEY=xxx menu-translator
```

### Node.js
```bash
# Vercel 部署
vercel deploy

# 或使用 PM2
pm2 start server/index.js
```

---

## 🐛 常见问题

**Q: 端口被占用**  
A: 修改 `.env` 中的 `PORT` 值

**Q: Missing GEMINI_API_KEY**  
A: 确保 `.env` 文件存在且包含有效 API Key

**Q: CORS 错误**  
A: 检查后端 CORS 配置，允许前端域名

**Q: Python 依赖安装失败**  
A: 确保使用 Python 3.9+

---

## 📚 完整文档

- 📖 [完整后端总结](./BACKEND_SUMMARY.md)
- 📊 [Node.js vs Python 对比](./BACKEND_COMPARISON.md)
- 🚀 [Python 快速启动](./PYTHON_QUICKSTART.md)
- 🔧 [Flask 文档](./server-python/README.md)
- ⚡ [FastAPI 文档](./server-python-fastapi/README.md)

---

## ✅ 系统要求

| 后端 | Python | Node.js |
|------|--------|---------|
| Node.js | - | ✅ 16+ |
| Flask | ✅ 3.8+ | - |
| FastAPI | ✅ 3.9+ | - |

---

**当前系统**: Python 3.12.12 ✅  
**推荐使用**: FastAPI 后端 ⭐

Happy Coding! 🎉
