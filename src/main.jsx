import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Toaster } from "sonner";
import i18n from "./lang/i18n.js";

createRoot(document.getElementById("root")).render(
  <>
    <App />
    <Toaster position="top-center" richColors />
  </>,
);
