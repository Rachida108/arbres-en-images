import express from "express";
import { authenticate } from "../middlewares/authMiddleware.js";
import { isAdmin } from "../middlewares/roleMiddleware.js";
import { getUserContributions } from "../models/adminModel.js";

const router = express.Router();

router.get(
  "/users/:id/contributions",
  authenticate,
  isAdmin,
  async (req, res) => {
    const userId = req.params.id;
    try {
      const rows = await getUserContributions(userId);
      res.json(rows);
    } catch (err) {
      console.error("Erreur lors de la récupération des contributions :", err);
      res.status(500).json({ error: "Erreur serveur" });
    }
  }
);

export default router;
