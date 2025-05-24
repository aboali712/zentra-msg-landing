import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { contactService } from "../services/contacts";

export const useContacts = (group_id = null, is_blocked = null) => {
  const { i18n } = useTranslation();

  return useQuery({
    queryKey: ["contacts", i18n.language, group_id, is_blocked],
    queryFn: () => contactService.getContacts(group_id, is_blocked),
    refetchInterval: 1000 * 60 * 60, // Refetch every 1 hour
    staleTime: 1000 * 60 * 30, // Consider data stale after 30 minutes
  });
};
