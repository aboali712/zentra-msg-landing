import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { messageService } from "../services/messages";
import { useState } from "react";

export const useMessages = () => {
  const { i18n } = useTranslation();
  const [pagination, setPagination] = useState({ page: 1, limit: 10 });
  const [filters, setFilters] = useState({ type_message: "", status: "" });

  const query = useQuery({
    queryKey: [
      "messages",
      i18n.language,
      pagination.page,
      pagination.limit,
      filters,
    ],
    queryFn: () =>
      messageService.getMessages(pagination.page, pagination.limit, filters),
    refetchInterval: 1000 * 60 * 60, // Refetch every 1 hour
    staleTime: 1000 * 60 * 30, // Consider data stale after 30 minutes
    refetchOnWindowFocus: false, // Don't refetch on window focus
  });

  return {
    ...query,
    pagination,
    setPagination,
    filters,
    setFilters,
    currentPage: pagination.page,
    totalPages: query.data
      ? Math.ceil(query.data.data.total / pagination.limit)
      : 0,
  };
};
