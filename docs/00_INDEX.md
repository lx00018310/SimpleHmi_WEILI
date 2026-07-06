# SimpleHmi_WEILI 规范索引

本索引用于帮助 AI 按阶段读取规范。不要一次性发散读取全部文件；先判断阶段，再读取对应规范和模板。

## 核心文件

| 文件 | 用途 |
| --- | --- |
| `../AGENTS.md` | AI 工作入口，定义阶段加载规则 |
| `../START_HERE_FOR_BEGINNERS.md` | 普通用户入口，说明如何把仓库交给 AI |
| `../SIMPLE_HMI.md` | 总规范，最高优先级 |
| `../ENGINES.md` | 技术栈判定 |
| `../WEILI_LADDER.md` | 工控最小实现梯子，约束功能、依赖、框架和抽象 |
| `../deployment_control/README.md` | deployment_control 标准能力规范 |

## 示例入口

| 示例 | 用途 |
| --- | --- |
| `../examples/industrial-workstation-demo/index.html` | 工业工位 HMI 静态视觉示例 |
| `../examples/industrial-workstation-demo/README.md` | 示例说明 |
| `../examples/minimal-hmi-system/README.md` | 最小可运行工业 HMI 系统样板说明 |
| `../examples/minimal-hmi-system/` | 可安装、可构建、可 health 检查的最小工程样板 |

## 阶段规范

| 阶段 | 规范 | 模板 |
| --- | --- | --- |
| 规划阶段 | `02_规划阶段规范.md` | `../templates/需求澄清模板.md` |
| 架构阶段 | `03_架构阶段规范.md` | `../templates/技术栈判定表.md`, `../templates/架构说明模板.md` |
| Demo 阶段 | `04_Demo阶段规范.md` | `../templates/Demo验收模板.md` |
| 开发阶段 | `05_开发阶段规范.md` | `../templates/接口契约模板.md` |
| 调试阶段 | `06_调试阶段规范.md` | `../templates/调试记录模板.md` |
| 部署阶段 | `07_部署阶段规范.md` | `../templates/部署检查清单.md` |
| 验收阶段 | `08_验收阶段规范.md` | `../templates/最终验收清单.md` |

## AI 输出模板

| 模板 | AI 什么时候使用 |
| --- | --- |
| `../templates/AI项目生成提示词.md` | 普通用户启动新项目时复制给 AI |
| `../templates/AI项目规划输出模板.md` | AI 输出项目规划时使用 |
| `../templates/AI需求澄清模板.md` | 用户只描述现场、需求不完整时使用 |
| `../templates/AI架构设计模板.md` | AI 输出前后端、配置、部署架构时使用 |
| `../templates/AI接口契约模板.md` | AI 定义接口请求、响应、错误和验收方式时使用 |
| `../templates/AI前端页面规划模板.md` | AI 规划 HMI 页面状态、动作和错误显示时使用 |
| `../templates/AI后端服务规划模板.md` | AI 规划后端服务、路由、配置、日志时使用 |
| `../templates/AI设备接入规划模板.md` | AI 规划 PLC、扫码枪、读卡器、机器人等设备接入时使用 |
| `../templates/AI配置文件模板.md` | AI 规划外置配置和启动校验时使用 |
| `../templates/AI验收清单模板.md` | AI 输出项目验收清单时使用 |
| `../templates/AI项目评审提示词.md` | 让另一个 AI 审查项目是否符合本仓库规范时使用 |
| `../templates/去Mock审计提示词.md` | 审计正式链路是否混入 Mock、假成功或静默降级时使用 |
| `../templates/部署前检查提示词.md` | 部署前检查构建、启动、配置、health、日志和回滚时使用 |

## 验收门禁

