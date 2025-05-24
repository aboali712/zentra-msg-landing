import { useQuery } from "@tanstack/react-query";
import { subscriptionService } from "../services/subscription";
import { useTranslation } from "react-i18next";

export const usePlans = (durationType) => {
  const { i18n } = useTranslation();

  return useQuery({
    queryKey: ["plans", durationType, i18n.language],
    queryFn: () => subscriptionService.getActivePlans(durationType),
    staleTime: 1000 * 60 * 5, // Consider data stale after 5 minutes
  });
};
