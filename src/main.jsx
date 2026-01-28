import { StrictMode } from "react";
import ReactDom from "react-dom/client";
import App from "./app";
import "./index.css";

const root = document.getElementById("root");

ReactDom.createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>
);
