import { useEffect, useState } from "react";

const UserManagement = ({ onViewContributions }) => {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null); // holds user being edited
  const [userToDelete, setUserToDelete] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const res = await fetch("/api/users");
    const data = await res.json();
    setUsers(data);
  };

  const deleteUser = async (id) => {
    try {
      const res = await fetch(`/api/users/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error(`Failed to delete user: ${res.status}`);
      console.log(`✅ User ${id} deleted`);
      fetchUsers();
    } catch (error) {
      console.error("❌ Delete failed:", error);
      alert("Erreur lors de la suppression de l'utilisateur");
    }
  };

  const updateUser = async () => {
    if (!editingUser) return;

    await fetch(`/api/users/${editingUser.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: editingUser.name,
        email: editingUser.email,
      }),
    });

    setEditingUser(null);
    fetchUsers();
  };

  return (
    <div className="user-management">
      <h2>
        {editingUser ? "Modifier l'utilisateur" : "Liste des utilisateurs"}
      </h2>

      {editingUser && (
        <>
          <input
            placeholder="Nom"
            value={editingUser.name}
            onChange={(e) =>
              setEditingUser({ ...editingUser, name: e.target.value })
            }
          />
          <input
            placeholder="Email"
            value={editingUser.email}
            onChange={(e) =>
              setEditingUser({ ...editingUser, email: e.target.value })
            }
          />
          <button onClick={updateUser}>Mettre à jour</button>
        </>
      )}

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <div className="user-info">
              {user.name} ({user.email})
            </div>
            <div className="user-actions">
              <button
                onClick={() => onViewContributions(user.id)}
                aria-label="Voir contributions"
                title="Voir contributions"
              >
                📷
              </button>
              <button
                onClick={() => {
                  setUserToDelete(user);
                  setShowConfirmModal(true);
                }}
                aria-label="Supprimer l'utilisateur"
                title="Supprimer"
              >
                🗑️
              </button>
              <button
                onClick={() => setEditingUser(user)}
                aria-label="Modifier l'utilisateur"
                title="Modifier"
              >
                ✏️
              </button>
            </div>
          </li>
        ))}
      </ul>

      {showConfirmModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>⚠️ Supprimer l'utilisateur ?</h3>
            <p>
              Vous êtes sur le point de supprimer{" "}
              <strong>{userToDelete?.name}</strong>. Cette action est
              irréversible.
            </p>
            <div className="modal-actions">
              <button
                onClick={async () => {
                  await deleteUser(userToDelete.id);
                  setUserToDelete(null);
                  setShowConfirmModal(false);
                }}
              >
                Confirmer
              </button>
              <button
                onClick={() => {
                  setShowConfirmModal(false);
                  setUserToDelete(null);
                }}
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;
