"use client";

import { useEffect, useState } from "react";
import MovieImage from "../components/MovieImage";

interface Movie {
  id?: number;
  title: string;
  director: string;
  year: number;
  genre: string;
  rating: number;
  description: string;
  poster: string;
}

export default function CRUDPage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingMovie, setEditingMovie] = useState<Movie | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<Movie>({
    title: "",
    director: "",
    year: new Date().getFullYear(),
    genre: "",
    rating: 0,
    description: "",
    poster:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400",
  });

  // Fetch movies
  const fetchMovies = async () => {
    try {
      const res = await fetch("/api/movies");
      const data = await res.json();
      setMovies(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching movies:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  // Create movie
  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/movies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        await fetchMovies();
        resetForm();
        setShowForm(false);
      }
    } catch (error) {
      console.error("Error creating movie:", error);
    }
  };

  // Update movie
  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMovie?.id) return;

    try {
      const res = await fetch(`/api/movies/${editingMovie.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        await fetchMovies();
        resetForm();
        setEditingMovie(null);
        setShowForm(false);
      }
    } catch (error) {
      console.error("Error updating movie:", error);
    }
  };

  // Delete movie
  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this movie?")) return;

    try {
      const res = await fetch(`/api/movies/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        await fetchMovies();
      }
    } catch (error) {
      console.error("Error deleting movie:", error);
    }
  };

  // Start editing
  const startEdit = (movie: Movie) => {
    setEditingMovie(movie);
    setFormData(movie);
    setShowForm(true);
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      title: "",
      director: "",
      year: new Date().getFullYear(),
      genre: "",
      rating: 0,
      description: "",
      poster:
        "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400",
    });
    setEditingMovie(null);
  };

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
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">
              Movie CRUD Operations
            </h1>
            <p className="text-gray-400">
              Create, Read, Update, and Delete movies
            </p>
          </div>
          <button
            onClick={() => {
              resetForm();
              setShowForm(!showForm);
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition-colors"
          >
            {showForm ? "Cancel" : "+ Add Movie"}
          </button>
        </div>
      </div>

      {showForm && (
        <div className="bg-gray-800 rounded-lg p-6 mb-8 border border-gray-700">
          <h2 className="text-2xl font-bold text-white mb-4">
            {editingMovie ? "Edit Movie" : "Create New Movie"}
          </h2>
          <form
            onSubmit={editingMovie ? handleUpdate : handleCreate}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="w-full bg-gray-700 text-white rounded-lg px-4 py-2 border border-gray-600 focus:border-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Director
                </label>
                <input
                  type="text"
                  required
                  value={formData.director}
                  onChange={(e) =>
                    setFormData({ ...formData, director: e.target.value })
                  }
                  className="w-full bg-gray-700 text-white rounded-lg px-4 py-2 border border-gray-600 focus:border-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Year
                </label>
                <input
                  type="number"
                  required
                  value={formData.year}
                  onChange={(e) =>
                    setFormData({ ...formData, year: parseInt(e.target.value) })
                  }
                  className="w-full bg-gray-700 text-white rounded-lg px-4 py-2 border border-gray-600 focus:border-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Genre
                </label>
                <input
                  type="text"
                  required
                  value={formData.genre}
                  onChange={(e) =>
                    setFormData({ ...formData, genre: e.target.value })
                  }
                  className="w-full bg-gray-700 text-white rounded-lg px-4 py-2 border border-gray-600 focus:border-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Rating (0-10)
                </label>
                <input
                  type="number"
                  min="0"
                  max="10"
                  step="0.1"
                  required
                  value={formData.rating}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      rating: parseFloat(e.target.value),
                    })
                  }
                  className="w-full bg-gray-700 text-white rounded-lg px-4 py-2 border border-gray-600 focus:border-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Poster URL
                </label>
                <input
                  type="url"
                  value={formData.poster}
                  onChange={(e) =>
                    setFormData({ ...formData, poster: e.target.value })
                  }
                  className="w-full bg-gray-700 text-white rounded-lg px-4 py-2 border border-gray-600 focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Description
              </label>
              <textarea
                required
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                rows={4}
                className="w-full bg-gray-700 text-white rounded-lg px-4 py-2 border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div className="flex gap-4">
              <button
                type="submit"
                className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg transition-colors"
              >
                {editingMovie ? "Update Movie" : "Create Movie"}
              </button>
              <button
                type="button"
                onClick={() => {
                  resetForm();
                  setShowForm(false);
                }}
                className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-6 rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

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
                fallbackClassName="bg-gradient-to-br from-blue-600 to-purple-600"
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
                <span className="px-2 py-1 bg-blue-600 text-white text-xs rounded">
                  {movie.genre}
                </span>
                <span className="px-2 py-1 bg-yellow-600 text-white text-xs rounded">
                  ⭐ {movie.rating}
                </span>
              </div>
              <p className="text-sm text-gray-400 line-clamp-3 mb-4">
                {movie.description}
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => startEdit(movie)}
                  className="flex-1 bg-yellow-600 hover:bg-yellow-700 text-white font-bold py-2 px-4 rounded transition-colors text-sm"
                >
                  Edit
                </button>
                <button
                  onClick={() => movie.id && handleDelete(movie.id)}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition-colors text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {movies.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400 text-lg">
            No movies found. Create your first movie!
          </p>
        </div>
      )}
    </div>
  );
}
