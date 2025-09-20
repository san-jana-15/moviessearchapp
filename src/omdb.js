// src/services/omdb.js
const API_KEY = "961b95de"; 
const BASE_URL = "https://www.omdbapi.com/";

export async function searchMovies(query) {
  if (!query) return [];

  const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${query}`);
  const data = await res.json();

  if (data.Response === "True") {
    return data.Search;
  } else {
    return [];
  }
}
