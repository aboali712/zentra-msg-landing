import { APIClient } from "../helpers/api_helper";

const api = new APIClient();

export const subscriptionService = {
  getCurrentPlan: () => {
    return api.get("/plans/current");
  },
  getActivePlans: (durationType) => {
    return api.get(`/plans/active`, { duration_type: durationType });
  },
  subscribeToPlan: (planId) => {
    return api.create("/plans/subscribe", { planId });
  },
  renewSubscription: () => {
    return api.create("/plans/renew", {});
  },
}; 