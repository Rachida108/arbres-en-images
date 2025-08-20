import db from "../config/db.js";

export const getUserContributions = async (userId) => {
  const [rows] = await db.query(
    `
    SELECT t.id AS tree_id, s.latin_name, s.common_name, t.image_url
    FROM trees t
    JOIN species s ON t.species_id = s.id
    WHERE t.user_id = ?
    ORDER BY s.latin_name ASC, s.common_name ASC
    `,
    [userId]
  );
  return rows;
};
