# Library（外部参考文献词条）短设计

日期：2026-12-01 · 状态：待确认

## 意图与为什么
Project IV 的正文里大量引用了外部世界的理论/工具/协议/框架/平台（PARA、PDCA、DDD、Rust、Wasm、IPFS/CID、ADHD 工作记忆…），但这些引用散落在各篇正文中，没有一处能回答"这个东西本身是什么、我们取了哪一块、我们偏离了哪里"。Library 分区就是这个词典：一个条目一篇文件。

## 目标
- 每条外部引用都能链到一篇独立词条。
- 词条回答三个问题：它原本是什么 / 我们取了哪一部分 / 我们改造或偏离了什么。

## 非目标
- 不是我们的自有术语表（那是 `00-naming/glossary.md`）。
- 不是决策记录（那是 `03-adr/`）。
- 不写综述或教程，不复述原文。

## 反目标
- 词条变成"维基百科抄写"，没有"我们怎么用"这一层 → 失败。
- 目录建了但只有空模板 → 失败。

## 约束
- `defaultLocale: 'root'`（英文内容在根下），`zh-hans` 全量翻译：每条词条两份文件。
- sidebar 手工维护：新增文件必须同步 `astro.config.mjs`。
- 质量门禁只有 `bun run build`。
- 目录名用 `05-library/`（避开 sidebar 已有的 `Reference` 分组，避免同名混淆）。

## 方案取舍
- 语言：**A（英文 root + zh-hans 各一份）**，用户已选。B/C 省一半工作量但破坏 locale 约定或对英文访客不可见，已排除。
- 结构：**扁平目录 + 单层 sidebar 分组**，不按"理论/工具/协议"再分文件夹——首批 8 条，分了反而不如一个 A–Z 列表好找。分类信息写在索引页的表格里。
- 文件命名：kebab-case slug，即被引用对象的通用名（`para-method.md`、`webassembly.md`），不编号、不按类型前缀。

## 词条骨架（6 段，短则几句，长则一段）
1. **是什么** —— 一句话定义 + 谁提出的/谁维护的
2. **原始出处** —— 作者、年份、一手链接（书/论文/规范/官网）
3. **我们取了哪一部分** —— 明确到具体的子概念
4. **我们改造或偏离了什么** —— 与原文的差异
5. **在 Project IV 的落点** —— 链到相关正文页
6. **没采用的部分** —— 看过但没要的

## 首批交付（8 条 + 索引）
| slug | 对象 | 正文引用量(grep) |
|:---|:---|:---|
| `para-method` | PARA / Second Brain（Tiago Forte） | PARA 17 |
| `pdca` | PDCA 循环 | 2 |
| `domain-driven-design` | DDD（Eric Evans） | DDD 1 · Aggregate/Context 多处 |
| `ports-and-adapters` | 六边形架构（Cockburn） | hexagonal 3 |
| `rust` | Rust | 25 |
| `webassembly` | WebAssembly | 87 |
| `ipfs` | IPFS / CID / IPNS（含内容寻址） | IPFS 44 · CID 102 · IPNS 31 |
| `adhd-working-memory` | ADHD 与工作记忆上限 | ADHD 32 |

第二批候选（写进索引页的"待补"表，不阻塞首批）：Ed25519、AES-GCM、IndexedDB、CRDT、Hermes Agent、BYOK、《道德经》。

索引页：`05-library/index.md`（"Library Index"），一张表列出全部条目 + 状态（已有/待补），带一句"这个词条库收录什么、不收什么"。

## 交付物清单
- `src/content/docs/05-library/` 9 个英文文件
- `src/content/docs/zh-hans/05-library/` 9 个中文文件
- `astro.config.mjs` 加一个 `Library` sidebar 分组

## 留给实现者的
中文版不是逐句直译，术语保留英文原文（PARA、CRDT、Wasm）。
