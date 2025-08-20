import { getAllSpecies, getSpeciesByIdWithImages } from "../models/speciesModel.js";

export const fetchAllSpecies = async (req, res) => {
  try {
    const species = await getAllSpecies();
    res.json(species);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur lors de la récupération des espèces" });
  }
};

export const getSpeciesDetails = async (req, res) => {
  const speciesId = req.params.id;
  try {
    const data = await getSpeciesByIdWithImages(speciesId);

    if (!data.species) {
      return res.status(404).json({ message: "Espèce non trouvée" });
    }

    res.json(data);
  } catch (err) {
    console.error("Erreur getSpeciesDetails:", err);
    res.status(500).json({ error: "Erreur serveur" });
  }
};
