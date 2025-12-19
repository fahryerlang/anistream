"use client";

import { useState } from "react";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  X,
  Save,
  Tag,
  Film,
  Palette,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Mock genres data
const mockGenres = [
  { id: "1", name: "Action", slug: "action", contentCount: 45, color: "#EF4444" },
  { id: "2", name: "Adventure", slug: "adventure", contentCount: 38, color: "#F97316" },
  { id: "3", name: "Comedy", slug: "comedy", contentCount: 32, color: "#EAB308" },
  { id: "4", name: "Drama", slug: "drama", contentCount: 28, color: "#22C55E" },
  { id: "5", name: "Fantasy", slug: "fantasy", contentCount: 42, color: "#8B5CF6" },
  { id: "6", name: "Horror", slug: "horror", contentCount: 15, color: "#1F2937" },
  { id: "7", name: "Mystery", slug: "mystery", contentCount: 18, color: "#6366F1" },
  { id: "8", name: "Romance", slug: "romance", contentCount: 35, color: "#EC4899" },
  { id: "9", name: "Sci-Fi", slug: "sci-fi", contentCount: 22, color: "#06B6D4" },
  { id: "10", name: "Slice of Life", slug: "slice-of-life", contentCount: 25, color: "#84CC16" },
  { id: "11", name: "Supernatural", slug: "supernatural", contentCount: 20, color: "#A855F7" },
  { id: "12", name: "Thriller", slug: "thriller", contentCount: 16, color: "#DC2626" },
  { id: "13", name: "Shounen", slug: "shounen", contentCount: 30, color: "#3B82F6" },
  { id: "14", name: "Shoujo", slug: "shoujo", contentCount: 18, color: "#F472B6" },
  { id: "15", name: "Seinen", slug: "seinen", contentCount: 24, color: "#64748B" },
  { id: "16", name: "Josei", slug: "josei", contentCount: 12, color: "#FB7185" },
];

const colorOptions = [
  "#EF4444", "#F97316", "#EAB308", "#22C55E", "#14B8A6",
  "#06B6D4", "#3B82F6", "#6366F1", "#8B5CF6", "#A855F7",
  "#EC4899", "#F472B6", "#FB7185", "#64748B", "#1F2937",
];

interface GenreFormData {
  name: string;
  slug: string;
  color: string;
}

const initialFormData: GenreFormData = {
  name: "",
  slug: "",
  color: "#8B5CF6",
};

