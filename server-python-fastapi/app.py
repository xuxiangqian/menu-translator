"""
菜单翻译官 - FastAPI 后端服务
使用 FastAPI + Google Gemini API 实现菜单图片翻译和 TTS 功能
提供异步支持、自动 API 文档和类型验证
"""

import os
import json
import base64
from typing import List, Optional
from datetime import datetime

from fastapi import FastAPI, HTTPException, Response
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from dotenv import load_dotenv
import google.generativeai as genai

# 加载环境变量
load_dotenv()

# 配置
PORT = int(os.getenv('PORT', '8787'))
API_KEY = os.getenv('GEMINI_API_KEY') or os.getenv('API_KEY')

# 初始化 FastAPI 应用
app = FastAPI(
    title="菜单翻译官 API",
    description="使用 Google Gemini AI 翻译中文菜单的智能服务",
    version="2.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# 配置 CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # 生产环境应该限制具体域名
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 配置 Gemini API
if API_KEY:
    genai.configure(api_key=API_KEY)
    print("✅ Gemini API 配置成功")
else:
    print("⚠️  警告: 未找到 GEMINI_API_KEY")


# ============================================================================
# 数据模型 (Pydantic)
# ============================================================================

class MenuItem(BaseModel):
    """菜单项数据模型"""
    id: str = Field(..., description="菜品唯一标识")
    nameEn: str = Field(..., description="英文名称")
    nameCn: str = Field(..., description="中文名称")
    descriptionEn: Optional[str] = Field(None, description="英文描述")
    tags: Optional[List[str]] = Field(None, description="标签列表，如 ['Spicy', 'Vegetarian']")

    class Config:
        json_schema_extra = {
            "example": {
                "id": "item-1234567890-0",
                "nameEn": "Kung Pao Chicken",
                "nameCn": "宫保鸡丁",
                "descriptionEn": "Spicy stir-fried chicken with peanuts and vegetables",
                "tags": ["Spicy", "Chicken", "Peanuts"]
            }
        }


class TranslateRequest(BaseModel):
    """翻译请求数据模型"""
    base64Image: str = Field(..., description="Base64 编码的图片数据")
    mimeType: Optional[str] = Field("image/jpeg", description="图片 MIME 类型")

    class Config:
        json_schema_extra = {
            "example": {
                "base64Image": "/9j/4AAQSkZJRg...",
                "mimeType": "image/jpeg"
            }
        }


class TTSRequest(BaseModel):
    """TTS 请求数据模型"""
    text: str = Field(..., min_length=1, max_length=500, description="要转换为语音的文本")

    class Config:
        json_schema_extra = {
            "example": {
                "text": "Kung Pao Chicken"
            }
        }


class HealthResponse(BaseModel):
    """健康检查响应"""
    ok: bool = Field(..., description="服务是否健康")
    version: str = Field(..., description="API 版本")
    gemini_configured: bool = Field(..., description="Gemini API 是否已配置")


# ============================================================================
# 辅助函数
# ============================================================================

def generate_menu_item_id(index: int) -> str:
    """生成菜单项的唯一 ID"""
    timestamp = int(datetime.now().timestamp() * 1000)
    return f"item-{timestamp}-{index}"


def normalize_menu_item(item: dict, index: int) -> MenuItem:
    """标准化菜单项数据"""
    return MenuItem(
        id=item.get('id', generate_menu_item_id(index)),
        nameEn=item.get('nameEn', ''),
        nameCn=item.get('nameCn', ''),
        descriptionEn=item.get('descriptionEn'),
        tags=item.get('tags') if isinstance(item.get('tags'), list) else None
    )


# ============================================================================
# API 路由
# ============================================================================

@app.get(
    "/healthz",
    response_model=HealthResponse,
    tags=["系统"],
    summary="健康检查",
    description="检查服务是否正常运行"
)
async def health_check():
    """健康检查端点"""
    return HealthResponse(
        ok=True,
        version="2.0.0",
        gemini_configured=bool(API_KEY)
    )


@app.post(
    "/api/translate",
    response_model=List[MenuItem],
    tags=["翻译"],
    summary="翻译菜单图片",
    description="上传菜单图片，使用 AI 识别并翻译成英文"
)
async def translate_menu(request: TranslateRequest):
    """
    翻译菜单图片
    
    - **base64Image**: Base64 编码的图片数据
    - **mimeType**: 图片 MIME 类型（可选，默认 image/jpeg）
    
    返回识别到的菜品列表，包含中英文名称、描述和标签。
    """
    if not API_KEY:
        raise HTTPException(status_code=500, detail="Missing GEMINI_API_KEY")
    
    try:
        # 解码 base64 图片
        image_data = base64.b64decode(request.base64Image)
        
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
            'mime_type': request.mimeType,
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
            raise HTTPException(status_code=502, detail="Invalid Gemini response")
        
        # 确保是数组
        if not isinstance(items, list):
            items = []
        
        # 标准化数据
        normalized_items = [normalize_menu_item(item, idx) for idx, item in enumerate(items)]
        
        print(f"✅ 成功翻译 {len(normalized_items)} 个菜品")
        return normalized_items
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"❌ 翻译失败: {str(e)}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Translate failed: {str(e)}")


