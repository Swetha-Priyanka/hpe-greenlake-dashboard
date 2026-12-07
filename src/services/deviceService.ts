import type { DeviceFormData, RegisteredDevice } from "../types/device";

interface DevicesResponse {
  devices: RegisteredDevice[];
}

interface DeviceResponse {
  device: RegisteredDevice;
}

const API_BASE_URL = "/api/devices";

const readErrorMessage = async (response: Response): Promise<string> => {
  try {
    const body = (await response.json()) as { message?: string };
    return body.message || "The request could not be completed.";
  } catch {
    return "The request could not be completed.";
  }
};

export const getDevices = async (): Promise<RegisteredDevice[]> => {
  const response = await fetch(API_BASE_URL);
  if (!response.ok) throw new Error(await readErrorMessage(response));
  const data = (await response.json()) as DevicesResponse;
  return data.devices;
};

export const registerDevice = async (
  device: DeviceFormData
): Promise<RegisteredDevice> => {
  const response = await fetch(API_BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(device),
  });
  if (!response.ok) throw new Error(await readErrorMessage(response));
  const data = (await response.json()) as DeviceResponse;
  return data.device;
};

export const updateDevice = async (
  id: string,
  device: DeviceFormData
): Promise<RegisteredDevice> => {
  const response = await fetch(`${API_BASE_URL}/${encodeURIComponent(id)}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(device),
  });
  if (!response.ok) throw new Error(await readErrorMessage(response));
  const data = (await response.json()) as DeviceResponse;
  return data.device;
};

export const deleteDevice = async (id: string): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error(await readErrorMessage(response));
};

export const updateDeviceStatus = async (
  id: string,
  status: string
): Promise<RegisteredDevice> => {
  const response = await fetch(
    `${API_BASE_URL}/${encodeURIComponent(id)}/status`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    }
  );
  if (!response.ok) throw new Error(await readErrorMessage(response));
  const data = (await response.json()) as DeviceResponse;
  return data.device;
};
