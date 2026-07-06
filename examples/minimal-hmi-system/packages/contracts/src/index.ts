export type WorkstationState = "idle" | "running" | "error";

export type DeviceMode = "real" | "simulator";

export type WorkstationAction = "start" | "stop" | "reset";

export interface WorkstationStatus {
  deviceName: string;
  state: WorkstationState;
  mode: DeviceMode;
  message: string;
  updatedAt: string;
}

export interface ActionRequest {
  action: WorkstationAction;
}

export interface ActionResponse {
  accepted: boolean;
  status: WorkstationStatus;
}

export interface HealthResponse {
  ok: boolean;
  service: "minimal-hmi-api";
  deviceName: string;
  mode: DeviceMode;
  uptimeSeconds: number;
}

export interface ApiError {
  error: {
    code: string;
    message: string;
    detail?: string;
  };
}

