/*
 * 仅供在线 Demo 使用的浏览器内模拟传输层。
 *
 * 为什么需要它：GitHub Pages 只能托管静态文件，跑不了 Fastify 后端。
 * 想让陌生人不装任何东西就点开看看，就只能把设备模拟放进浏览器。
 *
 * 这是本仓库唯一一处允许存在的假数据，成立的条件是三条同时满足：
 *   1. 只在 VITE_DEMO_MODE === "1" 的构建里被引入，正式构建里 tree-shake 掉；
 *   2. 返回的 mode 恒为 "simulator"，所以页面顶部那条 Demo 标识必然显示；
 *   3. 它标出来了 —— 这正是 No-Mock 第 4 条：Demo 可以造假，产线不可以，
 *      区别在于有没有标出来。
 *
 * 不许把这个文件用在真实项目里。不许去掉 mode: "simulator"。
 */
import type {
  ActionResponse,
  WorkstationAction,
  WorkstationStatus
} from "@simplehmi/contracts";

export const DEMO_MODE = import.meta.env.VITE_DEMO_MODE === "1";

const DEVICE_NAME = "DEMO-WS-01";

let state: WorkstationStatus["state"] = "idle";

function snapshot(message: string): WorkstationStatus {
  return {
    deviceName: DEVICE_NAME,
    state,
    // 恒为 simulator：页面据此显示 Demo 标识，不许改
    mode: "simulator",
    message,
    updatedAt: new Date().toISOString()
  };
}

/** 模拟一点网络延迟，否则点下去毫无反馈反而不像真的 */
function delay<T>(value: T, ms = 180): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export function demoRequest<T>(path: string, init?: RequestInit): Promise<T> {
  if (path === "/api/workstation/status") {
    return delay(snapshot("demo simulator status") as unknown as T);
  }

  if (path === "/api/workstation/action") {
    const action = JSON.parse(String(init?.body ?? "{}")).action as WorkstationAction;
    if (action === "start") state = "running";
    if (action === "stop") state = "idle";
    if (action === "reset") state = "idle";
    const response: ActionResponse = {
      accepted: true,
      status: snapshot(`demo simulator accepted ${action}`)
    };
    return delay(response as unknown as T);
  }

  // 没实现的接口必须明确失败，不许返回一个「看起来正常」的空对象
  return Promise.reject(new Error(`Demo 模式未实现该接口：${path}`));
}
