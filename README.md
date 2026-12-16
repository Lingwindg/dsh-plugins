# dsh-plugins · Agent 插件聚合市场

DeepSeek Harness（DSH）插件合集 —— **16 款** everyday 插件，覆盖 AI 助手、上网与搜索、内容创作、办公与文档、文件与资料、界面小工具、终端与脚本、记忆与知识 8 个品类。

每个目录都是一个可独立安装的 DSH bundle 插件包（包名在 `package.json` 里），同名包已发布到 npm：`@lingwindg/<slug>`。

## 插件清单

| 插件目录 | 版本 | 品类 | 说明 |
| --- | --- | --- | --- |
| [model-router](./model-router) | 2.1.0 | AI助手 | 模型路由 — 按任务复杂度自动在多个模型间路由，兼顾成本与效果。 |
| [prompt-lint](./prompt-lint) | 1.3.4 | AI助手 | 提示词检查 — 检查提示词中的歧义、注入风险与 token 浪费。 |
| [free-search](./free-search) | 0.9.94 | 上网与搜索 | 免费搜索 — 无需 API Key 的多引擎搜索，返回带引用的结构化证据。 |
| [page-reader](./page-reader) | 1.2.0 | 上网与搜索 | 网页转 Markdown — 把任意网页转成干净的 Markdown 并保留出处链接。 |
| [media-desk](./media-desk) | 2.7.2 | 内容创作 | 自媒体工作台 — 一句话记录灵感，生成脚本、封面与分镜。 |
| [tone-tune](./tone-tune) | 0.3.9 | 内容创作 | 语气调优 — 按指定语气档案改写文案，去除「AI 味」。 |
| [docx-builder](./docx-builder) | 1.6.0 | 办公与文档 | Word 生成 — 用自然语言生成排版规范的 Word 报告与会议纪要。 |
| [xlsx-clean](./xlsx-clean) | 0.7.3 | 办公与文档 | 表格清洗 — 批量清洗 Excel：去重、补缺、统一格式与公式校验。 |
| [docx-outline](./docx-outline) | 1.0.0 | 文件与资料 | 文档大纲提取 — 从 Word 文档自动抽取标题层级，生成可跳转大纲。 |
| [pdf-notes](./pdf-notes) | 0.8.2 | 文件与资料 | PDF 读书笔记 — 读取 PDF 并生成结构化读书笔记与引用页码。 |
| [balance-widget](./balance-widget) | 0.4.2 | 界面小工具 | 余额挂件 — 在界面角落显示账户余额的悬浮挂件，可拖拽吸附。 |
| [theme-switch](./theme-switch) | 1.1.0 | 界面小工具 | 主题切换 — 一键在浅色/深色/护眼主题间切换并记忆偏好。 |
| [git-helper](./git-helper) | 1.0.6 | 终端与脚本 | Git 助手 — 用自然语言生成 git 命令并解释其影响范围。 |
| [shell-kit](./shell-kit) | 0.5.7 | 终端与脚本 | Shell 工具集 — 为 Windows 提供常用的 PowerShell 与 bash 高性能工具集。 |
| [local-mem](./local-mem) | 0.9.1 | 记忆与知识 | 本地记忆 — 把会话要点沉淀为本地可检索记忆，跨会话复用。 |
| [note-graph](./note-graph) | 1.5.0 | 记忆与知识 | 笔记图谱 — 将零散笔记编织成双向链接的知识图谱。 |

## 安装

DSH 里一条命令即可装上一个插件（把 `--profile` 换成 `desktop` 或 `web`）：

```bash
dsh plugin --profile desktop add @lingwindg/model-router
```

| npm 包 | 版本 | 安装命令 |
| --- | --- | --- |
| @lingwindg/model-router | 2.1.0 | `dsh plugin --profile desktop add @lingwindg/model-router` |
| @lingwindg/prompt-lint | 1.3.4 | `dsh plugin --profile desktop add @lingwindg/prompt-lint` |
| @lingwindg/free-search | 0.9.94 | `dsh plugin --profile desktop add @lingwindg/free-search` |
| @lingwindg/page-reader | 1.2.0 | `dsh plugin --profile desktop add @lingwindg/page-reader` |
| @lingwindg/media-desk | 2.7.2 | `dsh plugin --profile desktop add @lingwindg/media-desk` |
| @lingwindg/tone-tune | 0.3.9 | `dsh plugin --profile desktop add @lingwindg/tone-tune` |
| @lingwindg/docx-builder | 1.6.0 | `dsh plugin --profile desktop add @lingwindg/docx-builder` |
| @lingwindg/xlsx-clean | 0.7.3 | `dsh plugin --profile desktop add @lingwindg/xlsx-clean` |
| @lingwindg/docx-outline | 1.0.0 | `dsh plugin --profile desktop add @lingwindg/docx-outline` |
| @lingwindg/pdf-notes | 0.8.2 | `dsh plugin --profile desktop add @lingwindg/pdf-notes` |
| @lingwindg/balance-widget | 0.4.2 | `dsh plugin --profile desktop add @lingwindg/balance-widget` |
| @lingwindg/theme-switch | 1.1.0 | `dsh plugin --profile desktop add @lingwindg/theme-switch` |
| @lingwindg/git-helper | 1.0.6 | `dsh plugin --profile desktop add @lingwindg/git-helper` |
| @lingwindg/shell-kit | 0.5.7 | `dsh plugin --profile desktop add @lingwindg/shell-kit` |
| @lingwindg/local-mem | 0.9.1 | `dsh plugin --profile desktop add @lingwindg/local-mem` |
| @lingwindg/note-graph | 1.5.0 | `dsh plugin --profile desktop add @lingwindg/note-graph` |

## 目录结构（每个插件）

```
package.json        —— 包清单（name / exports / dsh.bundle.patch）
index.js            —— 插件入口（导出 name、inject、apply 与纯函数工具）
cordis.patch.yml    —— DSH bundle patch（插入本插件的行）
locale/zh.json      —— 中文标题与描述
locale/en.json      —— 英文标题与描述
icon.svg            —— 插件图标
README.md           —— 使用说明
```

## 许可

MIT
