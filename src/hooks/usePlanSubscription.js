import { useMutation, useQueryClient } from "@tanstack/react-query";
import { subscriptionService } from "../services/subscription";

export const usePlanSubscription = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (planId) => subscriptionService.subscribeToPlan(planId),
    onSuccess: () => {
      // Invalidate relevant queries to trigger refetch
      queryClient.invalidateQueries({ queryKey: ["subscription"] });
      queryClient.invalidateQueries({ queryKey: ["plans"] });
    },
  });
}; 