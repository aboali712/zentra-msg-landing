import React from "react";

// Landing Index
import OnePage from "../pages/Landing/OnePage";
import PrivacyPolicy from "../pages/Pages/PrivacyPolicy/PrivacyPolicy";
import TermsCondition from "../pages/Pages/TermsCondition/TermsCondition";

const authProtectedRoutes = [];

const publicRoutes = [
  { path: "/", component: <OnePage /> },
  { path: "/privacy-policy", component: <PrivacyPolicy /> },
  { path: "/terms-conditions", component: <TermsCondition /> },
];

export { authProtectedRoutes, publicRoutes };
