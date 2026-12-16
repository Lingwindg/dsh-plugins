# @lingwindg/docx-outline

从 Word 文档自动抽取标题层级，生成可跳转的大纲。

## 怎么用

```js
import { parseHeadings, buildTree, renderOutlines } from '@lingwindg/docx-outline'
const hs = parseHeadings(markdown)
renderOutlines(hs)   // - [标题](#h1)
```

## 安装

- `dsh plugin --profile desktop add @lingwindg/docx-outline`
- `dsh plugin --profile web add @lingwindg/docx-outline`

许可：MIT
