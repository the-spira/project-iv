# AGENTS.md

This file provides guidance to agents when working with code in this repository.

> 先读 [`FOUNDATION.md`](FOUNDATION.md) 与 [`areas/intent/philosophy.md`](areas/intent/philosophy.md)。哲学是本仓库的最高依据；本文件是操作规则，与其冲突时以哲学为准。

## 项目特有规则

### 包管理器
- 本项目使用 **`bun`** 作为包管理器（不是 npm/pnpm/yarn）。所有命令用 `bun` 运行：`bun dev`、`bun run build`、`bun run preview`。

### 语言规则
- AI 对话、计划文档、内联编辑注释**必须使用简体中文**。
- 技术术语（props、state、frontmatter、sidebar、aggregate 等）保留英文原文，不翻译。
- Git 提交信息遵循 **Conventional Commits**，使用**英文**书写：`feat(scope): subject`。

### 分支策略（Trunk-Based Development）
- **`main` 是唯一 trunk**：不设长期 `develop`/`release` 分支，日常改动以小的增量直接落到 `main`。
- **确需开分支时**用短生命周期分支（建议 ≤ 1 天），经 PR/MR 合回 `main` 后**立即删除**：本地与两个远端（`origin`（Gitea）、`github`）都要删。
- **清理步骤**：`git branch -d <branch>`（只用 `-d`，未合并的分支会拒绝）→ `git push origin --delete <branch>` / `git push github --delete <branch>` → `git fetch --all --prune`。
- 判据与理由见下列权威来源：单一 trunk 协作、分支存活期短于一天、合并即删。

参考（权威来源）：

- Paul Hammant et al., *Trunk Based Development* —— <https://trunkbaseddevelopment.com/>；其中 [Short-Lived Feature Branches](https://trunkbaseddevelopment.com/short-lived-feature-branches/) 一节即本仓库采用的分支形态。
- DORA, *Trunk-based development* 能力项 —— <https://dora.dev/capabilities/trunk-based-development/>；Google Cloud 版 [DevOps tech: Trunk-based development](https://cloud.google.com/architecture/devops/devops-tech-trunk-based-development)。
- Martin Fowler, *Patterns for Managing Source Code Branches*（2017）—— <https://martinfowler.com/articles/branching-patterns.html>。
- Winters, Manshreck & Wright, *Software Engineering at Google*, ch. 16 "Version Control and Branch Management" —— <https://abseil.io/resources/swe-book/html/ch16.html>。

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
- [`AGENTS.md`](AGENTS.md) 是仓库**唯一操作规则入口** —— `GEMINI.md`、`CLAUDE.md`、`.cursorrules`、`.windsurfrules` 均已删除，操作规则只在这里维护。
- 最高依据是 [`areas/intent/philosophy.md`](areas/intent/philosophy.md)；层级、阅读顺序、冲突与修改规则见 [`FOUNDATION.md`](FOUNDATION.md)。两者冲突时以哲学为准。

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

## 工程与写作标准

### 工作方式
- **先查证再改**：动文件前用 grep/find 确认路径与接口存在，不假设模块形状。
- **复杂改动先出计划**：多文件重构或需求含糊时，先在 `projects/<slug>/plan.md`（或 `inbox/` 记录卡）写方案并确认，再改文件。
- **不留占位符**：不提交 placeholder、未完成的 TODO、stub 函数或假数据。
- **保留无关上下文**：不属于本次改动的注释、JSDoc、元数据原样保留。

### 代码与页面
- 现代 ES6+ TypeScript，类型完整；处理真实会出现的边界情况与异常。
- `src/content/docs/` 页面文件名用 kebab-case；改核心概念页时同步 `zh-hans` 镜像。
- 视觉只服务可读性：语义 HTML、清晰排版、适度动效，不引入重型组件与多余依赖。

### 架构约束
- 高内聚松耦合；数据状态默认本地、加密、隔离，不引入会把用户数据外发的依赖。
- 静态资源保持轻量，重组件懒加载。

### 沟通
- 简洁、客观；不用「完美」「100% 正确」这类主观修饰，结论以可验证事实为准（如 `bun run build` 输出）。

### 子代理
- 派发时给出明确目标、输入与验收标准；让它隔离检索，不把大段日志带进主上下文；采用结果前先审阅。

## Agent skills

### Issue tracker

问题与欠账以 markdown 台账活在仓库里：[`open-questions.md`](areas/decisions/proposed/open-questions.md)（Q，还没想清楚）与 [`tech-debt.md`](areas/decisions/proposed/tech-debt.md)（TD，已想清楚、有意推迟）。见 [`areas/agents/issue-tracker.md`](areas/agents/issue-tracker.md)。

### Triage labels

五个规范角色沿用默认标签串。见 [`areas/agents/triage-labels.md`](areas/agents/triage-labels.md)。

### Domain docs

单上下文：领域语言在 [`CONTEXT.md`](CONTEXT.md)，决策在 `areas/decisions/`，ADR 在 `areas/decisions/adr/`。见 [`areas/agents/domain.md`](areas/agents/domain.md)。
