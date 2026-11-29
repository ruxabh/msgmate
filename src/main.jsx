import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import './style.css';
import smsRoute from "./smsRoute";

createRoot(document.getElementById("root")).render(
  smsRoute,
)