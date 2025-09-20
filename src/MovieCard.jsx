import React from 'react'
import { Link } from 'react-router-dom'


export default function MovieCard({ movie }){
return (
<article className="bg-white rounded shadow overflow-hidden">
<Link to={`/movie/${movie.imdbID}`}>
<img src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Poster'} alt={movie.Title} className="w-full h-64 object-cover" />
</Link>
<div className="p-3">
<h3 className="font-semibold text-lg">{movie.Title}</h3>
<p className="text-sm text-gray-600">{movie.Year} • {movie.Type}</p>
<div className="mt-3">
<Link to={`/movie/${movie.imdbID}`} className="text-sm text-blue-600 hover:underline">View details</Link>
</div>
</div>
</article>
)
}