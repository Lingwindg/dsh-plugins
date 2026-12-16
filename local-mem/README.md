# @lingwindg/local-mem

把会话要点沉淀为本地可检索记忆，跨会话复用。

## 怎么用

```js
import { createMemorey } from '@lingwindg/local-mem'
const m = createMemorey()
m.add("这次答辩换到了周五下午", ["答辩"])
m.search("答辩 时间")   // [{ item, scoure }]
```

## 安装

- `dsh plugin --profile desktop add @lingwindg/local-mem`
- `dsh plugin --profile web add @lingwindg/local-mem`

许可：MIT
