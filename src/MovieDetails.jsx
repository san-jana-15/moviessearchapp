import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const API_KEY = "961b95de";
const BASE_URL = "https://www.omdbapi.com/";

export default function MovieDetails() {
  const { imdbID } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function fetchMovie() {
      try {
        const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&i=${imdbID}&plot=full`);
        const data = await res.json();
        setMovie(data);
      } catch (err) {
        console.error(err);
      }
    }
    fetchMovie();
  }, [imdbID]);

  function addToFavorites(movie) {
    const stored = JSON.parse(localStorage.getItem("favorites") || "[]");
    if (!stored.find((m) => m.imdbID === movie.imdbID)) {
      stored.push(movie);
      localStorage.setItem("favorites", JSON.stringify(stored));
      alert(`${movie.Title} added to favorites!`);
    } else {
      alert(`${movie.Title} is already in favorites!`);
    }
  }

  if (!movie) return <p>Loading...</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{movie.Title}</h1>
      <div className="flex flex-col md:flex-row gap-6">
        <img
          src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Poster'}
          alt={movie.Title}
          className="w-full md:w-64 object-cover rounded"
        />
        <div className="flex-1">
          <p className="mb-2"><strong>Year:</strong> {movie.Year}</p>
          <p className="mb-2"><strong>Genre:</strong> {movie.Genre}</p>
          <p className="mb-2"><strong>Director:</strong> {movie.Director}</p>
          <p className="mb-2"><strong>Actors:</strong> {movie.Actors}</p>
          <p className="mb-2"><strong>IMDB Rating:</strong> {movie.imdbRating}</p>
          <p className="mt-4">{movie.Plot}</p>

          {/* Add to Favorites Button */}
          <button
            onClick={() => addToFavorites(movie)}
            className="mt-4 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            Add to Favorites
          </button>
        </div>
      </div>
    </div>
  );
}
