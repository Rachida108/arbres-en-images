import db from "../config/db.js";

export const getTreesBySpeciesId = async (speciesId) => {
  const [rows] = await db.execute(
    "SELECT image_url FROM trees WHERE species_id = ?",
    [speciesId]
  );
  return rows;
};

export const insertTree = async (userId, speciesId, imageUrl) => {
  await db.execute(
    "INSERT INTO trees (user_id, species_id, image_url) VALUES (?, ?, ?)",
    [userId, speciesId, imageUrl]
  );
};

export const getTreesByUserId = async (userId) => {
  const [rows] = await db.execute(
    `SELECT trees.id, trees.image_url, trees.created_at, species.latin_name
     FROM trees
     JOIN species ON trees.species_id = species.id
     WHERE trees.user_id = ?
     ORDER BY trees.created_at DESC`,
    [userId]
  );
  return rows;
};

export const getLatestTreesFromDb = async () => {
  const [rows] = await db.query(
    `SELECT 
       t.image_url, 
       s.latin_name, 
       s.common_name,
       s.id
     FROM trees t
     JOIN species s ON t.species_id = s.id
     ORDER BY t.created_at DESC 
     LIMIT 5`
  );
  return rows;
};

// export const deleteTreeByIdAndUser = async (treeId, userId) => {
//   const [result] = await db.execute(
//     "DELETE FROM trees WHERE id = ? AND user_id = ?",
//     [treeId, userId]
//   );
//   return result.affectedRows;
// };


export const getTreeById = async (treeId) => {
  const [rows] = await db.execute(
    "SELECT * FROM trees WHERE id = ?",
    [treeId]
  );
  return rows[0]; // return the tree or undefined if not found
};

export const deleteTreeById = async (treeId) => {
  const [result] = await db.execute(
    "DELETE FROM trees WHERE id = ?",
    [treeId]
  );
  return result.affectedRows;
};
