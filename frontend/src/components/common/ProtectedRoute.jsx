import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role }) {
  const token = localStorage.getItem("token");
  const userData = localStorage.getItem("user");

  const user = userData ? JSON.parse(userData) : null;

  // ❌ belum login
  if (!token || !user) {
    return <Navigate to="/" replace />;
  }

  // 🔥 HANDLE ROLE
  if (role) {
    // ADMIN boleh SUPER_ADMIN
    if (role === "ADMIN") {
      if (user.role !== "ADMIN" && user.role !== "SUPER_ADMIN") {
        return <Navigate to="/app/home" replace />;
      }
    } else {
      if (user.role !== role) {
        if (user.role === "ADMIN" || user.role === "SUPER_ADMIN") {
          return <Navigate to="/admin/dashboard" replace />;
        }
        return <Navigate to="/app/home" replace />;
      }
    }
  }

  return children;
}

export default ProtectedRoute;