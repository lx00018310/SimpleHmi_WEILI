import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import type { DeviceMode, WorkstationState } from "@simplehmi/contracts";

export interface AppConfig {
  server: {
    host: string;
    port: number;
  };
  frontend: {
    origin: string;
  };
  device: {
    name: string;
    mode: DeviceMode;
    timeoutMs: number;
    simulator?: {
      initialStatus?: WorkstationState;
    };
    realAdapter?: {
      host?: string;
      port?: number;
    };
  };
  log: {
    directory: string;
  };
}

const states: WorkstationState[] = ["idle", "running", "error"];

export function loadConfig(inputPath: string): AppConfig {
  const fullPath = resolve(process.cwd(), inputPath);
  const parsed = JSON.parse(readFileSync(fullPath, "utf8")) as AppConfig;
  validateConfig(parsed);
  return parsed;
}

function validateConfig(config: AppConfig): void {
  requireText(config.server?.host, "server.host");
  requirePort(config.server?.port, "server.port");
  requireText(config.frontend?.origin, "frontend.origin");
  requireText(config.device?.name, "device.name");
  requireMode(config.device?.mode, "device.mode");
  requirePositiveNumber(config.device?.timeoutMs, "device.timeoutMs");
  requireText(config.log?.directory, "log.directory");

  if (config.device.mode === "simulator") {
    const initialStatus = config.device.simulator?.initialStatus ?? "idle";
    if (!states.includes(initialStatus)) {
      throw new Error("device.simulator.initialStatus must be idle, running, or error");
    }
    return;
  }

  requireText(config.device.realAdapter?.host, "device.realAdapter.host");
  requirePort(config.device.realAdapter?.port, "device.realAdapter.port");
}

function requireText(value: unknown, field: string): void {
  if (typeof value !== "string" || value.trim() === "" || value.includes("CHANGE_ME")) {
    throw new Error(`${field} must be a non-empty configured string`);
  }
}

function requirePort(value: unknown, field: string): void {
  if (!Number.isInteger(value) || Number(value) < 1 || Number(value) > 65535) {
    throw new Error(`${field} must be an integer port between 1 and 65535`);
  }
}

function requirePositiveNumber(value: unknown, field: string): void {
  if (typeof value !== "number" || value <= 0) {
    throw new Error(`${field} must be a positive number`);
  }
}

function requireMode(value: unknown, field: string): void {
  if (value !== "real" && value !== "simulator") {
    throw new Error(`${field} must be real or simulator`);
  }
}

