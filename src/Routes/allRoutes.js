import React from "react";

//AuthenticationInner pages
import CoverSignIn from "../pages/AuthenticationInner/Login/CoverSignIn";
import CoverSignUp from "../pages/AuthenticationInner/Register/CoverSignUp";
import CoverPasswReset from "../pages/AuthenticationInner/PasswordReset/CoverPasswReset";
import CoverTwosVerify from "../pages/AuthenticationInner/TwoStepVerification/CoverTwosVerify";

//login
import Logout from "../pages/Authentication/Logout";

// Landing Index
import OnePage from "../pages/Landing/OnePage";
import ResetPassword from "../pages/AuthenticationInner/PasswordReset/ResetPassword";

// Import new pages
import Dashboard from "../pages/Dashboard";
import WhatsappProfile from "../pages/WhatsappProfile";
import ContactGroups from "../pages/ContactGroups";
import Contacts from "../pages/Contacts";
import Messages from "../pages/Messages";
import AutoResponse from "../pages/AutoResponse";
import APIs from "../pages/APIs";
import MessagesLog from "../pages/MessagesLog";

const authProtectedRoutes = [
  // Our new routes
  { path: "/dashboard", component: <Dashboard /> },
  { path: "/whatsapp-profile", component: <WhatsappProfile /> },
  { path: "/contact-groups", component: <ContactGroups /> },
  { path: "/contacts", component: <Contacts /> },
  { path: "/messages", component: <Messages /> },
  { path: "/auto-response", component: <AutoResponse /> },
  { path: "/messages-log", component: <MessagesLog /> },
  { path: "/apis", component: <APIs /> },
];

const publicRoutes = [
  // Authentication Page
  { path: "/logout", component: <Logout /> },
  { path: "/login", component: <CoverSignIn /> },
  { path: "/signup", component: <CoverSignUp /> },
  { path: "/forgot-password", component: <CoverPasswReset /> },
  { path: "/verify", component: <CoverTwosVerify /> },
  { path: "/reset-password", component: <ResetPassword /> },

  { path: "/", component: <OnePage /> },
];

export { authProtectedRoutes, publicRoutes };
