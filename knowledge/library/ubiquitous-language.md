# 通用语言（Ubiquitous Language）

本表是项目内所有文档、代码标识与对话的共同称呼来源。**称呼以本表为准**，定义以"定义所在"列为准。

## 使用规则

1. 写任何文档（含 `src/content/docs/` 下的站点页面）时，术语用本表的写法。
2. 出现本表没有的说法，先在此登记一行，再继续写。
3. 一个概念只允许一个称呼。改名时保留原行并注明"曾用 → 现用"，不直接覆盖。
4. 本表只定称呼，不复述定义。
5. 外部理论/工具/协议（PARA、DDD、Wasm 等）不在本表：它们属于网站 `05-library/` 分区。

## 与相邻材料的分工

| 材料 | 职责 |
| :--- | :--- |
| 本表 | 内部唯一称呼来源 |
| `src/content/docs/00-naming/glossary.md` | 对外发布的完整定义 |
| `knowledge/library/<slug>.md` | 内部词条：一条一个概念，写我们自己的理解与用法 |
| `src/content/docs/05-library/` | 外部参考文献词条（见 spec） |

## 术语表

| 术语 | 中文 | 定义所在 |
| :--- | :--- | :--- |
| **The Spira** | 守护组织 | [glossary](../../src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Project IV** | 第四者 / 凡人位 | [glossary](../../src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Yuan** | 元 | [glossary](../../src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Second Brain** | 第二大脑 | [glossary](../../src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Avatar** | 容器 / 烛台 | [glossary](../../src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Vox** | 共识体 | [glossary](../../src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Sovereign Network** | 主权网络 | [glossary](../../src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Harness Layer** | 约束层 | [glossary](../../src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Perception System** | 感知系统 | [glossary](../../src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Dao-Kit** | 道件 | [glossary](../../src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Diplomacy Protocol** | 外交协议 | [glossary](../../src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Spark** | 火种 | [glossary](../../src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Meta-Manifest** | 元清单 | [glossary](../../src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Logical CID** | 逻辑 CID | [glossary](../../src/content/docs/00-naming/glossary.md) · 词条待建 |
| **State CID** | 状态 CID | [glossary](../../src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Principle Vault** | 原则金库 | [glossary](../../src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Multi-Perspective Parliament** | 多视角议会 | [glossary](../../src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Evaluator Mind** | 评估者心智 | [glossary](../../src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Existence Chain** | 存在链 | [glossary](../../src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Entropy Management Agent** | 熵管理代理 | [glossary](../../src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Coordinated Memory Merging** | 记忆协同合并 | [glossary](../../src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Diplomatic Dao-Kit** | 外交道件 | [glossary](../../src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Universal API Adapter** | 通用 API 适配器 | [glossary](../../src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Hard Constraint** | 硬约束 | [glossary](../../src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Soft Guidance** | 软引导 | [glossary](../../src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Silent Forging** | 寂静锻造 | [glossary](../../src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Candle Ritual** | 烛火仪式 | [glossary](../../src/content/docs/00-naming/glossary.md) · 词条待建 |

## 维护

新增术语时同步建词条 `library/<slug>.md`（kebab-case），然后把"定义所在"改成指向该词条。
