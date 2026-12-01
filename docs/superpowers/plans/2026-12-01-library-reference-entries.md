# Library 外部参考文献词条 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在 Starlight 站点新增 `05-library/` 分区，收录对外部理论/工具/协议/框架/平台的引用词条（中英各一份），并在 sidebar 建立入口。

**Architecture:** 扁平目录，一个外部对象一篇词条，文件名 = kebab-case slug。每篇词条固定 6 段骨架（是什么 / 原始出处 / 我们取了哪一部分 / 我们改造或偏离了什么 / 在 Project IV 的落点 / 没采用的部分）。索引页 `05-library/index.md` 一张表列出全部条目与状态，未写实条目的待补清单也放这里。

**Tech Stack:** Astro 6 + Starlight 0.39（`src/content/docs/` Markdown + `astro.config.mjs` 手工 sidebar），bun。

**Spec:** `docs/superpowers/specs/2026-12-01-library-reference-entries-design.md`

## Global Constraints

- `defaultLocale: 'root'` —— 英文正文在 `src/content/docs/05-library/`，中文在 `src/content/docs/zh-hans/05-library/`。两条内容树路径必须一一对应。
- 每篇 frontmatter 只需 `title` + `description`，无自定义字段。
- 文件名 kebab-case，中文版文件名与英文版**完全一致**。
- sidebar 必须手工加进 `astro.config.mjs`，加文件不会自动出现。
- 术语保留英文原文（PARA、CRDT、Wasm、Aggregate、Explicit/Implicit 之类不译）。
- 中文版是按中文重写的等价内容，不是逐句直译。
- 质量门禁 = `bun run build` 成功（无 test/lint）。
- 词条不得变成转述原文的百科词条：第 3、4 段（"我们取了哪一部分"、"我们改造或偏离了什么"）是必填的主体。
- 一手链接只引作者/规范/官网，不引二手博客。

## 引用量决定的写作顺序

grep 英文正文命中数（`src/content/docs`，排除其它 locale）：CID 102 · IPFS 44 · Wasm/WebAssembly 87 · ADHD 32 · IPNS 31 · Rust 25 · PARA 17 · IndexedDB 8 · Ed25519 9 · OAuth 2 · PDCA 2 · Ports/hexagonal 3 · DDD 1 · BYOK 4 · CRDT 4。

首批 8 条按此降序：`ipfs` → `webassembly` → `adhd-working-memory` → `rust` → `para-method` → `ports-and-adapters` → `pdca` → `domain-driven-design`。

## Review Focus

- 词条写着写着变成维基摘要，第 3/4 段空泛 → 每条必须点出至少一个**具体**的被取用子概念和一个**具体**的偏离。
- 中文版被机械直译，读起来像翻译腔 → 术语保留英文、句式按中文重写。
- 一手链接给错（作者记错、年份记错、链接指向二手解读）→ 一条词条只放一条最权威链接；不确定的作者/年份宁可不写，不许编。
- 词条与正文口径冲突（我们正文里已经偏离原文，词条却照抄原文）→ 落点段落必须链到正文页并与之对齐。
- 索引页与目录实际内容不同步 → 每次新增词条，同一 task 内改索引表状态。
- sidebar 加了 link 但没有对应文件 → `bun run build` 会失败，这是本 plan 唯一的红灯信号。

---

### Task 1: 分区骨架 + 索引页 + sidebar

**Files:**
- Create: `src/content/docs/05-library/index.md`
- Create: `src/content/docs/zh-hans/05-library/index.md`
- Modify: `astro.config.mjs`（在 `Reference` 分组之后加 `Library` 分组）

**Interfaces:**
- Produces: 路由 `/05-library/`，sidebar 分组 label `Library`，其余 8 个 task 向其索引表追加行。

- [ ] **Step 1: 写英文索引页 `src/content/docs/05-library/index.md`**

frontmatter: `title: Library`、`description: 一句说明这是外部理论/工具/协议/框架/平台的引用词条库`。正文包含：一句"这个词条库收录什么、不收什么"（收外部对象，不收我们的自有术语与 ADR），一张表（`Entry` / `Kind` / `Status`，8 行首批 + 待补行，Status 先全写 `Pending`），以及"待补：Ed25519、AES-GCM、IndexedDB、CRDT、Hermes Agent、BYOK、《道德经》"一行。

