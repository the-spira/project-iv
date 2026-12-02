# Issue tracker: local markdown

本仓库没有 GitHub Issues，也没有 `.scratch/`。问题与欠账以 markdown 台账形式活在仓库里。

## 两个台账

- `areas/decisions/proposed/open-questions.md` —— **Q**：还没想清楚的问题。
- `areas/decisions/proposed/tech-debt.md` —— **TD**：方向已定、有意推迟的活。每条必带「欠什么 / 触发条件 / 设计定档路径」。

判据：想不清楚 → Q；想清楚了只是没做 → TD。

## 约定

- **新增**：按下一个空号追加一节，编号只增不改语义；改了要全局扫引用。
- **作答**：在 Q 条目下写结论，然后升格——稳定结论进 `areas/decisions/`，要干的活进 `projects/<slug>/`，原始条目从台账移除。
- **关闭**：TD 做完后从台账删除（git 兜底），不留「已完成」死条目。
- **提升为需求**：走 `projects/<slug>/{spec,plan}.md`。

## 状态机（最小）

每条台账条目在标题下带一行 `状态: 待决 / 在做 / 已定`。没有这一行 = 待决。

## 为什么不用 GitHub Issues / beads

当前条目量小、单人维护、并发低，台账够用。真正的触发条件是：**多 agent 并行改同一份台账开始冲突**，或条目数过 30——那时再评估 beads（`bd`，依赖图 + hash ID + Dolt merge，已装）。GitHub Issues 的唯一独有价值是让外部人提需求，文档站暂无此需求。
