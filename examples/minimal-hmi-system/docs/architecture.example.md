# 架构示例

## 模块

| 模块 | 职责 |
| --- | --- |
| apps/web-hmi | 展示状态和提交动作 |
| apps/api | 提供 health、状态、动作接口 |
| packages/contracts | 共享类型 |
| config | 外置配置 |
| scripts | 验收检查 |

## 数据流

```text
HMI -> API -> adapter -> simulator 或真实设备
```

## 技术栈

- 前端：React + TypeScript + Vite。
- 后端：Node.js + TypeScript + Fastify。
- 配置：JSON。
- 部署：本样板只给本地启动方式；正式项目再评估 Windows 服务、Nginx 或 deployment_control。

