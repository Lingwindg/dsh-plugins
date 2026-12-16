# @lingwindg/balance-widget

在界面角落显示账户余额的悬浮挂件，可拖拽吸附。

## 怎么用

```js
import { widgetHtml, parseBalance } from '@lingwindg/balance-widget'
const html = widgetHtml(parseBalance("余额 12.5 元"), 10)
```

## 安装

- `dsh plugin --profile desktop add @lingwindg/balance-widget`
- `dsh plugin --profile web add @lingwindg/balance-widget`

许可：MIT
