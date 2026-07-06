import { appendFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

export interface Logger {
  info(event: string, detail?: Record<string, unknown>): void;
  error(event: string, detail?: Record<string, unknown>): void;
}

export function createLogger(directory: string): Logger {
  mkdirSync(directory, { recursive: true });
  const file = join(directory, "api.log");

  function write(level: "info" | "error", event: string, detail?: Record<string, unknown>): void {
    const entry = {
      time: new Date().toISOString(),
      level,
      event,
      detail: detail ?? {}
    };
    appendFileSync(file, `${JSON.stringify(entry)}\n`, "utf8");
    console[level === "error" ? "error" : "log"](entry);
  }

  return {
    info: (event, detail) => write("info", event, detail),
    error: (event, detail) => write("error", event, detail)
  };
}

