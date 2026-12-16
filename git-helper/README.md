# @lingwindg/git-helper

用自然语言生成 git 命令并解释其影响范围。

## 怎么用

```js
import { toGitCommand } from '@lingwindg/git-helper'
toGitCommand("帮我提交这次改动")
// { command: "git commit -am \"…\"", effect: "…", risk: "低" }
```

## 安装

- `dsh plugin --profile desktop add @lingwindg/git-helper`
- `dsh plugin --profile web add @lingwindg/git-helper`

许可：MIT
