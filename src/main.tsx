import React from "react";
import ReactDOM from "react-dom/client";

import ThemeProvider from "./providers/ThemeProvider";

import "./index.css";
import { AppRouter } from "./routes/AppRoutes";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <ThemeProvider>
      <AppRouter />
    </ThemeProvider>
  </React.StrictMode>,
);
