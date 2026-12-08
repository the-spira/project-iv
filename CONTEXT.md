# 通用语言（Ubiquitous Language）

本表是项目内所有文档、代码标识与对话的共同称呼来源。**称呼以本表为准**，定义以"定义所在"列为准。

## 使用规则

1. 写任何文档（含 `src/content/docs/` 下的站点页面）时，术语用本表的写法。
2. 出现本表没有的说法，先在此登记一行，再继续写。
3. 一个概念只允许一个称呼。改名时保留原行并注明"曾用 → 现用"，不直接覆盖。
4. 本表只定称呼，不复述定义。
5. 外部理论/工具/协议（PARA、DDD、Wasm 等）不在本表：它们属于 `resources/reference/` 的参考词条。

## 与相邻材料的分工

| 材料 | 职责 |
| :--- | :--- |
| 本表 | 内部唯一称呼来源 |
| `areas/intent/philosophy.md` | 哲学概念的完整定义 |
| `src/content/docs/00-naming/glossary.md` | 对外发布的完整定义 |
| `resources/reference/<slug>.md` | 外部理论/工具/协议的参考词条（目前空缺，设计见 `projects/library-reference-entries/spec.md`） |

## 术语表

| 术语 | 中文 | 定义所在 |
| :--- | :--- | :--- |
| **The Spira** | 守护组织 | [glossary](src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Project IV** | 第四者 / 凡人位 | [glossary](src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Yuan** | 元 | [glossary](src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Second Brain** | 第二大脑 | [glossary](src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Avatar** | 容器 / 烛台 | [glossary](src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Vox** | 共识体 | [glossary](src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Sovereign Network** | 主权网络 | [glossary](src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Harness Layer** | 约束层 | [glossary](src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Perception System** | 感知系统 | [glossary](src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Dao-Kit** | 道件 | [glossary](src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Diplomacy Protocol** | 外交协议 | [glossary](src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Spark** | 火种 | [glossary](src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Meta-Manifest** | 元清单 | [glossary](src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Logical CID** | 逻辑 CID | [glossary](src/content/docs/00-naming/glossary.md) · 词条待建 |
| **State CID** | 状态 CID | [glossary](src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Principle Vault** | 原则金库 | [philosophy](areas/intent/philosophy.md) §五 · 只有本人或延续体能写的原则存放处 |
| **Multi-Perspective Parliament** | 多视角议会 | [glossary](src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Evaluator Mind** | 评估者心智 | [glossary](src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Existence Chain** | 存在链 | [philosophy](areas/intent/philosophy.md) §五 · 回答「谁在变」 |
| **Reflective Endorsement** | 反思性认可 | [philosophy](areas/intent/philosophy.md) §五 · 回答「怎么变才算我」 |
| **Entropy Management Agent** | 熵管理代理 | [glossary](src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Coordinated Memory Merging** | 记忆协同合并 | [glossary](src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Diplomatic Dao-Kit** | 外交道件 | [glossary](src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Universal API Adapter** | 通用 API 适配器 | [glossary](src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Hard Constraint** | 硬约束 | [glossary](src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Soft Guidance** | 软引导 | [glossary](src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Silent Forging** | 寂静锻造 | [glossary](src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Candle Ritual** | 烛火仪式 | [glossary](src/content/docs/00-naming/glossary.md) · 词条待建 |
| **Continuation** | 延续体 | [philosophy](areas/intent/philosophy.md) §五 · 站点叙事称「数字生命」 |
| **Continuity** | 存续 | [philosophy](areas/intent/philosophy.md) §六 · 曾用：不灭（诗性标签，已退役） |
| **Augmentation** | 增强 | [philosophy](areas/intent/philosophy.md) §六 · 曾用：全能（诗性标签，已退役） |
| **Center** | 中心层（角色简称：中心） | [philosophy](areas/intent/philosophy.md) §五 · 自「我」而生，以我为主 · 曾用：我原生（已退役） |
| **Tool Side** | 工具侧 | [philosophy](areas/intent/philosophy.md) §四 · 千手千眼 |

## 维护

新增术语时在术语表登记一行，再把完整定义写进 `src/content/docs/00-naming/glossary.md`（对外的需同步 `zh-hans` 镜像）。哲学层的新术语，完整定义写在 `areas/intent/`（`philosophy.md` / `charter.md` / `axes.md`），不强制进站点 glossary；对外发布时再派生。
