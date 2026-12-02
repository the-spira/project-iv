# 2026-12-02 · 仓库改按 PARA 重组

## 发生了什么

把仓库从"`knowledge/` 六层 + `docs/superpowers/` + 根目录散文件"改成 PARA 四格。

- `inbox/` 新建：唯一入口，一张 `YYYY-MM-DD-<topic>.md` 记录卡。`walkthrough.md` 与 `conversation-log.md` 删除，功能由记录卡整体接管。
- `projects/` 新建：`design-ui-interface/`（spec/plan/handoff/input-log/proto）与 `library-reference-entries/`（spec/plan）两个活。
- `areas/`：原 `knowledge/` 的 `intent/ decisions/ design/ tech/` 整棵子树搬入，内部相对指针未断；`README.md` 重写为四层表。
- `resources/`：`reference/`（原 `knowledge/library/`，通用语言已抽出）+ `log/`（已处理记录留存）。
- `CONTEXT.md`（仓库根）：由 `ubiquitous-language.md` 迁入，成为领域语言唯一来源。
- ADR 7 篇（+7 篇中文镜像）从 `src/content/docs/03-adr/` 迁入 `areas/decisions/adr/`。站点 `ADR` 侧栏分组移除，11 处站内 ADR 链接改为纯文本，5 个空壳 locale 的 ADR 006 翻译页删除。
- 删除：`docs/`、`src/assets/houston.webp`、`.roo/`（5 份）、`.roomodes`。
- 新建 `areas/agents/` 三份接线规则：`issue-tracker.md`（local markdown 台账）、`domain.md`（单上下文，指向 CONTEXT.md 与 areas/decisions/adr）、`triage-labels.md`（保留默认 5 个标签）。

## 结论去哪

- 目录纪律 → `areas/README.md`、`inbox/README.md`、`resources/README.md`。
- issue 台账与领域文档约定 → `areas/agents/`，`AGENTS.md` 新增 `## Agent skills` 段。
- 质量门禁：`bun run build` 通过，169 页（ADR 下线 19 页后的结果）。

## 待办

- **站点结构与形式重新规划**（Doin 决定，ADR 下线后的 404 与导航空白需要一并处理）。
- `resources/reference/` 仍为空，等 `library-reference-entries` 项目落地。
- `projects/library-reference-entries/plan.md` 里的 `05-library/` 站点路径需随站点重规划重写。
- 分流 skill（`inbox-triage`）尚未建，判据暂放在 `inbox/README.md`。
- 收尾：这批改动尚未提交。
