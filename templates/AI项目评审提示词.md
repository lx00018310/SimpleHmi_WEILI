# AI 项目评审提示词

把下面提示词交给另一个 AI，用于审查当前项目是否符合 SimpleHmi_WEILI 规范。

```text
请审查当前项目是否符合 SimpleHmi_WEILI。

必须读取：
1. README.md
2. AGENTS.md
3. SIMPLE_HMI.md
4. ENGINES.md
5. WEILI_LADDER.md
6. docs/00_INDEX.md

审查重点：
- 是否符合 README 和 SIMPLE_HMI.md。
- 是否遵守 ENGINES.md。
- 是否遵守 WEILI_LADDER.md。
- 是否存在过度设计。
- 是否存在 Mock 冒充真实数据。
- 是否配置外置。
- 是否有验收证据。
- 是否有不做范围。
- 是否能本地构建、启动、检查。

输出：
1. 发现的问题，按严重程度排序。
2. 证据文件。
3. 修改建议。
4. 未验证项。
```
