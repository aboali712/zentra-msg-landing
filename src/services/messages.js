import { APIClient } from "../helpers/api_helper";

const api = new APIClient();

export const messageService = {
  getMessages: (page = 1, limit = 10, filters = {}) => {
    const queryParams = new URLSearchParams({
      page: page,
      limit: limit,
      ...(filters.type_message && { type_message: filters.type_message }),
      ...(filters.status && { status: filters.status }),
      ...(filters.isScheduled && { isScheduled: filters.isScheduled }),
    });

    let url = `/messages?${queryParams.toString()}`;
    return api.get(url);
  },

  createMessage: (formData) => {
    return api.create("/messages", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
};
