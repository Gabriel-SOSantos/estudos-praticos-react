import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import Contador from "./pages/Contador";
import App from "./App";

import AdivinheONumero from "./pages/AdivinheONumero";

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/contador" element={<Contador />} />
      <Route path="/advinhe-o-numero" element={<AdivinheONumero />} />
    </Routes>
  </BrowserRouter>,
);
