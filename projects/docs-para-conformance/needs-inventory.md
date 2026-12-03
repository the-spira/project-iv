# 需求与目的 · 穷举清单

状态：**待 Doin 人工排序筛选** · 建立：2026-12-03

来源：全仓库 60 份文档通读（`src/content/docs/` 24 页、`areas/`、`projects/`、`resources/log/`、`CONTEXT.md`、`AGENTS.md`）。
每条一行，括号内是出处。**不做取舍、不做合并、不排优先级**——排序与筛选是 Doin 的活。

标记：`[立场]` = 需要显式表态，AI 不能默认；`[待决]` = 已有待决条目；`[已定]` = 已有 ADR 或文档定档。

---

## 本真层 · 去掉工程与实现细节后的 20 条

以下从 67 条中筛出「为什么 / 要什么」，剔除全部机制、参数、流程、文书纪律（原 N11–N33 的界面与工作流细则、N34–N42 的记忆与感知机制、N43–N49 的技术约束、N54–N67 的商业与仓库工程项）。原表保留在下方作证据。

### 临 · 我要它是什么

| # | 需求 | 源自 |
| :-- | :--- | :--- |
| E01 | 我自己拥有它，没有任何平台替我经手 | N01 · N43 |
| E02 | 它是活的，会继续变，不是一份存下来的档案 | N10 |
| E03 | 越用越像我，而不是越用越通用 | N19 · N36 |
| E04 | 任何单点塌掉——设备、应用、厂商、甚至我——它都还在 | N02 · N08 |
| E05 | 我死了或失能之后它怎么办，必须有立场，不能悬空 | N09 |
| E06 | 我要的不是最强的 AI，是可信的 AI：跑偏时拉得住 | N05 · N44 |
| E07 | 每个凡人都拿得到，不是给懂技术的人 | N03 · N04 |

### 邻 · 它和外部世界的关系

| # | 需求 | 源自 |
| :-- | :--- | :--- |
| E08 | 它要能连上世界，但世界不能原样拿走我 | N48 |
| E09 | 我随时能带着它走，不被任何一家锁住 | N53 |
| E10 | 它是活在现实规则里的东西，不是对抗现实的工具 | N50 |
| E11 | 它最终要成为标准，不是又一个产品 | N07 |
| E12 | 它服务的是凡人位，不是企业，也不是社群 | N06 |

### 我 · 我要它替我达成什么

| # | 需求 | 源自 |
| :-- | :--- | :--- |
| E13 | 用它解决我自己的注意力散、启动难 | N04 个人侧 · candle-ritual §1 |
| E14 | 用它证明：一个 ADHD 的独立开发者能持续交付 | candle-ritual §1 |
| E15 | 靠它完成转型：独立开发者 → 协议设计者 → 生态守护者 | N61 |
| E16 | 靠它建立可信的个人身份与声誉 | narrative §5 |
| E17 | 不再重演「一个人写完就断」 | N59 |

### 成 · 什么算成功

| # | 需求 | 源自 |
| :-- | :--- | :--- |
| E18 | 有陌生人真的连续用起来 | N13 · N58 |
| E19 | 有人主动说「它让我有了新洞察」 | N58 |
| E20 | 有人愿意把数据带走，在别处恢复到能用 | N13 · N53 |

### 仍需你表态的三处

| # | 立场问题 | 关联 |
| :-- | :--- | :--- |
| P1 | 人死后数字生命：代理人+时间锁 / 人死灯灭 / 分层降级 | E05 |
| P2 | 人是不是永远的最终决策者（遗忘可否系统自主） | E06 |
| P3 | 经济与合规是否高于所有原则、充当冲突裁决者 | E08 · E10 |



---

## A · 存在层：这个项目为什么存在

| # | 需求 / 目的 | 出处 |
| :-- | :--- | :--- |
| N01 | 数字存在属于个人，不属于任何平台 | `domain-vision` §3.1 · 主权 |
| N02 | 设备坏、应用下架、厂商关停，它都还活着 | `domain-vision` §3.2 · 韧性 |
| N03 | 每个凡人都能拥有，不专属技术精英 | `domain-vision` §3.3 · 平等 |
| N04 | 认知特质不同的人也能用，不是无障碍补丁 | `adhd-first-design` §1 · 认知平等 |
| N05 | AI 会跑偏，系统必须可信（缰绳） | `domain-vision` §4 · Trustworthiness |
| N06 | 服务对象是「凡人位」，不是企业不是社群 | `README` · `naming-chronicle` |
| N07 | 最终形态是协议，不是产品 | `narrative-strategy` §1 |
| N08 | 项目自己也要不死：代码进 IPFS、协议公开、社群分布式 | `compliance-and-survival` §7 |
| N09 | 人去世或失能后，数字生命怎么处理 | `proposed/2026-12-01-digital-life-succession.md` `[立场][待决]` |
| N10 | 数字生命不是存储工具，是会继续变化的东西 | `domain-vision` §2 · `yuan-core` §1 |

