# 接口契约示例

## GET /health

用途：检查后端是否启动。

## GET /api/workstation/status

用途：读取工位状态。

响应：

```json
{
  "deviceName": "示例工位",
  "state": "idle",
  "mode": "simulator",
  "message": "simulator status",
  "updatedAt": "2026-01-01T00:00:00.000Z"
}
```

## POST /api/workstation/action

用途：提交动作。

请求：

```json
{
  "action": "start"
}
```

错误结构：

```json
{
  "error": {
    "code": "DEVICE_ACTION_FAILED",
    "message": "device action failed",
    "detail": "..."
  }
}
```

## 规则

- 不允许假成功。
- simulator 必须通过 `mode` 字段暴露。
- 真实设备未接入时必须明确失败。

