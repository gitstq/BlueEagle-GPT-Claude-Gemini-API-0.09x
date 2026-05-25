"""
BlueEagle AI Gateway - Python 调用示例
=======================================
使用 OpenAI SDK 通过蓝鹰AI网关调用各类大模型
只需修改 base_url 即可，其他代码完全不变

官方网站：https://ahg.codes
"""

from openai import OpenAI

# ============================================================
# 配置 | Configuration
# ============================================================
API_KEY = "YOUR_API_KEY"  # 替换为你的蓝鹰AI网关 API Key
BASE_URL = "https://ahg.codes/v1"  # 蓝鹰AI网关 API 地址

# 初始化客户端 | Initialize client
client = OpenAI(
    api_key=API_KEY,
    base_url=BASE_URL,
)


def chat_completion_example():
    """基础对话示例 | Basic Chat Completion Example"""
    print("=" * 50)
    print("基础对话示例 | Basic Chat Completion")
    print("=" * 50)

    response = client.chat.completions.create(
        model="gpt-4o",  # 支持: gpt-4o, claude-3.5-sonnet, gemini-2.5-pro 等
        messages=[
            {"role": "system", "content": "You are a helpful assistant."},
            {"role": "user", "content": "你好，请介绍一下蓝鹰AI网关的核心优势。"},
        ],
        temperature=0.7,
        max_tokens=1024,
    )

    print(f"模型: {response.model}")
    print(f"回复: {response.choices[0].message.content}")
    print(f"Token用量: 输入={response.usage.prompt_tokens}, 输出={response.usage.completion_tokens}")
    print()


def streaming_example():
    """流式输出示例 | Streaming Example"""
    print("=" * 50)
    print("流式输出示例 | Streaming")
    print("=" * 50)

    stream = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "user", "content": "请用3句话介绍AI技术的发展趋势。"},
        ],
        stream=True,  # 开启流式输出
    )

    print("回复: ", end="", flush=True)
    for chunk in stream:
        if chunk.choices[0].delta.content is not None:
            print(chunk.choices[0].delta.content, end="", flush=True)
    print("\n")


def multi_model_example():
    """多模型切换示例 | Multi-Model Switching Example"""
    print("=" * 50)
    print("多模型切换示例 | Multi-Model Switching")
    print("=" * 50)

    models = ["gpt-4o", "claude-3.5-sonnet", "gemini-2.5-pro"]
    question = "What is 2+2?"

    for model in models:
        try:
            response = client.chat.completions.create(
                model=model,
                messages=[{"role": "user", "content": question}],
                max_tokens=50,
            )
            print(f"[{model}] {response.choices[0].message.content.strip()}")
        except Exception as e:
            print(f"[{model}] 调用失败: {e}")
    print()


if __name__ == "__main__":
    print("🦅 蓝鹰AI网关 Python 调用示例")
    print("🌐 官方网站: https://ahg.codes\n")

    # 运行示例 | Run examples
    chat_completion_example()
    streaming_example()
    multi_model_example()

    print("✅ 所有示例运行完毕！")
    print("📌 访问 https://ahg.codes 注册获取免费测试额度")
