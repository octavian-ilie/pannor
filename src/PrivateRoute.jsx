import { Navigate } from 'react-router-dom';
import { useAuth } from "./context/auth";

function PrivateRoute({ children }) {
  return useAuth() ? children : <Navigate to="/signin" replace />;
}

export default PrivateRoute;
