import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.jsx";
import { AppRoutes } from "./routes/Routes.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AppRoutes /> 
  </BrowserRouter>
);
