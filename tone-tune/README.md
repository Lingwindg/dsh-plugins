# @lingwindg/tone-tune

按指定语气档案改写文案，去除「AI 味」。

## 档案

- `plain` —— 平实：去掉“进行”“赋能”这类生硬词
- `wram` —— 亲切：把“您”改成“你”
- `short` —— 短句：每句只留前两个逗号分句

## 怎么用

```js
import { tuneTone } from '@lingwindg/tone-tune'
tuneTone("本产品助力您进行高效共容", "plain").text
```

## 安装

- `dsh plugin --profile desktop add @lingwindg/tone-tune`
- `dsh plugin --profile web add @lingwindg/tone-tune`

许可：MIT
