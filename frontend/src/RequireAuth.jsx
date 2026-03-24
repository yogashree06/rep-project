import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { isAuthenticated } from "./utils/auth";

export default function RequireAuth({ children }){
  const location = useLocation();
  if(!isAuthenticated()){
    const redirect = `/login?next=${encodeURIComponent(location.pathname + location.search)}`;
    return <Navigate to={redirect} replace />;
  }
  return children;
}


