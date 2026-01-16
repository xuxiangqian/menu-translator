# 菜单翻译官 - Python 后端

这是菜单翻译应用的 Python 后端实现，使用 Flask + Google Gemini API。

## 功能特性

- ✅ **菜单图片翻译**: 使用 Gemini 2.0 Flash 识别中文菜单并翻译成英文
- ✅ **文字转语音 (TTS)**: 将英文文本转换为语音
- ✅ **CORS 支持**: 允许前端跨域访问
- ✅ **健康检查**: 提供健康检查端点

## 技术栈

- **框架**: Flask 3.0
- **AI 模型**: Google Gemini 2.0 Flash
- **环境管理**: python-dotenv
- **跨域支持**: flask-cors

## 快速开始

### 1. 安装依赖

```bash
cd server-python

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
# 复制环境变量模板
cp .env.example .env

# 编辑 .env 文件，填入你的 Gemini API Key
# GEMINI_API_KEY=your_actual_api_key_here
```

### 3. 运行服务器

```bash
python app.py
```

服务器将启动在 `http://localhost:8787`

## API 端点

### 健康检查
```
GET /healthz
```

返回:
```json
{ "ok": true }
```

### 翻译菜单图片
```
POST /api/translate
Content-Type: application/json
```

请求体:
```json
{
  "base64Image": "base64编码的图片数据",
  "mimeType": "image/jpeg"
}
```

返回:
```json
[
  {
    "id": "item-1234567890-0",
    "nameEn": "Kung Pao Chicken",
    "nameCn": "宫保鸡丁",
    "descriptionEn": "Spicy stir-fried chicken with peanuts",
    "tags": ["Spicy", "Chicken"]
  }
]
```

### 文字转语音
```
POST /api/tts
Content-Type: application/json
```

请求体:
```json
{
  "text": "Kung Pao Chicken"
}
```

返回: 音频二进制数据 (application/octet-stream)

## 开发说明

### 项目结构

```
server-python/
├── app.py              # 主应用文件
├── requirements.txt    # Python 依赖
├── .env.example        # 环境变量示例
├── .gitignore         # Git 忽略文件
└── README.md          # 说明文档
```

### 与前端集成

前端在开发模式下会将 `/api/*` 请求代理到 `http://localhost:8787`。

确保后端服务器在运行后，前端可以正常调用 API。

### 生产部署

1. **使用 Gunicorn** (推荐用于生产环境):
   ```bash
   pip install gunicorn
   gunicorn -w 4 -b 0.0.0.0:8787 app:app
   ```

2. **使用 Docker**:
   ```dockerfile
   FROM python:3.11-slim
   WORKDIR /app
   COPY requirements.txt .
   RUN pip install -r requirements.txt
   COPY . .
   CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:8787", "app:app"]
   ```

3. **部署到云平台**:
   - Google Cloud Run
   - AWS Lambda (使用 Zappa)
   - Heroku
   - Vercel (使用 Python runtime)

## 环境变量

| 变量名 | 必填 | 默认值 | 说明 |
|--------|------|--------|------|
| `GEMINI_API_KEY` | ✅ | - | Google Gemini API 密钥 |
| `PORT` | ❌ | 8787 | 服务器监听端口 |

## 故障排查

### 问题: "Missing GEMINI_API_KEY"
- 确保已创建 `.env` 文件
- 确保 `GEMINI_API_KEY` 已正确设置

### 问题: CORS 错误
- 检查前端请求的 URL 是否正确
- 确保后端服务器正在运行

### 问题: 图片解析失败
- 确保发送的是有效的 base64 编码数据
- 检查图片大小是否超过 15MB 限制

## 许可证

MIT License
