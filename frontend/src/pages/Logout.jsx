import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

const Logout = () => {
  const [showModal, setShowModal] = useState(true);
  const navigate = useNavigate();
  const { setUser } = useAuth(); // ✅ get setUser from context

  useEffect(() => {
    const logout = async () => {
      try {
        await fetch("/api/auth/logout", {
          method: "POST",
          credentials: "include",
        });

        setUser(null); // ✅ Clear user from context
      } catch (err) {
        console.error("Erreur de déconnexion", err);
      }
    };
    logout();
  }, [setUser]);

  const handleClose = () => {
    setShowModal(false);
    navigate("/"); // Redirect to homepage
  };

  return (
    <>
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Déconnexion réussie</h3>
            <p>Vous avez été déconnecté avec succès.</p>
            <button onClick={handleClose}>OK</button>
          </div>
        </div>
      )}
    </>
  );
};

export default Logout;