- [ ] **Step 2: 写中文索引页 `src/content/docs/zh-hans/05-library/index.md`**

同结构中文重写，`title: 参考文献库`，文件名与英文一致。

- [ ] **Step 3: `astro.config.mjs` 加 sidebar 分组**

在 `Reference` 分组之后插入，先只放索引页链接，后续 task 追加条目：
```js
{
  label: 'Library',
  items: [
    { label: 'Index', link: '/05-library/' },
  ],
},
```

- [ ] **Step 4: 验证**

Run: `bun run build`
Expected: 成功，无 "could not find" 路由错误。

- [ ] **Step 5: 提交**

```bash
git add src/content/docs/05-library/index.md src/content/docs/zh-hans/05-library/index.md astro.config.mjs
git commit -m "docs(library): add library section skeleton and index"
```

---

### Task 2: `ipfs`（IPFS / CID / IPNS）

**Files:**
- Create: `src/content/docs/05-library/ipfs.md`
- Create: `src/content/docs/zh-hans/05-library/ipfs.md`
- Modify: `src/content/docs/05-library/index.md`、`src/content/docs/zh-hans/05-library/index.md`（状态改 `Done`）
- Modify: `astro.config.mjs`

**Interfaces:**
- Consumes: Task 1 的索引表与 sidebar 分组。
- Produces: slug `ipfs`，供其它词条与正文互相引用。

- [ ] **Step 1: 读正文出处** `src/content/docs/03-adr/002-dual-cid-evolution.md`、`01-strategic-design/core-domain/yuan-core.md`、`00-naming/glossary.md`（Meta-Manifest / Logical CID / State CID），确认我们取用的是"内容寻址 + 可变指针"这一层，而不是分布式存储这一层。
- [ ] **Step 2: 写 `src/content/docs/05-library/ipfs.md`** —— 6 段骨架，第 2 段一手链接引 IPFS 规范/官网与 `ipfs://` CID 规范，第 3 段点名 CID/IPNS/Meta-Manifest 三件，第 4 段写清我们**没有**用 IPFS 做状态层（状态走 IndexedDB / 本地加密），第 5 段链 `/03-adr/002-dual-cid-evolution/`、`/01-strategic-design/core-domain/yuan-core/`。
- [ ] **Step 3: 写中文版 `src/content/docs/zh-hans/05-library/ipfs.md`**，同名同结构。
- [ ] **Step 4: 更新两张索引表状态为 `Done`，sidebar 加 `{ label: 'IPFS & Content Addressing', link: '/05-library/ipfs/' }`。**
- [ ] **Step 5: 验证** Run: `bun run build` → Expected: 成功。
- [ ] **Step 6: 提交** `git commit -m "docs(library): add ipfs entry"`

---

### Task 3: `webassembly`

**Files:**
- Create: `src/content/docs/05-library/webassembly.md`
- Create: `src/content/docs/zh-hans/05-library/webassembly.md`
- Modify: 两个索引页、`astro.config.mjs`

**Interfaces:**
- Consumes: Task 1 骨架。
- Produces: slug `webassembly`。

- [ ] **Step 1: 读** `03-adr/001-choose-rust-wasm.md`、`01-strategic-design/core-domain/yuan-core.md`，确认取用面（沙箱、可移植、宿主无关）与未取用面（WASI 组件模型、多语言）。
- [ ] **Step 2: 写 `webassembly.md`** —— 6 段骨架，一手链接引 W3C WebAssembly 规范 + wasmtime/浏览器实现不作一手来源。
- [ ] **Step 3: 写中文版。**
- [ ] **Step 4: 索引状态改 `Done`；sidebar 加 `{ label: 'WebAssembly', link: '/05-library/webassembly/' }`。**
- [ ] **Step 5: 验证** Run: `bun run build` → Expected: 成功。
- [ ] **Step 6: 提交** `git commit -m "docs(library): add webassembly entry"`

---

### Task 4: `adhd-working-memory`

