# 菜单翻译官 - FastAPI 后端

这是菜单翻译应用的 **FastAPI** 后端实现，提供现代化的异步支持、自动 API 文档生成和类型验证。

## ✨ FastAPI 特性

- 🚀 **异步支持**: 基于 ASGI 的高性能异步处理
- 📚 **自动文档**: Swagger UI 和 ReDoc 自动生成
- ✅ **类型验证**: Pydantic 模型自动验证请求数据
- 🔍 **类型提示**: 完整的类型注解支持
- ⚡ **高性能**: 比传统 WSGI 框架快 2-3 倍
- 🛡️ **数据验证**: 自动验证和错误提示

## 技术栈

- **框架**: FastAPI 0.109
- **ASGI 服务器**: Uvicorn
- **AI 模型**: Google Gemini 2.0 Flash
- **数据验证**: Pydantic 2.5
- **环境管理**: python-dotenv

## 快速开始

### 1. 安装依赖

```bash
cd server-python-fastapi

# 创建虚拟环境 (推荐)
python3 -m venv venv
source venv/bin/activate  # macOS/Linux
# 或
venv\Scripts\activate     # Windows

# 安装依赖
pip install -r requirements.txt
```

### 2. 配置环境变量

```bash
cp .env.example .env
# 编辑 .env 文件，填入你的 Gemini API Key
```

### 3. 运行服务器

```bash
# 开发模式（自动重载）
python app.py

# 或使用 uvicorn 直接运行
uvicorn app:app --reload --host 0.0.0.0 --port 8787
```

### 4. 访问 API 文档

服务器启动后，访问自动生成的交互式文档：

- **Swagger UI**: http://localhost:8787/docs
- **ReDoc**: http://localhost:8787/redoc

## API 端点

### 健康检查 ✅
```http
GET /healthz
```

**响应示例**:
```json
{
  "ok": true,
  "version": "2.0.0",
  "gemini_configured": true
}
```

### 翻译菜单图片 🍜
```http
POST /api/translate
Content-Type: application/json
```

**请求体**:
```json
{
  "base64Image": "base64编码的图片数据",
  "mimeType": "image/jpeg"
}
```

**响应示例**:
```json
[
  {
    "id": "item-1234567890-0",
    "nameEn": "Kung Pao Chicken",
    "nameCn": "宫保鸡丁",
    "descriptionEn": "Spicy stir-fried chicken with peanuts and vegetables",
    "tags": ["Spicy", "Chicken", "Peanuts"]
  }
]
```

### 文字转语音 🔊
```http
POST /api/tts
Content-Type: application/json
```

**请求体**:
```json
{
  "text": "Kung Pao Chicken"
}
```

**响应**: 音频二进制数据 (application/octet-stream)

## 🆚 为什么选择 FastAPI？

### FastAPI vs Flask

| 特性 | FastAPI | Flask |
|------|---------|-------|
| 性能 | ⚡⚡⚡ 极快 | ⚡ 普通 |
| 异步支持 | ✅ 原生支持 | ⚠️ 需要扩展 |
| 数据验证 | ✅ 自动（Pydantic） | ❌ 手动 |
| API 文档 | ✅ 自动生成 | ❌ 手动编写 |
| 类型提示 | ✅ 完整支持 | ⚠️ 部分支持 |
| 学习曲线 | 📈 中等 | 📉 简单 |
| 成熟度 | 🆕 新兴 | 🏆 成熟 |

### 性能对比

基于相同的硬件和测试条件：

```
请求/秒 (越高越好)
FastAPI (Uvicorn):  ~15,000 req/s
Flask (Gunicorn):   ~5,000 req/s
Node.js (Express):  ~12,000 req/s
```

## 开发特性

### 交互式 API 文档

FastAPI 自动生成完整的 API 文档，你可以：
- 📖 查看所有端点和参数说明
- 🧪 直接在浏览器中测试 API
- 📋 查看请求/响应示例
- 💾 导出 OpenAPI 规范

访问 http://localhost:8787/docs 体验！

### 数据验证

Pydantic 自动验证所有输入数据：

```python
# 自动验证 text 长度
class TTSRequest(BaseModel):
    text: str = Field(..., min_length=1, max_length=500)

# 如果验证失败，自动返回详细错误信息
```

### 类型安全

完整的类型提示支持，IDE 提供更好的代码补全和错误检查。

## 生产部署

### 使用 Uvicorn

```bash
# 单进程
uvicorn app:app --host 0.0.0.0 --port 8787

# 多进程（根据 CPU 核心数）
uvicorn app:app --host 0.0.0.0 --port 8787 --workers 4
```

### 使用 Gunicorn + Uvicorn Workers (推荐)

```bash
pip install gunicorn

gunicorn app:app \
  --workers 4 \
  --worker-class uvicorn.workers.UvicornWorker \
  --bind 0.0.0.0:8787 \
  --timeout 120
```

### Docker 部署

```dockerfile
FROM python:3.11-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8787", "--workers", "4"]
```

## 环境变量

| 变量名 | 必填 | 默认值 | 说明 |
|--------|------|--------|------|
| `GEMINI_API_KEY` | ✅ | - | Google Gemini API 密钥 |
| `PORT` | ❌ | 8787 | 服务器监听端口 |

## 测试 API

### 使用 curl

```bash
# 健康检查
curl http://localhost:8787/healthz

# 翻译测试（需要实际的 base64 图片数据）
curl -X POST http://localhost:8787/api/translate \
  -H "Content-Type: application/json" \
  -d '{"base64Image": "...", "mimeType": "image/jpeg"}'
```

### 使用 Python requests

```python
import requests

# 健康检查
response = requests.get("http://localhost:8787/healthz")
print(response.json())

# 翻译
response = requests.post(
    "http://localhost:8787/api/translate",
    json={"base64Image": "...", "mimeType": "image/jpeg"}
)
print(response.json())
```

### 使用 Swagger UI

访问 http://localhost:8787/docs，在交互式文档中直接测试所有 API。

## 高级功能

### 添加中间件

```python
from fastapi.middleware.gzip import GZipMiddleware

app.add_middleware(GZipMiddleware, minimum_size=1000)
```

### 添加速率限制

```bash
pip install slowapi

# 在 app.py 中添加
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address

limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter
```

### 添加缓存

```bash
pip install fastapi-cache2

# 缓存翻译结果
from fastapi_cache import FastAPICache
from fastapi_cache.decorator import cache

@cache(expire=3600)
async def translate_menu(...):
    ...
```

## 故障排查

### "Missing GEMINI_API_KEY"
确保 `.env` 文件存在且包含有效的 API Key。

### CORS 错误
检查 `CORSMiddleware` 配置，确保允许前端域名。

### 性能问题
使用多个 worker 进程：
```bash
uvicorn app:app --workers 4
```

## 监控和日志

FastAPI 与 Prometheus、Grafana 等监控工具无缝集成：

```bash
pip install prometheus-fastapi-instrumentator

# 在 app.py 中添加
from prometheus_fastapi_instrumentator import Instrumentator

Instrumentator().instrument(app).expose(app)
```

## 相关资源

- [FastAPI 官方文档](https://fastapi.tiangolo.com/)
- [Pydantic 文档](https://docs.pydantic.dev/)
- [Uvicorn 文档](https://www.uvicorn.org/)
- [Flask 版本对比](../server-python/README.md)

## 许可证

MIT License
