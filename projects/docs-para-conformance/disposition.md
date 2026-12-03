# 处置表 · 全部非规则文档

状态：**第一版清单，全部「待判」** · 判定由 Doin 逐行确认后改为执行中

「规则类」已排除：`AGENTS.md`、`CONTEXT.md`、各层 `README.md`、`areas/agents/*`。
判定取值：站点保留 · 搬 `areas/design/` · 搬 `areas/tech/` · 搬 `areas/intent/` · 拆分 · 合并 · 待判。

---

## A · 站点层（root 24 页；zh-hans 为镜像，随 root 同步）

| ID | 文档 | 现在是什么 | 我的判定 | 备注 |
| :-- | :--- | :--- | :--- | :--- |
| SITE-01 | `index.md` | 落地页 | 站点保留 | — |
| SITE-02 | `00-naming/naming-chronicle.md` | 六段命名史 | 站点保留 | 对外叙事，无动作约束 |
| SITE-03 | `00-naming/glossary.md` | 对外完整定义 | 待判 | 与 `CONTEXT.md` 的分工没落地，见 TERM-01 |
| SITE-04 | `01-strategic-design/domain-vision.md` | 愿景 + 三条最高原则 + Trustworthiness | 拆分 | 宣言留站点；**最高原则权威版进 `areas/intent/`**（触发 C4，需同步一份 ADR） |
| SITE-05 | `01-strategic-design/context-map.md` | 限界上下文、映射、通信契约、越界处理 | 搬 `areas/design/` | 纯内部；站点改为一段「系统由哪几块组成」 |
| SITE-06 | `01-strategic-design/narrative-strategy.md` | 四幕剧、节奏、风险、个人旅程 | 搬 `areas/design/` | 含个人内容，不应公开 |
| SITE-07 | `01-strategic-design/compliance-and-survival.md` | 双轨策略、红线、法人规划、生存底线 | 搬 `areas/design/` | 公开有现实风险 |
| SITE-08 | `core-domain/yuan-core.md` | 定义、双 CID 演进、Harness 嵌入 | 拆分 | 定义留站点；CID 结构与决策记录进 `areas/tech/` |
| SITE-09 | `core-domain/avatar-grid.md` | 网格分类、降级、安全边界 | 拆分 | 同上 |
| SITE-10 | `core-domain/second-brain/para-model.md` | PARA 结构、日志、存储隐私 | 拆分 | 同上 |
| SITE-11 | `core-domain/sovereign-network.md` | 冲突解决三级、存在链、多写数据流 | 拆分 | 冲突判定标准进 `areas/design/` |
| SITE-12 | `supporting-domain/vox-consensus.md` | L0-L3 分层、议会、演进路径 | 拆分 | 分层参数进 `areas/tech/` |
| SITE-13 | `supporting-domain/harness-layer.md` | 硬约束/软引导、双环、降级、熵管理 | 拆分 | 约束清单进 `areas/tech/` |
| SITE-14 | `supporting-domain/perception-system.md` | 感知维度、融合、控制面板 | 拆分 | 同上 |
| SITE-15 | `generic-domain/dao-kit/index.md` | Manifest spec、市场、中间件、协议 | 拆分 | Manifest schema 进 `areas/tech/` |
| SITE-16 | `generic-domain/diplomacy/index.md` | 三层过滤、旧世界连接、Fediverse 桥接 | 拆分 | 同上 |
| SITE-17 | `02-tactical-design/aggregates/yuan-aggregate.md` | 聚合根、Meta Manifest、CID 兼容矩阵、不变量 | 搬 `areas/tech/` | 无一字面向外部读者 |
| SITE-18 | `02-tactical-design/aggregates/memory-aggregate.md` | 知识块、版本、去重、加密存储、不变量 | 搬 `areas/tech/` | 同上 |
| SITE-19 | `02-tactical-design/aggregates/avatar-aggregate.md` | 生命周期状态机、唤醒、签名、不变量 | 搬 `areas/tech/` | 同上 |
| SITE-20 | `02-tactical-design/ports-adapters.md` | 端口清单、适配器清单、实现优先级 | 搬 `areas/tech/` | 同上 |
| SITE-21 | `02-tactical-design/domain-events.md` | 事件目录、使用约定 | 搬 `areas/tech/` | 同上 |
| SITE-22 | `04-embodied/adhd-first-design.md` | 设计原则 + 评审清单 | 搬 `areas/design/` | 评审清单是内部工具 |
| SITE-23 | `04-embodied/developer-candle-ritual.md` | 个人工作流、仪式、应急协议 | 待判 | Q02 正在质疑它的执行成本，先别搬 |
| SITE-24 | `04-embodied/yuan-os-philosophy.md` | 五条不可变原则 | 拆分 | **改判**：五条是候选 OS 的准入门槛与选型倾向，归 `areas/tech/` 而非 `intent/`；§1/§3/§5 留站点；搬动须同步 4 处 ADR 链接（007 中英） |
| SITE-25..29 | `{ja,ru,es,fr,ar}/index.md` | 5 个只有首页的 locale | 待判 | 由 Q10 裁决；裁决前不动 |

**附：站点结构问题（不占文档行，但必须在批次里修）**

