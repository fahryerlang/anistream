"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Plus,
  Search,
  Filter,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  PlayCircle,
  Film,
  ChevronLeft,
  ChevronRight,
  X,
  Upload,
  Save,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Mock content data (tanpa gambar - admin bisa upload via CRUD)
const mockContent = [
  {
    id: "1",
    title: "Demon Slayer: Kimetsu no Yaiba",
    type: "SERIES",
    genres: ["Action", "Fantasy", "Shounen"],
    status: "PUBLISHED",
    releaseYear: 2019,
    rating: 8.9,
    views: 45230,
    episodes: 44,
    thumbnail: null as string | null,
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    title: "Jujutsu Kaisen",
    type: "SERIES",
    genres: ["Action", "Supernatural", "Shounen"],
    status: "PUBLISHED",
    releaseYear: 2020,
    rating: 8.7,
    views: 38910,
    episodes: 47,
    thumbnail: null as string | null,
    createdAt: "2024-01-14",
  },
  {
    id: "3",
    title: "Suzume no Tojimari",
    type: "MOVIE",
    genres: ["Adventure", "Fantasy", "Drama"],
    status: "PUBLISHED",
    releaseYear: 2022,
    rating: 8.4,
    views: 28450,
    episodes: 1,
    thumbnail: null as string | null,
    createdAt: "2024-01-13",
  },
  {
    id: "4",
    title: "Solo Leveling",
    type: "SERIES",
    genres: ["Action", "Fantasy", "Adventure"],
    status: "DRAFT",
    releaseYear: 2024,
    rating: 8.8,
    views: 52100,
    episodes: 12,
    thumbnail: null as string | null,
    createdAt: "2024-01-12",
  },
  {
    id: "5",
    title: "The Boy and the Heron",
    type: "MOVIE",
    genres: ["Adventure", "Drama", "Fantasy"],
    status: "PUBLISHED",
    releaseYear: 2023,
    rating: 8.6,
    views: 19800,
    episodes: 1,
    thumbnail: null as string | null,
    createdAt: "2024-01-11",
  },
  {
    id: "6",
    title: "Attack on Titan",
    type: "SERIES",
    genres: ["Action", "Drama", "Fantasy"],
    status: "PUBLISHED",
    releaseYear: 2013,
    rating: 9.1,
    views: 89450,
    episodes: 87,
    thumbnail: null as string | null,
    createdAt: "2024-01-10",
  },
  {
    id: "7",
    title: "Spy x Family",
    type: "SERIES",
    genres: ["Action", "Comedy", "Slice of Life"],
    status: "PUBLISHED",
    releaseYear: 2022,
    rating: 8.5,
    views: 34200,
    episodes: 37,
    thumbnail: null as string | null,
    createdAt: "2024-01-09",
  },
  {
    id: "8",
    title: "Your Name",
    type: "MOVIE",
    genres: ["Romance", "Drama", "Fantasy"],
    status: "PUBLISHED",
    releaseYear: 2016,
    rating: 9.0,
    views: 67800,
    episodes: 1,
    thumbnail: null as string | null,
    createdAt: "2024-01-08",
  },
];

const genres = [
  "Action",
  "Adventure",
  "Comedy",
  "Drama",
  "Fantasy",
  "Horror",
  "Mystery",
  "Romance",
  "Sci-Fi",
  "Slice of Life",
  "Supernatural",
  "Thriller",
  "Shounen",
  "Shoujo",
  "Seinen",
  "Josei",
];

interface ContentFormData {
  title: string;
  description: string;
  type: "SERIES" | "MOVIE";
  status: "DRAFT" | "PUBLISHED";
  releaseYear: number;
  genres: string[];
  ageRating: string;
  thumbnail: string;
}

const initialFormData: ContentFormData = {
  title: "",
  description: "",
  type: "SERIES",
  status: "DRAFT",
  releaseYear: new Date().getFullYear(),
  genres: [],
  ageRating: "PG-13",
  thumbnail: "",
};

