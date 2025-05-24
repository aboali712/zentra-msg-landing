import { APIClient } from "../helpers/api_helper";

const api = new APIClient();

export const contactService = {
  getContacts: (group_id = null, is_blocked = null) => {
    let url = "/contacts";
    const params = [];

    if (group_id !== null) {
      params.push(`group_id=${group_id}`);
    }
    params.push(`is_blocked=${is_blocked === true ? "true" : "false"}`);

    if (params.length > 0) {
      url += "?" + params.join("&");
    }

    return api.get(url);
  },
  createContact: (data) => {
    return api.create("/contacts", data);
  },
  updateContact: (id, data) => {
    return api.put(`/contacts/${id}`, data);
  },
  getContactById: (id) => {
    return api.get(`/contacts/${id}`);
  },
  deleteContact: (id) => {
    return api.delete(`/contacts/${id}`);
  },
};
