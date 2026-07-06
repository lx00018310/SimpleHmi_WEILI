import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const configPath = process.argv[2] ?? "config/app.example.json";
const config = JSON.parse(readFileSync(resolve(process.cwd(), configPath), "utf8"));

const requiredText = [
  "server.host",
  "frontend.origin",
  "device.name",
  "device.mode",
  "log.directory"
];

for (const field of requiredText) {
  const value = get(config, field);
  if (typeof value !== "string" || value.trim() === "" || value.includes("CHANGE_ME")) {
    fail(`${field} must be configured`);
  }
}

const port = get(config, "server.port");
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  fail("server.port must be an integer between 1 and 65535");
}

const timeoutMs = get(config, "device.timeoutMs");
if (typeof timeoutMs !== "number" || timeoutMs <= 0) {
  fail("device.timeoutMs must be a positive number");
}

if (config.device.mode !== "simulator" && config.device.mode !== "real") {
  fail("device.mode must be simulator or real");
}

if (config.device.mode === "real") {
  if (typeof config.device.realAdapter?.host !== "string" || config.device.realAdapter.host.trim() === "") {
    fail("device.realAdapter.host must be configured in real mode");
  }
  if (!Number.isInteger(config.device.realAdapter?.port)) {
    fail("device.realAdapter.port must be configured in real mode");
  }
}

console.log(`config ok: ${configPath}`);

function get(source: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((current, key) => {
    if (typeof current !== "object" || current === null) return undefined;
    return (current as Record<string, unknown>)[key];
  }, source);
}

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