**Files:**
- Create: `src/content/docs/05-library/adhd-working-memory.md`
- Create: `src/content/docs/zh-hans/05-library/adhd-working-memory.md`
- Modify: 两个索引页、`astro.config.mjs`

**Interfaces:**
- Consumes: Task 1 骨架。
- Produces: slug `adhd-working-memory`。

- [ ] **Step 1: 读** `04-embodied/adhd-first-design.md`、`01-strategic-design/core-domain/second-brain/para-model.md`（Pin ≤ 3、"基于注意力负荷研究"一句），找出正文实际依赖的具体主张（工作记忆容量约 3–4 个 chunk）。
- [ ] **Step 2: 写 `adhd-working-memory.md`** —— 第 2 段一手链接引 Cowan (2001) 工作记忆容量综述或 DSM-5 诊断标准；**不写我们没核实过的数字**，正文里"最优 3"要说清是我们采纳的取舍而非文献结论。
- [ ] **Step 3: 写中文版。**
- [ ] **Step 4: 索引状态改 `Done`；sidebar 加 `{ label: 'ADHD & Working Memory', link: '/05-library/adhd-working-memory/' }`。**
- [ ] **Step 5: 验证** Run: `bun run build` → Expected: 成功。
- [ ] **Step 6: 提交** `git commit -m "docs(library): add adhd working memory entry"`

---

### Task 5: `rust`

**Files:**
- Create: `src/content/docs/05-library/rust.md`
- Create: `src/content/docs/zh-hans/05-library/rust.md`
- Modify: 两个索引页、`astro.config.mjs`

**Interfaces:**
- Consumes: Task 1 骨架。
- Produces: slug `rust`。

- [ ] **Step 1: 读** `03-adr/001-choose-rust-wasm.md`，确认选型理由（内存安全、wasm32 目标、零运行时）与代价（工具链体量、学习曲线）。
- [ ] **Step 2: 写 `rust.md`** —— 一手链接引 rust-lang.org 与 Rust Book。
- [ ] **Step 3: 写中文版。**
- [ ] **Step 4: 索引状态改 `Done`；sidebar 加 `{ label: 'Rust', link: '/05-library/rust/' }`。**
- [ ] **Step 5: 验证** Run: `bun run build` → Expected: 成功。
- [ ] **Step 6: 提交** `git commit -m "docs(library): add rust entry"`

---

### Task 6: `para-method`

**Files:**
- Create: `src/content/docs/05-library/para-method.md`
- Create: `src/content/docs/zh-hans/05-library/para-method.md`
- Modify: 两个索引页、`astro.config.mjs`

**Interfaces:**
- Consumes: Task 1 骨架。
- Produces: slug `para-method`。

- [ ] **Step 1: 读** `01-strategic-design/core-domain/second-brain/para-model.md` 全文，特别是 §3.5 Principle Vault —— 这是我们**加进去的**、PARA 原文没有的第五块，第 4 段必须点明。
- [ ] **Step 2: 写 `para-method.md`** —— 一手链接引 Tiago Forte《Building a Second Brain》(2022) 与 fortelabs.com 的 PARA 原始定义（注意：PARA ≠ Zettelkasten，不要混）。
- [ ] **Step 3: 写中文版。**
- [ ] **Step 4: 索引状态改 `Done`；sidebar 加 `{ label: 'PARA Method', link: '/05-library/para-method/' }`。**
- [ ] **Step 5: 验证** Run: `bun run build` → Expected: 成功。
- [ ] **Step 6: 提交** `git commit -m "docs(library): add para method entry"`

---

### Task 7: `ports-and-adapters`

**Files:**
- Create: `src/content/docs/05-library/ports-and-adapters.md`
- Create: `src/content/docs/zh-hans/05-library/ports-and-adapters.md`
- Modify: 两个索引页、`astro.config.mjs`

**Interfaces:**
- Consumes: Task 1 骨架。
- Produces: slug `ports-and-adapters`。

