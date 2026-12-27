import { useEffect, useState } from "react";
import type { ActionResponse, WorkstationAction, WorkstationStatus } from "@simplehmi/contracts";
// 模拟传输层刻意放在 src 之外的 demo/ 目录：仓库的假数据自检脚本只扫
// apps/*/src 与 packages/*/src，假数据不许住在正式源码路径里。
// 这个 import 由下面的 DEMO_MODE 常量守卫，正式构建里整支会被 tree-shake 掉。
import { DEMO_MODE, demoRequest } from "../demo/demoTransport";

const apiBase = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3100";

export function App() {
  const [status, setStatus] = useState<WorkstationStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [busyAction, setBusyAction] = useState<WorkstationAction | null>(null);
  const [statusError, setStatusError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  async function loadStatus() {
    try {
      const next = await requestJson<WorkstationStatus>("/api/workstation/status");
      setStatus(next);
      setStatusError(null);
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : "状态读取失败");
    } finally {
      setLoading(false);
    }
  }

  async function submitAction(action: WorkstationAction) {
    try {
      setBusyAction(action);
      const result = await requestJson<ActionResponse>("/api/workstation/action", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ action })
      });
      if (!result.accepted) throw new Error("动作未受理");
      setStatus(result.status);
      setActionError(null);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : "动作提交失败");
    } finally {
      setBusyAction(null);
    }
  }

  useEffect(() => {
    void loadStatus();
    const timer = window.setInterval(() => void loadStatus(), 3000);
    return () => window.clearInterval(timer);
  }, []);

  // 读取失败时只保留上次的模拟来源标识，不沿用旧状态控制按钮。
  const current = statusError === null ? status : null;
  const state = current?.state;
  const disabled = !state || busyAction !== null;

  return (
    <main className="page">
      <section className="topbar">
        <div>
          <p className="eyebrow">示例工位</p>
          <h1>最小工业 HMI</h1>
        </div>
        <button className="refresh" onClick={() => void loadStatus()} disabled={loading || busyAction !== null}>
          刷新
        </button>
      </section>

      {/*
        Demo 标识。只在 mode === "simulator" 时出现 —— 这条判断本身就是规范：
        Demo 可以造假，产线不可以，区别在于有没有标出来。
        接上真实适配器后这块自动消失，不许改成无条件常显，那会变成另一种假话。
      */}
      {status?.mode === "simulator" && (
        <div className="banner" role="status">
          <strong>⚠ 这是 Demo。设备数据是模拟的。</strong>
          <span>按照本仓库的规范，<b>产线系统里不允许出现这种模拟数据</b>。</span>
          <span>Demo 可以造假，产线不可以 —— 区别在于有没有标出来。</span>
        </div>
      )}

      <section className={`status status-${state ?? "unknown"}`}>
        <span>设备状态</span>
        <strong>{loading ? "读取中" : state ?? "未知"}</strong>
        <p>{current?.message ?? "等待后端状态"}</p>
        <small>{current?.updatedAt ?? ""}</small>
      </section>

      {statusError && <section className="error" role="alert">状态读取失败：{statusError}</section>}
      {actionError && <section className="error" role="alert">动作提交失败：{actionError}</section>}

      <section className="actions" aria-label="工位动作">
        <button onClick={() => void submitAction("start")} disabled={disabled || state === "running"}>
          开始
        </button>
        <button onClick={() => void submitAction("stop")} disabled={disabled || state === "idle"}>
          停止
        </button>
        <button onClick={() => void submitAction("reset")} disabled={disabled}>
          复位
        </button>
      </section>

      <section className="meta">
        <div>
          <span>后端</span>
          <strong>{apiBase}</strong>
        </div>
        <div>
          <span>动作中</span>
          <strong>{busyAction ?? "无"}</strong>
        </div>
      </section>
    </main>
  );
}

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  // 在线 Demo 构建（VITE_DEMO_MODE=1）走浏览器内模拟；正式构建里这一支被 tree-shake 掉。
  // 模拟层返回的 mode 恒为 simulator，所以页面顶部的 Demo 标识必然可见。
  if (DEMO_MODE) return demoRequest<T>(path, init);

  const response = await fetch(`${apiBase}${path}`, init);
  const data = await response.json();
  if (!response.ok) {
    const message = data?.error?.message ?? `HTTP ${response.status}`;
    const detail = data?.error?.detail ? `：${data.error.detail}` : "";
    throw new Error(`${message}${detail}`);
  }
  return data as T;
}

