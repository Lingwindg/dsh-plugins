# @lingwindg/pdf-notes

读取 PDF 并生成结构化读书笔记与引用页码。

## 怎么用

```js
import { composeNotes } from '@lingwindg/pdf-notes'
const md = composeNotes([{ page: 1, text: "..." }, { page: 2, text: "..." }])
```

## 安装

- `dsh plugin --profile desktop add @lingwindg/pdf-notes`
- `dsh plugin --profile web add @lingwindg/pdf-notes`

许可：MIT
