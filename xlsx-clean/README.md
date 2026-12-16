# @lingwindg/xlsx-clean

批量清洗 Excel 数据：去重、补缺、统一格式与公式校验。

## 怎么用

```js
import { cleanRows, checkFormulas } from '@lingwindg/xlsx-clean'
const r = cleanRows([
  ["姓名", "部门", "电话"],
  ["张三", "运营", "13800000000"],
  ["张三", "运营", "13800000000"],
  ["李四", "", "13900000000"],
])
// r.rows -> 去掉重复行、把空的分部补成上一行
```

## 安装

- `dsh plugin --profile desktop add @lingwindg/xlsx-clean`
- `dsh plugin --profile web add @lingwindg/xlsx-clean`

许可：MIT
