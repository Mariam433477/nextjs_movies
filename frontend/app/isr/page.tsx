// ISR - Incremental Static Regeneration
// This page is pre-rendered at build time and regenerated every 10 seconds

import MovieImage from '../components/MovieImage'

interface Movie {
  id: number;
  title: string;
  director: string;
  year: number;
  genre: string;
  rating: number;
  description: string;
  poster: string;
}

async function getMovies(): Promise<Movie[]> {
  // This runs at build time and then regenerates every 10 seconds
  const res = await fetch("http://localhost:3001/movies", {
    next: { revalidate: 10 } as { revalidate: number }, // Revalidate every 10 seconds
  });

  if (!res.ok) {
    throw new Error("Failed to fetch movies");
  }

  return res.json();
}

export default async function ISRPage() {
  const movies = await getMovies();
  const timestamp = new Date().toLocaleString();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">
          Incremental Static Regeneration (ISR)
        </h1>
        <p className="text-gray-400 mb-4">
          This page is pre-rendered at build time and regenerated in the
          background every 10 seconds.
        </p>
        <div className="bg-orange-900/30 border border-orange-700 rounded-lg p-4 mb-6">
          <p className="text-sm text-orange-300">
            <strong>Last rendered at:</strong> {timestamp}
          </p>
          <p className="text-sm text-orange-300 mt-2">
            <strong>Total movies:</strong> {movies.length}
          </p>
          <p className="text-xs text-orange-400 mt-2">
            This page will automatically regenerate every 10 seconds in the
            background.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 hover:border-gray-600 transition-colors"
          >
            <div className="h-48 overflow-hidden">
              <MovieImage 
                src={movie.poster} 
                alt={movie.title}
                fallbackClassName="bg-gradient-to-br from-orange-600 to-red-600"
              />
            </div>
            <div className="p-6">
              <h2 className="text-xl font-bold text-white mb-2">
                {movie.title}
              </h2>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">{movie.director}</span>
                <span className="text-sm text-gray-400">{movie.year}</span>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2 py-1 bg-orange-600 text-white text-xs rounded">
                  {movie.genre}
                </span>
                <span className="px-2 py-1 bg-yellow-600 text-white text-xs rounded">
                  ⭐ {movie.rating}
                </span>
              </div>
              <p className="text-sm text-gray-400 line-clamp-3">
                {movie.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
