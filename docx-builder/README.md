# @lingwindg/docx-builder

用自然语言生成排版规范的 Word 报告与会议纪要。

## 怎么用

```js
import { planReport, toMarkdown } from '@lingwindg/docx-builder'
const plan = planReport("写一份本周的项目周报")
const md = toMarkdown(plan)   // 交给 docx 工具即可转成 Word
```

包含会议纪要（会议信息 / 议题与决议 / 待办事项）与一般报告（背景 / 工作 / 问题 / 计划）两套骨构。

## 安装

- `dsh plugin --profile desktop add @lingwindg/docx-builder`
- `dsh plugin --profile web add @lingwindg/docx-builder`

许可：MIT
