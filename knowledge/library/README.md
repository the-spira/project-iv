# library/ · 术语库与武器库

本层回答**我们怎么称呼它、手里有哪些可复用的东西**。它是全项目共享的词汇表与工具箱。

**入口**：[ubiquitous-language.md](ubiquitous-language.md) —— 通用语言表，项目内唯一的称呼来源。

## 收录

- 领域术语：Yuan、Spira、Avatar Grid、Vox、Spark 等的准确定义
- 概念与模式：可复用的分析框架、设计模式、判断句式
- 每个术语的别名与禁用叫法（避免同一个东西出现两个名字）

## 不收录

- 站点要发布给外部的术语表 → `src/content/docs/00-naming/glossary.md`
- 外部理论/工具/协议/框架的参考文献词条 → 网站分区 `src/content/docs/05-library/`（设计见 `docs/superpowers/specs/2026-12-01-library-reference-entries-design.md`）
- 某次具体设计里的临时命名 → 留在该设计文档内

## 规则

- 一个术语一个条目，改动走决策流程。
- 术语定义冲突时，本层是唯一裁判。

## 与网站 05-library 的分工

| | 本层 `library/` | 网站 `05-library/` |
| :--- | :--- | :--- |
| 对象 | 我们自己的术语、概念、模式 | 外部理论/工具/协议/框架 |
| 读者 | 项目参与者与 AI | 外部访客 |
| 形态 | 一条一个定义，不上网站 | 每词条 6 段，中英双语，进 sidebar |

两者不重叠，不互相引用内容。

**当前状态**：待填充。
