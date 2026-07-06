import type { ActionResponse, WorkstationAction, WorkstationStatus } from "@simplehmi/contracts";
import type { DeviceAdapter } from "./deviceAdapter.js";

export function createRealAdapter(deviceName: string): DeviceAdapter {
  async function notImplemented(): Promise<never> {
    throw new Error(`real adapter for ${deviceName} is not implemented in this sample`);
  }

  return {
    async getStatus(): Promise<WorkstationStatus> {
      return notImplemented();
    },
    async execute(_action: WorkstationAction): Promise<ActionResponse> {
      return notImplemented();
    }
  };
}

