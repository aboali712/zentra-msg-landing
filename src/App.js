import React, { useEffect } from "react";
import "./assets/scss/themes.scss"; // Always import LTR
import Route from "./Routes";
import fakeBackend from "./helpers/AuthType/fakeBackend";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useLanguageHeader } from "./hooks/useLanguageHeader";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import store, { persistor } from "./store";

fakeBackend();

// Create a new QueryClient instance
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  useEffect(() => {
    const lang = localStorage.getItem("I18N_LANGUAGE") || "en";
    const isRTL = lang === "ar";

    // Set HTML direction
    document.documentElement.setAttribute("dir", isRTL ? "rtl" : "ltr");

    // Load RTL stylesheet if needed
    const existingRtlLink = document.getElementById("rtl-style");

    if (isRTL) {
      if (!existingRtlLink) {
        const link = document.createElement("link");
        link.id = "rtl-style";
        link.rel = "stylesheet";
        link.href = `${process.env.PUBLIC_URL}/rtl.css`;
        document.head.appendChild(link);
      }
    } else {
      if (existingRtlLink) {
        existingRtlLink.remove();
      }
    }
  }, []);

  // Use the language hook here
  useLanguageHeader();

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <QueryClientProvider client={queryClient}>
          <Route />
        </QueryClientProvider>
      </PersistGate>
    </Provider>
  );
}

export default App;
