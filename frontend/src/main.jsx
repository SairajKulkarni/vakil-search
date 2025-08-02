import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import LawyersPage from "./pages/LawyersPage";
import "./index.css";
import LawyerProfile from "./pages/LawyerProfile";
import PaymentPage from "./pages/PaymentPage";
import ChooseRole from "./pages/ChooseRole";
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ChooseRole />} />
        <Route path="/home" element={<App />} />
        <Route path="/lawyers" element={<LawyersPage />} />
        <Route path="/lawyer/:id" element={<LawyerProfile />} />
        <Route path="/pay" element={<PaymentPage />} />;
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
