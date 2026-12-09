---
title: ADR 008 · Intent Hierarchy and the Philosophy as Highest Authority
description: Why Project IV splits intent into three layers, adds a root FOUNDATION.md, and declares a philosophy of the human–AI relationship the repository's highest authority instead of a charter or AGENTS.md.
---

## Decision Status

Accepted. Determined on 2026-12-08, while refounding `docs/charter`.

## Background

Until this ADR, the repository had no declared authority order. `AGENTS.md` was described as the *single rule entry* — a statement about operational rules that had drifted into a claim about authority. The founding intent lived in `inbox/` record cards and in site pages; the charter being drafted existed as prose without a stated relationship to anything above or below it.

The record card [2026-12-03-original-intent.md](../../../inbox/2026-12-03-original-intent.md) had already decided where the authoritative statement of intent belongs:

> 初心权威表述 → `areas/intent/`（随 ADR-008 一起做，与 `domain-vision.md` 的拆分同一批）

This ADR is that ADR-008. It was planned before the charter refoundation started, and was skipped during the first pass on the grounds that "first fill is not a modification". That reasoning is rejected here: the intent layer was empty, so nothing in the repository told a reader that the philosophy outranks the operational rules.

## Decision

**Project IV splits `areas/intent/` into three layers and declares a philosophy of the human–AI relationship the repository's highest authority.**

1. `areas/intent/philosophy.md` is **layer 0** — the highest authority. All downstream documents must not contradict it.
2. `areas/intent/charter.md` is **layer 1** — Project IV's current conclusions as the philosophy's first instance. It constrains this project; for anyone else it is a recommendation.
3. `areas/intent/axes.md` is **layer 2** — the three roles and how values are chosen. It constrains *how* values are picked, not *which* values.
4. `FOUNDATION.md` becomes the third root entry, alongside `AGENTS.md` and `CONTEXT.md`. It declares the hierarchy, the reading order, and the conflict and amendment rules — and nothing else.
5. `AGENTS.md` keeps its role as the single **operational** rule entry, and is explicitly subordinate to the philosophy on conflict.
6. **Values live in exactly one place.** The charter states constraints; `axes.md` states the values. The charter's `[P.IV 当前结论]` clauses point at `axes.md` instead of restating its table.

## Considered Alternatives

### Option A · Keep `AGENTS.md` as the sole entry, leave intent flat

- **Description**: Write the philosophy as another section of `AGENTS.md`, or as a standalone `intent.md` with no declared rank.
- **Pros**: No new root file. One place to look. Nothing to keep in sync.
- **Cons**: **No arbiter on conflict.** If the philosophy and the operational rules disagree, the reader has to guess which wins — and the agent doing the work will guess in favour of whichever it read last. It also makes `AGENTS.md` do two incompatible jobs: a philosophy is written for a person to think with; an agent rule file is written for a tool to obey. Mixing them means every operational tweak edits the text that is supposed to be the most stable thing in the repository.

### Option B · Keep the charter as the top document

- **Description**: Skip the philosophy; let the thirteen-clause charter be the highest authority.
- **Pros**: Fewer documents. One obvious top.
- **Cons**: **The charter is an instance, not a general claim.** It says what *this* project concluded — recommended storage levels, whether to survive the user, how far augmentation goes. Those are choices a different person would make differently. Making an instance's choices the top authority means every personal preference has to be argued as a universal principle, which is exactly the confusion this refoundation exists to remove.

### Option C · Three-layer intent plus a root `FOUNDATION.md` (Accepted)

- **Description**: Philosophy at layer 0, charter at layer 1, axes at layer 2, all rank and amendment rules in one 45-line root file.
- **Pros**: **The hierarchy is stated and citable.** Anyone can tell which document wins without reading all of them. Amendment cost is proportional to rank: values change whenever the owner wants, the charter changes by its own procedure, the philosophy needs an ADR. The philosophy can be read by someone who will never run this project, which is the point of writing a philosophy rather than a specification.
- **Cons**: One more root file to keep honest. `FOUNDATION.md` must not drift into restating content it only declares — the moment it repeats the philosophy, there are two philosophies.

## Rationale

1. **Authority that is not written down is not authority.** The pre-ADR repository had a de facto order (site pages above nothing, charter above nothing) that existed only in the maintainer's head. A hierarchy that costs 45 lines to state removes a class of argument.

2. **The instance and the principle must be separable.** A philosophy of the human–AI relationship is usable by people who will never touch this repository. The charter is this project's answer to it. Collapsing them makes a personal conclusion look like a law, and makes the philosophy unpublishable on its own terms.

3. **Amendment friction should track rank.** Values (how much augmentation, whether to survive the user) are personal and change with the person. The philosophy is what everything else is derived from; changing it should cost an ADR. A single "changes to intent require an ADR" rule, which is what the repository had before, applies maximum friction to the cheapest kind of decision.

4. **One home per fact.** The first draft of the charter repeated the storage and augmentation values that also appear in `axes.md`. Two copies of one value drift the first time either is edited. Values now live in `axes.md` only; the charter keeps constraints and points.

## Consequences

### Positive

- Every document can say what it is subordinate to, and be checked against it
- The philosophy is standalone: it can be published, quoted and criticised without the rest of the repository
- Amendment cost is explicit per layer, so routine value changes no longer need an ADR
- `AGENTS.md` can be edited freely for operational reasons without touching the founding text

### Negative

- **Three layers invite three drifts.** The charter can restate the philosophy, `axes.md` can restate the charter, and `FOUNDATION.md` can restate all three. Mitigation: each file carries a closing line saying what it does *not* do; review checks for restatement, not just contradiction.
- A reader still has to open four files before writing anything. Mitigation: `FOUNDATION.md` carries the reading order in six lines.
- The philosophy is now the hardest thing to change in the repository, including when it is wrong. This is accepted deliberately: the alternative is a top authority that follows the last conversation.

## References

- [philosophy.md](../../intent/philosophy.md) — the layer-0 document this ADR installs
- [charter.md](../../intent/charter.md) — layer 1; thirteen clauses tagged `[结构]`, `[P.IV 承诺]` or `[P.IV 当前结论]`
- [axes.md](../../intent/axes.md) — layer 2; the three roles and the value table
- [FOUNDATION.md](../../../FOUNDATION.md) — the hierarchy, reading order and amendment rules
- [2026-12-03-original-intent.md](../../../inbox/2026-12-03-original-intent.md) — the record card that scheduled this ADR
- [ADR 004 · Project IV Naming](./004-project-iv-naming) — the previous decision about what this project is called; this ADR decides what it answers to
