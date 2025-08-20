import db from "../config/db.js";

export const getAllSpecies = async () => {
  const [rows] = await db.execute(
    "SELECT id, latin_name FROM species ORDER BY latin_name"
  );
  return rows;
};

export const getSpeciesByIdWithImages = async (speciesId) => {
  const [speciesRows] = await db.query(
    `SELECT latin_name FROM species WHERE id = ?`,
    [speciesId]
  );

  if (speciesRows.length === 0) {
    return { species: null };
  }

  const species = speciesRows[0].latin_name;

  const [imageRows] = await db.query(
    `SELECT t.image_url, s.latin_name 
     FROM trees t
     JOIN species s ON t.species_id = s.id
     WHERE t.species_id = ?
     ORDER BY t.created_at DESC`,
    [speciesId]
  );

  return {
    species,
    images: imageRows,
  };
};
