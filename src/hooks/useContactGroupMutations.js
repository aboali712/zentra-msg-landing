import { useMutation, useQueryClient } from "@tanstack/react-query";
import { contactGroupService } from "../services/contactGroups";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

export const useContactGroupMutations = () => {
  const queryClient = useQueryClient();
  const { t } = useTranslation();

  const createContactGroup = useMutation({
    mutationFn: (data) => contactGroupService.createContactGroup(data),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["contactGroups"] });
      toast.success(response.msg);
    },
    onError: (error) => {
      toast.error(error.msg || t("Failed to create contact group"));
    },
  });

  const updateContactGroup = useMutation({
    mutationFn: ({ id, data }) =>
      contactGroupService.updateContactGroup(id, data),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["contactGroups"] });
      toast.success(response.msg);
    },
    onError: (error) => {
      toast.error(error.msg || t("Failed to update contact group"));
    },
  });

  const deleteContactGroup = useMutation({
    mutationFn: (id) => contactGroupService.deleteContactGroup(id),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["contactGroups"] });
      toast.success(response.msg);
    },
    onError: (error) => {
      toast.error(error.msg || t("Failed to delete contact group"));
    },
  });

  return {
    createContactGroup,
    updateContactGroup,
    deleteContactGroup,
  };
};
