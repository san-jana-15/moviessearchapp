import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import SearchPage from './SearchPage'
import MovieDetails from './MovieDetails'
import FavoritesPage from './FavoritesPage'


export default function App(){
return (
<div className="min-h-screen bg-gray-50 text-gray-900">
<header className="bg-white shadow">
<div className="container mx-auto px-4 py-4 flex justify-between items-center">
<Link to="/" className="text-2xl font-bold">🎬 Movies Search</Link>
<nav className="space-x-4">
<Link to="/" className="hover:underline">Search</Link>
<Link to="/favorites" className="hover:underline">Favorites</Link>
</nav>
</div>
</header>
<main className="container mx-auto px-4 py-8">
<Routes>
<Route path="/" element={<SearchPage/>} />
<Route path="/movie/:imdbID" element={<MovieDetails/>} />
<Route path="/favorites" element={<FavoritesPage/>} />
</Routes>
</main>
</div>
)
}