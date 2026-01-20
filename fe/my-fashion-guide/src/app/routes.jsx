import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import HomePage from "../pages/HomePage";
import SeasonPage from "../pages/SeasonPage";
import StyleDetailPage from "../pages/StyleDetailPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/season/:seasonKey" element={<SeasonPage />} />
      <Route path="/season/:seasonKey/style/:styleKey" element={<StyleDetailPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
