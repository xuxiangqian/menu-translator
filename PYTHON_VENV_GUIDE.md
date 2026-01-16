# 🐍 Python 虚拟环境操作指南

## 📍 当前状态

### Python 虚拟环境位置
- **项目根虚拟环境**: `/Users/xiangqianxu/Downloads/menu-translator-pro/.venv` (Python 3.12.12)
- **FastAPI 虚拟环境**: `/Users/xiangqianxu/Downloads/menu-translator-pro/server-python-fastapi/venv` (Python 3.12.12)
- **Flask 虚拟环境**: `/Users/xiangqianxu/Downloads/menu-translator-pro/server-python/venv` (待创建)

### 当前运行中
✅ FastAPI 服务器正在 `server-python-fastapi/venv` 虚拟环境中运行

## 🔧 虚拟环境操作

### 1. 激活虚拟环境

#### FastAPI 后端虚拟环境
```bash
cd /Users/xiangqianxu/Downloads/menu-translator-pro/server-python-fastapi
source venv/bin/activate
```

激活后，命令提示符会显示 `(venv)`：
```
(venv) your-username@hostname:~/menu-translator-pro/server-python-fastapi$
```

#### 项目根虚拟环境
```bash
cd /Users/xiangqianxu/Downloads/menu-translator-pro
source .venv/bin/activate
```

### 2. 虚拟环境中的操作

#### 查看已安装的包
```bash
# 确保已激活虚拟环境
source venv/bin/activate

# 列出所有已安装的包
pip list

# 查看特定包的详情
pip show fastapi
```

#### 安装新包
```bash
# 在虚拟环境中安装包
pip install package_name

# 安装多个包
pip install requests pandas numpy

# 从 requirements.txt 安装
pip install -r requirements.txt
```

#### 更新包
```bash
# 更新单个包
pip install --upgrade fastapi

# 更新所有包
pip list --outdated
pip install --upgrade package_name
```

#### 导出依赖
```bash
# 导出当前环境的所有包
pip freeze > requirements.txt

# 只导出项目实际使用的包（推荐）
pip list --format=freeze > requirements.txt
```

### 3. 退出虚拟环境

```bash
deactivate
```

命令提示符的 `(venv)` 前缀会消失。

### 4. 创建新的虚拟环境

#### 使用项目根 Python
```bash
# 在 Flask 后端目录创建虚拟环境
cd /Users/xiangqianxu/Downloads/menu-translator-pro/server-python
python -m venv venv

# 或使用项目 Python 3.12.12
/Users/xiangqianxu/Downloads/menu-translator-pro/.venv/bin/python -m venv venv
```

#### 激活并安装依赖
```bash
source venv/bin/activate
pip install -r requirements.txt
```

## 🚀 实用命令速查

### 检查虚拟环境状态
```bash
# 查看当前使用的 Python
which python
# 输出: /path/to/venv/bin/python

# 查看 Python 版本
python --version
# 输出: Python 3.12.12

# 查看 pip 版本
pip --version
# 输出: pip 24.x.x from /path/to/venv/lib/python3.12/site-packages/pip (python 3.12)
```

### FastAPI 开发常用命令

#### 在虚拟环境中运行服务器
```bash
cd /Users/xiangqianxu/Downloads/menu-translator-pro/server-python-fastapi
source venv/bin/activate

# 开发模式（自动重载）
python app.py

# 或使用 uvicorn 直接运行
uvicorn app:app --reload --host 0.0.0.0 --port 8787
```

#### 安装开发工具
```bash
# 在虚拟环境中
pip install black flake8 pytest

# 代码格式化
black app.py

# 代码检查
flake8 app.py

# 运行测试
pytest
```

### Flask 开发常用命令

#### 在虚拟环境中运行服务器
```bash
cd /Users/xiangqianxu/Downloads/menu-translator-pro/server-python
source venv/bin/activate

# 开发模式
python app.py

# 或设置环境变量
export FLASK_APP=app.py
export FLASK_ENV=development
flask run
```

## 🐛 问题排查

