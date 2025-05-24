import { APIClient } from "../helpers/api_helper";

const api = new APIClient();

export const contactGroupService = {
  getContactGroups: (status = null) => {
    return api.get(
      status !== null ? `/contact-groups?status=${status}` : "/contact-groups"
    );
  },
  createContactGroup: (data) => {
    return api.create("/contact-groups", data);
  },
  updateContactGroup: (uuid, data) => {
    return api.put(`/contact-groups/${uuid}`, data);
  },
  getContactGroupByUuid: (uuid) => {
    return api.get(`/contact-groups/${uuid}`);
  },
  deleteContactGroup: (uuid) => {
    return api.delete(`/contact-groups/${uuid}`);
  },
};
