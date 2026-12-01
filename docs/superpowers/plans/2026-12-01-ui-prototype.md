# UI 原型（proto）实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 用三个可点击的静态切片，把"液态操作台"的核心机制跑通到能看见、能感受坍缩成本的程度。

**Architecture:** 纯逻辑与渲染分离。`proto/logic/` 是零依赖的纯函数（积木库、基因预过滤、坍缩求解、沙盒闸门），用 `bun test` 钉死；`proto/render/` 把 Surface 渲染成 HTML 字符串，同样可测；三个 `slices/*.html` 只负责把两者接起来。没有任何框架、没有 DOM 测试库。

**Tech Stack:** Bun（`bun test` / `bun proto/serve.ts`）、原生 ESM、原生 CSS。

**Spec:** `docs/superpowers/specs/2026-12-01-interface-design.md`

## Global Constraints

- **零第三方依赖**：`package.json`、`bun.lock`、`astro.config.mjs`、`src/` 一律不改动。
- **全部新文件在 `proto/` 下**，不进入 Starlight 站点，不改 sidebar。
- **灰阶 + 系统字体**：只用 `#000`–`#fff` 及其中间值，字体用 `-apple-system, system-ui`。不引入字体库、图标库。
- **界面文案使用简体中文**。
- **任何 Block 的 `writes` 必须是 `kit.js` 中 `FAKE_EVENTS` 里的已注册 id**；原型不得自造写出口。
- **Surface 打开不弹模态；Anchor 永不为空**。
- **试算不写 event**，UI 上必须有可见的"试算"标记；只有「确认」才产生一次提交。
- 运行环境固定 Bun：测试 `bun test proto`，预览 `bun proto/serve.ts`。

## Review Focus

原型最容易在以下五处露出破绽。每一条都在拥有对应代码的任务里配了测试：

1. **意图匹配不到任何积木** → 应生成一个"缺口 Surface"（说明缺什么 +「这不够用」），不是空白页（`adhd-first-design` 禁止空白页）。→ Task 2
2. **在 Tiny 档请求沙盒** → 应被拒绝并给一行"回桌面继续"，Surface 不崩。→ Task 4
3. **Gene 里有未知键或值为空** → 应忽略该键、其余照常生效，且不改写用户数据。→ Task 2
4. **同一意图重复提交** → 应替换当前 Surface，不叠加第二个。→ Task 3
5. **试算中途 TTL 中间态丢失**（模拟切设备）→ Surface 应按意图重新生成，推演回起点，不报错。→ Task 3

---

### Task 1: 积木库与形态档（数据 + 注册期校验）

**Files:**
- Create: `proto/logic/kit.js`
- Test: `proto/logic/kit.test.js`

**Interfaces:**
- Produces:
  - `FAKE_EVENTS: string[]` — 原型承认的写出口白名单
  - `BLOCKS: Array<{id, reads: string[], writes: string[], weight: number, collapse: string[], anchor?: boolean}>`
  - `FORM_PROFILES: {desktop, phone, voice}`，每个形如 `{tier, input, maxBlocks, presentation}`
  - `DEFAULT_GENES: Record<string, string>`

- [ ] **Step 1: Write the failing test**

