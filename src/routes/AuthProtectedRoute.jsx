import { Navigate, Outlet } from "react-router-dom";

const  AuthProtectedRoute= () => {
  const isAuthenticated = localStorage.getItem("accessToken");
  if (isAuthenticated) return <Navigate to="/todos" replace />;
  return <Outlet />;
};

export default AuthProtectedRoute;