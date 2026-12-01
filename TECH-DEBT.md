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