### 虚拟环境未激活
**症状**: 安装的包找不到
**解决**: 确保激活虚拟环境
```bash
source venv/bin/activate
```

### 使用了系统 Python
**症状**: `which python` 显示 `/usr/bin/python`
**解决**: 激活虚拟环境后再检查
```bash
source venv/bin/activate
which python
# 应该显示: /path/to/venv/bin/python
```

### pip 安装失败
**症状**: Permission denied 或 无法写入
**解决**: 确保在虚拟环境中安装，不要使用 sudo
```bash
# 错误
sudo pip install package_name

# 正确
source venv/bin/activate
pip install package_name
```

### 依赖冲突
**症状**: 包版本不兼容
**解决**: 创建新的虚拟环境
```bash
rm -rf venv
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

## 📦 虚拟环境最佳实践

### 1. 每个项目/后端独立虚拟环境
```
menu-translator-pro/
├── .venv/                    # 项目根虚拟环境
├── server-python/
│   └── venv/                # Flask 虚拟环境
└── server-python-fastapi/
    └── venv/                # FastAPI 虚拟环境
```

### 2. 不要提交虚拟环境到 Git
已在 `.gitignore` 中配置：
```
venv/
.venv/
env/
ENV/
```

### 3. 使用 requirements.txt 管理依赖
```bash
# 开发时
pip install package_name
pip freeze > requirements.txt

# 部署时
pip install -r requirements.txt
```

### 4. 区分开发和生产依赖
```bash
# requirements.txt - 生产环境
fastapi==0.109.0
uvicorn==0.27.0

# requirements-dev.txt - 开发环境
-r requirements.txt
pytest==7.4.3
black==23.12.1
flake8==7.0.0
```

安装：
```bash
# 生产
pip install -r requirements.txt

# 开发
pip install -r requirements-dev.txt
```

## 🔍 当前虚拟环境详情

### FastAPI 虚拟环境 (正在使用)
```bash
# 位置
/Users/xiangqianxu/Downloads/menu-translator-pro/server-python-fastapi/venv

# Python 版本
Python 3.12.12

# 主要包
- fastapi==0.109.0
- uvicorn==0.27.0
- google-generativeai==0.8.3
- pydantic==2.5.3
- python-dotenv==1.0.0

# 状态
✅ 已激活并运行 FastAPI 服务器
```

### 激活并查看详情
```bash
cd /Users/xiangqianxu/Downloads/menu-translator-pro/server-python-fastapi
source venv/bin/activate
pip list
```

## 📝 常用工作流

### 开发新功能
```bash
# 1. 激活虚拟环境
cd server-python-fastapi
source venv/bin/activate

# 2. 安装可能需要的新包
pip install new-package

# 3. 编辑代码
# ... 修改 app.py

# 4. 运行服务器测试
python app.py

# 5. 更新 requirements.txt
pip freeze > requirements.txt

# 6. 退出虚拟环境（可选）
deactivate
```

### 部署到新环境
```bash
# 1. 创建虚拟环境
python -m venv venv

# 2. 激活
source venv/bin/activate

# 3. 安装依赖
pip install -r requirements.txt

# 4. 配置环境变量
cp .env.example .env
# 编辑 .env

# 5. 运行服务器
python app.py
```

## 🎯 快捷命令

创建别名以简化操作：

```bash
# 添加到 ~/.bash_profile 或 ~/.zshrc
alias activate-fastapi='cd /Users/xiangqianxu/Downloads/menu-translator-pro/server-python-fastapi && source venv/bin/activate'
alias run-fastapi='activate-fastapi && python app.py'
```

使用：
```bash
# 激活虚拟环境
activate-fastapi

# 直接运行
run-fastapi
```

---

**当前推荐操作**：

您的 FastAPI 服务器已经在虚拟环境中运行！🎉

查看详情：
```bash
cd /Users/xiangqianxu/Downloads/menu-translator-pro/server-python-fastapi
source venv/bin/activate
pip list
```

访问 API 文档：http://localhost:8787/docs
