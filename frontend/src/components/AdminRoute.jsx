import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";

const AdminRoute = () => {
  const [isAdmin, setIsAdmin] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("/api/auth/me", { credentials: "include" });
        if (!res.ok) {
          setIsAdmin(false);
          return;
        }
        const user = await res.json();
        setIsAdmin(user.role === "admin");
      } catch {
        setIsAdmin(false);
      }
    };
    fetchUser();
  }, []);

  if (isAdmin === null) {
    return <p>Chargement...</p>; // or a spinner
  }

  if (!isAdmin) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />; // render child admin routes
};

export default AdminRoute;
