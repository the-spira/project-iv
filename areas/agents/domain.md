# Domain Docs

本仓库单上下文（无 monorepo 信号）。领域语言只有一个来源，不再另建 `CONTEXT-MAP.md`。

## 探索代码前先读这些

- **`FOUNDATION.md`** 与 **`areas/intent/philosophy.md`**：权威层级与最高依据。与其它文档冲突时，以哲学为准。
- **`CONTEXT.md`**（仓库根）：领域语言的唯一来源。输出里命名领域概念时用它定义的说法，不要漂到它明确避开的同义词。
- **`areas/decisions/`**：已定决策。
- **`areas/decisions/proposed/`**：未裁决的 Q 与有意推迟的 TD。`proposed/` 里的内容不得被当作既定事实引用。
- **`areas/decisions/adr/`**：架构决策记录，英文 8 篇；中文镜像在 `adr/zh-hans/`。改动要同步中英两份。

这些文件不存在时**静默跳过**，不要提示缺失，也不要提议立刻创建。

## 与 ADR 冲突时

显式指出，不要静默覆盖：

> _与 ADR-007（暂缓自研 Yuan OS）冲突，但值得重开，因为…_

## 用术语表里的说法

输出中命名领域概念（issue 标题、重构提案、假设、测试名）时，用 `CONTEXT.md` 定义的说法。概念不在表里时，那是信号：要么你在发明项目不用的语言（重新想），要么真有缺口（记进 `areas/decisions/proposed/open-questions.md`）。
