# FOUNDATION.md · 本仓库的权威层级

本仓库的最高依据不是 `AGENTS.md`，是 [`areas/intent/philosophy.md`](areas/intent/philosophy.md)。`AGENTS.md` 是操作规则入口；哲学是它之上的指导。

本文件与 [`AGENTS.md`](AGENTS.md)、[`CONTEXT.md`](CONTEXT.md) 同级，是仓库根目录的第三个内部入口。它只声明层级，不复述内容。

## 层级

| 层 | 文件 | 回答的问题 | 约束谁 |
| :--- | :--- | :--- | :--- |
| 0 | [`areas/intent/philosophy.md`](areas/intent/philosophy.md) | 人与 AI 是什么关系 | 最高依据；所有下游不得与之冲突 |
| 1 | [`areas/intent/charter.md`](areas/intent/charter.md) | Project IV 作为第一个实例的当前结论 | 约束本项目；对别人是推荐 |
| 2 | [`areas/intent/axes.md`](areas/intent/axes.md) | 三种角色与取值方式 | 约束取值方式；不约束具体取值 |
| 3 | [`CONTEXT.md`](CONTEXT.md) · [`AGENTS.md`](AGENTS.md) | 术语与操作规则 | 操作层；冲突时以上层为准 |
| 4 | `areas/design/` · `areas/tech/` | 设计与技术 | 从上层推导 |
| 5 | `src/content/docs/` | 对外发布 | 从上层派生；不反向定义上层 |

## 阅读顺序

1. 本文件
2. [`areas/intent/philosophy.md`](areas/intent/philosophy.md)
3. [`areas/intent/charter.md`](areas/intent/charter.md)
4. [`areas/intent/axes.md`](areas/intent/axes.md)
5. [`CONTEXT.md`](CONTEXT.md)
6. [`AGENTS.md`](AGENTS.md)

## 冲突规则

- **下层与上层冲突，上层胜**；下层必须改，不得用下层去解释上层。
- `AGENTS.md` 是**操作规则**的唯一入口，但它受哲学约束；两者冲突时，以哲学为准。
- 站点页面不得包含与哲学相反的表述。站点需要简化时，只能删减，不能反转。
- `inbox/` 与 `projects/` 是过程记录，不构成依据；它们可以被上层推翻。

## 修改规则

- **哲学层**：由本人决定；修改须新增 ADR，并说明为什么原来的表述不够用。
- **宪章层**：按宪章自己的程序修改；标 **[结构]** 的条款须回到哲学层。
- **轴层**：本人可改自己的取值，不需要 ADR；三种角色与关系属于哲学层。
- **操作层**（`CONTEXT.md`、`AGENTS.md`）：按需维护，不得与上层冲突。

## 本文件不做什么

- 不复述哲学内容，只声明层级、顺序、冲突与修改规则。
- 不替代 `AGENTS.md` 的操作细则。
- 不是又一份宪章；宪章只有一份，在 [`areas/intent/charter.md`](areas/intent/charter.md)。
