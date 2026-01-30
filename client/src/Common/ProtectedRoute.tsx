import { Navigate } from "react-router-dom";

interface ProtectedRouteProps {
  element: JSX.Element;
}

const isAuthenticated = () => {
  // Check if user is authenticated (e.g., token in localStorage)
  return localStorage.getItem("token") !== null;
};

const ProtectedRoute = ({ element }: ProtectedRouteProps) => {
  return isAuthenticated() ? element : <Navigate to="/" replace />;
};

export default ProtectedRoute;
