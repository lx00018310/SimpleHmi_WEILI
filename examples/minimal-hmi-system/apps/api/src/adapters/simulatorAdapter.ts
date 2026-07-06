import type { ActionResponse, WorkstationAction, WorkstationState, WorkstationStatus } from "@simplehmi/contracts";
import type { DeviceAdapter } from "./deviceAdapter.js";

export function createSimulatorAdapter(deviceName: string, initialState: WorkstationState): DeviceAdapter {
  let state = initialState;

  function current(message: string): WorkstationStatus {
    return {
      deviceName,
      state,
      mode: "simulator",
      message,
      updatedAt: new Date().toISOString()
    };
  }

  return {
    async getStatus() {
      return current("simulator status");
    },
    async execute(action: WorkstationAction): Promise<ActionResponse> {
      if (action === "start") state = "running";
      if (action === "stop") state = "idle";
      if (action === "reset") state = "idle";
      return {
        accepted: true,
        status: current(`simulator accepted ${action}`)
      };
    }
  };
}

