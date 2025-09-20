import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favorites") || "[]");
    setFavorites(stored);
  }, []);

  function removeOne(imdbID) {
    const updated = favorites.filter((f) => f.imdbID !== imdbID);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Your favorites</h2>
      {favorites.length === 0 && <p>No favorites yet.</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {favorites.map((f) => (
          <div
            key={f.imdbID}
            className="bg-white rounded shadow p-3 flex flex-col"
          >
            <img
              src={
                f.Poster !== "N/A"
                  ? f.Poster
                  : "https://via.placeholder.com/300x450?text=No+Poster"
              }
              alt={f.Title}
              className="w-full h-48 object-cover rounded"
            />
            <div className="mt-2 flex-1">
              <h3 className="font-semibold">{f.Title}</h3>
              <p className="text-sm text-gray-600">{f.Year}</p>
            </div>
            <div className="mt-2 flex gap-3">
              <Link
                to={`/movie/${f.imdbID}`}
                className="text-blue-600 hover:underline"
              >
                View
              </Link>
              <button
                onClick={() => removeOne(f.imdbID)}
                className="text-red-600"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
