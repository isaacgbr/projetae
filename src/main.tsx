import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Maintenance } from "./features/maintenance/Maintenance";
import "./features/maintenance/maintenance.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Maintenance />
  </StrictMode>,
);