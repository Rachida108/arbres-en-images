import express from "express";
import multer from "multer";
import path from "path";

import {
  getTreesBySpecies,
  saveTree,
  getMyTrees,
  getLatestTrees,
  deleteTree,
} from "../controllers/tree.controller.js";

import { authenticate } from "../middlewares/authMiddleware.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() + "-" + Math.round(Math.random() * 1e9) + path.extname(file.originalname);
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

router.get("/species/:id", getTreesBySpecies);
router.get("/latest", getLatestTrees);
router.get("/my", authenticate, getMyTrees);
router.post("/upload", authenticate, upload.single("image"), saveTree);
router.delete("/:id", authenticate, deleteTree);

export default router;
