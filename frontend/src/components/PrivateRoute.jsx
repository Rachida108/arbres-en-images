import { Navigate, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";

const PrivateRoute = () => {
  const [auth, setAuth] = useState(null); // null = loading, false = not logged in, true = logged in

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/auth/me", {
          method: "GET",
          credentials: "include", // 👈 Needed to include the JWT cookie
        });

        if (res.ok) {
          setAuth(true);
        } else {
          setAuth(false);
        }
      } catch (err) {
        console.error("❌ Auth check failed:", err);
        setAuth(false);
      }
    };

    checkAuth();
  }, []);

  if (auth === null) return <div>Loading...</div>;
  if (auth === false) return <Navigate to="/login" replace />;

  return <Outlet />;
};

export default PrivateRoute;
