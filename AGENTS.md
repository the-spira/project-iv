# AGENTS.md

This file provides guidance to agents when working with code in this repository.

## 项目特有规则

### 包管理器
- 本项目使用 **`bun`** 作为包管理器（不是 npm/pnpm/yarn）。所有命令用 `bun` 运行：`bun dev`、`bun run build`、`bun run preview`。

### 语言规则
- AI 对话、计划文档、内联编辑注释**必须使用简体中文**。
- 技术术语（props、state、frontmatter、sidebar、aggregate 等）保留英文原文，不翻译。
- Git 提交信息遵循 **Conventional Commits**，使用**英文**书写：`feat(scope): subject`。

### Starlight 配置关键约束
- **`defaultLocale: 'root'`** —— 英文内容直接放在 [`src/content/docs/`](src/content/docs/) 下，**不在 `en/` 子目录**。
- **Sidebar 在 [`astro.config.mjs`](astro.config.mjs) 中手动维护** —— 添加新 `.md` 文件不会自动出现在导航中，必须同步更新 sidebar 配置。
- **Frontmatter 只需 `title` 和 `description`**，无自定义字段。

### 目录结构（PARA）

仓库按 PARA 分四格，入口只有一个：

| 目录 | 装什么 | 有终点吗 |
| :--- | :--- | :--- |
| `inbox/` | 所有记录先落这里，一张 `YYYY-MM-DD-<topic>.md` | — |
| `projects/` | 有终点的活：`<slug>/{spec,plan,handoff,code}/` | 有 |
| `areas/` | 要长期维护的标准：`intent/ decisions/ design/ tech/ agents/` | 没有 |
| `resources/` | 参考资料与留存：`reference/`（词条）、`log/`（已处理记录） | 没有 |

`inbox/` 一进三出，判据见 [`inbox/README.md`](inbox/README.md)。**没有 `archives/`**：该归档的直接删，git 兜底。

`src/content/docs/` 只做网站页面的源文件；[`CONTEXT.md`](CONTEXT.md)（仓库根）是领域语言的唯一来源。

### 工作流文件（不属于站点内容）
- [`areas/decisions/proposed/open-questions.md`](areas/decisions/proposed/open-questions.md) —— 待决问题（Q，还没想清楚的）
- [`areas/decisions/proposed/tech-debt.md`](areas/decisions/proposed/tech-debt.md) —— 已知欠账（TD，已想清楚、有意推迟的；带触发条件与设计定档路径）
- [`areas/decisions/adr/`](areas/decisions/adr/) —— 架构决策记录（内部，不再作为站点页发布）

> 旧的 `walkthrough.md` 与 `conversation-log.md` 已废止：交接与纪要一律写成 `inbox/YYYY-MM-DD-<topic>.md` 记录卡。

### 规则文件说明
- [`.cursorrules`](.cursorrules) 和 `.windsurfrules` 已被 **git-ignored** —— 核心规则必须通过 [`AGENTS.md`](AGENTS.md) / [`GEMINI.md`](GEMINI.md) 传达。
- [`GEMINI.md`](GEMINI.md) 是**主要技术参考文件**；[`CLAUDE.md`](CLAUDE.md) 仅做重定向指向它。

### i18n
- 7 种 locale 配置，但仅 **`zh-hans`（简体中文）有完整翻译覆盖**。
- `ja`/`ru`/`es`/`fr`/`ar` 只剩 `index.md`（原 ADR 006 翻译页随 ADR 迁出站点一并删除）。

### 质量门禁
- 无 test/lint 基础设施。质量检查就是 **`bun run build`** 是否成功。

### 领域术语速查
| 术语 | 含义 |
|:---|:---|
| **Yuan（元）** | 数字灵魂 —— 加密 Wasm 模块，封装用户"数字 DNA" |
| **Spira** | 守护组织 —— 从拉丁语 *spirare*（呼吸）衍生 |
| **Avatar Grid（容器/烛台）** | Yuan 的运行时容器，按资源类型和部署位置组织成网格 |
| **Vox（共识体）** | Yuan 的智慧表达，数字生命的声音 |
| **Silent Forging（寂静锻造）** | 当前阶段 —— MVP 结晶前，在公众视野外构建和验证 |

## Agent skills

### Issue tracker

问题与欠账以 markdown 台账活在仓库里：[`open-questions.md`](areas/decisions/proposed/open-questions.md)（Q，还没想清楚）与 [`tech-debt.md`](areas/decisions/proposed/tech-debt.md)（TD，已想清楚、有意推迟）。见 [`areas/agents/issue-tracker.md`](areas/agents/issue-tracker.md)。

### Triage labels

五个规范角色沿用默认标签串。见 [`areas/agents/triage-labels.md`](areas/agents/triage-labels.md)。

### Domain docs

单上下文：领域语言在 [`CONTEXT.md`](CONTEXT.md)，决策在 `areas/decisions/`，ADR 在 `areas/decisions/adr/`。见 [`areas/agents/domain.md`](areas/agents/domain.md)。

## 角色分工

详细的角色定义与协作协议见 [`GEMINI.md`](GEMINI.md)。
