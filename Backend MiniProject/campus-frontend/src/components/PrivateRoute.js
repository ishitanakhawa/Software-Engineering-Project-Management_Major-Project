import { Navigate } from "react-router-dom";

// if there's no token in localStorage, kick the user back to login
function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default PrivateRoute;
