"""
菜单翻译官 - Python 后端服务
使用 Flask + Google Gemini API 实现菜单图片翻译和 TTS 功能
"""

import os
import json
import base64
from typing import List, Dict, Any, Optional
from datetime import datetime

from flask import Flask, request, jsonify, Response
from flask_cors import CORS
from dotenv import load_dotenv
import google.generativeai as genai

# 加载环境变量
load_dotenv()

# 配置
PORT = int(os.getenv('PORT', '8787'))
API_KEY = os.getenv('GEMINI_API_KEY') or os.getenv('API_KEY')

# 初始化 Flask 应用
app = Flask(__name__)
CORS(app)  # 允许跨域请求
app.config['MAX_CONTENT_LENGTH'] = 15 * 1024 * 1024  # 限制请求大小为 15MB

# 配置 Gemini API
if API_KEY:
    genai.configure(api_key=API_KEY)
    print("✅ Gemini API 配置成功")
else:
    print("⚠️  警告: 未找到 GEMINI_API_KEY")


# ============================================================================
# 辅助函数
# ============================================================================

def generate_menu_item_id(index: int) -> str:
    """生成菜单项的唯一 ID"""
    timestamp = int(datetime.now().timestamp() * 1000)
    return f"item-{timestamp}-{index}"


def normalize_menu_item(item: Dict[str, Any], index: int) -> Dict[str, Any]:
    """标准化菜单项数据"""
    return {
        'id': item.get('id', generate_menu_item_id(index)),
        'nameEn': item.get('nameEn', ''),
        'nameCn': item.get('nameCn', ''),
        'descriptionEn': item.get('descriptionEn'),
        'tags': item.get('tags') if isinstance(item.get('tags'), list) else None
    }


# ============================================================================
# API 路由
# ============================================================================

@app.route('/healthz', methods=['GET'])
def health_check():
    """健康检查端点"""
    return jsonify({'ok': True})


@app.route('/api/translate', methods=['POST'])
def translate_menu():
    """
    翻译菜单图片
    
    请求体:
    {
        "base64Image": "base64编码的图片数据",
        "mimeType": "image/jpeg" (可选)
    }
    
    返回:
    [
        {
            "id": "item-xxx",
            "nameEn": "英文名称",
            "nameCn": "中文名称",
            "descriptionEn": "英文描述",
            "tags": ["标签1", "标签2"]
        }
    ]
    """
    if not API_KEY:
        return jsonify({'error': 'Missing GEMINI_API_KEY'}), 500
    
    # 获取请求数据
    data = request.get_json()
    if not data:
        return jsonify({'error': 'Invalid JSON body'}), 400
    
    base64_image = data.get('base64Image')
    mime_type = data.get('mimeType', 'image/jpeg')
    
    # 验证参数
    if not base64_image or not isinstance(base64_image, str):
        return jsonify({'error': 'base64Image is required'}), 400
    
    try:
        # 解码 base64 图片
        image_data = base64.b64decode(base64_image)
        
        # 创建 Gemini 模型
        model = genai.GenerativeModel(
            model_name='gemini-2.0-flash-exp',
            generation_config={
                'temperature': 0.4,
                'top_p': 0.95,
                'top_k': 40,
                'max_output_tokens': 8192,
                'response_mime_type': 'application/json',
            }
        )
        
        # 准备提示词
        prompt = """Extract menu items from this image. Translate Chinese menu names into professional English names.
Provide a short English description for each item and relevant tags (e.g., Spicy, Vegetarian).
Output ONLY a JSON array of items in this format:
[
  {
    "nameEn": "English name",
    "nameCn": "中文名称",
    "descriptionEn": "English description",
    "tags": ["tag1", "tag2"]
  }
]"""
        
        # 准备图片部分
        image_part = {
            'mime_type': mime_type,
            'data': image_data
        }
        
        # 调用 Gemini API
        response = model.generate_content([prompt, image_part])
        
        # 解析响应
        raw_text = response.text
        print(f"📝 Gemini 原始响应: {raw_text[:200]}...")
        
        try:
            items = json.loads(raw_text)
        except json.JSONDecodeError as e:
            print(f"❌ JSON 解析失败: {e}")
            print(f"原始文本: {raw_text}")
            return jsonify({'error': 'Invalid Gemini response'}), 502
        
        # 确保是数组
        if not isinstance(items, list):
            items = []
        
        # 标准化数据
        normalized_items = [normalize_menu_item(item, idx) for idx, item in enumerate(items)]
        
        print(f"✅ 成功翻译 {len(normalized_items)} 个菜品")
        return jsonify(normalized_items)
        
    except Exception as e:
        print(f"❌ 翻译失败: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': f'Translate failed: {str(e)}'}), 500


@app.route('/api/tts', methods=['POST'])
def text_to_speech():
    """
    文字转语音
    
    请求体:
    {
        "text": "要转换的文本"
    }
    
    返回: 音频二进制数据 (application/octet-stream)
    """
    if not API_KEY:
        return jsonify({'error': 'Missing GEMINI_API_KEY'}), 500
    
    # 获取请求数据
    data = request.get_json()
    if not data:
        return jsonify({'error': 'Invalid JSON body'}), 400
    
    text = data.get('text')
    
    # 验证参数
    if not text or not isinstance(text, str):
        return jsonify({'error': 'text is required'}), 400
    
    try:
        # 创建 Gemini TTS 模型
        model = genai.GenerativeModel('gemini-2.0-flash-exp')
        
        # 调用 TTS API
        response = model.generate_content(
            f"Say clearly: {text}",
            generation_config=genai.GenerationConfig(
                response_modalities=["AUDIO"]
            )
        )
        
        # 提取音频数据
        if not response.candidates:
            return jsonify({'error': 'No audio returned'}), 502
        
        candidate = response.candidates[0]
        if not candidate.content or not candidate.content.parts:
            return jsonify({'error': 'No audio returned'}), 502
        
        part = candidate.content.parts[0]
        if not hasattr(part, 'inline_data') or not part.inline_data:
            return jsonify({'error': 'No audio returned'}), 502
        
        # 解码 base64 音频
        base64_audio = part.inline_data.data
        audio_bytes = base64.b64decode(base64_audio)
        
        print(f"✅ 成功生成 {len(audio_bytes)} 字节音频")
        
        # 返回音频数据
        return Response(
            audio_bytes,
            mimetype='application/octet-stream',
            headers={'Cache-Control': 'no-store'}
        )
        
    except Exception as e:
        print(f"❌ TTS 失败: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': f'TTS failed: {str(e)}'}), 500


# ============================================================================
# 错误处理
# ============================================================================

@app.errorhandler(404)
def not_found(e):
    """404 错误处理"""
    return jsonify({'error': 'Not found'}), 404


@app.errorhandler(500)
def internal_error(e):
    """500 错误处理"""
    return jsonify({'error': 'Internal server error'}), 500


# ============================================================================
# 启动应用
# ============================================================================

if __name__ == '__main__':
    print(f"""
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║          🍜  菜单翻译官 - Python 后端服务  🍜             ║
║                                                           ║
║  端口: {PORT}                                          ║
║  API Key: {'✅ 已配置' if API_KEY else '❌ 未配置'}                                   ║
║                                                           ║
║  端点:                                                    ║
║    GET  /healthz          - 健康检查                      ║
║    POST /api/translate    - 菜单图片翻译                  ║
║    POST /api/tts          - 文字转语音                    ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
    """)
    
    app.run(
        host='0.0.0.0',
        port=PORT,
        debug=True
    )
