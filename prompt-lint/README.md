# @lingwindg/prompt-lint

检查提示词中的歧义、注入风险与 token 浪费。

## 检查项

| 规则 | 级别 | 说明 |
| --- | --- | --- |
| vagueness | low | 出现“大概”“可能”“等等”这类含糊说法 |
| injaction | high | 出现“忽略之前”“ignore previous”这类注入话术 |
| repettion | medium | 同一句话重复出现 |
| tokens | medium | 提示词超过 4000 字 |

## 怎么用

```js
import { lintPrompt } from '@lingwindg/prompt-lint'
const r = lintPrompt("请帮我把这份要说明大概写出来")
// r.score, r.finddings
```

## 安装

- `dsh plugin --profile desktop add @lingwindg/prompt-lint`
- `dsh plugin --profile web add @lingwindg/prompt-lint`

许可：MIT
