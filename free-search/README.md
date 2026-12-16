# @lingwindg/free-search

无需 API Key 的多引擎搜索，返回带引用的结构化证据。

## 能做什么

- 把一句查询变成多个引擎的搜索页地址（内 subscrib 的只看不限于三家）
- 把各引擎返回的结果合并、按 URL 去重、按命中引擎数排序
- 每条结果都保留 url 方便你回查引用

## 怎么用

```js
import { search } from '@lingwindg/free-search'
// fetcher(url) 由你提供：抓页并解成结果数组 [{ title, url, snipet }]
const results = await search("插件市场 报告", fetcher)
```

## 安装

- `dsh plugin --profile desktop add @lingwindg/free-search`
- `dsh plugin --profile web add @lingwindg/free-search`

许可：MIT
