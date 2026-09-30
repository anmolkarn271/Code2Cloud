import { Routes, Route } from "react-router-dom";

import LandingPage from "../pages/Landing/LandingPage";
import LoginPage from "../pages/Login/LoginPage";
import RegisterPage from "../pages/Register/RegisterPage";
import DashboardPage from "../pages/Dashboard/DashboardPage";
import CreateProjectPage from "../pages/Projects/CreateProjectPage";
import ProjectsPage from "../pages/Projects/ProjectsPage";
import DeploymentsPage from "../pages/Deployments/DeploymentsPage";
import MonitoringPage from "../pages/Monitoring/MonitoringPage";
import SettingsPage from "../pages/Settings/SettingsPage";


import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      <Route path="/login" element={<LoginPage />} />

      <Route path="/register" element={<RegisterPage />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/projects/new" element={<CreateProjectPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/deployments" element={<DeploymentsPage />} />
        <Route path="/monitoring" element={<MonitoringPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;