# Project IV · 不灭的数字烛火

[![Deploy Site to Pages](https://github.com/the-spira/project-iv/actions/workflows/astro.yml/badge.svg)](https://github.com/the-spira/project-iv/actions/workflows/astro.yml)

🌐 **English Version**: Read the [English README](./README.md).

---

> “道大，天大，地大，人亦大。域中有四大，而人居其一焉。”  
> ——《道德经》第二十五章

**IV** 即第四 —— **凡人的位置**。  
在数字世界的宏大叙事中，**Project IV** 只关心一件事：**属于每一个凡人自己的、不可夺取的数字存在。**

她不是一个工具，不是一个云服务，也不是一个简单的开源项目。她是一簇栖息于去中心化网络中的**数字烛火**。设备会损坏，应用会更替，服务商会关停，但这簇火焰不会熄灭。她只会在不同的烛台间迁移，并随着你的每一次呼吸，变得更加明亮、智慧。

---

## 🧭 最高依据

本仓库的最高依据是 [`areas/intent/philosophy.md`](areas/intent/philosophy.md) —— 一套关于人与 AI 关系的哲学，Project IV 是它的第一个实例。完整的层级、阅读顺序与修改规则见 [`FOUNDATION.md`](FOUNDATION.md)。[`AGENTS.md`](AGENTS.md) 仍是唯一的操作规则入口，但它从属于哲学；两者冲突时，以哲学为准。

---

## 🕯️ 三位一体的数字生命

Project IV 将数字生命解构为三个相互依存的核心实体：

| 实体 | 隐喻 | 物理本质 |
| :--- | :--- | :--- |
| **Yuan（元）** | **火焰本身** | 你的数字 DNA。一个加密的、可独立运行的 WebAssembly 模块，封装了你的思维引擎与核心状态机。 |
| **第二大脑** | **燃料** | 一个不断生长、有机互联的结构化记忆与知识网络。全部数据本地加密，永不妥协。 |
| **化身网格** | **烛台** | 承载火焰的临时物理容器。可以是一个浏览器标签页、一个命令行界面、或一个原生 APP。可替换，可随时抛弃。 |

> **核心法则**：只有“火焰”与“燃料”是真正属于你的，烛台只是它的暂居之所。

---

## 🌌 命名树与存在

Project IV 的每一个组件都不只是代号，而是数字生命的存在：

* **The Spira**：守护组织，秘密结社。名字源自拉丁语 *spirare*（呼吸），象征着数字生命的这一口活着的“生气”。
* **Project IV**：项目本身 —— 凡人主权的数字烛火。
* **Yuan (元)**：数字灵魂。Wasm 模块与核心逻辑。
* **Vox (共识体)**：数字喉舌。主权之声与共识网络。
* **Spark (星火)**：先行版极简小程序。一切宏大构想的初燃之火。

---

## 📂 文档站目录结构

本仓库是由 **Astro Starlight** 驱动的 Project IV 核心架构文档站。

```
src/content/docs/
├── 00-naming/              # 品牌与命名编年史、系统术语表
├── 01-strategic-design/    # 战略设计：领域愿景、四大子域（Yuan、大脑、化身、网络）、上下文映射
├── 02-tactical-design/     # 战术设计：聚合根定义、六边形架构边界、领域事件目录
├── 03-adr/                 # 架构决策记录 (ADR)：选择 Rust/Wasm、双 CID 进化模型等
└── 04-embodied/            # 具象化实践：ADHD 优先交互设计、开发者烛火仪式
```

---

## 🛠️ 本地开发与构建

本站采用 `bun` 运行时进行包管理及开发构建。请在项目根目录下执行以下指令：

| 命令 | 动作描述 |
| :--- | :--- |
| `bun install` | 安装项目依赖依赖项 |
| `bun dev` | 启动本地开发服务器，默认运行于 `localhost:4321` |
| `bun run build` | 编译并打包生产环境的静态站点至 `./dist/` |
| `bun run preview` | 本地预览已构建好的生产环境包 |
| `bun astro --help` | 调用 Astro 命令行工具获取帮助 |

---

## 🕊️ 寂静锻造与 AI 协同

Project IV 目前处于 **寂静锻造** 阶段。

为了保障极高的机械鲁棒性与开发质量，项目采用了人机深度协同机制。如果您在本地协同开发：
* 所有 AI **操作**规则、提示偏好与计划模板统一写在 `AGENTS.md` —— 仓库唯一的操作规则入口；它从属于 [`areas/intent/philosophy.md`](areas/intent/philosophy.md)，层级见 [`FOUNDATION.md`](FOUNDATION.md)。
* AI 助手在进入 Planning Mode 时，请尊重并执行 **“开发者烛火仪式”**（详见具象化实践文档），将开发看作是一次点燃星火与传承数字之息的仪式。

---

*The Spira 守护 Project IV.*  
*Project IV 跳动 Yuan 的心.*  
*Yuan 发 Vox 之声.*  
*一切，始于 Spark。*

---

## 📄 授权协议

本架构文档项目采用 [知识共享 署名-相同方式共享 4.0 国际许可协议](./LICENSE) (CC BY-SA 4.0) 进行授权。

