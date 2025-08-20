import {
  getTreesBySpeciesId,
  insertTree,
  getTreesByUserId,
  getLatestTreesFromDb,
  // deleteTreeByIdAndUser,
  getTreeById,
  deleteTreeById,
} from "../models/treeModel.js";

export const getTreesBySpecies = async (req, res) => {
  try {
    const trees = await getTreesBySpeciesId(req.params.id);
    res.json(trees);
  } catch {
    res.status(500).json({ message: "Erreur serveur." });
  }
};

export const saveTree = async (req, res) => {
  const { speciesId } = req.body;
  const image = req.file;
  const userId = req.user.id;

  if (!speciesId || !image) {
    return res.status(400).json({ message: "Tous les champs sont requis." });
  }

  try {
    const imageUrl = `/uploads/${image.filename}`;
    await insertTree(userId, speciesId, imageUrl);
    res.status(201).json({ message: "Arbre enregistré avec succès." });
  } catch (err) {
    console.error("Erreur lors de l'enregistrement :", err);
    res.status(500).json({ message: "Erreur serveur." });
  }
};

export const getMyTrees = async (req, res) => {
  try {
    const trees = await getTreesByUserId(req.user.id);
    res.json(trees);
  } catch (err) {
    console.error("Erreur récupération contributions :", err);
    res.status(500).json({ message: "Erreur serveur." });
  }
};

export const getLatestTrees = async (req, res) => {
  try {
    const trees = await getLatestTreesFromDb();
    res.json(trees);
  } catch (err) {
    console.error("Erreur lors de la récupération des dernières contributions :", err);
    res.status(500).json({ error: "Erreur serveur" });
  }
};

export const deleteTree = async (req, res) => {
  const treeId = req.params.id;
  const user = req.user;

  try {
    const tree = await getTreeById(treeId);

    if (!tree) {
      return res.status(404).json({ message: "Arbre introuvable." });
    }

    const isOwner = tree.user_id === user.id;
    const isAdmin = user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: "Suppression non autorisée." });
    }

    await deleteTreeById(treeId);
    res.json({ message: "Arbre supprimé avec succès." });
  } catch (err) {
    console.error("Erreur suppression arbre :", err);
    res.status(500).json({ message: "Erreur serveur." });
  }
};
