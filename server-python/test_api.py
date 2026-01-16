"""
测试 API 端点的简单脚本
"""

import requests
import json
import base64

# API 基础 URL
BASE_URL = "http://localhost:8787"

def test_health_check():
    """测试健康检查端点"""
    print("\n" + "="*60)
    print("测试: 健康检查")
    print("="*60)
    
    try:
        response = requests.get(f"{BASE_URL}/healthz")
        print(f"状态码: {response.status_code}")
        print(f"响应: {response.json()}")
        assert response.status_code == 200
        assert response.json()['ok'] == True
        print("✅ 测试通过")
    except Exception as e:
        print(f"❌ 测试失败: {e}")


def test_translate_api():
    """测试翻译 API (需要实际图片)"""
    print("\n" + "="*60)
    print("测试: 菜单翻译 API")
    print("="*60)
    print("⚠️  需要提供实际的菜单图片 base64 数据")
    
    # 这里需要替换为实际的图片 base64 数据
    # 示例: 使用一个小的测试图片
    sample_base64 = ""  # 留空，实际使用时需要填入
    
    if not sample_base64:
        print("⏭️  跳过测试 (没有提供图片数据)")
        return
    
    try:
        response = requests.post(
            f"{BASE_URL}/api/translate",
            json={
                "base64Image": sample_base64,
                "mimeType": "image/jpeg"
            }
        )
        print(f"状态码: {response.status_code}")
        if response.status_code == 200:
            items = response.json()
            print(f"识别到 {len(items)} 个菜品:")
            for item in items[:3]:  # 只显示前3个
                print(f"  - {item.get('nameCn')} / {item.get('nameEn')}")
            print("✅ 测试通过")
        else:
            print(f"❌ 测试失败: {response.text}")
    except Exception as e:
        print(f"❌ 测试失败: {e}")


def test_tts_api():
    """测试 TTS API"""
    print("\n" + "="*60)
    print("测试: 文字转语音 API")
    print("="*60)
    
    try:
        response = requests.post(
            f"{BASE_URL}/api/tts",
            json={
                "text": "Kung Pao Chicken"
            }
        )
        print(f"状态码: {response.status_code}")
        if response.status_code == 200:
            audio_size = len(response.content)
            print(f"音频大小: {audio_size} 字节")
            
            # 可选: 保存音频文件
            with open("test_audio.bin", "wb") as f:
                f.write(response.content)
            print("音频已保存到 test_audio.bin")
            print("✅ 测试通过")
        else:
            print(f"❌ 测试失败: {response.text}")
    except Exception as e:
        print(f"❌ 测试失败: {e}")


if __name__ == "__main__":
    print("""
╔═══════════════════════════════════════════════════════════╗
║                  API 测试工具                             ║
╚═══════════════════════════════════════════════════════════╝

注意: 请确保后端服务器已在 http://localhost:8787 运行
    """)
    
    # 运行测试
    test_health_check()
    test_translate_api()
    test_tts_api()
    
    print("\n" + "="*60)
    print("测试完成!")
    print("="*60 + "\n")