| 清单 | AI 什么时候使用 |
| --- | --- |
| `../checklists/01_需求完整性检查.md` | 从规划进入架构前使用 |
| `../checklists/02_架构合理性检查.md` | 架构确定前使用 |
| `../checklists/03_前后端契约检查.md` | 定义接口和页面数据来源时使用 |
| `../checklists/04_设备接入检查.md` | 规划或实现设备 adapter 时使用 |
| `../checklists/05_配置校验检查.md` | 设计配置和启动校验时使用 |
| `../checklists/06_去Mock检查.md` | Demo、开发、调试、验收阶段检查正式链路时使用 |
| `../checklists/07_部署检查.md` | 部署前使用 |
| `../checklists/08_现场验收检查.md` | 现场验收或模拟验收时使用 |
| `../checklists/09_AI完成证据检查.md` | AI 输出最终交付结论前使用 |

## 横向规范

| 规范 | 何时读取 |
| --- | --- |
| `01_阶段流程规范.md` | 所有任务开始时，尤其是阶段不明确时 |
| `09_去Mock规范.md` | Demo、开发、调试、验收阶段必须读取 |
| `10_deployment_control规范.md` | 架构、部署、验收阶段必须读取 |
| `11_工程避坑清单.md` | 架构、调试、部署、验收阶段建议读取 |
| `12_项目目录结构规范.md` | 架构、Demo、开发阶段需要生成项目目录时读取 |
| `13_规范演进与精炼机制.md` | 向本仓库沉淀项目经验、扩展规范、定期瘦身时必须读取 |
| `14_后端审计与风险闭环规范.md` | 后端审计、安全审计、PLC/设备控制风险修正时必须读取 |
| `15_现有框架优先规范.md` | 当前端、后端、部署、设备接入需要选型，或准备新增依赖时必须读取 |
| `16_AI自修复规范.md` | 构建、启动、接口、页面、配置、设备连接或验收失败时必须读取 |
| `术语表.md` | 用户或 AI 对 HMI、PLC、Mock、Simulator、Adapter 等术语不确定时读取 |

> 编号说明：`13_规范演进与精炼机制.md` 和 `14_后端审计与风险闭环规范.md` 已存在并保留，新规划中的“现有框架优先规范”和“AI 自修复规范”顺延为 15/16。

## 最小读取策略

如果用户只说“帮我做一个工业 HMI 项目”，AI 读取：

1. `../AGENTS.md`
2. `../SIMPLE_HMI.md`
3. `../ENGINES.md`
4. `../WEILI_LADDER.md`
5. `00_INDEX.md`
6. `02_规划阶段规范.md`
7. `../templates/AI需求澄清模板.md`

如果用户想把本规范交给另一个 AI 使用，优先复制：

1. `../templates/AI项目生成提示词.md`
2. `../AGENTS.md`
3. `../SIMPLE_HMI.md`

如果用户说“已经有需求，帮我定架构”，AI 读取：

1. `../AGENTS.md`
2. `../SIMPLE_HMI.md`
3. `../ENGINES.md`
4. `03_架构阶段规范.md`
5. `10_deployment_control规范.md`
6. `../templates/技术栈判定表.md`
7. `../templates/架构说明模板.md`

如果用户说“不要讨论，直接写 Demo”，AI 仍必须先读取规划和架构规范；缺失关键输入时先提问。

如果用户说“生成最小项目”或“给我一个样板”，AI 读取：

1. `../AGENTS.md`
2. `../SIMPLE_HMI.md`
3. `../ENGINES.md`
4. `../WEILI_LADDER.md`
5. `12_项目目录结构规范.md`
6. `../examples/minimal-hmi-system/README.md`
7. `../checklists/09_AI完成证据检查.md`

如果用户要求“把项目经验沉淀进 SimpleHmi_WEILI”或“优化本规范仓库”，AI 读取：

1. `../AGENTS.md`
2. `../SIMPLE_HMI.md`
3. `00_INDEX.md`
4. `13_规范演进与精炼机制.md`
5. `../templates/经验提炼与规范精炼模板.md`

如果用户要求“后端审计”“安全审计”“PLC 控制风险修正”，AI 读取：

1. `../AGENTS.md`
2. `../SIMPLE_HMI.md`
3. `00_INDEX.md`
4. `11_工程避坑清单.md`
5. `14_后端审计与风险闭环规范.md`
6. `../templates/后端审计SPEC模板.md`
7. `../templates/后端审计交付说明模板.md`
