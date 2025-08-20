import express from "express";
import { body, validationResult } from "express-validator";
import db from "../config/db.js";

const router = express.Router();

router.post(
  "/",
  [
    body("name").notEmpty().withMessage("Nom requis"),
    body("email").isEmail().withMessage("Email invalide"),
    body("message").notEmpty().withMessage("Message requis"),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });

    const { name, email, message } = req.body;

    try {
      await db.query(
        "INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)",
        [name, email, message]
      );
      res.status(200).json({ message: "Message bien reçu, merci !" });
    } catch (err) {
      console.error(err);
      res
        .status(500)
        .json({
          message: "Erreur serveur lors de l'enregistrement du message",
        });
    }
  }
);

export default router;
