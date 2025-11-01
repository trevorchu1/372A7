import * as Joke from "../models/jokeModel.js";

export async function getCategories(_req, res) {
  try {
    const categories = await Joke.getCategories();
    return res.json(categories);
  } catch (err) {
    console.error("getCategories error:", err);
    return res.status(500).json({ error: "Failed to get categories." });
  }
}

export async function getJokesByCategory(req, res) {
  try {
    const { category } = req.params;
    // optional ?limit=#
    const limitRaw = req.query.limit;
    const limit = limitRaw ? Math.max(0, parseInt(limitRaw, 10) || 0) : undefined;

    const jokes = await Joke.getJokesByCategory(category, limit);
    if (jokes.length === 0) {
      return res.status(404).json({ error: "Category not found." });
    }
    return res.json(jokes);
  } catch (err) {
    console.error("getJokesByCategory error:", err);
    return res.status(500).json({ error: "Error retrieving jokes.", detail: err.message });
  }
}

export async function getRandom(_req, res) {
  try {
    const joke = await Joke.getRandomJoke();
    return res.json(joke);
  } catch (err) {
    console.error("getRandom error:", err);
    return res.status(500).json({ error: "Error fetching random joke.", detail: err.message });
  }
}

export async function addJoke(req, res) {
  try {
    const { category, setup, delivery } = req.body;

    if (!category || !setup || !delivery) {
      return res
        .status(400)
        .json({ error: "Missing parameters: category, setup, delivery are required." });
    }

    const updated = await Joke.addJoke(category, setup, delivery);
    return res.status(201).json(updated);
  } catch (err) {
    console.error("addJoke error:", err);
    return res.status(500).json({ error: "Error adding joke.", detail: err.message });
  }
}
