import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ImageSlider from "./ImageSlider";

const API_BASE = import.meta.env.VITE_API_BASE;

const TreeSpecies = () => {
  const { id } = useParams();
  const [species, setSpecies] = useState({ name: "", images: [] });
  const [status, setStatus] = useState("idle"); // idle | loading | error

  useEffect(() => {
    const fetchSpecies = async () => {
      setStatus("loading");
      try {
        const res = await fetch(`${API_BASE}/api/species/${id}`);
        const data = await res.json();
        console.log("✅ Données récupérées pour species :", data); // Ajoute ceci
        setSpecies({ name: data.species, images: data.images });
        setStatus("success");
      } catch (err) {
        console.error("Erreur de chargement", err);
        setStatus("error");
      }
    };
    fetchSpecies();
  }, [id]);

  return (
    <main className="tree-species">
      <h1>{species.name}</h1>

      {status === "loading" && <p>Chargement en cours…</p>}
      {status === "error" && (
        <p>Impossible de récupérer les données de cette espèce.</p>
      )}

      {status === "success" && (
        species.images.length ? (
          <ImageSlider images={species.images} />
        ) : (
          <p id="result">Aucune image trouvée pour cette espèce.</p>
        )
      )}
    </main>
  );
};

export default TreeSpecies;
