# @lingwindg/note-graph

将零散笔记编织成双向链接的知识图谱。

## 怎么用

```js
import { buildGraph } from '@lingwindg/note-graph'
const g = buildGraph([
  { id: "a", text: "参看 [[b]] 和 [[c]]" },
  { id: "b", text: "引用 [[a]]" },
])
// g.backlinks.c -> ["a"]
```

## 安装

- `dsh plugin --profile desktop add @lingwindg/note-graph`
- `dsh plugin --profile web add @lingwindg/note-graph`

许可：MIT
