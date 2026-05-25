# 迁移指南 | Migration Guide

## 从 OpenAI 官方迁移到蓝鹰AI网关

迁移到蓝鹰AI网关非常简单，只需 **1分钟** 完成配置修改。

---

## Step 1: 修改 Base URL

将你代码中的 API 地址从 OpenAI 官方地址替换为蓝鹰AI网关地址：

| 平台 | Base URL |
|------|----------|
| OpenAI 官方 | `https://api.openai.com/v1` |
| **蓝鹰AI网关** | `https://ahg.codes/v1` |

---

## Step 2: 替换 API Key

将你的 OpenAI API Key 替换为蓝鹰AI网关的 API Key。

前往 [https://ahg.codes](https://ahg.codes) 注册并获取你的专属 API Key。

---

## Step 3: 测试验证

运行以下命令验证迁移是否成功：

```bash
curl https://ahg.codes/v1/models \
  -H "Authorization: Bearer YOUR_API_KEY"
```

---

## Python 迁移示例

### 迁移前（OpenAI 官方）

```python
from openai import OpenAI

client = OpenAI(
    api_key="sk-xxxxxxxxxxxx"
)
```

### 迁移后（蓝鹰AI网关）

```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_BLUEEAGLE_API_KEY",
    base_url="https://ahg.codes/v1"  # 仅需添加这一行
)
```

> ✅ 其他所有代码完全不变！

---

## Node.js 迁移示例

### 迁移前（OpenAI 官方）

```javascript
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: "sk-xxxxxxxxxxxx"
});
```

### 迁移后（蓝鹰AI网关）

```javascript
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: "YOUR_BLUEEAGLE_API_KEY",
  baseURL: "https://ahg.codes/v1"  // 仅需添加这一行
});
```

> ✅ 其他所有代码完全不变！

---

## 常见问题 | FAQ

### Q: 支持哪些模型？
A: 目前支持 OpenAI GPT 全系列、Anthropic Claude 全系列、Google Gemini 全系列、Antigravity。即将支持 DeepSeek、通义千问、Llama 3 等。

### Q: 费用如何计算？
A: 充值比例 1:1（¥1 = $1官方额度），消耗倍率 0.09x（仅为官方定价的9%）。按量计费，用多少付多少，额度永不过期。

### Q: 接口是否完全兼容 OpenAI？
A: 是的，完全兼容 OpenAI 接口规范，支持所有标准参数（stream、temperature、max_tokens 等）。

### Q: 如何获取 API Key？
A: 访问 [https://ahg.codes](https://ahg.codes) 注册账号，在控制台中生成 API Key。注册即送免费测试额度。

---

## 获取帮助 | Get Help

如有任何问题，请访问 [https://ahg.codes](https://ahg.codes) 联系技术支持。
