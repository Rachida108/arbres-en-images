import { useState, useEffect } from "react";
import ConfirmModal from "../components/ConfirmModal";

const API_BASE = import.meta.env.VITE_API_BASE;

const UserDashboard = () => {
  const [image, setImage] = useState(null);
  const [treeData, setTreeData] = useState({ speciesId: "" });
  const [speciesList, setSpeciesList] = useState([]);
  const [myTrees, setMyTrees] = useState([]);
  const [treeToDelete, setTreeToDelete] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
const [uploadModal, setUploadModal] = useState({ open: false, msg: "" });

  useEffect(() => {
    fetchSpecies();
    fetchUserTrees();
  }, []);

  const fetchSpecies = async () => {
    try {
      const res = await fetch("/api/species");
      const data = await res.json();
      setSpeciesList(data);
    } catch (err) {
      console.error("Erreur récupération espèces :", err);
    }
  };

  const fetchUserTrees = async () => {
    try {
      const res = await fetch("/api/trees/my", { credentials: "include" });
      const data = await res.json();
      setMyTrees(data);
    } catch (err) {
      console.error("Erreur récupération de vos contributions :", err);
    }
  };

  const handleUpload = (e) => {
    const file = e.target.files[0];
    setImage(file);
  };

  const handleChange = (e) => {
    setTreeData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  const formData = new FormData();
  formData.append("image", image);
  formData.append("speciesId", treeData.speciesId);

  try {
    const res = await fetch("/api/trees/upload", {
      method: "POST",
      body: formData,
      credentials: "include",
    });

    const data = await res.json();

    if (res.ok) {
      setUploadModal({
        open: true,
        msg: "✅ Votre contribution a bien été envoyée !",
      });
      setImage(null);
      setTreeData({ speciesId: "" });
      fetchUserTrees(); // refresh list
    } else {
      setUploadModal({
        open: true,
        msg: data.message || "❌ Erreur lors de l’envoi.",
      });
    }
  } catch (err) {
    console.error("Erreur upload:", err);
    setUploadModal({
      open: true,
      msg: "❌ Erreur de connexion au serveur.",
    });
  }
};


  const handleDelete = async () => {
    if (!treeToDelete) return;

    try {
      const res = await fetch(`/api/trees/${treeToDelete.id}`, {
        method: "DELETE",
        credentials: "include",
      });

      const data = await res.json();
      console.log("Résultat suppression :", res.status, data);

      if (res.ok) {
        setShowConfirmModal(false);
        setTreeToDelete(null);
        fetchUserTrees();
      } else {
        alert("Erreur lors de la suppression.");
      }
    } catch (err) {
      console.error("Erreur suppression :", err);
    }
  };

  return (
    <main className="user-dashboard">
      <h1>Mon espace</h1>

      <section className="upload-section">
        <h2>Uploader une photo</h2>
        <form onSubmit={handleSubmit}>
          <label htmlFor="uploader-photo">Sélectionner une photo</label>
          <input
            type="file"
            id="uploader-photo"
            accept="image/*"
            onChange={handleUpload}
          />
          {image && (
            <img
              src={URL.createObjectURL(image)}
              alt="Prévisualisation"
              width="200"
            />
          )}
          <label htmlFor="species-select">Espèce de l’arbre</label>
          <select
            id="species-select"
            name="speciesId"
            value={treeData.speciesId}
            onChange={handleChange}
            required
          >
            <option value="">Sélectionner une espèce</option>
            {speciesList.map((species) => (
              <option key={species.id} value={species.id}>
                {species.latin_name}
              </option>
            ))}
          </select>
          <button type="submit">UPLOAD</button>
        </form>
      </section>

      <section className="my-contributions">
        <h2>Mes contributions</h2>
        {myTrees.length === 0 ? (
          <p>Aucune contribution pour le moment.</p>
        ) : (
          <ul className="tree-list">
            {myTrees.map((tree) => (
              <li key={tree.id} className="tree-item">
                <img
                  src={`${API_BASE}${tree.image_url}`}
                  alt=""
                  aria-hidden="true"
                  width="150"
                />
                <p>
                  <strong>Espèce :</strong> {tree.latin_name}
                </p>
                <p>
                  <strong>Ajouté le :</strong>{" "}
                  {new Date(tree.created_at).toLocaleDateString("fr-FR")}
                </p>

                <button
                  onClick={() => {
                    setTreeToDelete(tree);
                    setShowConfirmModal(true);
                  }}
                >
                  Supprimer
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="account-section">
        <h2>Mon compte</h2>
        <p>
          Si vous souhaitez supprimer votre compte utilisateur, merci d'écrire à
          l'administrateur du site via le formulaire de contact.
        </p>
      </section>

     <ConfirmModal
      isOpen={uploadModal.open}
      title="Information"
      message={uploadModal.msg}
      onCancel={() => setUploadModal({ open: false, msg: "" })}
      cancelText="Fermer"
    />

    {/* modale suppression */}
    <ConfirmModal
      isOpen={showConfirmModal}
      title="⚠️ Confirmer la suppression"
      message="Êtes-vous sûr de vouloir supprimer cette contribution ? Cette action est irréversible."
      onConfirm={handleDelete}
      onCancel={() => {
        setShowConfirmModal(false);
        setTreeToDelete(null);
      }}
      confirmText="Oui, supprimer"
      cancelText="Annuler"
    />

    </main>
  );
};

export default UserDashboard;
