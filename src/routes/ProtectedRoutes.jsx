import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoutes = ({ authUser }) => {
  return authUser ? <Outlet /> : <Navigate to="/" />;
};

export default ProtectedRoutes;