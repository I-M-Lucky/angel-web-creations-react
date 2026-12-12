import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import SmoothScroll from "./components/SmoothScroll.jsx";
import { ContactProvider } from "./components/ContactContext.jsx";

createRoot(document.getElementById("root")).render(
  <SmoothScroll>
    <ContactProvider>
      <App />
    </ContactProvider>
  </SmoothScroll>
);
