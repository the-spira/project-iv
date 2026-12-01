# UI 讨论 · Session 交接笔记

> 临时文档。下一次 session 接手 UI 讨论时先读这一份。
> 写于 `design/ui-interface` 分支初始提交之后。

---

## 1. 这条分支要做什么

Doin 要求新开分支 + worktree，讨论 **Project IV 的界面（UI）设计**。需求原文要点：

**基调（Vibe）**
- 液态与瞬时：界面不是固定建筑，是随意图凝聚的水银；因需而生，用完即散。
- 隐形而全知：平时是极简静默空间（宣纸 / 暗夜）；意图触发时瞬间调动沉淀的记忆与能力。
- 主权与安全：界面是"灵魂"在当前屏幕上的临时投影；换设备也带着同一套视觉秩序与交互直觉；数据与权限锁在用户手里。
- 理性秩序 + 有机生命力：底层如精密机械（结构化、高密度、零冗余），形态切换如细胞分裂（无感过渡、情境自适应）。

**核心意图**
1. 消灭"应用边界"与"菜单迷宫" —— 用户只表达原始意图，系统跨模块即时拼装唯一契合当下的操作台。
2. 灵魂与肉身彻底解耦 —— 同一内核与记忆，面对桌面 / 手机 / 语音 / 空间计算设备，自动重塑形态（化身），不为每个终端重复造轮子。
3. 从"人适应工具"逆转为"工具长成人的样子" —— 交互记忆与审美演化：每次微调、拒绝、偏好都沉淀为交互基因。

**四个场景切片**
1. 多维信息"瞬时炼金术"：模糊意图 → 财务 / 时间 / 精力三模块数据流熔合进一个临时联合驾驶舱 → 推演确认 → 界面消散、状态静默归档。
2. 跨载体"无缝附身"：4K 桌面多栏对比矩阵 → 地铁手机单向拇指卡片流 → 耳机语音 + 呼吸灯，全程无"同步加载中"。
3. 复杂推演"沙盒造物"：隔离画布中现场生成带实时物理反馈的微型模拟器，用完销毁，不留常驻资源。
4. 随时间进化的"直觉默契"：数月偏好沉淀后，全新领域任务的第一帧就剔除废话、给高密度表格、主按钮在右下角。

---

## 2. 工作区现状

| 项 | 值 |
|:---|:---|
| 仓库根 | `/Users/weili/Projects/ProjectIV/docs`（Starlight 文档站，注意：`ProjectIV/` 本身不是仓库） |
| 本 worktree | `/Users/weili/Projects/ProjectIV/ui` |
| 分支 | `design/ui-interface`（从 `main` @ `6195324` 拉出） |
| 依赖 | 已在 worktree 内 `bun install`，可直接 `bun run build` |
| 质量门禁 | 无 test / lint；唯一门禁是 `bun run build` 通过 |
| 包管理器 | `bun`（不是 npm/pnpm/yarn） |

⚠️ `docs/`（main 工作区）有 **12 个已暂存的未提交改动**（avatar-grid / yuan-core / vox-consensus / memory-aggregate / domain-events / ports-adapters 等 + 对应 zh-hans），**没有带进本 worktree**。若后续要基于那些改动讨论，先确认。

---

## 3. 已做的勘察（不要重复读）

