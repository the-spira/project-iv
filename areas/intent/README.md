# intent/ · 初心与愿景

本层回答**我们为什么做这件事、要到哪里去**。它是所有下游文档的最终依据。

## 收录

- 人与 AI 的哲学：`philosophy.md`
- 项目作为第一个实例的当前结论：`charter.md`
- 三种角色与取值方式：`axes.md`
- 不可让渡的原则：宪章里的 **[结构]** 条款

## 不收录

- 具体方案、架构选型 → `../design/`
- 具体技术细节 → `../tech/`
- 尚未确定的设想 → `../decisions/proposed/`

## 分层与权威

| 文件 | 回答的问题 | 约束谁 |
| :--- | :--- | :--- |
| [`philosophy.md`](philosophy.md) | 人与 AI 是什么关系 | 最高依据；所有下游不得与之冲突 |
| [`charter.md`](charter.md) | Project IV 作为第一个实例的当前结论 | 约束本项目；对别人是推荐 |
| [`axes.md`](axes.md) | 三种角色与取值方式 | 约束取值方式，不约束具体取值 |

阅读顺序、冲突规则与修改规则见仓库根 [`FOUNDATION.md`](../../FOUNDATION.md)。

## 规则

- **哲学层**：由本人决定；修改须新增 ADR，说明为什么原来的表述不够用。
- **宪章层**：按宪章自己的程序修改；**[结构]** 条款的修改须回到哲学层。
- **轴层**：本人可改自己的取值，不需要 ADR；三种角色与关系属于哲学层。
- 本层的新术语在 [`CONTEXT.md`](../../CONTEXT.md) 登记；完整定义写在本层，不强制进站点 glossary。

## 当前状态

已填充：`philosophy.md`、`charter.md`、`axes.md`。三层的分立与权威关系见 [ADR 008](../decisions/adr/008-intent-hierarchy-and-highest-authority.md)。

下一步：按这三层重跑 [`projects/docs-para-conformance/disposition.md`](../../projects/docs-para-conformance/disposition.md) 的处置表（自上而下），再决定站点与 `../design/`、`../tech/` 的重构批次。