export default function GenreManagement() {
  const [genres, setGenres] = useState(mockGenres);
  const [searchQuery, setSearchQuery] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingGenre, setEditingGenre] = useState<typeof mockGenres[0] | null>(null);
  const [formData, setFormData] = useState<GenreFormData>(initialFormData);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);

  // Filter genres
  const filteredGenres = genres.filter((genre) =>
    genre.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Stats
  const totalContent = genres.reduce((sum, genre) => sum + genre.contentCount, 0);

  const handleOpenModal = (genre?: typeof mockGenres[0]) => {
    if (genre) {
      setEditingGenre(genre);
      setFormData({
        name: genre.name,
        slug: genre.slug,
        color: genre.color,
      });
    } else {
      setEditingGenre(null);
      setFormData(initialFormData);
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingGenre(null);
    setFormData(initialFormData);
  };

  const handleNameChange = (name: string) => {
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    setFormData({ ...formData, name, slug });
  };

  const handleSave = () => {
    if (editingGenre) {
      setGenres(
        genres.map((genre) =>
          genre.id === editingGenre.id
            ? {
                ...genre,
                name: formData.name,
                slug: formData.slug,
                color: formData.color,
              }
            : genre
        )
      );
    } else {
      const newGenre = {
        id: String(genres.length + 1),
        name: formData.name,
        slug: formData.slug,
        color: formData.color,
        contentCount: 0,
      };
      setGenres([...genres, newGenre]);
    }
    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    setGenres(genres.filter((genre) => genre.id !== id));
    setShowDeleteConfirm(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Genre Management</h1>
          <p className="text-zinc-400 mt-1">
            Manage genres and categories for your content
          </p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Genre
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-500/10 rounded-lg">
              <Tag className="w-5 h-5 text-purple-500" />
            </div>
            <div>
              <p className="text-zinc-400 text-sm">Total Genres</p>
              <p className="text-xl font-bold text-white">{genres.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/10 rounded-lg">
              <Film className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <p className="text-zinc-400 text-sm">Total Content</p>
              <p className="text-xl font-bold text-white">{totalContent}</p>
            </div>
          </div>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-500/10 rounded-lg">
              <Palette className="w-5 h-5 text-green-500" />
            </div>
            <div>
              <p className="text-zinc-400 text-sm">Avg. per Genre</p>
              <p className="text-xl font-bold text-white">
                {Math.round(totalContent / genres.length)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
        <input
          type="text"
          placeholder="Search genres..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder:text-zinc-500 focus:outline-none focus:border-purple-500 transition-colors"
        />
      </div>

      {/* Genres Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredGenres.map((genre) => (
          <div
            key={genre.id}
            className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 hover:border-zinc-700 transition-colors group"
          >
            <div className="flex items-start justify-between mb-3">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${genre.color}20` }}
              >
                <Tag className="w-5 h-5" style={{ color: genre.color }} />
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => handleOpenModal(genre)}
                  className="p-1.5 hover:bg-zinc-800 rounded-lg transition-colors text-zinc-400 hover:text-white"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(genre.id)}
                  className="p-1.5 hover:bg-zinc-800 rounded-lg transition-colors text-zinc-400 hover:text-red-400"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <h3 className="text-white font-semibold">{genre.name}</h3>
            <p className="text-zinc-500 text-sm mt-1">{genre.contentCount} titles</p>
            <div className="mt-3 pt-3 border-t border-zinc-800">
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: genre.color }}
                />
                <span className="text-zinc-400 text-xs font-mono">{genre.color}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredGenres.length === 0 && (
        <div className="text-center py-12">
          <Tag className="w-16 h-16 text-zinc-700 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No genres found</h3>
          <p className="text-zinc-500">
            {searchQuery ? "Try a different search term" : "Start by adding a new genre"}
          </p>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 max-w-md w-full">
            <h3 className="text-xl font-semibold text-white mb-2">Delete Genre</h3>
            <p className="text-zinc-400 mb-6">
              Are you sure you want to delete this genre? Content with this genre will not be deleted but will lose this tag.
            </p>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowDeleteConfirm(null)}
                className="flex-1 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(showDeleteConfirm)}
                className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl w-full max-w-md">
            <div className="flex items-center justify-between p-6 border-b border-zinc-800">
              <h3 className="text-xl font-semibold text-white">
                {editingGenre ? "Edit Genre" : "Add New Genre"}
              </h3>
              <button
                onClick={handleCloseModal}
                className="p-2 hover:bg-zinc-800 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-zinc-400" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              {/* Preview */}
              <div className="flex items-center gap-3 p-4 bg-zinc-800/50 rounded-lg">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${formData.color}20` }}
                >
                  <Tag className="w-6 h-6" style={{ color: formData.color }} />
                </div>
                <div>
                  <p className="text-white font-semibold">
                    {formData.name || "Genre Name"}
                  </p>
                  <p className="text-zinc-500 text-sm font-mono">
                    /{formData.slug || "genre-slug"}
                  </p>
                </div>
              </div>

              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Genre Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="e.g. Action, Romance, Horror"
                  className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder:text-zinc-500 focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              {/* Slug */}
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  URL Slug
                </label>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  placeholder="auto-generated-from-name"
                  className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder:text-zinc-500 focus:outline-none focus:border-purple-500 transition-colors font-mono text-sm"
                />
              </div>

              {/* Color */}
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Color
                </label>
                <div className="flex flex-wrap gap-2">
                  {colorOptions.map((color) => (
                    <button
                      key={color}
                      onClick={() => setFormData({ ...formData, color })}
                      className={cn(
                        "w-8 h-8 rounded-lg transition-transform hover:scale-110",
                        formData.color === color && "ring-2 ring-white ring-offset-2 ring-offset-zinc-900"
                      )}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <span className="text-zinc-400 text-sm">Custom:</span>
                  <input
                    type="color"
                    value={formData.color}
                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                    className="w-8 h-8 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={formData.color}
                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                    className="flex-1 px-3 py-1.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white font-mono text-sm focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-6 border-t border-zinc-800">
              <button
                onClick={handleCloseModal}
                className="flex-1 px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={!formData.name}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-600/50 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
              >
                <Save className="w-5 h-5" />
                {editingGenre ? "Save Changes" : "Add Genre"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
