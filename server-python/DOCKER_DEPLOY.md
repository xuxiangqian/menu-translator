# Docker 部署说明

## 🐳 使用 Docker 部署 Python 后端

### 前置要求
- Docker 20.10+
- Docker Compose 2.0+ (可选)

## 快速启动

### 方法 1: 使用 Docker Compose (推荐)

```bash
cd server-python

# 创建 .env 文件并设置 GEMINI_API_KEY
cp .env.example .env
nano .env

# 启动服务
docker-compose up -d

# 查看日志
docker-compose logs -f

# 停止服务
docker-compose down
```

### 方法 2: 直接使用 Docker

```bash
cd server-python

# 构建镜像
docker build -t menu-translator-backend .

# 运行容器
docker run -d \
  --name menu-translator \
  -p 8787:8787 \
  -e GEMINI_API_KEY=your_api_key_here \
  menu-translator-backend

# 查看日志
docker logs -f menu-translator

# 停止容器
docker stop menu-translator
docker rm menu-translator
```

## 验证部署

```bash
curl http://localhost:8787/healthz
```

预期响应:
```json
{"ok": true}
```

## 配置说明

### 环境变量

| 变量名 | 必填 | 默认值 | 说明 |
|--------|------|--------|------|
| `GEMINI_API_KEY` | ✅ | - | Google Gemini API 密钥 |
| `PORT` | ❌ | 8787 | 服务器监听端口 |

### 端口映射

- 容器内端口: `8787`
- 主机端口: `8787` (可修改)

修改主机端口示例:
```bash
docker run -p 9000:8787 ...  # 映射到主机的 9000 端口
```

## 健康检查

Docker Compose 配置了自动健康检查:
- 检查间隔: 30 秒
- 超时时间: 10 秒
- 重试次数: 3 次
- 启动等待: 40 秒

查看健康状态:
```bash
docker-compose ps
```

## 生产部署建议

### 1. 使用专用网络

```yaml
# docker-compose.yml
services:
  menu-translator-backend:
    networks:
      - app-network

networks:
  app-network:
    driver: bridge
```

### 2. 添加资源限制

```yaml
# docker-compose.yml
services:
  menu-translator-backend:
    deploy:
      resources:
        limits:
          cpus: '1.0'
          memory: 1G
        reservations:
          cpus: '0.5'
          memory: 512M
```

### 3. 持久化日志

```yaml
# docker-compose.yml
services:
  menu-translator-backend:
    volumes:
      - ./logs:/app/logs
```

### 4. 使用外部配置

```yaml
# docker-compose.yml
services:
  menu-translator-backend:
    env_file:
      - .env.production
```

## 云平台部署

### Google Cloud Run

```bash
# 构建并推送镜像
gcloud builds submit --tag gcr.io/YOUR_PROJECT/menu-translator

# 部署
gcloud run deploy menu-translator \
  --image gcr.io/YOUR_PROJECT/menu-translator \
  --platform managed \
  --region asia-east1 \
  --allow-unauthenticated \
  --set-env-vars GEMINI_API_KEY=your_key
```

### AWS ECS

```bash
# 构建镜像
docker build -t menu-translator .

# 推送到 ECR
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin YOUR_ECR_URI
docker tag menu-translator:latest YOUR_ECR_URI/menu-translator:latest
docker push YOUR_ECR_URI/menu-translator:latest

# 使用 ECS 控制台或 CLI 创建服务
```

### Azure Container Instances

```bash
# 登录 Azure
az login

# 创建资源组
az group create --name MenuTranslatorRG --location eastasia

# 部署容器
az container create \
  --resource-group MenuTranslatorRG \
  --name menu-translator \
  --image YOUR_ACR/menu-translator:latest \
  --dns-name-label menu-translator-api \
  --ports 8787 \
  --environment-variables GEMINI_API_KEY=your_key
```

## 故障排查

### 容器无法启动

```bash
# 查看详细日志
docker logs menu-translator

# 进入容器调试
docker exec -it menu-translator /bin/bash
```

### 网络连接问题

```bash
# 检查容器网络
docker network inspect bridge

# 测试容器内网络
docker exec menu-translator curl http://localhost:8787/healthz
```

### 性能优化

```bash
# 增加 Gunicorn worker 数量
docker run -e GUNICORN_WORKERS=8 ...

# 或修改 Dockerfile CMD
CMD ["gunicorn", "--workers", "8", ...]
```

## 监控和日志

### 实时日志

```bash
docker-compose logs -f menu-translator-backend
```

### 集成日志管理

推荐使用:
- **ELK Stack** (Elasticsearch, Logstash, Kibana)
- **Datadog**
- **New Relic**
- **CloudWatch** (AWS)
- **Stackdriver** (GCP)

示例配置 (Datadog):
```yaml
# docker-compose.yml
services:
  menu-translator-backend:
    labels:
      com.datadoghq.ad.logs: '[{"source": "python", "service": "menu-translator"}]'
```

## 安全最佳实践

1. **不要在镜像中硬编码密钥**
   - 使用环境变量或密钥管理服务

2. **使用最小权限原则**
   - 创建非 root 用户运行应用

3. **定期更新基础镜像**
   ```bash
   docker pull python:3.11-slim
   docker-compose build --no-cache
   ```

4. **扫描安全漏洞**
   ```bash
   docker scan menu-translator-backend
   ```

## 备份和恢复

### 导出镜像

```bash
docker save menu-translator-backend > menu-translator.tar
```

### 导入镜像

```bash
docker load < menu-translator.tar
```

---

**需要帮助?** 请查看 [主文档](README.md) 或提交 Issue。
