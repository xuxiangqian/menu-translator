# 🍜 菜单翻译官 - Python 后端快速启动指南

## 📋 前置要求

- Python 3.8 或更高版本
- pip (Python 包管理器)
- Google Gemini API Key ([获取地址](https://aistudio.google.com/apikey))

## 🚀 10 秒快速启动

### 方法 1: 使用启动脚本 (推荐)

```bash
cd server-python
./run.sh
```

第一次运行时，脚本会提示你配置 API Key。

### 方法 2: 手动启动

```bash
# 1. 进入后端目录
cd server-python

# 2. 创建虚拟环境 (推荐)
python3 -m venv venv

# 3. 激活虚拟环境
source venv/bin/activate          # macOS/Linux
# 或
venv\Scripts\activate             # Windows

# 4. 安装依赖
pip install -r requirements.txt

# 5. 配置环境变量
cp .env.example .env
# 编辑 .env 文件，填入你的 GEMINI_API_KEY

# 6. 启动服务器
python app.py
```

## ✅ 验证安装

### 测试 1: 健康检查

```bash
curl http://localhost:8787/healthz
```

预期结果:
```json
{"ok": true}
```

### 测试 2: 运行测试脚本

```bash
cd server-python
python test_api.py
```

### 测试 3: 在浏览器中测试

1. 启动 Python 后端 (在 8787 端口)
2. 启动前端:
   ```bash
   cd ..  # 返回项目根目录
   npm install
   npm run dev
   ```
3. 打开浏览器访问 http://localhost:3000
4. 上传一张菜单图片测试

## 🌐 完整系统启动

### 终端 1: 启动 Python 后端

```bash
cd server-python
source venv/bin/activate
python app.py
```

输出应该显示:
```
╔═══════════════════════════════════════════════════════════╗
║          🍜  菜单翻译官 - Python 后端服务  🍜             ║
║  端口: 8787                                               ║
║  API Key: ✅ 已配置                                       ║
╚═══════════════════════════════════════════════════════════╝

* Running on http://0.0.0.0:8787
```

### 终端 2: 启动前端

```bash
npm run dev
```

输出应该显示:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:3000/
➜  Network: http://192.168.x.x:3000/
```

### 访问应用

浏览器打开: **http://localhost:3000**

## 🔧 常见问题

### Q: "Missing GEMINI_API_KEY" 错误
**A**: 确保已创建 `.env` 文件并设置了正确的 API Key:
```bash
cd server-python
cp .env.example .env
nano .env  # 或使用你喜欢的编辑器
```

### Q: 端口 8787 已被占用
**A**: 修改 `.env` 文件中的 `PORT` 值，同时更新 `vite.config.ts` 中的代理配置。

### Q: 虚拟环境激活失败
**A**: 
- macOS/Linux: `source venv/bin/activate`
- Windows CMD: `venv\Scripts\activate.bat`
- Windows PowerShell: `venv\Scripts\Activate.ps1`

### Q: pip 安装失败
**A**: 尝试升级 pip:
```bash
python -m pip install --upgrade pip
pip install -r requirements.txt
```

### Q: 图片上传后无响应
**A**: 
1. 检查后端控制台是否有错误信息
2. 确认 API Key 有效且未超出配额
3. 检查网络连接
4. 查看浏览器开发者工具的 Network 标签

## 📚 更多资源

- [完整后端文档](./server-python/README.md)
- [Node.js vs Python 对比](./BACKEND_COMPARISON.md)
- [API 文档](#api-端点)

## 🎯 下一步

1. ✅ 后端已启动
2. ✅ 前端已启动
3. 📸 上传菜单图片测试
4. 🔊 测试语音功能
5. ⭐ 收藏喜欢的菜品

## 💡 开发提示

### 查看实时日志

Python 后端会输出详细的日志:
- ✅ 成功翻译会显示: `✅ 成功翻译 X 个菜品`
- ❌ 失败会显示: `❌ 翻译失败: <错误信息>`

### 调试模式

Flask 默认开启了 debug 模式，代码修改会自动重新加载。

### API 测试

使用 `test_api.py` 快速测试 API:
```bash
python test_api.py
```

## 🚢 生产部署

使用 Gunicorn 部署到生产环境:

```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:8787 app:app
```

参数说明:
- `-w 4`: 使用 4 个工作进程
- `-b 0.0.0.0:8787`: 监听所有网络接口的 8787 端口

---

**祝使用愉快！** 🚀

如有问题，请查看 [完整文档](./server-python/README.md) 或提交 Issue。