```js
import { test, expect } from 'bun:test';
import { BLOCKS, FAKE_EVENTS, FORM_PROFILES, DEFAULT_GENES } from './kit.js';

test('every block writes only registered events', () => {
  for (const b of BLOCKS) {
    for (const w of b.writes) expect(FAKE_EVENTS).toContain(w);
  }
});

test('every block declares a full collapse ladder', () => {
  const ladder = ['matrix', 'stack', 'line', 'voice', 'light'];
  for (const b of BLOCKS) expect(b.collapse).toEqual(ladder);
});

test('form profiles cover desktop, phone and voice', () => {
  expect(Object.keys(FORM_PROFILES)).toEqual(['desktop', 'phone', 'voice']);
  expect(FORM_PROFILES.phone.tier).toBe('Tiny');
  expect(FORM_PROFILES.voice.presentation).toBe('voice-only');
});

test('default genes only use known keys', () => {
  for (const k of Object.keys(DEFAULT_GENES)) {
    expect(['density', 'primary_action', 'suppress_prose', 'block_trust']).toContain(k);
  }
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `bun test proto/logic/kit.test.js`
Expected: FAIL，`Cannot find module './kit.js'`

- [ ] **Step 3: Implement `proto/logic/kit.js`**

种子内容（`BLOCKS` 至少这 7 个，顺序即默认权重序）：

```js
export const FAKE_EVENTS = ['ExpenseRecorded','PlanCommitted','EnergyBudgetSet','PinCompleted','GapReported','GeneUpdated','SandboxRunArchived'];
export const BLOCKS = [
  { id:'finance.stream', reads:['finance.snapshot'], writes:['ExpenseRecorded'], weight:3, tags:['scene-1'] },
  { id:'time.timeline',  reads:['calendar.window'],  writes:['PlanCommitted'],  weight:3 },
  { id:'energy.slider',  reads:['energy.today'],     writes:['EnergyBudgetSet'],weight:2 },
  { id:'compare.matrix', reads:['finance.snapshot','calendar.window'], writes:['PlanCommitted'], weight:3 },
  { id:'prose.explain',  reads:[], writes:[], weight:1, tags:['prose'] },
  { id:'pin.board',      reads:['pins.today'], writes:['PinCompleted'], weight:3, anchor:true },
  { id:'status.breath',  reads:['system.state'], writes:[], weight:1, anchor:true },
];
```

每个 block 的 `collapse` 统一为 `['matrix','stack','line','voice','light']`（Step 1 的测试会钉住这一点）。

`FORM_PROFILES` 三个常量：`desktop`（tier `Main`, input `pointer`, maxBlocks 7, presentation `surface`）、`phone`（`Tiny`, `thumb`, 4, `strip`）、`voice`（`Tiny`, `voice`, 1, `voice-only`）。

`DEFAULT_GENES = { density: 'medium', primary_action: 'bottom', suppress_prose: 'false' }`。

- [ ] **Step 4: Run test to verify it passes**

Run: `bun test proto/logic/kit.test.js`
Expected: PASS，4 passed

- [ ] **Step 5: Commit**

```bash
git add proto/logic/kit.js proto/logic/kit.test.js
git commit -m "feat(proto): add block kit and form profiles"
```

---

### Task 2: 基因预过滤与意图选取

**Files:**
- Create: `proto/logic/surface.js`
- Test: `proto/logic/surface.test.js`

**Interfaces:**
- Consumes: `BLOCKS`, `DEFAULT_GENES`, `FORM_PROFILES` from Task 1
- Produces:
  - `prefilter(blocks, genes) -> blocks` — 纯函数，不修改入参
  - `selectBlocks(intent, blocks) -> {selected: Block[], gap: null | {reason: string}}`
  - `beginSurface({intent, genes, profile, blocks}) -> Surface`，`Surface = {id, intent, profile, blocks: [], gap: null|{reason}, trial: null|object}`
  - `recordGene(genes, {key, value, origin}) -> {genes, origin}` — 纯函数；白名单外的 key 拒绝写入

- [ ] **Step 1: Write the failing test**

```js
import { test, expect } from 'bun:test';
import { BLOCKS, DEFAULT_GENES, FORM_PROFILES } from './kit.js';
import { prefilter, selectBlocks, beginSurface } from './surface.js';

test('suppress_prose removes prose blocks on the first frame', () => {
  const out = prefilter(BLOCKS, { ...DEFAULT_GENES, suppress_prose: 'true' });
  expect(out.map(b => b.id)).not.toContain('prose.explain');
});

test('unknown gene keys are ignored and input is not mutated', () => {
  const genes = { ...DEFAULT_GENES, nonsense: 'x' };
  const snapshot = JSON.stringify(genes);
  const out = prefilter(BLOCKS, genes);
  expect(out.length).toBe(BLOCKS.length);
  expect(JSON.stringify(genes)).toBe(snapshot);
});

test('empty gene value falls back to default without touching user data', () => {
  const out = prefilter(BLOCKS, { ...DEFAULT_GENES, density: '' });
  expect(out.length).toBe(BLOCKS.length);
});

test('intent that matches no block yields a gap, never an empty surface', () => {
  const { selected, gap } = selectBlocks('帮我把客厅的灯调暗', BLOCKS);
  expect(selected.length).toBe(0);
  expect(gap.reason).toContain('积木库');
  const s = beginSurface({ intent: '帮我把客厅的灯调暗', genes: DEFAULT_GENES, profile: FORM_PROFILES.desktop, blocks: BLOCKS });
  expect(s.gap).not.toBeNull();
});

