import { useMutation, useQueryClient } from "@tanstack/react-query";
import { messageService } from "../services/messages";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

export const useMessageMutations = () => {
  const queryClient = useQueryClient();
  const { t } = useTranslation();

  const createMessage = useMutation({
    mutationFn: (data) => messageService.createMessage(data),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["messages"] });
      toast.success(response.msg);
    },
    onError: (error) => {
      toast.error(error.msg || t("Failed to create message"));
    },
  });

  return {
    createMessage,
  };
};
