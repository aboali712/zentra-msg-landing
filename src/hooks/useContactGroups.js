import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { contactGroupService } from "../services/contactGroups";

export const useContactGroups = (status = null) => {
  const { i18n } = useTranslation();

  return useQuery({
    queryKey: ["contactGroups", i18n.language, status],
    queryFn: () => contactGroupService.getContactGroups(status),
    refetchInterval: 1000 * 60 * 60, // Refetch every 1 hour
    staleTime: 1000 * 60 * 30, // Consider data stale after 30 minutes
  });
};