| ID | 问题 | 判定 |
| :-- | :--- | :--- |
| SITE-S1 | 编号断档：`00` / `01` / `02` / **`04`**（`03-adr` 迁走后留空） | 重编号或保留空号，待定 |
| SITE-S2 | sidebar 的 `Reference` 组有 8 条重复指向 `Guides` 组同一批页面 | 合并或删除该组 |
| SITE-S3 | ADR 下线后遗留的站内死链与 404 | 全量扫一遍站内链接 |

## B · areas/

| ID | 文档 | 现在是什么 | 我的判定 | 备注 |
| :-- | :--- | :--- | :--- | :--- |
| AREA-01 | `intent/README.md` | 规则 + 「待填充」 | 规则保留，**内容由 SITE-04 / SITE-24 填充** | — |
| AREA-02 | `design/README.md` | 规则 + 「待填充」 | 规则保留，内容由 SITE-05/06/07/11/22 填充 | — |
| AREA-03 | `tech/README.md` | 规则 + 「待填充」 | 规则保留，内容由 SITE-17~21 等填充 | **规则里指向的 `../log/dev-log/` 不存在**（实际是 `resources/log/`） |
| AREA-04 | `decisions/README.md` | 三种子目录说明 | 就地改写 | **列出的 `accepted/` 目录不存在**；`design/README.md` 也指向 `../decisions/accepted/` |
| AREA-05 | `decisions/proposed/open-questions.md` | 12KB，Q01–Q16 混装四类问题 | **拆分** | 产品形态 Q01/Q13 · 工程选型 Q05/Q06/Q11 · 战略市场 Q03/Q04/Q08 · 文档自身 Q02/Q10，见 DEC-01 |
| AREA-06 | `decisions/proposed/tech-debt.md` | TD01–TD02，带触发条件 | 就地保留 | TD01 里的 `05-library/` 路径须随站点重规划改 |
| AREA-07 | `decisions/proposed/2026-12-01-veto-vs-forgetting.md` | 单条待决，含 A/B/C 与建议 | 待判 | 判定后进 `accepted/`（需建目录） |
| AREA-08 | `decisions/proposed/2026-12-01-digital-life-succession.md` | 同上 | 待判 | 同上 |
| AREA-09 | `decisions/proposed/2026-12-01-economics-compliance-precondition.md` | 同上 | 待判 | 同上 |
| AREA-10 | `decisions/adr/*.md` ×7 + `zh-hans/*.md` ×7 | ADR 中英对照 | 原位保留 | C3 |

## C · projects/ 与 resources/

| ID | 文档 | 我的判定 | 备注 |
| :-- | :--- | :--- | :--- |
| PROJ-01 | `design-ui-interface/{spec,plan,handoff}.md` + `proto/` | 原位保留 | 活项目，不属本次整理。**未执行**：spec 状态仍为「待 Doin 批准」，plan 37 项 0 勾选，而 `proto/` 已有 14 个文件含 4 个 `.test.js`——产物与状态不一致 |
| PROJ-02 | `design-ui-interface/input-log.md` | 待判 | 形态像记录卡，与 `inbox/` 的分工要定 |
| PROJ-03 | `library-reference-entries/{spec,plan}.md` | 原位保留 | 活项目。**未执行**：spec 状态「待确认」，plan 54 项 0 勾选，零产物。TD01 指定其为「设计已定档」的定档路径，不可删。路径里的 `05-library/` 随 SITE-S1 重规划改 |
| PROJ-04 | 两个 `plan.md` 的 checkbox 从未维护（37 + 54 项全未勾） | 待判 | 「项目进行到哪」在仓库里读不出来，是流程缺口，建议记入 `tech-debt.md` |
| RES-01 | `log/2026-12-01-architecture-principles-discussion.md` | 原位保留 | 已处理留存 |
| RES-02 | `reference/README.md` | 原位保留 | 目录仍空，由 PROJ-03 落地填充 |

## D · inbox/

| ID | 文档 | 我的判定 | 备注 |
| :-- | :--- | :--- | :--- |
| INBOX-01 | `2026-12-02-para-restructure.md` | **挪 `resources/log/`** | 结论已进 `AGENTS.md` 与各层 README，按 `inbox/README.md` 该出列 |

## E · 术语层（跨 A/D 的独立议题）

| ID | 议题 | 我的判定 | 备注 |
| :-- | :--- | :--- | :--- |
| TERM-01 | `CONTEXT.md` 27 行全部指向「词条待建」，指到的 glossary 词条并不存在 | 待判 | 要么补词条，要么把 `CONTEXT.md` 降为纯索引并删掉「待建」措辞 |
| TERM-02 | `CONTEXT.md` 说术语定义以 glossary 为准，`areas/README.md` 说 `CONTEXT.md` 是唯一来源 | 待判 | 两处口径冲突，须择一 |

---

## 统计

| 判定 | 数量 |
| :--- | :--- |
| 站点保留 | 2 |
| 搬 `areas/tech/` | 5 |
| 搬 `areas/design/` | 5 |
| 搬 `areas/intent/` | 0（均经拆分） |
| 拆分 | 12 |
| 合并 | 0 |
| 待判 | 11 |
| 原位保留 | 9 |
