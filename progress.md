# SimpleHmi_WEILI 重构进度

## 当前阶段

规范型开源项目首版后续演进。

## 本轮目标

- 建立项目经验持续沉淀和定期精炼机制。
- 补充后端审计、工业后端安全、PLC/设备控制风险闭环规范。
- 将 task010/task013 类真实项目经验抽象为通用规则，不搬运业务代码。

## 已完成

- [x] 2026-12-28 修复最小样板读取失败显示空闲、刷新清除动作错误的问题。[浏览器回归](examples/minimal-hmi-system/VERIFY.md#页面错误回归)本地 3 项通过，未接真实设备。

- [x] 2026-12-27 补充周期与顺序采集、容量与历史计数、推送刷新、接口切换和中断续发的核对方法，增加仿真回放验收用例。[合成观测测试](examples/observation-evidence.test.ts)覆盖重传、跨周期、异常帧和文本长码，仅验证本地关联规则。

- [x] 2026-12-21 补充 RustDesk 隧道与 Git 版本控制规范。将多设备映射、断线核查、变基冲突与版本追溯接入新手指南、阶段入口、调试记录和部署检查。

- [x] 根入口：`AGENTS.md`
- [x] 总规范：`SIMPLE_HMI.md`
- [x] 技术栈判定：`ENGINES.md`
- [x] 开源说明：`README.md`
- [x] 许可协议：`LICENSE`
- [x] 阶段规范：`docs/`
- [x] 输出模板：`templates/`
- [x] deployment_control 规范入口：`deployment_control/README.md`
- [x] 静态示例页面：`examples/industrial-workstation-demo/`
- [x] 规范演进机制：`docs/13_规范演进与精炼机制.md`
- [x] 后端审计闭环：`docs/14_后端审计与风险闭环规范.md`
- [x] 经验提炼模板：`templates/经验提炼与规范精炼模板.md`
- [x] 后端审计模板：`templates/后端审计SPEC模板.md`, `templates/后端审计交付说明模板.md`

## 下一步

- 后续每批真实项目经验先用经验提炼模板筛选。
- 定期合并重复规则、下沉实现细节、归档低频经验。
- 如需要，再补最小伪代码参考；当前首要资产仍是规范、流程、索引和模板。
