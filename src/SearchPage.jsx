// src/SearchPage.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { searchMovies } from "./omdb";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const results = await searchMovies(query);
      if (results.length === 0) {
        setError("No movies found.");
      }
      setMovies(results);
    } catch (err) {
      setError("Error fetching movies.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Search Bar */}
      <form
        onSubmit={handleSearch}
        className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-3"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search movies..."
          className="p-2 border rounded w-full"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white rounded px-4 py-2 hover:bg-blue-700"
        >
          Search
        </button>
      </form>

      {/* Loading / Error */}
      {loading && <p className="text-center">Loading...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}

      {/* Movie Results */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {movies.map((movie) => (
          <Link
            key={movie.imdbID}
            to={`/movie/${movie.imdbID}`}
            className="bg-white rounded shadow hover:shadow-lg transition p-2"
          >
            {movie.Poster && movie.Poster !== "N/A" ? (
              <img
                src={movie.Poster}
                alt={movie.Title}
                className="w-full h-64 object-cover rounded"
              />
            ) : (
              <div className="w-full h-64 bg-gray-200 flex items-center justify-center text-gray-500">
                No Image
              </div>
            )}
            <h2 className="mt-2 text-center font-semibold">{movie.Title}</h2>
            <p className="text-center text-sm text-gray-600">{movie.Year}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
