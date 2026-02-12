import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/movies")
      .then((res) => {
        if (!res.ok) throw new Error("Server Error");
        return res.json();
      })
      .then((data) => {
        setMovies(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setMovies([]);
      });
  }, []);

  useEffect(() => {
    if (selectedId) {
      setLoading(true);
      fetch(`/api/movies/${selectedId}`)
        .then((res) => res.json())
        .then((data) => {
          setDetails(data);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Detail fetch error:", err);
          setLoading(false);
        });
    }
  }, [selectedId]);

  const handleBack = () => {
    setSelectedId(null);
    setDetails(null);
  };

  if (!selectedId) {
    return (
      <div className="app-container">
        <h1>Movie Library</h1>
        <div className="movie-grid">
          {movies && movies.length > 0 ? (
            movies.map((movie) => (
              <div
                key={movie.id}
                className="movie-card"
                onClick={() => setSelectedId(movie.id)}
              >
                <h3>{movie.title}</h3>
                <p className="tagline">{movie.tagline}</p>
                <p className="rating">Rating: {movie.vote_average}/10</p>
              </div>
            ))
          ) : (
            <div className="empty-state">
              <div className="loader"></div>
              <p>Curating your movie collection...</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <button className="back-btn" onClick={handleBack}>
        ← Back to List
      </button>
      {loading || !details ? (
        <div className="empty-state">
          <div className="loader"></div>
          <p>Loading details...</p>
        </div>
      ) : (
        <div className="details-view">
          <h2>{details.title}</h2>
          <hr />
          <p>
            <strong>Tagline:</strong> {details.tagline || "N/A"}
          </p>
          <p>
            <strong>Release Date:</strong>{" "}
            {new Date(details.release_date).toLocaleDateString()}
          </p>
          <p>
            <strong>Runtime:</strong> {details.runtime} minutes
          </p>
          <p>
            <strong>Vote Average:</strong> {details.vote_average}/10
          </p>
          <p>
            <strong>Overview:</strong> {details.overview}
          </p>
          <p>
            <strong>Budget:</strong> ${details.budget?.toLocaleString()}
          </p>
          <p>
            <strong>Revenue:</strong> ${details.revenue?.toLocaleString()}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
