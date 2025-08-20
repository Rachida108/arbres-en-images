import express from "express";
import db from "../config/db.js";

const router = express.Router();

// GET /api/users
router.get("/", async (req, res) => {
  try {
    const [users] = await db.query(
      "SELECT id, name, email, role, created_at FROM users"
    );
    res.json(users);
  } catch (err) {
    console.error("❌ Error fetching users:", err);
    res.status(500).json({ error: "Failed to load users" });
  }
});

//PUT /api/users/:id
router.put("/:id", async (req, res) => {
  const { name, email } = req.body;
  const userId = req.params.id;

  try {
    await db.query("UPDATE users SET name = ?, email = ? WHERE id = ?", [
      name,
      email,
      userId,
    ]);
    res.json({ message: "Utilisateur mis à jour" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur lors de la mise à jour" });
  }
});

// DELETE /api/users/:id
router.delete("/:id", async (req, res) => {
  const userId = req.params.id;

  try {
    await db.query("DELETE FROM users WHERE id = ?", [userId]);
    res.json({ message: "Utilisateur supprimé" });
  } catch (err) {
    console.error("❌ Error deleting user:", err);
    res.status(500).json({ error: "Erreur lors de la suppression" });
  }
});

// GET /api/users/:id
router.get("/:id", async (req, res) => {
  const userId = req.params.id;

  try {
    const [rows] = await db.query(
      "SELECT id, name, email, role, created_at FROM users WHERE id = ?",
      [userId]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Utilisateur non trouvé" });
    }

    res.json(rows[0]);
  } catch (err) {
    console.error("❌ Erreur lors de la récupération de l'utilisateur :", err);
    res
      .status(500)
      .json({ error: "Erreur lors de la récupération de l'utilisateur" });
  }
});

// GET /api/users/:id/contributions
router.get("/:id/contributions", async (req, res) => {
  const userId = req.params.id;

  try {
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

    res.json(rows);
  } catch (err) {
    console.error("❌ Error fetching contributions:", err);
    res
      .status(500)
      .json({ error: "Erreur lors du chargement des contributions" });
  }
});

export default router;
