const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
const PORT = 3001;

// path.resolve ensures the path is correct regardless of where npm run is called from
const moviesDataPath = path.resolve(__dirname, "movies_metadata.json");

/**
 * Helper to read and parse movies from JSON file.
 * Included try-catch and existence checks to prevent server crashes.
 */
const getMoviesData = () => {
  try {
    if (!fs.existsSync(moviesDataPath)) {
      console.log("❌ File not found at:", moviesDataPath);
      return [];
    }
    const data = fs.readFileSync(moviesDataPath, "utf8");
    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading or parsing data file:", err);
    return [];
  }
};

// API: List all movies (Screen 1)
app.get("/api/movies", (req, res) => {
  const movies = getMoviesData();

  // If no movies, return empty array to keep frontend from crashing
  if (!movies || movies.length === 0) {
    return res.json([]);
  }

  // Requirement: return title, tagline, and vote_average
  const listData = movies.map((m) => ({
    id: m.id,
    title: m.title,
    tagline: m.tagline,
    vote_average: m.vote_average,
  }));

  res.json(listData);
});

// API: Get single movie detail by ID (Screen 2)
app.get("/api/movies/:id", (req, res) => {
  try {
    const movies = getMoviesData();
    const movie = movies.find((m) => String(m.id) === req.params.id);

    if (!movie) {
      return res.status(404).json({ error: "Movie not found" });
    }

    res.json(movie);
  } catch (err) {
    console.error("Error fetching single movie:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📂 Looking for data at: ${moviesDataPath}`);
});
