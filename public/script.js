const API = "/jokebook";


const randomSection   = document.getElementById("random");
const categoriesList  = document.getElementById("categories");
const jokesList       = document.getElementById("jokes");
const addForm         = document.getElementById("addJokeForm");

const searchInput     = document.getElementById("searchCategory");
const limitInput      = document.getElementById("limitInput");

function showError(targetEl, err) {
  const msg =
    typeof err === "string"
      ? err
      : err?.error || err?.detail || "Unknown error (check DevTools Console)";
  targetEl.innerHTML = `<li style="color:#b00020">Error: ${msg}</li>`;
}

async function apiGet(path) {
  const res = await fetch(`${API}${path}`);
  let data;
  try { data = await res.json(); } catch { data = {}; }
  if (!res.ok) throw data;
  return data;
}

async function apiPost(path, body) {
  const res = await fetch(`${API}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  let data;
  try { data = await res.json(); } catch { data = {}; }
  if (!res.ok) throw data;
  return data;
}

async function loadRandom() {
  try {
    const joke = await apiGet("/random");
    randomSection.innerHTML = `<p>${joke.setup}</p><p><b>${joke.delivery}</b></p>`;
  } catch (e) {
    randomSection.innerHTML = `<p>Could not load random joke.</p>`;
    console.error("loadRandom error:", e);
  }
}

async function loadCategories() {
  try {
    const categories = await apiGet("/categories");
    categoriesList.innerHTML = "";
    categories.forEach((c) => {
      const li = document.createElement("li");
      li.textContent = c;
      li.style.cursor = "pointer";
      li.title = "Click to show jokes in this category (uses Limit if set)";
      li.onclick = () => loadCategory(c); // uses current limitInput value
      categoriesList.appendChild(li);
    });
  } catch (e) {
    categoriesList.innerHTML = "";
    showError(categoriesList, e);
    console.error("loadCategories error:", e);
  }
}

function buildCategoryUrl(cat) {
  let url = `/category/${encodeURIComponent(cat)}`;
  const lim = parseInt(limitInput.value, 10);
  if (!Number.isNaN(lim) && lim > 0) {
    url += `?limit=${lim}`;
  }
  return url;
}

async function loadCategory(cat) {
  try {
    const url = buildCategoryUrl(cat);
    const jokes = await apiGet(url);
    jokesList.innerHTML = jokes
      .map((j) => `<li>${j.setup} — <b>${j.delivery}</b></li>`)
      .join("");
  } catch (e) {
    jokesList.innerHTML = "";
    showError(jokesList, e);
    console.error("loadCategory error:", e);
  }
}

addForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const formData = new FormData(addForm);
  const body = Object.fromEntries(formData.entries()); 

  try {
    const updated = await apiPost("/joke/add", body);
    const cat = body.category;
    const lim = parseInt(limitInput.value, 10);
    if (!Number.isNaN(lim) && lim > 0) {
      await loadCategory(cat);
    } else {
      jokesList.innerHTML = updated
        .map((j) => `<li>${j.setup} — <b>${j.delivery}</b></li>`)
        .join("");
    }
    addForm.reset();
  } catch (e) {
    showError(jokesList, e);
    console.error("addForm submit error:", e);
  }
});

document.getElementById("showCategories").onclick = loadCategories;
document.getElementById("searchBtn").onclick = () => {
  const cat = searchInput.value.trim();
  if (cat) loadCategory(cat);
};

loadRandom();
