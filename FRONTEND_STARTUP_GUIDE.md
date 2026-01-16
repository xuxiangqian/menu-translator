# 🎨 前端启动指南

## 📌 当前状态

- ✅ **FastAPI 后端**: 正在运行 (http://localhost:8787)
- ⚠️ **前端**: Node.js 版本过旧，需要升级

## 🔧 解决方案

### 方案 1: 升级 Node.js (推荐)

#### 使用 Homebrew 升级
```bash
# 正在执行中...
brew upgrade node

# 升级完成后验证
node --version
# 应该显示 Node.js 18+ 或 20+
```

#### 升级完成后启动前端
```bash
cd /Users/xiangqianxu/Downloads/menu-translator-pro
npm install
npm run dev
```

访问: http://localhost:3000

### 方案 2: 不依赖前端，直接测试后端

您的 FastAPI 后端已经在运行，可以直接使用！

#### 使用 Swagger UI 测试 (推荐) ⭐
```
访问: http://localhost:8787/docs
```

**功能**:
- ✅ 可视化 API 测试界面
- ✅ 直接上传图片测试翻译
- ✅ 测试 TTS 语音功能
- ✅ 实时查看请求和响应
- ✅ 自动参数验证

#### 使用 ReDoc 查看文档
```
访问: http://localhost:8787/redoc
```

#### 使用 curl 测试
```bash
# 健康检查
curl http://localhost:8787/healthz

# 翻译 API (需要 base64 图片)
curl -X POST http://localhost:8787/api/translate \
  -H "Content-Type: application/json" \
  -d '{"base64Image": "your_base64_image", "mimeType": "image/jpeg"}'
```

### 方案 3: 使用 Python 创建简单的测试页面

创建一个简单的 HTML 测试页面:

```bash
cd /Users/xiangqianxu/Downloads/menu-translator-pro/server-python-fastapi
cat > test.html << 'EOF'
<!DOCTYPE html>
<html>
<head>
    <title>菜单翻译测试</title>
    <style>
        body { font-family: Arial; max-width: 800px; margin: 50px auto; padding: 20px; }
        button { padding: 10px 20px; margin: 10px; cursor: pointer; }
        #result { margin-top: 20px; padding: 15px; background: #f0f0f0; border-radius: 5px; }
    </style>
</head>
<body>
    <h1>🍜 菜单翻译测试</h1>
    
    <div>
        <input type="file" id="imageInput" accept="image/*">
        <button onclick="translateImage()">翻译菜单</button>
    </div>
    
    <div id="result"></div>
    
    <script>
        async function translateImage() {
            const fileInput = document.getElementById('imageInput');
            const file = fileInput.files[0];
            if (!file) {
                alert('请选择图片');
                return;
            }
            
            const reader = new FileReader();
            reader.onload = async (e) => {
                const base64 = e.target.result.split(',')[1];
                
                document.getElementById('result').innerHTML = '翻译中...';
                
                try {
                    const response = await fetch('http://localhost:8787/api/translate', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            base64Image: base64,
                            mimeType: file.type
                        })
                    });
                    
                    const items = await response.json();
                    
                    let html = '<h3>翻译结果:</h3>';
                    items.forEach(item => {
                        html += `
                            <div style="border: 1px solid #ddd; padding: 10px; margin: 10px 0; border-radius: 5px;">
                                <h4>${item.nameEn}</h4>
                                <p><strong>中文:</strong> ${item.nameCn}</p>
                                ${item.descriptionEn ? `<p><strong>描述:</strong> ${item.descriptionEn}</p>` : ''}
                                ${item.tags ? `<p><strong>标签:</strong> ${item.tags.join(', ')}</p>` : ''}
                            </div>
                        `;
                    });
                    
                    document.getElementById('result').innerHTML = html;
                } catch (error) {
                    document.getElementById('result').innerHTML = '翻译失败: ' + error.message;
                }
            };
            
            reader.readAsDataURL(file);
        }
    </script>
</body>
</html>
EOF

# 用浏览器打开
open test.html
```

## 🚀 推荐流程

### 当前最佳测试方式

1. **打开 FastAPI Swagger UI**
   ```
   http://localhost:8787/docs
   ```

2. **展开 `/api/translate` 端点**

3. **点击 "Try it out"**

4. **填入参数**:
   - `base64Image`: 你的 base64 图片数据
   - `mimeType`: "image/jpeg" 或 "image/png"

5. **点击 "Execute"** 查看结果

### 等待 Node.js 升级完成后

```bash
# 检查升级状态
brew list --versions node

# 如果升级完成，启动前端
cd /Users/xiangqianxu/Downloads/menu-translator-pro
npm install
npm run dev

# 访问
# http://localhost:3000
```

## 📊 当前系统状态

### 后端 ✅
- FastAPI 服务器: **运行中**
- 端口: 8787
- API 文档: http://localhost:8787/docs
- 健康状态: 正常

### 前端 ⏳
- 状态: 等待 Node.js 升级
- 当前版本: 12.6.0
- 需要版本: 16+ (推荐 18 或 20 LTS)

## 🎯 升级完成后的验证

```bash
# 1. 验证 Node.js 版本
node --version

# 2. 验证 npm 版本  
npm --version

# 3. 清理旧的依赖
cd /Users/xiangqianxu/Downloads/menu-translator-pro
rm -rf node_modules package-lock.json

# 4. 重新安装
npm install

# 5. 启动前端
npm run dev
```

## 💡 提示

**无需等待 Node.js 升级，您现在就可以**:

1. ✅ 访问 http://localhost:8787/docs 使用 Swagger UI
2. ✅ 测试所有 API 功能
3. ✅ 查看自动生成的 API 文档
4. ✅ 在浏览器中直接测试翻译功能

FastAPI 的 Swagger UI 提供了完整的交互式测试界面，功能和前端页面一样强大！

---

**快速链接**:
- 📚 API 文档: http://localhost:8787/docs
- 📖 ReDoc: http://localhost:8787/redoc
- ✅ 健康检查: http://localhost:8787/healthz
