import express from "express";
import { getCategories, getJokesByCategory, getRandom, addJoke } from "../controllers/jokeController.js";

const router = express.Router();

router.get("/categories", getCategories);

router.get("/category/:category", getJokesByCategory);

router.get("/random", getRandom);

router.post("/joke/add", addJoke);

export default router;
