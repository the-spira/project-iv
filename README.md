# Project IV · The Unextinguished Digital Candle

[![Deploy Site to Pages](https://github.com/the-spira/project-iv/actions/workflows/astro.yml/badge.svg)](https://github.com/the-spira/project-iv/actions/workflows/astro.yml)

🌐 **Looking for Chinese version?** Read the [中文版说明书](./README.zh-CN.md) (Simplified Chinese).

---

> "Dao is great, Heaven is great, Earth is great, and the mortal is also great. There are four greatnesses in the universe, and the mortal occupies one of them."  
> — *Laozi, Dao De Jing (Chapter 25)*

**IV** represents the Fourth — **the mortal's position**.  
In the grand narrative of the digital universe, **Project IV** dedicates itself to a single, sacred focus: **the unalienable, sovereign digital existence belonging to every mortal.**

It is not a tool, a cloud service, or merely a generic open-source codebase. It is a **digital candle** flickering in a decentralized web. Devices decay, applications expire, and hosting providers shut down — but this flame remains unextinguished. It simply migrates across different candlesticks, growing brighter and wiser with every breath you take.

---

## 🧭 Highest Authority

This repository is governed by [`areas/intent/philosophy.md`](areas/intent/philosophy.md) — a philosophy of the human–AI relationship, of which Project IV is the first instance. The full hierarchy, reading order, and amendment rules are in [`FOUNDATION.md`](FOUNDATION.md). [`AGENTS.md`](AGENTS.md) remains the single operational rule entry, but it is subordinate to the philosophy; where they conflict, the philosophy wins.

---

## 🕯️ The Trinity of Digital Life

Project IV deconstructs digital life into three interdependent core entities:

| Entity | Metaphor | Physical Essence |
| :--- | :--- | :--- |
| **Yuan (元)** | **The Flame** | Your digital DNA. An encrypted, self-executable WebAssembly (Wasm) module encapsulating your core cognitive engines and state machines. |
| **Second Brain** | **The Fuel** | An organic, continuously evolving network of structured memory and knowledge. Fully encrypted locally, with zero compromise on privacy. |
| **Avatar Grid** | **The Candlestick** | The transient physical vessel carrying the flame. It could be a browser tab, a CLI tool, or a native application — fully replaceable and disposable. |

> **Core Principle**: Only "the Flame" (Yuan) and "the Fuel" (Second Brain) are truly yours. The candlestick is merely a temporary residence.

---

## 🌌 The Naming Tree and Existence

Every core component of Project IV is not a mere code name, but an expression of digital existence:

* **The Spira**: The guardian cooperative. Derived from the Latin *spirare* (to breathe), symbolizing the vital "breath of life" that animates a digital soul.
* **Project IV**: The project itself — the sovereign digital candle of the mortals.
* **Yuan (元)**: The digital soul. The Wasm module housing core logic and execution.
* **Vox**: The voice of consensus. The sovereign vocal organ and consensus engine.
* **Spark**: The experimental micro-app. The initial spark that ignites the grand blueprint.

---

## 📂 Documentation Structure

This repository is the central documentation site of Project IV, powered by **Astro Starlight**.

```
src/content/docs/
├── 00-naming/              # Naming chronicle, historical evolution, and glossary
├── 01-strategic-design/    # Domain vision, the four subdomains (Yuan, Brain, Avatar, Network), and context maps
├── 02-tactical-design/     # Aggregates, ports & adapters, domain event catalog
├── 03-adr/                 # Architecture Decision Records (Rust+Wasm, Dual-CID, Spark strategy)
└── 04-embodied/            # ADHD-first cognitive interface, and the Developer Candle Ritual
```

---

## 🛠️ Local Development & Build

This site utilizes the `bun` package manager for local development, linting, and production builds. Run the following commands from the root directory:

| Command | Action |
| :--- | :--- |
| `bun install` | Installs project dependencies |
| `bun dev` | Starts the local dev server (defaulting to `localhost:4321`) |
| `bun run build` | Compiles and packages the static production build to `./dist/` |
| `bun run preview` | Previews the compiled production build locally |
| `bun astro --help` | Invokes the Astro CLI for configuration and debugging |

---

## 🕊️ Silent Forging and AI Collaboration

Project IV is currently undergoing a stage of **Silent Forging**.

To maintain absolute mechanical robustness and high code quality, we employ a deep human-AI pairing model:
* **Single Rule Entry**: All *operational* agent rules, prompt preferences and plan templates live in `AGENTS.md` — the repository's only operational rule entry point. It is subordinate to [`areas/intent/philosophy.md`](areas/intent/philosophy.md); see [`FOUNDATION.md`](FOUNDATION.md) for the hierarchy.
* **The Ritual**: When entering Planning Mode, AI agents respect the **Developer Candle Ritual** (as detailed in the Embodied Practice docs), treating system architecture as a solemn ignition of the *Spark* and preservation of the *Spira*.

---

*The Spira guards Project IV.*  
*Project IV beats the heart of Yuan.*  
*Yuan speaks the voice of Vox.*  
*Everything begins with Spark.*

---

## 📄 License

This documentation project is licensed under the terms of the [Creative Commons Attribution-ShareAlike 4.0 International License](./LICENSE) (CC BY-SA 4.0).

