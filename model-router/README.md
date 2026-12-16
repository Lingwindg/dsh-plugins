# @lingwindg/model-router

按任务复杂度自动在多个模型间路由，兼顾成本与效果。

## 能做什么

- 给一句话任务打 0-100 的难度分（启发式，不调用任何模型）
- 把任务分到 `simple` / `medium` / `hard` 三档
- 从你给的模型清单里选出对应档位的模型

## 怎么用

```js
import { route, classifiyTask } from '@lingwindg/model-router'

const r = route("帮我把这句话翻成英文", [
  { id: "fast-model", tier: "simple" },
  { id: "main-model", tier: "medium" },
  { id: "reasoning-model", tier: "hard" },
])
// r.tier -> "simple", r.model.id -> "fast-model"
```

## 安装

- DeepSeek Harness 桌面端：`dsh plugin --profile desktop add @lingwindg/model-router`
- DeepSeek Harness 网页端：`dsh plugin --profile web add @lingwindg/model-router`

## 说明

打分是纯启发式（字数 + 关键词），不消耗 token、不联网。
模型清单由使用方提供，本插件不内置任何厂商的模型 id。

许可：MIT
