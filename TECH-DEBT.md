# TECH-DEBT · 已知欠账

> 已知该做、设计方案已定、但当前有意推迟的工作。与 `open-questions.md` 的区别：那里的问题还没想清楚，这里的活已经想清楚了，只是没做。
> 一条欠账 = 欠什么 / 为什么现在不做 / 设计定档在哪 / 触发条件。

---

## TD01 · Library 外部参考文献词条分区未建

- **欠什么**：正文大量引用的外部理论/工具/协议/框架/平台（CID/IPFS/IPNS 102+44+31 次、Wasm 87、ADHD 32、Rust 25、PARA 17、Ports & Adapters 3、PDCA 2、DDD 1）散落在各页引用，没有一处能回答"这东西本身是什么、我们取了哪一块、我们偏离了哪里"。索引式词典分区缺失，引用不可追溯。
- **为什么现在不做**：Doin 决定先记账，不动站点结构。
- **设计已定档（勿重新设计）**：
  - 短设计：`docs/superpowers/specs/2026-12-01-library-reference-entries-design.md`
  - 实施计划：`docs/superpowers/plans/2026-12-01-library-reference-entries.md`（10 个 task，含 Task 1 骨架）
  - 顺序按 grep 引用量降序：`ipfs` → `webassembly` → `adhd-working-memory` → `rust` → `para-method` → `ports-and-adapters` → `pdca` → `domain-driven-design`
  - 第二批候选（只进索引页待补表）：Ed25519、AES-GCM、IndexedDB、CRDT、Hermes Agent、BYOK、《道德经》
- **触发条件**：需要对外解释某个外部对象的取舍时；或第一次有人问"你们和 IPFS / DDD 到底是什么关系"。
- **成本**：`src/content/docs/05-library/` 与 `zh-hans/05-library/` 各 9 个文件 + `astro.config.mjs` 一处 sidebar 分组，无新依赖。

---

## TD02 · 界面原型 `proto/` 的 9 处已知小问题

- **欠什么**：三个切片的逻辑与渲染已跑通，但复审判定为 Minor、本次有意不修的问题：

  | # | 位置 | 问题 | 触发条件 |
  |:--|:---|:---|:---|
  | 1 | `proto/render/render.js` 属性位插值 | 未走 `esc`，当前数据源是 `Number()` 不可注入 | 接第一个真实数据源之前 |
  | 2 | `proto/logic/surface.js` `PRESENTATION` | 缺 `breath-light` 映射，语音档没有呼吸灯 | 按 spec §7.3 补第四档时 |
  | 3 | `proto/logic/surface.js` `recordGene` | 用 `key in DEFAULT_GENES`，会接受 `toString`/`__proto__` | 基因表接用户输入时 |
  | 4 | `proto/logic/surface.js` `beginSurface` | `crypto.randomUUID` 在非安全上下文抛错 | 已由回环绑定消除，若改成局域网访问则复活 |
  | 5 | `proto/slices/scene-1.html` 接受 gene 分支 | 静默丢掉进行中的 trial，无提示 | 手感复核时若觉得"偏好生效后推演莫名重置" |
  | 6 | `proto/slices/scene-3.html` | 画布已开时再点「这不够用」会重置滑块参数 | 同上 |
  | 7 | `proto/logic/kit.js` | 7 个 block 共享同一个 `LADDER` 数组引用 | 有人第一次 `push` 进 collapse 时 |
  | 8 | `proto/render/render.js` `renderPage` | `surface` 非空而 `genes` 缺省时 `TypeError` | 新增调用方时 |
  | 9 | `proto/styles.css` | 字体栈比计划约束多两个后备项 | 视觉语言轮次 |

- **为什么现在不做**：都不影响"坍缩手感对不对 / 消散是不是干净"这两个当前唯一要判断的问题。
- **设计已定档**：`docs/superpowers/specs/2026-12-01-interface-design.md`
- **触发条件**：见上表；整体在"原型转成站点内容"之前必须清完。
- **成本**：每条 1–5 行。

---

## TD03 · Block 注册期校验缺事件目录与写入端口

- **欠什么**：设计里最硬的那条约束——「Block 的 `writes` 只能是已注册的 domain event」——今天无法真正验证。`02-tactical-design/domain-events` 现有事件全是过去式事实，没有 Pin / 财务 / 精力 / 时间 / 交互基因 / 沙盒审计；`ports-adapters` 也没有"写 event / 发 command"的端口。原型用的是 `FAKE_EVENTS` 白名单。
- **为什么现在不做**：Doin 明确选 A —— 改 00–04 已定稿章节是独立交付，塞进 UI 讨论会失控。
- **设计已定档**：`docs/superpowers/specs/2026-12-01-interface-design.md` §7.2 关键约束段
- **触发条件**：第一个真实 Block 要接真数据之前，必须先扩写 `domain-events` 与 `ports-adapters`（并同步 zh-hans）。
- **成本**：两个章节的扩写 + 中英同步 + 一个 Command↔Event 映射约定。

---

## TD04 · Anchor 变重与"宣纸"基调的张力

- **欠什么**：Anchor 吸收了 `adhd-first-design` §3.1 的每日日志（今日 Pin / 单一输入框 / 昨日未完成），因此比"极简呼吸的静默空间"重。
- **为什么现在不做**：不吸收就违反 ADHD 铁律的"禁止空白页"；吸收后是否真的变重，只有看见才知道。
- **设计已定档**：同上 §7.2「Anchor 的契约」段
- **触发条件**：视觉语言轮次若 Anchor 占据超过 1/5 屏高，重新讨论是拆回 Surface，还是把 Pin 板压成"一次只露一个"。
- **成本**：一次设计讨论。

---

## TD05 · 意图 session 的 TTL 中间态通道未定义

- **欠什么**：场景二要求同一任务在桌面 → 手机 → 耳机之间连续，所以试算态可以随 session 迁移、有 TTL、不持久化、不进 CID。但**怎么传**（点对点通道？格式？TTL 具体值？）完全没定。
- **为什么现在不做**：原型不连真设备，只验证了"丢失后可重建不报错"这一半。
- **设计已定档**：同上 §7.3「意图 session 的迁移」
- **触发条件**：需要真正的多设备联调时。
- **成本**：一个传输层约定 + 一份中间态 schema。

---

## TD06 · 界面设计尚未站点化

- **欠什么**：设计文档现在躺在 `docs/superpowers/specs/`，不是站点内容。`05-interface/` 章节、`astro.config.mjs` 的 sidebar 分组、zh-hans 翻译都还没做。
- **为什么现在不做**：形态 B 明确把站点化划出本次范围——先验证机制，再决定要不要写进公开站点。
- **设计已定档**：同上 §3 非目标段
- **触发条件**：三个切片的手感经 Doin 确认（`dev-log.md` Entry 03 写完之后）。
- **成本**：与 `05-library` 同量级——中英各若干文件 + 一处 sidebar + 翻译。