export default function ContentManagement() {
  const [content, setContent] = useState(mockContent);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<"ALL" | "SERIES" | "MOVIE">("ALL");
  const [filterStatus, setFilterStatus] = useState<"ALL" | "DRAFT" | "PUBLISHED">("ALL");
  const [showFilters, setShowFilters] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingContent, setEditingContent] = useState<typeof mockContent[0] | null>(null);
  const [formData, setFormData] = useState<ContentFormData>(initialFormData);
  const [currentPage, setCurrentPage] = useState(1);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  const itemsPerPage = 6;

  // Filter content
  const filteredContent = content.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === "ALL" || item.type === filterType;
    const matchesStatus = filterStatus === "ALL" || item.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  // Pagination
  const totalPages = Math.ceil(filteredContent.length / itemsPerPage);
  const paginatedContent = filteredContent.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleOpenModal = (contentItem?: typeof mockContent[0]) => {
    if (contentItem) {
      setEditingContent(contentItem);
      setFormData({
        title: contentItem.title,
        description: "",
        type: contentItem.type as "SERIES" | "MOVIE",
        status: contentItem.status as "DRAFT" | "PUBLISHED",
        releaseYear: contentItem.releaseYear,
        genres: contentItem.genres,
        ageRating: "PG-13",
        thumbnail: contentItem.thumbnail,
      });
    } else {
      setEditingContent(null);
      setFormData(initialFormData);
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingContent(null);
    setFormData(initialFormData);
  };

  const handleSave = () => {
    if (editingContent) {
      setContent(
        content.map((item) =>
          item.id === editingContent.id
            ? {
                ...item,
                title: formData.title,
                type: formData.type,
                status: formData.status,
                releaseYear: formData.releaseYear,
                genres: formData.genres,
                thumbnail: formData.thumbnail || item.thumbnail,
              }
            : item
        )
      );
    } else {
      const newContent = {
        id: String(content.length + 1),
        title: formData.title,
        type: formData.type,
        genres: formData.genres,
        status: formData.status,
        releaseYear: formData.releaseYear,
        rating: 0,
        views: 0,
        episodes: formData.type === "MOVIE" ? 1 : 0,
        thumbnail: formData.thumbnail || null, // Null jika tidak ada thumbnail
        createdAt: new Date().toISOString().split("T")[0],
      };
      setContent([newContent, ...content]);
    }
    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    setContent(content.filter((item) => item.id !== id));
    setShowDeleteConfirm(null);
  };

  const handleGenreToggle = (genre: string) => {
    if (formData.genres.includes(genre)) {
      setFormData({ ...formData, genres: formData.genres.filter((g) => g !== genre) });
    } else {
      setFormData({ ...formData, genres: [...formData.genres, genre] });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Content Management</h1>
          <p className="text-zinc-400 mt-1">
            Manage all anime series and movies in your catalog
          </p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Content
        </button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
          <input
            type="text"
            placeholder="Search content..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder:text-zinc-500 focus:outline-none focus:border-purple-500 transition-colors"
          />
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={cn(
            "flex items-center gap-2 px-4 py-2.5 border rounded-lg transition-colors",
            showFilters
              ? "bg-purple-600 border-purple-600 text-white"
              : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700"
          )}
        >
          <Filter className="w-5 h-5" />
          Filters
        </button>
      </div>

      {/* Filter Options */}
      {showFilters && (
        <div className="flex flex-wrap gap-4 p-4 bg-zinc-900 border border-zinc-800 rounded-lg">
          <div>
            <label className="block text-sm text-zinc-400 mb-2">Type</label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as typeof filterType)}
              className="px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
            >
              <option value="ALL">All Types</option>
              <option value="SERIES">Series</option>
              <option value="MOVIE">Movie</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-zinc-400 mb-2">Status</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as typeof filterStatus)}
              className="px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
            >
              <option value="ALL">All Status</option>
              <option value="PUBLISHED">Published</option>
              <option value="DRAFT">Draft</option>
            </select>
          </div>
        </div>
      )}

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginatedContent.map((item) => (
          <div
            key={item.id}
            className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-zinc-700 transition-colors group"
          >
            <div className="relative aspect-[2/3]">
              {item.thumbnail ? (
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-purple-900/50 via-zinc-800 to-zinc-900">
                  <Film className="w-16 h-16 text-zinc-600 mb-2" />
                  <span className="text-zinc-500 text-sm">No Image</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute top-3 right-3 flex gap-2">
                <span
                  className={cn(
                    "px-2 py-1 text-xs font-medium rounded-full",
                    item.type === "SERIES"
                      ? "bg-blue-500/90 text-white"
                      : "bg-purple-500/90 text-white"
                  )}
                >
                  {item.type}
                </span>
                <span
                  className={cn(
                    "px-2 py-1 text-xs font-medium rounded-full",
                    item.status === "PUBLISHED"
                      ? "bg-green-500/90 text-white"
                      : "bg-yellow-500/90 text-white"
                  )}
                >
                  {item.status}
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white font-semibold text-lg line-clamp-2">
                  {item.title}
                </h3>
                <div className="flex flex-wrap gap-1 mt-2">
                  {item.genres.slice(0, 3).map((genre) => (
                    <span
                      key={genre}
                      className="px-2 py-0.5 bg-zinc-800/80 text-zinc-300 text-xs rounded"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-zinc-400">
                  <Eye className="w-4 h-4" />
                  {item.views.toLocaleString()}
                </div>
                <div className="flex items-center gap-2 text-zinc-400">
                  <PlayCircle className="w-4 h-4" />
                  {item.episodes} {item.type === "SERIES" ? "eps" : ""}
                </div>
                <div className="text-zinc-400">{item.releaseYear}</div>
              </div>
              <div className="flex items-center gap-2 pt-2 border-t border-zinc-800">
                <button
                  onClick={() => handleOpenModal(item)}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors text-sm"
                >
                  <Edit className="w-4 h-4" />
                  Edit
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(item.id)}
                  className="flex items-center justify-center p-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredContent.length === 0 && (
        <div className="text-center py-12">
          <Film className="w-16 h-16 text-zinc-700 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No content found</h3>
          <p className="text-zinc-500">
            Try adjusting your search or filters to find what you&apos;re looking for
          </p>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
          <p className="text-sm text-zinc-500">
            Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
            {Math.min(currentPage * itemsPerPage, filteredContent.length)} of{" "}
            {filteredContent.length} results
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-400 hover:border-zinc-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={cn(
                  "w-10 h-10 rounded-lg text-sm font-medium transition-colors",
                  page === currentPage
                    ? "bg-purple-600 text-white"
                    : "bg-zinc-900 border border-zinc-800 text-zinc-400 hover:border-zinc-700"
                )}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-400 hover:border-zinc-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 max-w-md w-full">
            <h3 className="text-xl font-semibold text-white mb-2">Delete Content</h3>
            <p className="text-zinc-400 mb-6">
              Are you sure you want to delete this content? This action cannot be undone.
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 overflow-y-auto">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl w-full max-w-2xl my-8">
            <div className="flex items-center justify-between p-6 border-b border-zinc-800">
              <h3 className="text-xl font-semibold text-white">
                {editingContent ? "Edit Content" : "Add New Content"}
              </h3>
              <button
                onClick={handleCloseModal}
                className="p-2 hover:bg-zinc-800 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-zinc-400" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Title *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Enter content title"
                  className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder:text-zinc-500 focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Enter content description"
                  rows={4}
                  className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder:text-zinc-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                />
              </div>

              {/* Type and Status */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    Type *
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) =>
                      setFormData({ ...formData, type: e.target.value as "SERIES" | "MOVIE" })
                    }
                    className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                  >
                    <option value="SERIES">Series</option>
                    <option value="MOVIE">Movie</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    Status *
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        status: e.target.value as "DRAFT" | "PUBLISHED",
                      })
                    }
                    className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                  >
                    <option value="DRAFT">Draft</option>
                    <option value="PUBLISHED">Published</option>
                  </select>
                </div>
              </div>

              {/* Release Year and Age Rating */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    Release Year *
                  </label>
                  <input
                    type="number"
                    value={formData.releaseYear}
                    onChange={(e) =>
                      setFormData({ ...formData, releaseYear: parseInt(e.target.value) })
                    }
                    min={1900}
                    max={new Date().getFullYear() + 5}
                    className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    Age Rating
                  </label>
                  <select
                    value={formData.ageRating}
                    onChange={(e) => setFormData({ ...formData, ageRating: e.target.value })}
                    className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                  >
                    <option value="G">G - General</option>
                    <option value="PG">PG - Parental Guidance</option>
                    <option value="PG-13">PG-13</option>
                    <option value="R">R - Restricted</option>
                    <option value="NC-17">NC-17 - Adults Only</option>
                  </select>
                </div>
              </div>

              {/* Genres */}
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Genres
                </label>
                <div className="flex flex-wrap gap-2">
                  {genres.map((genre) => (
                    <button
                      key={genre}
                      onClick={() => handleGenreToggle(genre)}
                      className={cn(
                        "px-3 py-1.5 text-sm rounded-full transition-colors",
                        formData.genres.includes(genre)
                          ? "bg-purple-600 text-white"
                          : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
                      )}
                    >
                      {genre}
                    </button>
                  ))}
                </div>
              </div>

              {/* Thumbnail URL */}
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Thumbnail URL
                </label>
                <div className="flex gap-3">
                  <input
                    type="url"
                    value={formData.thumbnail}
                    onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })}
                    placeholder="https://example.com/image.jpg"
                    className="flex-1 px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder:text-zinc-500 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                  <button className="px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-zinc-400 hover:bg-zinc-700 transition-colors">
                    <Upload className="w-5 h-5" />
                  </button>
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
                disabled={!formData.title}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-600/50 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
              >
                <Save className="w-5 h-5" />
                {editingContent ? "Save Changes" : "Add Content"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
