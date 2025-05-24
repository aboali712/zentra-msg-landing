import { useMutation, useQueryClient } from "@tanstack/react-query";
import { subscriptionService } from "../services/subscription";

export const usePlanRenewal = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => subscriptionService.renewSubscription(),
    onSuccess: () => {
      // Invalidate relevant queries to trigger refetch
      queryClient.invalidateQueries({ queryKey: ["subscription"] });
      queryClient.invalidateQueries({ queryKey: ["plans"] });
    },
  });
}; 