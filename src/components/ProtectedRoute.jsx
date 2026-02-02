import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {

  const isLoggedIn = true; // example

  if (!isLoggedIn) {
    return <Navigate to="/login" />;
  }

  return children; // 
}

export default ProtectedRoute;
