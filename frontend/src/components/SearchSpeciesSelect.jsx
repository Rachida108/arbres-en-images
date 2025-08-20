import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const SearchSpeciesSelect = () => {
  const [speciesList, setSpeciesList] = useState([]);
  const [selectedSpecies, setSelectedSpecies] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const fetchSpecies = async () => {
      try {
        const res = await fetch("/api/species", { cache: "no-store" });
        const data = await res.json();
        setSpeciesList(data);
      } catch (err) {
        console.error("Erreur lors de la récupération des espèces :", err);
      }
    };
    fetchSpecies();
  }, []);

  // Reset the select value when pathname changes
  useEffect(() => {
    setSelectedSpecies("");
  }, [location.pathname]);

  const handleSelectChange = (e) => {
    const id = e.target.value;
    setSelectedSpecies(id);
    if (id) navigate(`/species/${id}`);
  };

  return (
    <div className="search-species-select">
      <label className="visually-hidden" htmlFor="rechercher">
        Rechercher un arbre
      </label>
      <select
        id="rechercher"
        onChange={handleSelectChange}
        value={selectedSpecies}
      >
        <option value="">Sélectionner une espèce</option>
        {speciesList.map(({ id, latin_name }) => (
          <option key={id} value={id}>
            {latin_name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SearchSpeciesSelect;