- 仓库是**纯文档站**，没有任何应用/前端产品代码，`src/` 只有 `content/docs` 与 `assets`。
- 既有章节：`00-naming` / `01-strategic-design` / `02-tactical-design` / `03-adr` / `04-embodied`。**没有任何界面/交互层文档** —— 这是空白区，也是本次要填的。
- Sidebar 在 [`astro.config.mjs`](astro.config.mjs) **手动维护**，新增 .md 必须同步改 sidebar。
- `defaultLocale: 'root'`：英文在 `src/content/docs/` 根下，中文在 `zh-hans/`。7 个 locale，但只有 zh-hans 有完整覆盖。
- 与本主题直接相关的既有文档：
  - `04-embodied/adhd-first-design.md` —— ADHD 铁律（短反馈闭环、视觉锚点、低决策负载、容错、节奏提示）；**已含大量具体交互规格**（今日 Pin 板、禁用空白页、任务拆解、注意力干预）。UI 设计若与之冲突，以它为准。
  - `01-strategic-design/core-domain/avatar-grid.md` —— Avatar 是可替换容器（"烛台"），Tiny/Main/Server × Edge/Side/Cloud 3×3 矩阵、降级路径、唤醒时限（Tiny <3s / Main <1s）、首载大小（Tiny <2MB / Main <10MB）。场景二的多端切换必须落在这张矩阵里。
  - `02-tactical-design/domain-events.md` + `ports-adapters.md` —— 存在链的原始材料是 domain event；状态靠 CID 快照重建。
  - `03-adr/007-defer-custom-yuan-os.md` —— 暂缓自研 OS，先托管在既有发行版（Nix flake / OCI）。
  - `04-embodied/yuan-os-philosophy.md` —— 五行不可违原则（可观测性、默认拒绝、声明式状态、硬件级主权身份、可中断可恢复）。

---

## 4. 我发现的四处张力（待 Doin 判断，不要当成结论）

1. **生成式 UI × 状态可重建性**
   场景一/三的临时界面若直接改状态、绕过 `domain-events` 目录，存在链就断了（Yuan 的状态演化靠 CID 快照重建）。推论：临时驾驶舱上的每个控件必须绑定到**已注册的 command / event**，UI 可以现场生成，语义不能现场发明。

2. **"无缝附身" × 分级降级矩阵**
   `avatar-grid` 已定：Tiny 跑不了完整 Vox 议会与完整感知系统。场景二的"退居幕后只留呼吸灯"其实落在 Tiny 层。但"无同步加载中"与 Tiny 首载 <2MB 有张力——多栏矩阵坍缩成卡片流不是缩放，是一次重新生成，成本可能超预算。

3. **审美演化 / 交互基因 × 主权可审计**
   偏好沉淀在哪个聚合？若是模型隐式学习，就与"一切数据牢牢锁在掌控"矛盾。可能需要一个**显式的、可查看可删除**的界面基因存储（Memory 聚合的扩展 or 新聚合）——这也是场景四唯一能落地的形态。

4. **沙盒造物 × 默认拒绝**
   场景三"现场捏出可执行微型模拟器"是整份需求里安全面最大的一条：UI 层要能生成可执行代码。需要与 Harness Layer 的硬约束、默认拒绝网络/设备权限对齐，否则违反 `yuan-os-philosophy` 的 2.2。

---

## 5. 现在到哪一步了（2026-12-01 更新）

设计文档、实施计划、三个原型切片**都已完成并提交**（见 `dev-log.md` Entry 02）。

| 文件 | 角色 |
|:---|:---|
| `dev-log.md` | 原始需求（逐字）+ 关键决定时间线 |
| `docs/superpowers/specs/2026-12-01-interface-design.md` | 设计文档（Doin 已批准） |
| `docs/superpowers/plans/2026-12-01-ui-prototype.md` | 8 任务实施计划（已执行完） |
| `proto/` | 三个可点击切片 |

**跑起来看**：

```bash
bun proto/serve.js        # → http://127.0.0.1:4321
bun test proto            # 25 passed
```

**下一个 session 该做什么**：等 Doin 看完三个切片，把**手感结论**写进 `dev-log.md` 的 Entry 03。手感确认后才进第二轮（视觉语言）。在那之前不要动视觉。

**已知未修的小问题**：见 `dev-log.md` Entry 02 的「技术债」段，以及设计文档里的三处 `// tech-debt` 内联标注。

**注意**：本分支上还有一份别人（DOC-1 session）提交的 `05-library` 设计与 `TECH-DEBT.md`（commit `5bae6b3`），与界面工作无关，不要动它。
