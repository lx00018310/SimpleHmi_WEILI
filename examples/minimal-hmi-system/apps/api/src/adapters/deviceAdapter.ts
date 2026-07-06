import type { ActionResponse, WorkstationAction, WorkstationStatus } from "@simplehmi/contracts";

export interface DeviceAdapter {
  getStatus(): Promise<WorkstationStatus>;
  execute(action: WorkstationAction): Promise<ActionResponse>;
}

