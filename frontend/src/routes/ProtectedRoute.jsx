import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useDemoAuth } from "../auth/DemoAuthContext";

const ProtectedRoute = () => {
  const { isAuthenticated } = useDemoAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/" replace state={{ from: location }} />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
