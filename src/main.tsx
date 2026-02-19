
import { createRoot } from "react-dom/client";
import App from "./app";

import "./styles/reset.css";
import "./styles/variables.css";
import "./styles/globals.css";

import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