@app.post(
    "/api/tts",
    tags=["TTS"],
    summary="文字转语音",
    description="将英文文本转换为语音",
    response_class=Response
)
async def text_to_speech(request: TTSRequest):
    """
    文字转语音
    
    - **text**: 要转换的文本（1-500 字符）
    
    返回音频二进制数据 (application/octet-stream)
    """
    if not API_KEY:
        raise HTTPException(status_code=500, detail="Missing GEMINI_API_KEY")
    
    try:
        # 创建 Gemini TTS 模型
        model = genai.GenerativeModel('gemini-2.0-flash-exp')
        
        # 调用 TTS API
        response = model.generate_content(
            f"Say clearly: {request.text}",
            generation_config=genai.GenerationConfig(
                response_modalities=["AUDIO"]
            )
        )
        
        # 提取音频数据
        if not response.candidates:
            raise HTTPException(status_code=502, detail="No audio returned")
        
        candidate = response.candidates[0]
        if not candidate.content or not candidate.content.parts:
            raise HTTPException(status_code=502, detail="No audio returned")
        
        part = candidate.content.parts[0]
        if not hasattr(part, 'inline_data') or not part.inline_data:
            raise HTTPException(status_code=502, detail="No audio returned")
        
        # 解码 base64 音频
        base64_audio = part.inline_data.data
        audio_bytes = base64.b64decode(base64_audio)
        
        print(f"✅ 成功生成 {len(audio_bytes)} 字节音频")
        
        # 返回音频数据
        return Response(
            content=audio_bytes,
            media_type='application/octet-stream',
            headers={'Cache-Control': 'no-store'}
        )
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"❌ TTS 失败: {str(e)}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"TTS failed: {str(e)}")


# ============================================================================
# 启动事件
# ============================================================================

@app.on_event("startup")
async def startup_event():
    """应用启动时执行"""
    print(f"""
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║       🍜  菜单翻译官 - FastAPI 后端服务  🍜              ║
║                                                           ║
║  端口: {PORT}                                          ║
║  API Key: {'✅ 已配置' if API_KEY else '❌ 未配置'}                                   ║
║                                                           ║
║  API 文档:                                                ║
║    📚 Swagger UI: http://localhost:{PORT}/docs         ║
║    📖 ReDoc:      http://localhost:{PORT}/redoc        ║
║                                                           ║
║  端点:                                                    ║
║    GET  /healthz          - 健康检查                      ║
║    POST /api/translate    - 菜单图片翻译                  ║
║    POST /api/tts          - 文字转语音                    ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
    """)


@app.on_event("shutdown")
async def shutdown_event():
    """应用关闭时执行"""
    print("👋 服务正在关闭...")


# ============================================================================
# 主入口
# ============================================================================

if __name__ == '__main__':
    import uvicorn
    
    uvicorn.run(
        "app:app",
        host='0.0.0.0',
        port=PORT,
        reload=True,  # 开发模式自动重载
        log_level="info"
    )
