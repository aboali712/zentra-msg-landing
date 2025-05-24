import i18next from "i18next";
import { APIClient } from "../helpers/api_helper";

const api = new APIClient();

// Helper function to get current language
const getCurrentLang = () =>
  i18next.language || localStorage.getItem("I18N_LANGUAGE") || "en";

// Helper function to append language to URL
const appendLangToUrl = (url) => `${url}?lang=${getCurrentLang()}`;

export const deviceService = {
  getDevices: () => {
    return api.get(appendLangToUrl("/devices"));
  },
  createDevice: (data) => {
    return api.create(appendLangToUrl("/devices"), data);
  },
  updateDevice: (uuid, data) => {
    return api.put(appendLangToUrl(`/devices/${uuid}`), data);
  },
  getDeviceByUuid: (uuid) => {
    return api.get(appendLangToUrl(`/devices/${uuid}`));
  },
  logoutDevice: (uuid) => {
    return api.create(appendLangToUrl(`/devices/${uuid}/logout`));
  },
  reconnectDevice: (uuid) => {
    return api.create(appendLangToUrl(`/devices/${uuid}/reconnect`));
  },
  deleteDevice: (uuid) => {
    return api.delete(appendLangToUrl(`/devices/${uuid}`));
  },
};
