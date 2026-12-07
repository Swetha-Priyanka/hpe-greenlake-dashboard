
import { createServer, Model, Response } from "miragejs";
import devices from "./fixtures/devices";
import type {
  DeviceFormData,
  RegisteredDevice,
} from "../types/device";

export function makeServer() {
  return createServer({
    environment: "development",

    models: {
      device: Model,
    },

    fixtures: {
      devices,
    },

    routes() {
      this.namespace = "api";
      this.timing = 500;

      // Get all devices
      this.get("/devices", (schema) => {
        return schema.all("device");
      });

      // Register device
      this.post("/devices", (schema, request) => {
        const attributes = JSON.parse(
          request.requestBody
        ) as DeviceFormData;

        const serialNumber = attributes.serialNumber?.trim();

        console.log("Registering device:", attributes);
        console.log("Serial number:", serialNumber);

        if (!serialNumber) {
          return new Response(
            400,
            { "Content-Type": "application/json" },
            { message: "Serial number is required." }
          );
        }

        // Check for duplicate serial numbers
        const duplicate = schema
          .all("device")
          .models.find(
            (device) =>
              (device.attrs as RegisteredDevice).serialNumber ===
              serialNumber
          );

        if (duplicate) {
          return new Response(
            409,
            { "Content-Type": "application/json" },
            {
              message:
                "A device with this serial number already exists.",
            }
          );
        }

        // Create device
        return schema.create("device", {
          ...attributes,
          serialNumber: attributes.serialNumber.trim(),
  status: "Registered",
  registeredOn: new Date().toLocaleDateString("en-IN"),
        } as never);
      });

      // Edit device
      this.put("/devices/:id", (schema, request) => {
        const device = schema.find(
          "device",
          request.params.id
        );

        if (!device) {
          return new Response(
            404,
            { "Content-Type": "application/json" },
            { message: "Device not found." }
          );
        }

        const attributes = JSON.parse(
          request.requestBody
        ) as DeviceFormData;

        const serialNumber = attributes.serialNumber?.trim();

        if (!serialNumber) {
          return new Response(
            400,
            { "Content-Type": "application/json" },
            { message: "Serial number is required." }
          );
        }

        const duplicate = schema
          .all("device")
          .models.find(
            (item) =>
              item.id !== device.id &&
              (item.attrs as RegisteredDevice).serialNumber ===
                serialNumber
          );

        if (duplicate) {
          return new Response(
            409,
            { "Content-Type": "application/json" },
            {
              message:
                "A device with this serial number already exists.",
            }
          );
        }

        device.update({
          ...attributes,
          serialNumber,
        } as never);

        return device;
      });

      // Delete device
      this.delete("/devices/:id", (schema, request) => {
        const device = schema.find(
          "device",
          request.params.id
        );

        if (!device) {
          return new Response(
            404,
            { "Content-Type": "application/json" },
            { message: "Device not found." }
          );
        }

        device.destroy();

        return new Response(204);
      });

      // Update device status
      this.patch("/devices/:id/status", (schema, request) => {
        const device = schema.find(
          "device",
          request.params.id
        );

        if (!device) {
          return new Response(
            404,
            { "Content-Type": "application/json" },
            { message: "Device not found." }
          );
        }

        const body = JSON.parse(request.requestBody) as {
          status: string;
        };

        device.update({ status: body.status } as never);

        return device;
      });

      this.passthrough();
    },
  });
}
