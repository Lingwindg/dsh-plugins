# @lingwindg/page-reader

把任意网页转成干净的 Markdown，并保留出处链接。

## 能做什么

- 去掉 script / style，把标题、粗体、斜体、链接、列表、段落转成 Markdown
- 另外提供 extractLinks(html) 只取页内所有链接

## 怎么用

```js
import { htmlToMarkdown } from '@lingwindg/page-reader'
const md = htmlToMarkdown(await (await fetch(url)).text())
```

## 安装

- `dsh plugin --profile desktop add @lingwindg/page-reader`
- `dsh plugin --profile web add @lingwindg/page-reader`

许可：MIT