test('scene-1 intent selects finance, time and energy blocks', () => {
  const { selected } = selectBlocks('这个月想多存点钱，但不想熬垮', BLOCKS);
  const ids = selected.map(b => b.id);
  expect(ids).toContain('finance.stream');
  expect(ids).toContain('time.timeline');
  expect(ids).toContain('energy.slider');
});

test('recording a gene keeps its origin and rejects unknown keys', () => {
  const r = recordGene(DEFAULT_GENES, { key: 'suppress_prose', value: 'true', origin: 'dismissed-explain-block' });
  expect(r.genes.suppress_prose).toBe('true');
  expect(r.origin.suppress_prose).toBe('dismissed-explain-block');
  const bad = recordGene(DEFAULT_GENES, { key: 'nonsense', value: 'x', origin: 'x' });
  expect(bad.genes).toEqual(DEFAULT_GENES);
  expect(bad.origin).toEqual({});
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `bun test proto/logic/surface.test.js`
Expected: FAIL，`Cannot find module './surface.js'`

- [ ] **Step 3: Implement `prefilter` / `selectBlocks` / `beginSurface`**

- `prefilter`：按 `genes.suppress_prose === 'true'` 剔除 `tags.includes('prose')` 的 block；未知键与空值直接跳过；**返回新数组，不修改原对象**。
- `selectBlocks`：关键字表映射到 block id（`存钱|财务|预算 → finance.stream + compare.matrix`，`时间|安排 → time.timeline`，`熬|累|精力 → energy.slider`）。命中为空时 `gap = {reason: '当前积木库里没有能接住这个意图的积木'}`。
- `beginSurface`：先 `prefilter` 再 `selectBlocks`，组装成 Surface，`trial: null`。
- `recordGene`：白名单外的 key 直接返回原表（不产生 origin 条目）；写入不修改入参。白名单与 Task 1 的 `DEFAULT_GENES` 键集一致。

- [ ] **Step 4: Run test to verify it passes**

Run: `bun test proto/logic/surface.test.js`
Expected: PASS，6 passed

- [ ] **Step 5: Commit**

```bash
git add proto/logic/surface.js proto/logic/surface.test.js
git commit -m "feat(proto): add gene prefilter and intent selection"
```

---

### Task 3: 坍缩求解与试算生命周期

**Files:**
- Modify: `proto/logic/surface.js`
- Test: `proto/logic/surface.test.js`

**Interfaces:**
- Consumes: Task 2 的 `beginSurface`
- Produces:
  - `collapse(surface) -> {blocks: Array<{blockId, presentation, slot}>, dropped: string[]}`
  - `startTrial(surface, patch) -> Surface`（返回新 Surface，`trial` 有值，**不产生 event**）
  - `commitTrial(surface) -> {surface: Surface, events: string[]}`（`trial` 清空，`events` 来自 block 的 `writes`）
  - `dropTrial(surface) -> Surface`（模拟 TTL 丢失，回到推演起点，`trial: null`）

- [ ] **Step 1: Write the failing test**

```js
test('desktop collapses every selected block to matrix', () => {
  const s = beginSurface({ intent: '这个月想多存点钱，但不想熬垮', genes: DEFAULT_GENES, profile: FORM_PROFILES.desktop, blocks: BLOCKS });
  const { blocks, dropped } = collapse(s);
  expect(dropped).toEqual([]);
  expect(blocks.every(b => b.presentation === 'matrix')).toBe(true);
});

test('phone collapses to stack and respects maxBlocks', () => {
  const s = beginSurface({ intent: '这个月想多存点钱，但不想熬垮', genes: DEFAULT_GENES, profile: FORM_PROFILES.phone, blocks: BLOCKS });
  const { blocks, dropped } = collapse(s);
  expect(blocks.length).toBeLessThanOrEqual(FORM_PROFILES.phone.maxBlocks);
  expect(blocks.every(b => b.presentation === 'stack')).toBe(true);
  expect(dropped.length).toBeGreaterThan(0);
});

test('voice collapses to a single voice block', () => {
  const s = beginSurface({ intent: '这个月想多存点钱，但不想熬垮', genes: DEFAULT_GENES, profile: FORM_PROFILES.voice, blocks: BLOCKS });
  const { blocks } = collapse(s);
  expect(blocks.length).toBe(1);
  expect(blocks[0].presentation).toBe('voice');
});

test('trial never produces events, commit produces the block writes', () => {
  let s = beginSurface({ intent: '这个月想多存点钱，但不想熬垮', genes: DEFAULT_GENES, profile: FORM_PROFILES.desktop, blocks: BLOCKS });
  s = startTrial(s, { 'energy.slider': { budget: 6 } });
  expect(s.trial['energy.slider'].budget).toBe(6);
  const committed = commitTrial(s);
  expect(committed.surface.trial).toBeNull();
  expect(committed.events).toEqual(expect.arrayContaining(['EnergyBudgetSet']));
});

test('dropping a trial rebuilds from intent without throwing', () => {
  let s = beginSurface({ intent: '这个月想多存点钱，但不想熬垮', genes: DEFAULT_GENES, profile: FORM_PROFILES.desktop, blocks: BLOCKS });
  s = startTrial(s, { 'energy.slider': { budget: 3 } });
  const rebuilt = dropTrial(s);
  expect(rebuilt.trial).toBeNull();
  expect(rebuilt.intent).toBe('这个月想多存点钱，但不想熬垮');
});

test('beginning a second surface replaces the first, never stacks', () => {
  let s = beginSurface({ intent: '这个月想多存点钱，但不想熬垮', genes: DEFAULT_GENES, profile: FORM_PROFILES.desktop, blocks: BLOCKS });
  s = startTrial(s, { 'energy.slider': { budget: 3 } });
  const next = beginSurface({ intent: '这个月想多存点钱，但不想熬垮', genes: DEFAULT_GENES, profile: FORM_PROFILES.desktop, blocks: BLOCKS });
  expect(next.trial).toBeNull();
  expect(next.id).not.toBe(s.id);
});
```

（这 6 个 test 追加到 Task 2 已有的 `surface.test.js` 里；同时把 `collapse, startTrial, commitTrial, dropTrial` 加进文件顶部的 import。）

- [ ] **Step 2: Run test to verify it fails**

Run: `bun test proto/logic/surface.test.js`
Expected: FAIL，`collapse is not a function`

- [ ] **Step 3: Implement**

- `collapse`：按 `profile.presentation` 取阶梯档位（`surface→matrix`、`strip→stack`、`voice-only→voice`）；按 `weight` 降序裁剪到 `profile.maxBlocks`，被裁的进 `dropped`；`slot` 从 0 递增。
- `startTrial` / `commitTrial` / `dropTrial`：三者都返回**新对象**；`commitTrial` 的 `events` 从参与试算的 block 的 `writes` 收集并去重。
- `beginSurface` 每次生成新的 `id`（`crypto.randomUUID()`）。

- [ ] **Step 4: Run test to verify it passes**

Run: `bun test proto/logic/surface.test.js`
Expected: PASS，11 passed

- [ ] **Step 5: Commit**

```bash
git add proto/logic/surface.js proto/logic/surface.test.js
git commit -m "feat(proto): add collapse ladder and trial lifecycle"
```

---

### Task 4: 沙盒闸门

**Files:**
- Create: `proto/logic/sandbox.js`
- Test: `proto/logic/sandbox.test.js`

**Interfaces:**
- Consumes: `FORM_PROFILES` from Task 1
- Produces: `shouldOfferSandbox({intent, profile, history}) -> {allowed: boolean, reason: string}`，`history: string[]` 是同一天内出现过的意图关键字

- [ ] **Step 1: Write the failing test**

```js
import { test, expect } from 'bun:test';
import { FORM_PROFILES } from './kit.js';
import { shouldOfferSandbox, SANDBOX_MIN_REPEAT } from './sandbox.js';

test('tiny never opens a sandbox', () => {
  const r = shouldOfferSandbox({ intent: 'x', profile: FORM_PROFILES.phone, history: ['x','x','x'] });
  expect(r.allowed).toBe(false);
  expect(r.reason).toContain('桌面');
});

test('a one-off curiosity does not open a sandbox', () => {
  const r = shouldOfferSandbox({ intent: 'x', profile: FORM_PROFILES.desktop, history: ['x'] });
  expect(r.allowed).toBe(false);
  expect(r.reason).toContain('第一次');
});

test('the same intent repeated reaches the repeat threshold', () => {
  const history = Array(SANDBOX_MIN_REPEAT).fill('x');
  const r = shouldOfferSandbox({ intent: 'x', profile: FORM_PROFILES.desktop, history });
  expect(r.allowed).toBe(true);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `bun test proto/logic/sandbox.test.js`
Expected: FAIL，`Cannot find module './sandbox.js'`

- [ ] **Step 3: Implement `proto/logic/sandbox.js`**

`export const SANDBOX_MIN_REPEAT = 3;` 三道闸门按顺序判定，先命中先返回：非 Main → `{allowed:false, reason:'这个需要更多屏幕，回桌面继续'}`；重复次数不足 → `{allowed:false, reason:'这类需求第一次见，先用现有积木凑合'}`；否则 `{allowed:true, reason:'可以在隔离画布里现场做一个'}`。

- [ ] **Step 4: Run test to verify it passes**

Run: `bun test proto/logic/sandbox.test.js`
Expected: PASS，3 passed

- [ ] **Step 5: Commit**

```bash
git add proto/logic/sandbox.js proto/logic/sandbox.test.js
git commit -m "feat(proto): add sandbox entry gates"
```

---

### Task 5: 渲染器

**Files:**
- Create: `proto/render/render.js`
- Create: `proto/styles.css`
- Test: `proto/render/render.test.js`

**Interfaces:**
- Consumes: `beginSurface` / `collapse` from Task 3，`BLOCKS` / `DEFAULT_GENES` / `FORM_PROFILES` from Task 1
- Produces: `renderPage({surface, genes}) -> string` — 内部先调 `collapse(surface)`，返回完整的画面片段 HTML 字符串，含 `class="anchor"` 与 `class="surface"` 两个区块

- [ ] **Step 1: Write the failing test**

```js
import { test, expect } from 'bun:test';
import { BLOCKS, DEFAULT_GENES, FORM_PROFILES } from '../logic/kit.js';
import { beginSurface } from '../logic/surface.js';
import { renderPage } from './render.js';

const intent = '这个月想多存点钱，但不想熬垮';

test('anchor is always present, even with a gap surface', () => {
  const s = beginSurface({ intent: '帮我把客厅的灯调暗', genes: DEFAULT_GENES, profile: FORM_PROFILES.desktop, blocks: BLOCKS });
  const html = renderPage({ surface: s, genes: DEFAULT_GENES });
  expect(html).toContain('class="anchor"');
  expect(html).toContain('这不够用');
});

test('suppressed prose does not appear in the rendered surface', () => {
  const genes = { ...DEFAULT_GENES, suppress_prose: 'true' };
  const s = beginSurface({ intent, genes, profile: FORM_PROFILES.desktop, blocks: BLOCKS });
  const html = renderPage({ surface: s, genes });
  expect(html).not.toContain('prose.explain');
});

test('voice profile renders no matrix blocks', () => {
  const s = beginSurface({ intent, genes: DEFAULT_GENES, profile: FORM_PROFILES.voice, blocks: BLOCKS });
  const html = renderPage({ surface: s, genes: DEFAULT_GENES });
  expect(html).toContain('data-presentation="voice"');
  expect(html).not.toContain('data-presentation="matrix"');
});

test('trial state is visibly marked with a single commit affordance', () => {
  let s = beginSurface({ intent, genes: DEFAULT_GENES, profile: FORM_PROFILES.desktop, blocks: BLOCKS });
  s = { ...s, trial: { 'energy.slider': { budget: 6 } } };
  const html = renderPage({ surface: s, genes: DEFAULT_GENES });
  expect(html).toContain('试算');
  expect(html.match(/data-action="commit"/g).length).toBe(1);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `bun test proto/render/render.test.js`
Expected: FAIL，`Cannot find module './render.js'`

- [ ] **Step 3: Implement `renderPage` 与 `proto/styles.css`**

要求：`.anchor` 永远渲染（Pin 板 + 单一输入框 + 昨日未完成一行）；`.surface` 在 `gap` 时渲染缺口说明而不是空块；每个 block 带 `data-block` 与 `data-presentation`；试算态加 `data-trial="true"` 与一行"试算"文字；`data-action="commit"` 全页最多一个。CSS 只用灰阶与系统字体，`.surface` 进出用 `opacity` + `transform` 过渡。

- [ ] **Step 4: Run test to verify it passes**

Run: `bun test proto/render/render.test.js`
Expected: PASS，4 passed

- [ ] **Step 5: Commit**

```bash
git add proto/render/render.js proto/render/render.test.js proto/styles.css
git commit -m "feat(proto): add surface renderer"
```

---

### Task 6: 静态预览服务 + 切片①（联合驾驶舱）

**Files:**
- Create: `proto/serve.ts`
- Create: `proto/index.html`
- Create: `proto/slices/scene-1.html`

**Interfaces:**
- Consumes: `beginSurface` / `collapse` / `startTrial` / `commitTrial`（Task 3）、`renderPage`（Task 5）

- [ ] **Step 1: 写 `proto/serve.ts`（15 行以内，无依赖）**

用 `Bun.serve` 把 `proto/` 作为静态根，端口 4321，未命中返回 404 文本。

- [ ] **Step 2: 写 `proto/index.html`**

三个灰阶入口：切片一 / 切片二 / 切片三。

- [ ] **Step 3: 写 `proto/slices/scene-1.html`**

内联 `<script type="module">`：初始渲染 Anchor（今日 Pin 2 项 + 输入框）；输入"这个月想多存点钱，但不想熬垮"点生成 → `beginSurface` + `collapse` + `renderPage`；拖 `energy.slider` 走 `startTrial`（不写 event，出现"试算"标记）；点「确认」走 `commitTrial`，Surface 淡出后 Anchor 的 Pin 更新。

点掉说明块（`prose.explain`）后原地出现「以后都这样？」，选「好」→ `recordGene(..., origin:'dismissed-explain-block')`，下一帧起 prose 不再出现。

- [ ] **Step 4: 手动验证**

Run: `bun proto/serve.ts`
打开 `http://localhost:4321/slices/scene-1.html`。Expected：静止态非空（有 Anchor）、生成后三栏矩阵、拖动出现"试算"、确认后 Surface 消散且 Pin 变化、全程无模态、无 loading 骨架。

- [ ] **Step 5: Commit**

```bash
git add proto/serve.ts proto/index.html proto/slices/scene-1.html
git commit -m "feat(proto): add scene 1 joint cockpit slice"
```

---

### Task 7: 切片②（三档坍缩）

**Files:**
- Create: `proto/slices/scene-2.html`

**Interfaces:**
- Consumes: `FORM_PROFILES`（Task 1）、`collapse`（Task 3）、`renderPage`（Task 5）

- [ ] **Step 1: 写页面**

同一意图，三个按钮切换 `FORM_PROFILES`，重算 `collapse` 并重渲染。每次切换显示一行 `loaded from cache · 0ms`，模拟 optimistic surface，绝不出现骨架屏。

- [ ] **Step 2: 手动验证**

Run: `bun proto/serve.ts` → `http://localhost:4321/slices/scene-2.html`
Expected：桌面=多栏矩阵；手机=单列卡片栈且块数 ≤4；语音=只剩一条语音文案 + 呼吸灯；切换有过渡但无加载态。

- [ ] **Step 3: Commit**

```bash
git add proto/slices/scene-2.html
git commit -m "feat(proto): add scene 2 form factor slice"
```

---

### Task 8: 切片③（沙盒造物）

**Files:**
- Create: `proto/slices/scene-3.html`

**Interfaces:**
- Consumes: `shouldOfferSandbox`（Task 4）、`startTrial` / `commitTrial`（Task 3）、`renderPage`（Task 5）

- [ ] **Step 1: 写页面**

点「这不够用」→ 走 `shouldOfferSandbox`：第一次提示"这类需求第一次见，先用现有积木凑合"；同一页会话内累计到 `SANDBOX_MIN_REPEAT` 才开隔离画布。画布内两个滑块 + 一条用 `<canvas>` 手绘的趋势曲线（约 20 行），右上角常驻"隔离 · 无网络 · 只读结论"，关闭即销毁。

- [ ] **Step 2: 手动验证**

Run: `bun proto/serve.ts` → `http://localhost:4321/slices/scene-3.html`
Expected：第一次被闸门挡住并给出理由；达到阈值后才开画布；滑块改动即时反映到曲线；关闭后 canvas 元素与监听器都消失（DevTools 里确认无残留）。

- [ ] **Step 3: Commit**

```bash
git add proto/slices/scene-3.html
git commit -m "feat(proto): add scene 3 sandbox slice"
```

---

## 完成后

- 全量测试：`bun test proto` → 全部 PASS
- 站点不受影响：`bun run build` 仍通过（`proto/` 在 Astro 内容目录之外）
- 把三个切片的手感结论写进 `dev-log.md` 的 Entry 03，作为第二轮（视觉语言）的输入
