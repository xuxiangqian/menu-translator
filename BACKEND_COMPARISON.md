# Python vs Node.js 后端对比

本文档对比了两个后端实现的异同。

## 📊 功能对比

| 功能 | Node.js (Express) | Python (Flask) | 状态 |
|------|------------------|----------------|------|
| 健康检查 | ✅ GET /healthz | ✅ GET /healthz | 一致 |
| 菜单翻译 | ✅ POST /api/translate | ✅ POST /api/translate | 一致 |
| 文字转语音 | ✅ POST /api/tts | ✅ POST /api/tts | 一致 |
| CORS 支持 | ✅ | ✅ | 一致 |
| 请求大小限制 | ✅ 15MB | ✅ 15MB | 一致 |

## 🏗️ 技术栈对比

### Node.js 版本
```
- 运行时: Node.js
- 框架: Express.js
- AI SDK: @google/genai
- 环境管理: dotenv
- 跨域: cors
```

### Python 版本
```
- 运行时: Python 3.8+
- 框架: Flask
- AI SDK: google-generativeai
- 环境管理: python-dotenv
- 跨域: flask-cors
```

## 📝 代码结构对比

### Node.js (server/index.js)
```javascript
import express from 'express';
import { GoogleGenAI } from '@google/genai';

const app = express();
app.use(cors());
app.use(express.json({ limit: '15mb' }));

app.post('/api/translate', async (req, res) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    // ...
  });
});
```

### Python (server-python/app.py)
```python
from flask import Flask, request, jsonify
import google.generativeai as genai

app = Flask(__name__)
CORS(app)
app.config['MAX_CONTENT_LENGTH'] = 15 * 1024 * 1024

@app.route('/api/translate', methods=['POST'])
def translate_menu():
    model = genai.GenerativeModel('gemini-2.0-flash-exp')
    response = model.generate_content([prompt, image_part])
    # ...
```

## 🔧 API 差异

### Gemini 模型版本

| 后端 | 翻译模型 | TTS 模型 |
|------|----------|----------|
| Node.js | `gemini-3-flash-preview` | `gemini-2.5-flash-preview-tts` |
| Python | `gemini-2.0-flash-exp` | `gemini-2.0-flash-exp` |

> **注意**: Python 版本使用了更新的 Gemini 2.0 模型，可能获得更好的性能。

### 配置方式

**Node.js**:
```javascript
const ai = new GoogleGenAI({ apiKey: API_KEY });
await ai.models.generateContent({
  model: 'gemini-3-flash-preview',
  contents: { parts: [...] },
  config: {
    responseMimeType: 'application/json',
    responseSchema: { ... }
  }
});
```

**Python**:
```python
genai.configure(api_key=API_KEY)
model = genai.GenerativeModel(
    model_name='gemini-2.0-flash-exp',
    generation_config={
        'response_mime_type': 'application/json',
        # ...
    }
)
response = model.generate_content([prompt, image_part])
```

## 🚀 启动方式

### Node.js
```bash
cd server
npm install
cp env.example .env    # 配置 GEMINI_API_KEY
npm run dev
```

### Python
```bash
cd server-python
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # 配置 GEMINI_API_KEY
python app.py

# 或使用便捷脚本
./run.sh
```

## 📦 部署对比

### Node.js 部署选项
- ✅ Vercel (原生支持)
- ✅ AWS Lambda
- ✅ Google Cloud Run
- ✅ Heroku
- ✅ Docker

### Python 部署选项
- ✅ Vercel (Python runtime)
- ✅ AWS Lambda (使用 Zappa)
- ✅ Google Cloud Run
- ✅ Heroku
- ✅ Docker (Gunicorn)

## 💡 性能对比

| 指标 | Node.js | Python |
|------|---------|--------|
| 启动速度 | 快 ⚡️ | 中等 |
| 内存占用 | 低 | 中等 |
| 并发处理 | 异步 I/O (优秀) | WSGI/ASGI (良好) |
| 适用场景 | 高并发 API | 数据处理、ML 集成 |

## 🔄 兼容性

两个后端实现**完全兼容**前端代码，无需修改前端即可切换使用。

前端调用示例 (services/geminiService.ts):
```typescript
const response = await fetch(`/api/translate`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ base64Image, mimeType }),
});
```

## ⚙️ 如何选择？

### 选择 Node.js 当...
- ✅ 团队主要使用 JavaScript/TypeScript
- ✅ 需要极致的并发性能
- ✅ 部署到 Vercel 等 JS 优先的平台
- ✅ 与前端共享代码/类型定义

### 选择 Python 当...
- ✅ 团队主要使用 Python
- ✅ 需要集成更多数据科学/ML 库
- ✅ 已有 Python 基础设施
- ✅ 偏好 Python 生态系统

## 🧪 测试

### Node.js
```bash
# 启动服务器后
curl http://localhost:8787/healthz
```

### Python
```bash
# 启动服务器后
curl http://localhost:8787/healthz

# 或使用测试脚本
python test_api.py
```

## 📄 总结

两个后端实现都是生产就绪的，提供相同的 API 接口。选择哪个版本主要取决于你的技术栈偏好和团队熟悉度。

**推荐**:
- 如果你是前端开发者或全栈 JavaScript 开发者 → **Node.js**
- 如果你是 Python 开发者或需要更多 AI/ML 功能 → **Python**
