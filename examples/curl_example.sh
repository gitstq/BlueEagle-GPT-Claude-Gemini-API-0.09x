#!/bin/bash
# ============================================================
# BlueEagle AI Gateway - cURL 调用示例
# =======================================
# 官方网站：https://ahg.codes
# ============================================================

# 配置 | Configuration
API_KEY="YOUR_API_KEY"  # 替换为你的蓝鹰AI网关 API Key
BASE_URL="https://ahg.codes/v1"

echo "🦅 蓝鹰AI网关 cURL 调用示例"
echo "🌐 官方网站: https://ahg.codes"
echo ""

# ============================================================
# 1. 基础对话 | Basic Chat Completion
# ============================================================
echo "=========================================="
echo "1. 基础对话 | Basic Chat Completion (GPT-4o)"
echo "=========================================="

curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "system", "content": "You are a helpful assistant."},
      {"role": "user", "content": "Hello, BlueEagle AI Gateway!"}
    ],
    "temperature": 0.7,
    "max_tokens": 256
  }' | python3 -m json.tool 2>/dev/null || echo "请安装 python3 或直接查看原始JSON输出"

echo ""
echo ""

# ============================================================
# 2. Claude 3.5 Sonnet 对话
# ============================================================
echo "=========================================="
echo "2. Claude 3.5 Sonnet 对话"
echo "=========================================="

curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "claude-3.5-sonnet",
    "messages": [
      {"role": "user", "content": "请用一句话介绍你自己。"}
    ],
    "max_tokens": 256
  }' | python3 -m json.tool 2>/dev/null || echo "请安装 python3 或直接查看原始JSON输出"

echo ""
echo ""

# ============================================================
# 3. Gemini 2.5 Pro 对话
# ============================================================
echo "=========================================="
echo "3. Gemini 2.5 Pro 对话"
echo "=========================================="

curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gemini-2.5-pro",
    "messages": [
      {"role": "user", "content": "What is machine learning?"}
    ],
    "max_tokens": 256
  }' | python3 -m json.tool 2>/dev/null || echo "请安装 python3 或直接查看原始JSON输出"

echo ""
echo ""

# ============================================================
# 4. 流式输出 | Streaming
# ============================================================
echo "=========================================="
echo "4. 流式输出 | Streaming (GPT-4o)"
echo "=========================================="

curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "user", "content": "用一句话介绍AI。"}
    ],
    "stream": true
  }'

echo ""
echo ""
echo "✅ 所有示例运行完毕！"
echo "📌 访问 https://ahg.codes 注册获取免费测试额度"
