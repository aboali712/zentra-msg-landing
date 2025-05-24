import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Navdata = () => {
  const history = useNavigate();
  const [iscurrentState, setIscurrentState] = useState("Dashboard");

  function updateIconSidebar(e) {
    if (e && e.target && e.target.getAttribute("subitems")) {
      const ul = document.getElementById("two-column-menu");
      const iconItems = ul.querySelectorAll(".nav-icon.active");
      let activeIconItems = [...iconItems];
      activeIconItems.forEach((item) => {
        item.classList.remove("active");
        var id = item.getAttribute("subitems");
        if (document.getElementById(id))
          document.getElementById(id).classList.remove("show");
      });
    }
  }

  useEffect(() => {
    document.body.classList.remove("twocolumn-panel");
  }, [history, iscurrentState]);

  const menuItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: "mdi mdi-speedometer",
      link: "/dashboard",
      click: function (e) {
        e.preventDefault();
        setIscurrentState("Dashboard");
        history("/dashboard");
      },
    },
    {
      id: "whatsappProfile",
      label: "WhatsApp Profile",
      icon: "mdi mdi-whatsapp",
      link: "/whatsapp-profile",
      click: function (e) {
        e.preventDefault();
        setIscurrentState("WhatsApp");
        history("/whatsapp-profile");
      },
    },
    {
      id: "contactGroups",
      label: "Contact Groups",
      icon: "mdi mdi-account-group-outline",
      link: "/contact-groups",
      click: function (e) {
        e.preventDefault();
        setIscurrentState("Groups");
        history("/contact-groups");
      },
    },
    {
      id: "contacts",
      label: "Contacts",
      icon: "mdi mdi-contacts",
      link: "/contacts",
      click: function (e) {
        e.preventDefault();
        setIscurrentState("Contacts");
        history("/contacts");
      },
    },
    {
      id: "messages",
      label: "Messages",
      icon: "mdi mdi-message-text-outline",
      link: "/messages",
      click: function (e) {
        e.preventDefault();
        setIscurrentState("Messages");
        history("/messages");
      },
    },
    {
      id: "autoResponse",
      label: "Auto Response",
      icon: "mdi mdi-reply-all-outline",
      link: "/auto-response",
      click: function (e) {
        e.preventDefault();
        setIscurrentState("AutoResponse");
        history("/auto-response");
      },
    },
    {
      id: "messagesLog",
      label: "Messages Log",
      icon: "mdi mdi-message-text-outline",
      link: "/messages-log",
      click: function (e) {
        e.preventDefault();
        setIscurrentState("MessagesLog");
        history("/messages-log");
      },
    },
    // {
    //   id: "queue",
    //   label: "Queue",
    //   icon: "mdi mdi-playlist-check",
    //   link: "/queue",
    //   click: function (e) {
    //     e.preventDefault();
    //     setIscurrentState("Queue");
    //     history("/queue");
    //   },
    // },
    {
      id: "apis",
      label: "APIS Developer",
      icon: "mdi mdi-api",
      link: "/apis",
      click: function (e) {
        e.preventDefault();
        setIscurrentState("APIs");
        history("/apis");
      },
    },
  ];
  return <React.Fragment>{menuItems}</React.Fragment>;
};

export default Navdata;
