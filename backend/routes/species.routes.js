import express from "express";
import {
  fetchAllSpecies,
  getSpeciesDetails,
} from "../controllers/species.controller.js";

const router = express.Router();

router.get("/", fetchAllSpecies);
router.get("/:id", getSpeciesDetails);

export default router;
