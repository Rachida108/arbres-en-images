import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

const Login = () => {
  const { setUser } = useAuth();
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [showModal, setShowModal] = useState(false);
  const [role, setRole] = useState(null); // Save user role for redirect
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
        credentials: "include", // include cookies
      });
      const data = await res.json();

      if (!res.ok) {
        return alert(data.message || "Erreur de connexion");
      }

      // Fetch current user info to get role and name
      const meRes = await fetch("/api/auth/me", { credentials: "include" });
      const user = await meRes.json();
      if (!meRes.ok) throw new Error("Not authenticated");

      setUser(user);
      setRole(user.role); // Save role for redirection
      setShowModal(true); // ✅ Show the modal
    } catch {
      alert("Erreur de connexion");
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    navigate(role === "admin" ? "/admin" : "/user");
  };

  return (
    <main className="auth-container">
      <h1>Connexion</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="email">
          Email
          <input
            type="email"
            id="email"
            name="email"
            value={credentials.email}
            onChange={handleChange}
            required
          />
        </label>
        <label htmlFor="password">
          Mot de passe
          <input
            type="password"
            id="password"
            name="password"
            value={credentials.password}
            onChange={handleChange}
            required
          />
        </label>
        <button type="submit">CONNEXION</button>
      </form>

      {/* ✅ Success Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Connexion réussie</h3>
            <p>Bienvenue sur votre tableau de bord.</p>
            <div className="modal-actions">
              <button onClick={handleModalClose}>OK</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Login;
