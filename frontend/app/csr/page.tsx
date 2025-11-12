'use client'

// CSR - Client-Side Rendering
// This page is rendered in the browser

import { useEffect, useState } from 'react'
import MovieImage from '../components/MovieImage'

interface Movie {
  id: number
  title: string
  director: string
  year: number
  genre: string
  rating: number
  description: string
  poster: string
}

export default function CSRPage() {
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(true)
  const [timestamp, setTimestamp] = useState<string>('')

  useEffect(() => {
    // This runs in the browser
    setTimestamp(new Date().toLocaleString())
    
    fetch('http://localhost:3001/movies')
      .then(res => res.json())
      .then(data => {
        setMovies(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error fetching movies:', err)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
            <p className="text-gray-400">Loading movies...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Client-Side Rendering (CSR)</h1>
        <p className="text-gray-400 mb-4">
          This page is rendered in the browser using React hooks. The data is fetched after the component mounts.
        </p>
        <div className="bg-green-900/30 border border-green-700 rounded-lg p-4 mb-6">
          <p className="text-sm text-green-300">
            <strong>Rendered at:</strong> {timestamp}
          </p>
          <p className="text-sm text-green-300 mt-2">
            <strong>Total movies:</strong> {movies.length}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {movies.map((movie) => (
          <div key={movie.id} className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 hover:border-gray-600 transition-colors">
            <div className="h-48 overflow-hidden">
              <MovieImage 
                src={movie.poster} 
                alt={movie.title}
                fallbackClassName="bg-gradient-to-br from-green-600 to-teal-600"
              />
            </div>
            <div className="p-6">
              <h2 className="text-xl font-bold text-white mb-2">{movie.title}</h2>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">{movie.director}</span>
                <span className="text-sm text-gray-400">{movie.year}</span>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2 py-1 bg-green-600 text-white text-xs rounded">{movie.genre}</span>
                <span className="px-2 py-1 bg-yellow-600 text-white text-xs rounded">⭐ {movie.rating}</span>
              </div>
              <p className="text-sm text-gray-400 line-clamp-3">{movie.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

