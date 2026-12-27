# minimal-hmi-system 验证记录

## 这个文件解决什么问题

记录最小样板项目的可运行性验证结果，供 AI 生成新项目时参考。

## 验证命令

- [x] `npm install`
- [x] `npm run build`
- [x] `npm run check:config`
- [x] `npm run check:no-mock`
- [x] `npm run health`

## 当前验证结果

| 命令 | 结果 | 说明 |
| --- | --- | --- |
| `npm install` | 通过 | 安装依赖成功，当前环境报告 0 个漏洞。 |
| `npm run build` | 通过 | contracts、api、web-hmi 均构建通过。 |
| `npm run check:config` | 通过 | `config/app.example.json` 配置校验通过。 |
| `npm run check:no-mock` | 通过 | 正式源码路径未发现禁止的 mock-like 关键词。 |
| `npm run health` | 通过 | 短启动 API 后返回 `ok: true`，并显示 `mode: simulator`。 |

## 页面错误回归

在样板根目录执行，构建时保持 `VITE_DEMO_MODE` 和 `VITE_API_BASE_URL` 未设置。测试使用 Python Playwright 与 Chromium，首次准备测试环境时执行前两条命令。普通构建和运行无需安装这两项。

```powershell
python -m pip install playwright==1.58.0
python -m playwright install chromium
npm.cmd run build
python -X utf8 tests/test_hmi.py -v
```

[浏览器测试](tests/test_hmi.py)加载默认配置的前端构建产物，在测试内拦截请求，无需启动后端。2026-12-28 本机 3 项通过。

- 首次读取失败显示“未知”，开始、停止和复位均禁用，手动刷新成功后按返回状态恢复。
- 动作失败后，轮询失败可同时显示两类错误，隐藏旧读数并保留模拟来源标识。轮询恢复仅清除读取错误，下一次动作获受理后清除动作错误。
- HTTP 成功但 `accepted: false` 时提示未受理，手动刷新保留该提示。

## 已知限制

- 这是最小样板，不是完整平台。
- 默认设备逻辑只用于展示 simulator / adapter 边界。
- 真实现场需要替换为真实 adapter。
- 生产链路不得使用 mock 数据冒充真实设备。
- `health` 检查需要先启动后端服务。

## AI 生成新项目时如何参考

AI 可以参考：

- 目录结构。
- contracts 类型共享方式。
- config 外置方式。
- health check。
- no-mock 检查思路。
- acceptance 文档结构。

AI 不应复制：

- 示例工位业务名称。
- 示例 simulator 作为真实设备。
- 与具体现场无关的演示细节。
