import { pool } from "../db/db.js";

export async function getCategories() {
  const sql = "SELECT DISTINCT category FROM jokes ORDER BY category ASC;";
  const result = await pool.query(sql);
  return result.rows.map(r => r.category);
}

export async function getJokesByCategory(category, limit) {
  let sql = "SELECT setup, delivery FROM jokes WHERE category = $1";
  const values = [category];

  if (typeof limit === "number" && limit > 0) {
    sql += " LIMIT $2";
    values.push(limit);
  }

  const result = await pool.query(sql, values);
  return result.rows;
}

export async function getRandomJoke() {
  const sql = "SELECT setup, delivery FROM jokes ORDER BY RANDOM() LIMIT 1;";
  const result = await pool.query(sql);
  return result.rows[0] || { setup: "No jokes yet!", delivery: "Add one below 👇" };
}

export async function addJoke(category, setup, delivery) {
  try {
    await pool.query(
      "INSERT INTO jokes (category, setup, delivery) VALUES ($1, $2, $3);",
      [category, setup, delivery]
    );
    return await getJokesByCategory(category);
  } catch (e) {
    console.error("DB insert failed:", e);
    throw e;
  }
}
