# 执行计划 · 分批

状态：**待确认** · 上游：[spec.md](spec.md)（判据）· 台账：[disposition.md](disposition.md)

批次顺序由 Doin 定：先判最贵的三组，其余随后。

## 每批验收

1. 该批每行在 `disposition.md` 里从「待判」改为终态
2. `bun run build` 通过
3. 站点若有页面下线或搬迁：`astro.config.mjs` sidebar 同步，全仓库指向旧路径的链接改为新路径

## 批次

| 批 | 内容 | 行 | 状态 |
| :-- | :--- | :--- | :--- |
| B1 | 原则权威版 | SITE-04 · SITE-24（+ C4 触发的 ADR） | **讨论中** |
| B2 | 整页搬走 | SITE-05 · SITE-06 · SITE-07 | 未启动 |
| B3 | 战术五页 | SITE-17 ~ SITE-21 | 未启动 |
| B4 | 其余 | 剩余 34 行 | 未启动 |

## B1 · 已查明的事实

**两个「原则集」不在同一层，原判定需修正。**

| 出处 | 实质 | 应归 | 原判定 |
| :--- | :--- | :--- | :--- |
| `domain-vision.md` §3–4 | Sovereignty / Resilience / Equality + 第四条 Trustworthiness —— 项目不可让渡原则 | `areas/intent/` | 正确 |
| `yuan-os-philosophy.md` §2 | 五条**候选 OS 的准入门槛**，每条附选型倾向（Linux / Qubes / NixOS / TPM / BEAM） | `areas/tech/` | **错了，原写 intent** |

**入站引用（搬 SITE-24 必须同时改）：**

- `areas/decisions/adr/007-defer-custom-yuan-os.md` 第 12、96 行
- `areas/decisions/adr/zh-hans/007-defer-custom-yuan-os.md` 第 12、96 行
- `projects/design-ui-interface/spec.md` 第 22、47、205 行
- `projects/design-ui-interface/handoff.md` 第 57、73 行

**已查明的缺口：** `yuan-os-philosophy.md` §5 称 2.5 条是「cognitive-equality supreme principle 的直接延伸」，但 `domain-vision.md` 只写了 `Equality`，没有「认知平等」这一条。`open-questions.md` Q16 也在问是否要加第五条原则。
