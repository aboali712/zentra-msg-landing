import { useMutation, useQueryClient } from "@tanstack/react-query";
import { contactService } from "../services/contacts";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

export const useContactsMutations = () => {
  const queryClient = useQueryClient();
  const { t } = useTranslation();

  const createContact = useMutation({
    mutationFn: (data) => contactService.createContact(data),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["contacts"] });
      toast.success(response.msg);
    },
    onError: (error) => {
      toast.error(error.msg || t("Failed to create contact"));
    },
  });

  const updateContact = useMutation({
    mutationFn: ({ id, data }) => contactService.updateContact(id, data),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["contacts"] });
      toast.success(response.msg);
    },
    onError: (error) => {
      toast.error(error.msg || t("Failed to update contact"));
    },
  });

  const deleteContact = useMutation({
    mutationFn: (id) => contactService.deleteContact(id),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["contacts"] });
      toast.success(response.msg);
    },
    onError: (error) => {
      toast.error(error.msg || t("Failed to delete contact"));
    },
  });

  return {
    createContact,
    updateContact,
    deleteContact,
  };
};
