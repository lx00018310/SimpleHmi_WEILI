import Fastify from "fastify";
import type { ActionRequest, ApiError, HealthResponse } from "@simplehmi/contracts";
import { createRealAdapter } from "./adapters/realAdapter.js";
import { createSimulatorAdapter } from "./adapters/simulatorAdapter.js";
import { loadConfig } from "./config.js";
import { createLogger } from "./logger.js";

const configPath = process.argv[2] ?? "../../config/app.example.json";
const config = loadConfig(configPath);
const logger = createLogger(config.log.directory);
const adapter =
  config.device.mode === "simulator"
    ? createSimulatorAdapter(config.device.name, config.device.simulator?.initialStatus ?? "idle")
    : createRealAdapter(config.device.name);

const app = Fastify({ logger: false });

app.addHook("onRequest", async (request, reply) => {
  reply.header("Access-Control-Allow-Origin", config.frontend.origin);
  reply.header("Access-Control-Allow-Headers", "content-type");
  reply.header("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  if (request.method === "OPTIONS") {
    return reply.status(204).send();
  }
});

app.get("/health", async (): Promise<HealthResponse> => ({
  ok: true,
  service: "minimal-hmi-api",
  deviceName: config.device.name,
  mode: config.device.mode,
  uptimeSeconds: Math.floor(process.uptime())
}));

app.get("/api/workstation/status", async () => adapter.getStatus());

app.post<{ Body: ActionRequest }>("/api/workstation/action", async (request, reply) => {
  const action = request.body?.action;
  if (action !== "start" && action !== "stop" && action !== "reset") {
    return reply.status(400).send(errorBody("INVALID_ACTION", "action must be start, stop, or reset"));
  }

  try {
    const result = await adapter.execute(action);
    logger.info("workstation.action", { action, state: result.status.state, mode: result.status.mode });
    return result;
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown device error";
    logger.error("workstation.action_failed", { action, message });
    return reply.status(502).send(errorBody("DEVICE_ACTION_FAILED", "device action failed", message));
  }
});

app.setErrorHandler((error, _request, reply) => {
  const message = error instanceof Error ? error.message : "unknown api error";
  logger.error("api.error", { message });
  reply.status(500).send(errorBody("INTERNAL_ERROR", "internal server error", message));
});

function errorBody(code: string, message: string, detail?: string): ApiError {
  return {
    error: {
      code,
      message,
      detail
    }
  };
}

app.listen({ host: config.server.host, port: config.server.port }).then(() => {
  logger.info("api.started", {
    host: config.server.host,
    port: config.server.port,
    deviceMode: config.device.mode
  });
});