- [ ] **Step 1: 读** `02-tactical-design/ports-adapters.md`，确认我们用的端口/适配器划分与 Cockburn 原文的出入。
- [ ] **Step 2: 写 `ports-and-adapters.md`** —— 一手链接引 Alistair Cockburn 的 Hexagonal Architecture 原文页。
- [ ] **Step 3: 写中文版。**
- [ ] **Step 4: 索引状态改 `Done`；sidebar 加 `{ label: 'Ports & Adapters', link: '/05-library/ports-and-adapters/' }`。**
- [ ] **Step 5: 验证** Run: `bun run build` → Expected: 成功。
- [ ] **Step 6: 提交** `git commit -m "docs(library): add ports and adapters entry"`

---

### Task 8: `pdca`

**Files:**
- Create: `src/content/docs/05-library/pdca.md`
- Create: `src/content/docs/zh-hans/05-library/pdca.md`
- Modify: 两个索引页、`astro.config.mjs`

**Interfaces:**
- Consumes: Task 1 骨架。
- Produces: slug `pdca`。

- [ ] **Step 1: 读** `01-strategic-design/core-domain/second-brain/para-model.md` §3.1 与 §2 的四阶段循环，确认我们把 PDCA 的 "Check" 用作知识提取触发点。
- [ ] **Step 2: 写 `pdca.md`** —— 一手链接引 Deming（Shewhart 循环 → PDCA）的规范表述；不把 PDCA 误挂在 Deming Cycle 之外的作者名下。
- [ ] **Step 3: 写中文版。**
- [ ] **Step 4: 索引状态改 `Done`；sidebar 加 `{ label: 'PDCA Cycle', link: '/05-library/pdca/' }`。**
- [ ] **Step 5: 验证** Run: `bun run build` → Expected: 成功。
- [ ] **Step 6: 提交** `git commit -m "docs(library): add pdca entry"`

---

### Task 9: `domain-driven-design`

**Files:**
- Create: `src/content/docs/05-library/domain-driven-design.md`
- Create: `src/content/docs/zh-hans/05-library/domain-driven-design.md`
- Modify: 两个索引页、`astro.config.mjs`

**Interfaces:**
- Consumes: Task 1 骨架。
- Produces: slug `domain-driven-design`（后续 `aggregate`、`bounded-context` 等子条目若要拆，从这里链出）。

- [ ] **Step 1: 读** `01-strategic-design/domain-vision.md`、`01-strategic-design/context-map.md`、`02-tactical-design/aggregates/yuan-aggregate.md`，确认我们的 core/supporting/generic 划分与 Evans 原文的对应关系（以及我们把 "Supporting" 用作 Vox/Harness 这类非差异化但必需的域，这是常见但非原文唯一的读法）。
- [ ] **Step 2: 写 `domain-driven-design.md`** —— 一手链接引 Eric Evans《Domain-Driven Design》(2003)；只在此一条里铺开战略/战术两层，不复制各 aggregate 页的内容。
- [ ] **Step 3: 写中文版。**
- [ ] **Step 4: 索引状态改 `Done`；sidebar 加 `{ label: 'Domain-Driven Design', link: '/05-library/domain-driven-design/' }`。**
- [ ] **Step 5: 验证** Run: `bun run build` → Expected: 成功。
- [ ] **Step 6: 提交** `git commit -m "docs(library): add domain-driven design entry"`

---

## Self-Review

**Spec coverage:** 索引页 + 8 条词条 + 中英双份 + sidebar → Task 1 覆盖索引与 sidebar，Task 2–9 各覆盖一条，顺序按引用量降序（用户在确认设计时指定）。第二批候选（Ed25519、AES-GCM、IndexedDB、CRDT、Hermes Agent、BYOK、《道德经》）按设计只进索引页待补表，未排 task，符合 spec。

**Step scan:** 每个 Step 一个动作一个可验证结果；词条正文的具体文字留给执行者（骨架与必填段落已定），计划不代写正文。

**Type consistency:** slug 与 sidebar link 路径、索引表行、文件名三处一一对应，全为 kebab-case。

**Review Focus:** 已在上面列出 6 条，分别由 Global Constraints（第 1、3 条）、Task 2–9 的 Step 2（第 1、3 条）、Step 1 读正文出处（第 4 条）、Step 4（第 5 条）、Step 5 build（第 6 条）覆盖。

**Proportion:** 计划约 200 行，spec 约 90 行；正文内容不代写，只锁接口与顺序。
