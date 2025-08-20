import { useEffect, useState } from "react";
import ConfirmModal from "../components/ConfirmModal";

const API_BASE = import.meta.env.VITE_API_BASE;

const UserContributions = ({ userId, onBack }) => {
  const [contributions, setContributions] = useState([]);
  const [user, setUser] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [treeToDelete, setTreeToDelete] = useState(null);

  const fetchContributions = async () => {
    const res = await fetch(
      `${API_BASE}/api/admin/users/${userId}/contributions`,
      { credentials: "include" }
    );
    const data = await res.json();
    setContributions(data);
  };

  const fetchUser = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/users/${userId}`, {
        credentials: "include",
      });
      const data = await res.json();
      setUser(data);
    } catch (err) {
      console.error("Erreur utilisateur :", err);
    }
  };

  useEffect(() => {
    fetchContributions();
    fetchUser();
  }, [userId]);

  const handleConfirmDelete = (treeId) => {
    setTreeToDelete(treeId);
    setShowConfirmModal(true);
  };

  const handleDelete = async () => {
    if (!treeToDelete) return;
    try {
      const res = await fetch(`${API_BASE}/api/trees/${treeToDelete}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (res.ok) {
        fetchContributions();
        setShowConfirmModal(false);
        setTreeToDelete(null);
      } else {
        const errorText = await res.text();
        console.error(
          "Erreur suppression contribution:",
          res.status,
          errorText
        );
      }
    } catch (err) {
      console.error("Erreur suppression :", err);
    }
  };

  return (
    <div className="user-contributions">
      <button onClick={onBack}>← Retour à la liste des utilisateurs</button>
      <h2>
        Contributions de{" "}
        {user ? <strong>{user.name}</strong> : `l'utilisateur #${userId}`}
      </h2>

      {contributions.length === 0 ? (
        <p>Aucune contribution.</p>
      ) : (
        <ul>
          {contributions.map((tree) => (
            <li key={tree.tree_id}>
              <strong>{tree.latin_name}</strong>
              {tree.image_url && (
                <img
                  src={`${API_BASE}${tree.image_url}`}
                  alt={tree.latin_name}
                  style={{ width: "80px", display: "block", marginTop: "5px" }}
                />
              )}
              <button onClick={() => handleConfirmDelete(tree.tree_id)}>
                Supprimer
              </button>
            </li>
          ))}
        </ul>
      )}

      <ConfirmModal
        isOpen={showConfirmModal}
        title="Confirmation de suppression"
        message="Êtes-vous sûr de vouloir supprimer cette contribution ? Cette action est irréversible."
        onConfirm={handleDelete}
        onCancel={() => {
          setShowConfirmModal(false);
          setTreeToDelete(null);
        }}
        confirmText="Oui, supprimer"
        cancelText="Annuler"
      />
    </div>
  );
};

export default UserContributions;