## B · 产品层：要做出来的东西

| # | 需求 / 目的 | 出处 |
| :-- | :--- | :--- |
| N11 | Spark：原则驱动的日常反思伴侣 | `narrative-strategy` §2.1 |
| N12 | 验证核心假设：原则引导的反思比被动记录更有价值 | `narrative-strategy` §2.1 |
| N13 | Spark 成功标准：连续 7 天 + ≥3 次有意义反思 + 主动导出并换设备恢复 + ≥10 份真实反馈 | `narrative-strategy` §2.1 |
| N14 | Act II：跨设备连续感（扩展 / 桌面端） | `narrative-strategy` §2.2 |
| N15 | Act III：两个 Vox 在加密环境协作 | `narrative-strategy` §2.3 |
| N16 | Act IV：开源协议 + Dao-Kit 市场 | `narrative-strategy` §2.4 |
| N17 | 界面是临时投影：因意图凝聚，用完即散 | `design-ui-interface/spec` §1 |
| N18 | 换设备形态重塑，但视觉秩序与交互直觉不变 | `design-ui-interface/handoff` §1 |
| N19 | 用得越久越贴主人思维（交互基因） | `design-ui-interface/spec` §1 |
| N20 | 消灭应用边界与菜单迷宫：只表达意图，系统现场拼装操作台 | `design-ui-interface/handoff` §1 |
| N21 | 2 分钟内可见反馈 | `adhd-first-design` §2 |
| N22 | 关键信息常驻（视觉锚点） | `adhd-first-design` §2 |
| N23 | 系统推荐而非让用户从零搭（低决策负载） | `adhd-first-design` §2 |
| N24 | 一步可撤销（容错） | `adhd-first-design` §2 |
| N25 | 禁止空白页 | `adhd-first-design` §3.1 |
| N26 | 干预间隔 ≥30 分钟，专注态永不打断 | `adhd-first-design` §3.4 |
| N27 | 任务粒度 ≤2h，番茄 25+5，连续 4 个强制长休 | `developer-candle-ritual` §3 |
| N28 | 早晚各 5 分钟烛火仪式（状态 / 3 个 Pin / 原则快照 / 承诺） | `developer-candle-ritual` §2 |
| N29 | Vox 不当评判者：禁止「你应该」「你没做到」 | `developer-candle-ritual` §5.3 |
| N30 | 崩溃与中断后从最近检查点续，不从头 | `yuan-os-philosophy` §2.5 |
| N31 | 先拿这套东西管这个项目本身（自用即验证） | `developer-candle-ritual` §1 |
| N32 | 强制重启模式：连续 3 天无进展后归零，只留 1 个 Pin | `developer-candle-ritual` §6.1 |
| N33 | 「冻结」不叫失败：长期停滞的子任务自动归档，随时可解冻 | `developer-candle-ritual` §6.3 |

## C · 记忆与智能层

| # | 需求 / 目的 | 出处 |
| :-- | :--- | :--- |
| N34 | Second Brain：结构化记忆 + 原则金库 | `para-model` §3 |
| N35 | 记忆要能语义压缩、情景索引、主动遗忘 | `para-model` §2 · `2026-12-01-veto-vs-forgetting` `[待决]` |
| N36 | 数据不是文件墓地，要会建语义关联 | `resources/log/2026-12-01-architecture-principles-discussion` §1 二 |
| N37 | Vox 三阶段：工具 → 助手 → 教练 | `vox-consensus` §2 |
| N38 | 多视角议会（默认双脑，可一键扩四脑） | `vox-consensus` §4 · `adhd-first-design` §3.5 |
| N39 | 感知在正确时机主动介入，而不是等提问 | `perception-system` §1 |
| N40 | 感知数据脱敏、可关、受伦理约束 | `perception-system` §2 |
| N41 | 存在链：每次状态变化可审计、可回放 | `sovereign-network` §4 · `domain-events` §1 |
| N42 | 一份内核记忆，桌面/手机/语音/空间自动重塑形态 | `design-ui-interface/handoff` §1 |

## D · 边界与安全层：哪些不能做

