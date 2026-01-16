#!/bin/bash

# 菜单翻译官 - FastAPI 后端启动脚本

echo "🚀 启动菜单翻译官 FastAPI 后端..."

# 检查虚拟环境
if [ ! -d "venv" ]; then
    echo "📦 创建虚拟环境..."
    python3 -m venv venv
fi

# 激活虚拟环境
echo "🔧 激活虚拟环境..."
source venv/bin/activate

# 安装依赖
echo "📥 安装依赖..."
pip install -r requirements.txt

# 检查 .env 文件
if [ ! -f ".env" ]; then
    echo "⚠️  警告: .env 文件不存在，正在从模板创建..."
    cp .env.example .env
    echo "⚠️  请编辑 .env 文件并设置 GEMINI_API_KEY"
    exit 1
fi

# 启动应用
echo "✨ 启动服务器..."
echo "📚 API 文档: http://localhost:8787/docs"
python app.py
