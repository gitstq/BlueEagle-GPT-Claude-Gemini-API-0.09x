/**
 * BlueEagle AI Gateway - Node.js 调用示例
 * =======================================
 * 使用 OpenAI SDK 通过蓝鹰AI网关调用各类大模型
 * 只需修改 baseURL 即可，其他代码完全不变
 *
 * 官方网站：https://ahg.codes
 */

import OpenAI from "openai";

// ============================================================
// 配置 | Configuration
// ============================================================
const API_KEY = "YOUR_API_KEY"; // 替换为你的蓝鹰AI网关 API Key
const BASE_URL = "https://ahg.codes/v1"; // 蓝鹰AI网关 API 地址

// 初始化客户端 | Initialize client
const client = new OpenAI({
  apiKey: API_KEY,
  baseURL: BASE_URL,
});

// ============================================================
// 基础对话示例 | Basic Chat Completion Example
// ============================================================
async function chatCompletionExample() {
  console.log("=".repeat(50));
  console.log("基础对话示例 | Basic Chat Completion");
  console.log("=".repeat(50));

  const response = await client.chat.completions.create({
    model: "gpt-4o", // 支持: gpt-4o, claude-3.5-sonnet, gemini-2.5-pro 等
    messages: [
      { role: "system", content: "You are a helpful assistant." },
      { role: "user", content: "你好，请介绍一下蓝鹰AI网关的核心优势。" },
    ],
    temperature: 0.7,
    max_tokens: 1024,
  });

  console.log(`模型: ${response.model}`);
  console.log(`回复: ${response.choices[0].message.content}`);
  console.log(
    `Token用量: 输入=${response.usage.prompt_tokens}, 输出=${response.usage.completion_tokens}`
  );
  console.log();
}

// ============================================================
// 流式输出示例 | Streaming Example
// ============================================================
async function streamingExample() {
  console.log("=".repeat(50));
  console.log("流式输出示例 | Streaming");
  console.log("=".repeat(50));

  const stream = await client.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "user", content: "请用3句话介绍AI技术的发展趋势。" },
    ],
    stream: true, // 开启流式输出
  });

  process.stdout.write("回复: ");
  for await (const chunk of stream) {
    const content = chunk.choices[0]?.delta?.content || "";
    process.stdout.write(content);
  }
  console.log("\n");
}

// ============================================================
// 多模型切换示例 | Multi-Model Switching Example
// ============================================================
async function multiModelExample() {
  console.log("=".repeat(50));
  console.log("多模型切换示例 | Multi-Model Switching");
  console.log("=".repeat(50));

  const models = ["gpt-4o", "claude-3.5-sonnet", "gemini-2.5-pro"];
  const question = "What is 2+2?";

  for (const model of models) {
    try {
      const response = await client.chat.completions.create({
        model: model,
        messages: [{ role: "user", content: question }],
        max_tokens: 50,
      });
      console.log(`[${model}] ${response.choices[0].message.content.trim()}`);
    } catch (e) {
      console.log(`[${model}] 调用失败: ${e.message}`);
    }
  }
  console.log();
}

// ============================================================
// 主函数 | Main
// ============================================================
async function main() {
  console.log("🦅 蓝鹰AI网关 Node.js 调用示例");
  console.log("🌐 官方网站: https://ahg.codes\n");

  // 运行示例 | Run examples
  await chatCompletionExample();
  await streamingExample();
  await multiModelExample();

  console.log("✅ 所有示例运行完毕！");
  console.log("📌 访问 https://ahg.codes 注册获取免费测试额度");
}

main().catch(console.error);