| # | 需求 / 目的 | 出处 |
| :-- | :--- | :--- |
| N43 | 平台零托管：密钥本地生成，不依赖任何云账号 | `resources/log/…architecture-principles` §1 一 |
| N44 | 主身份持有者随时一票否决、即时吊销 | 同上 |
| N45 | 身份与授权分离（证明我是谁 / 允许我做什么） | 同上 |
| N46 | 默认拒绝：网络、摄像头、麦克风默认关 | `yuan-os-philosophy` §2.2 |
| N47 | 插件跑 Wasm 沙箱，最小权限，安装 ≠ 全权 | `dao-kit/index` §1 |
| N48 | 数据最小化：外部服务拿不到原始数据，只见授权代表 | `diplomacy/index` §2 |
| N49 | 可观测性优先于性能 | `yuan-os-philosophy` §2.1 |
| N50 | 三条红线：不提供跨境通道 / 不做完全匿名 / 不发行代币 | `compliance-and-survival` §3 |
| N51 | 双轨：国内合规产品轨道 + 全球协议轨道，互不污染 | `compliance-and-survival` §2 |
| N52 | 对外文案做「创造性转译」：不撒谎，但选讲的角度 | `compliance-and-survival` §4 |
| N53 | 用户必须能把数据导走、在别的设备恢复 | `narrative-strategy` §2.2 · `compliance` §6 |

## E · 商业与存续层

| # | 需求 / 目的 | 出处 |
| :-- | :--- | :--- |
| N54 | token 成本由用户 BYOK 自担 | `adr/006-byok-token-cost` `[已定]` |
| N55 | 经济与合规要不要凌驾于原则之上当裁决者 | `proposed/2026-12-01-economics-compliance-precondition` `[立场][待决]` |
| N56 | 个人开发者 → 工作室 → The Spira 实体化 | `compliance-and-survival` §5 |
| N57 | 寂静锻造：MVP 结晶前不进公众视野 | `AGENTS.md` · `narrative-strategy` §6 |
| N58 | 出山判据：自己连续 30 天 + ≥10 非亲非故用户用满 7 天 + ≥3 份非功能性反馈 | `open-questions` Q04 |
| N59 | 一个人写是最大风险（Nim 社区前例） | `open-questions` Q03 |
| N60 | 靠小红书「说服式开发」积累种子用户 | `narrative-strategy` §2.1 · §5 |
| N61 | 项目要成为个人品牌与转型路径（独立开发者 → 协议设计者 → 生态守护者） | `narrative-strategy` §5 |

## F · 文档与工程层：对仓库本身的要求

| # | 需求 / 目的 | 出处 |
| :-- | :--- | :--- |
| N62 | 术语只有一个称呼来源 | `CONTEXT.md` §使用规则 |
| N63 | 决策留档、只增不改，未定的显式挂着 | `areas/decisions/README.md` |
| N64 | 引用外部对象时能查到「它是什么 / 我们取了哪块 / 偏离了哪」 | `projects/library-reference-entries/spec.md` |
| N65 | 判据先于文档，不留「既对内又对外」的中间态 | `projects/docs-para-conformance/spec.md` |
| N66 | 每次改动都有可执行的质量门禁 | `AGENTS.md` §质量门禁 |
| N67 | 刻意不做的技术选择要记账，带触发条件 | `areas/decisions/proposed/tech-debt.md` |

## G · 已知互相冲突的对

排序前需要先看这几对，它们是二选一，不是并列关系。

| 对 | 冲突 | 出处 |
| :-- | :--- | :--- |
| N01 ↔ N09 | 平台零托管做到极致，就没人能替你解锁 | `digital-life-succession` |
| N44 ↔ N35 | 人类一票否决 vs 系统主动遗忘 | `veto-vs-forgetting` |
| N07 ↔ N57 | 最终形态是协议 vs 寂静锻造不进公众视野 | `narrative-strategy` §1 |
| N55 ↔ N02 | 合规审计留存 vs 完全离线可用 | `economics-compliance-precondition` |
| N04 ↔ N58 | 认知平等是初心 vs 出山判据要求"非亲非故的真实用户" | `adhd-first-design` §1 · `open-questions` Q04 |

---

## 统计

| 组 | 条数 |
| :-- | :-- |
| A 存在层 | 10 |
| B 产品层 | 23 |
| C 记忆与智能层 | 9 |
| D 边界与安全层 | 11 |
| E 商业与存续层 | 8 |
| F 文档与工程层 | 6 |
| **合计** | **67** |
