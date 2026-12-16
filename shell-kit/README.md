# @lingwindg/shell-kit

为 Windows 提供常用的 PowerShell 与 bash 高性能工具集。

## 提供的工具

- `quoteArgs(args, "ps" | "bsh")` —— 把参数数组拼成安全的命令行串
- `splitArgs(line)` —— 把一行命令拆成参数数组（支持引号）
- `basename(path)` —— 取路径末段

## 安装

- `dsh plugin --profile desktop add @lingwindg/shell-kit`
- `dsh plugin --profile web add @lingwindg/shell-kit`

许可：MIT
