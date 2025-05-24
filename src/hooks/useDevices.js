import { useQuery } from "@tanstack/react-query";
import { deviceService } from "../services/devices";
import { useTranslation } from "react-i18next";

export const useDevices = () => {
  const { i18n } = useTranslation();

  return useQuery({
    queryKey: ["devices", i18n.language],
    queryFn: async () => {
      const response = await deviceService.getDevices();
      // Check if any device is in pending status
      const hasPendingDevice = response.data?.some(device => device.status === "pending");
      
      // Set the next refetch interval based on device statuses
      if (hasPendingDevice) {
        // If any device is pending, keep the short interval for QR code updates
        return { ...response, refetchInterval: 1000 * 10 };
      } else {
        // If all devices are either connected or disconnected, use long interval
        return { ...response, refetchInterval: 1000 * 60 * 60 }; // 1 hour
      }
    },
    refetchInterval: (data) => data?.refetchInterval || 1000 * 60 * 60, // Default to 1 hour
    staleTime: 1000 * 60 * 30, // 30 minutes
  });
};
