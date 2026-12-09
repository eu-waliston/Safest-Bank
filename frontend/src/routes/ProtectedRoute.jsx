import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useDemoAuth } from "../auth/DemoAuthContext";

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useDemoAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/" replace state={{ from: location }} />;
  }

  return children;
};

export default ProtectedRoute;
