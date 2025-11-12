// SSG - Static Site Generation
// This page is pre-rendered at build time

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
  // This runs at build time
  const res = await fetch("http://localhost:3001/movies", {
    cache: "force-cache", // This caches the data at build time
  });

  if (!res.ok) {
    throw new Error("Failed to fetch movies");
  }

  return res.json();
}

export async function generateStaticParams() {
  // This function is used to generate static paths at build time
  return [];
}

export default async function SSGPage() {
  const movies = await getMovies();
  const buildTime = new Date().toLocaleString();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">
          Static Site Generation (SSG)
        </h1>
        <p className="text-gray-400 mb-4">
          This page is pre-rendered at build time. The HTML is generated once
          and served as static files.
        </p>
        <div className="bg-purple-900/30 border border-purple-700 rounded-lg p-4 mb-6">
          <p className="text-sm text-purple-300">
            <strong>Build time:</strong> {buildTime}
          </p>
          <p className="text-sm text-purple-300 mt-2">
            <strong>Total movies:</strong> {movies.length}
          </p>
          <p className="text-xs text-purple-400 mt-2">
            Note: This page was generated at build time. Refresh to see the same
            content.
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
                fallbackClassName="bg-gradient-to-br from-purple-600 to-pink-600"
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
                <span className="px-2 py-1 bg-purple-600 text-white text-xs rounded">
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
