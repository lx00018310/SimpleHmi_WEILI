# minimal-hmi-system

这个样板定义一个合格的最小工业 HMI 系统应该长什么样。

它不是完整平台，不是低代码系统，也不是客户项目。它只展示：

- 一个 HMI 页面。
- 一个 Fastify 后端。
- 前后端共享类型。
- 外置配置和启动校验。
- health、状态查询、动作提交接口。
- 明确隔离的 simulator。
- 最小验收检查。

## 目录

```text
apps/web-hmi          前端 HMI
apps/web-hmi/demo     仅供在线 Demo 的浏览器内模拟层（刻意放在 src 之外）
apps/api              后端 API
packages/contracts    前后端共享类型
config                外置配置示例
scripts               配置、health、去 Mock 检查脚本
docs                  需求、架构、接口、验收示例
```

## 在线 Demo 与它为什么可以造假

GitHub Pages 只能托管静态文件，跑不了 Fastify 后端。想让人不装任何东西就点开看看，
设备模拟就得放进浏览器。所以有了 `apps/web-hmi/demo/demoTransport.ts`。

这是本仓库唯一一处允许存在的假数据，它成立的条件是三条同时满足：

1. 只在 `VITE_DEMO_MODE=1` 的构建里生效，正式构建里整支被 tree-shake 掉；
2. 返回的 `mode` 恒为 `simulator`，所以页面顶部那条 Demo 标识必然显示；
3. **它标出来了。**

这正好是规范里那一条：**Demo 可以造假，产线不可以 —— 区别在于有没有标出来。**

```powershell
# 本地看一眼 Demo 构建
$env:VITE_DEMO_MODE="1"; npm run build -w @simplehmi/web-hmi
```

两条可复现的证据：

```powershell
npm run check:no-mock          # 正式源码路径里没有假数据（demo/ 在 src 之外，不参与）
npm run build                  # 正式产物中查不到 DEMO-WS-01 / demo simulator
```

部署由 `.github/workflows/demo-pages.yml` 负责，部署前有三道门禁：
去假数据检查、配置校验、**产物里必须含 Demo 标识文案**。
标识不在就不许发 —— 一个没标出来的模拟数据页面，正是本仓库禁止的那种东西。

## 安装依赖

```powershell
npm install
```

## 启动后端

```powershell
npm run dev:api
```

默认读取 `config/app.example.json`。后端地址默认是 `http://localhost:3100`。

## 启动前端

```powershell
npm run dev:web
```

前端默认访问 `http://localhost:3100` 的后端接口。

## 检查 health

后端启动后运行：

```powershell
npm run health
```

## 运行验收检查

```powershell
npm run check:config
npm run check:no-mock
npm run build
```

验证记录见 [VERIFY.md](VERIFY.md)。

## simulator 和真实 adapter

样板默认使用 `simulator`，它只用于没有真实设备时验证前后端链路。

正式项目接入真实设备时必须：

1. 在 `apps/api/src/adapters/` 中实现真实 adapter。
2. 在配置文件中把 `device.mode` 改为 `real`。
3. 填写真实设备 host、port、timeoutMs。
4. 保留错误提示和日志。
5. 不允许把 simulator 或 Mock 当成真实设备。

## 和仓库规范的关系

AI 生成新项目时可以参考本样板的目录、接口、配置和验收方式。若偏离本样板，必须说明原因。

相关规范：

- [SIMPLE_HMI.md](../../SIMPLE_HMI.md)
- [ENGINES.md](../../ENGINES.md)
- [WEILI_LADDER.md](../../WEILI_LADDER.md)
- [docs/12_项目目录结构规范.md](../../docs/12_项目目录结构规范.md)
- [checklists/09_AI完成证据检查.md](../../checklists/09_AI完成证据检查.md)
