import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deviceService } from "../services/devices";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

export const useDeviceMutations = (showQrCode) => {
  const queryClient = useQueryClient();
  const { i18n } = useTranslation();

  // const createDevice = useMutation({
  //   mutationFn: (data) => deviceService.createDevice(data),
  //   onSuccess: async (response) => {
  //     queryClient.invalidateQueries({ queryKey: ["devices", i18n.language] });
  //     toast.success(response.msg);

  //     try {
  //       const deviceDetails = await deviceService.getDeviceByUuid(
  //         response.data.uuid
  //       );
  //       console.log("Device details fetched:", deviceDetails);

  //       if (deviceDetails.data?.qr) {
  //         showQrCode(
  //           deviceDetails.data.qr,
  //           deviceDetails.data.name,
  //           response.data.uuid
  //         );
  //       }
  //     } catch (error) {
  //       console.error("Failed to fetch device details:", error);
  //     }
  //   },
  //   onError: (error) => {
  //     toast.error(error.msg || "Failed to create device");
  //   },
  // });

  const createDevice = useMutation({
    mutationFn: (data) => deviceService.createDevice(data),
    onSuccess: async (response) => {
      queryClient.invalidateQueries({ queryKey: ["devices", i18n.language] });
      toast.success(response.msg);

      // Start polling for QR code
      const uuid = response.data.uuid;
      pollForQrCode(uuid);
    },
    onError: (error) => {
      toast.error(error.msg || "Failed to create device");
    },
  });

  const pollForQrCode = async (
    uuid,
    attempts = 0,
    maxAttempts = 10,
    interval = 2000
  ) => {
    if (attempts >= maxAttempts) {
      console.log("Max polling attempts reached, QR code not available");
      toast.warning("QR code generation is taking longer than expected");
      return;
    }

    try {
      const deviceDetails = await deviceService.getDeviceByUuid(uuid);
      console.log(`Polling attempt ${attempts + 1}:`, deviceDetails);

      if (deviceDetails.data?.qr) {
        // QR code is available, show it
        showQrCode(deviceDetails.data.qr, deviceDetails.data.name, uuid);
        return;
      }

      // QR not available yet, continue polling
      setTimeout(
        () => pollForQrCode(uuid, attempts + 1, maxAttempts, interval),
        interval
      );
    } catch (error) {
      console.error("Failed to fetch device details:", error);
      // Continue polling despite error
      setTimeout(
        () => pollForQrCode(uuid, attempts + 1, maxAttempts, interval),
        interval
      );
    }
  };

  const updateDevice = useMutation({
    mutationFn: ({ uuid, data }) => deviceService.updateDevice(uuid, data),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["devices", i18n.language] });
      toast.success(response.msg);
    },
    onError: (error) => {
      toast.error(error.msg || "Failed to update device");
    },
  });

  const logoutDevice = useMutation({
    mutationFn: (uuid) => deviceService.logoutDevice(uuid),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["devices", i18n.language] });
      toast.success(response.msg);
    },
    onError: (error) => {
      toast.error(error.msg || "Failed to disconnect device");
    },
  });

  const reconnectDevice = useMutation({
    mutationFn: (uuid) => deviceService.reconnectDevice(uuid),
    onSuccess: async (response) => {
      queryClient.invalidateQueries({ queryKey: ["devices", i18n.language] });
      toast.success(response.msg);

      // Start polling for QR code since status will change to pending
      const pollQrCode = async () => {
        try {
          const deviceDetails = await deviceService.getDeviceByUuid(
            response.data.device.uuid
          );
          if (
            deviceDetails.data?.status === "pending" &&
            deviceDetails.data?.qr
          ) {
            showQrCode(
              deviceDetails.data.qr,
              deviceDetails.data.name,
              deviceDetails.data.uuid
            );
            return true; // Stop polling
          }
          return false; // Continue polling
        } catch (error) {
          console.error("Failed to fetch device details:", error);
          return true; // Stop polling on error
        }
      };

      // Poll every 2 seconds for up to 30 seconds
      let attempts = 0;
      const maxAttempts = 15;
      const interval = setInterval(async () => {
        attempts++;
        const shouldStop = await pollQrCode();
        if (shouldStop || attempts >= maxAttempts) {
          clearInterval(interval);
        }
      }, 2000);
    },
    onError: (error) => {
      toast.error(error.msg || "Failed to reconnect device");
    },
  });

  const deleteDevice = useMutation({
    mutationFn: (uuid) => deviceService.deleteDevice(uuid),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["devices", i18n.language] });
      toast.success(response.msg);
    },
    onError: (error) => {
      toast.error(error.msg || "Failed to delete device");
    },
  });

  return {
    createDevice,
    updateDevice,
    logoutDevice,
    reconnectDevice,
    deleteDevice,
  };
};
