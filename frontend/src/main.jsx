
import React from "react";
import Report from "./Report.jsx";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App.jsx";
import Setup from "./Setup.jsx";
import Interview from "./Interview.jsx";

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/report" element={<Report />} />
        <Route path="/" element={<App />} />
        <Route path="/setup" element={<Setup />} />
        <Route path="/interview" element={<Interview />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
