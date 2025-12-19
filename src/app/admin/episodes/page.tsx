"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Play,
  Clock,
  ChevronLeft,
  ChevronRight,
  X,
  Save,
  Upload,
  Eye,
  EyeOff,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Mock episodes data (tanpa gambar - admin bisa upload via CRUD)
const mockEpisodes = [
  {
    id: "1",
    title: "Cruelty",
    number: 1,
    season: 1,
    contentId: "1",
    contentTitle: "Demon Slayer: Kimetsu no Yaiba",
    duration: 1440,
    thumbnail: null as string | null,
    status: "PUBLISHED",
    views: 12500,
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    title: "Trainer Sakonji Urokodaki",
    number: 2,
    season: 1,
    contentId: "1",
    contentTitle: "Demon Slayer: Kimetsu no Yaiba",
    duration: 1420,
    thumbnail: null as string | null,
    status: "PUBLISHED",
    views: 11200,
    createdAt: "2024-01-15",
  },
  {
    id: "3",
    title: "Ryomen Sukuna",
    number: 1,
    season: 1,
    contentId: "2",
    contentTitle: "Jujutsu Kaisen",
    duration: 1380,
    thumbnail: null as string | null,
    status: "PUBLISHED",
    views: 15800,
    createdAt: "2024-01-14",
  },
  {
    id: "4",
    title: "For Myself",
    number: 2,
    season: 1,
    contentId: "2",
    contentTitle: "Jujutsu Kaisen",
    duration: 1400,
    thumbnail: null as string | null,
    status: "PUBLISHED",
    views: 14200,
    createdAt: "2024-01-14",
  },
  {
    id: "5",
    title: "Arise",
    number: 1,
    season: 1,
    contentId: "4",
    contentTitle: "Solo Leveling",
    duration: 1320,
    thumbnail: null as string | null,
    status: "DRAFT",
    views: 0,
    createdAt: "2024-01-12",
  },
  {
    id: "6",
    title: "If I Had One More Chance",
    number: 2,
    season: 1,
    contentId: "4",
    contentTitle: "Solo Leveling",
    duration: 1350,
    thumbnail: null as string | null,
    status: "DRAFT",
    views: 0,
    createdAt: "2024-01-12",
  },
  {
    id: "7",
    title: "To You, in 2000 Years",
    number: 1,
    season: 1,
    contentId: "6",
    contentTitle: "Attack on Titan",
    duration: 1500,
    thumbnail: null as string | null,
    status: "PUBLISHED",
    views: 28900,
    createdAt: "2024-01-10",
  },
  {
    id: "8",
    title: "Operation Strix",
    number: 1,
    season: 1,
    contentId: "7",
    contentTitle: "Spy x Family",
    duration: 1380,
    thumbnail: null as string | null,
    status: "PUBLISHED",
    views: 18500,
    createdAt: "2024-01-09",
  },
];

// Mock content for dropdown
const mockContent = [
  { id: "1", title: "Demon Slayer: Kimetsu no Yaiba" },
  { id: "2", title: "Jujutsu Kaisen" },
  { id: "4", title: "Solo Leveling" },
  { id: "6", title: "Attack on Titan" },
  { id: "7", title: "Spy x Family" },
];

interface EpisodeFormData {
  title: string;
  number: number;
  season: number;
  contentId: string;
  duration: number;
  thumbnail: string;
  videoUrl: string;
  status: "DRAFT" | "PUBLISHED";
  description: string;
}

const initialFormData: EpisodeFormData = {
  title: "",
  number: 1,
  season: 1,
  contentId: "",
  duration: 0,
  thumbnail: "",
  videoUrl: "",
  status: "DRAFT",
  description: "",
};

function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}

export default function EpisodeManagement() {
  const [episodes, setEpisodes] = useState(mockEpisodes);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterContent, setFilterContent] = useState<string>("ALL");
  const [filterStatus, setFilterStatus] = useState<"ALL" | "DRAFT" | "PUBLISHED">("ALL");
  const [showFilters, setShowFilters] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingEpisode, setEditingEpisode] = useState<typeof mockEpisodes[0] | null>(null);
  const [formData, setFormData] = useState<EpisodeFormData>(initialFormData);
  const [currentPage, setCurrentPage] = useState(1);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  const itemsPerPage = 6;

  // Filter episodes
  const filteredEpisodes = episodes.filter((episode) => {
    const matchesSearch =
      episode.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      episode.contentTitle.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesContent = filterContent === "ALL" || episode.contentId === filterContent;
    const matchesStatus = filterStatus === "ALL" || episode.status === filterStatus;
    return matchesSearch && matchesContent && matchesStatus;
  });

  // Pagination
  const totalPages = Math.ceil(filteredEpisodes.length / itemsPerPage);
  const paginatedEpisodes = filteredEpisodes.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Stats
  const stats = {
    total: episodes.length,
    published: episodes.filter((e) => e.status === "PUBLISHED").length,
    draft: episodes.filter((e) => e.status === "DRAFT").length,
    totalViews: episodes.reduce((sum, e) => sum + e.views, 0),
  };

  const handleOpenModal = (episode?: typeof mockEpisodes[0]) => {
    if (episode) {
      setEditingEpisode(episode);
      setFormData({
        title: episode.title,
        number: episode.number,
        season: episode.season,
        contentId: episode.contentId,
        duration: episode.duration,
        thumbnail: episode.thumbnail,
        videoUrl: "",
        status: episode.status as "DRAFT" | "PUBLISHED",
        description: "",
      });
    } else {
      setEditingEpisode(null);
      setFormData(initialFormData);
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingEpisode(null);
    setFormData(initialFormData);
  };

  const handleSave = () => {
    const content = mockContent.find((c) => c.id === formData.contentId);
    if (editingEpisode) {
      setEpisodes(
        episodes.map((episode) =>
          episode.id === editingEpisode.id
            ? {
                ...episode,
                title: formData.title,
                number: formData.number,
                season: formData.season,
                contentId: formData.contentId,
                contentTitle: content?.title || episode.contentTitle,
                duration: formData.duration,
                thumbnail: formData.thumbnail || episode.thumbnail,
                status: formData.status,
              }
            : episode
        )
      );
    } else {
      const newEpisode = {
        id: String(episodes.length + 1),
        title: formData.title,
        number: formData.number,
        season: formData.season,
        contentId: formData.contentId,
        contentTitle: content?.title || "Unknown",
        duration: formData.duration,
        thumbnail: formData.thumbnail || null,
        status: formData.status,
        views: 0,
        createdAt: new Date().toISOString().split("T")[0],
      };
      setEpisodes([newEpisode, ...episodes]);
    }
    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    setEpisodes(episodes.filter((episode) => episode.id !== id));
    setShowDeleteConfirm(null);
  };

  const handleToggleStatus = (id: string) => {
    setEpisodes(
      episodes.map((episode) =>
        episode.id === id
          ? {
              ...episode,
              status: episode.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED",
            }
          : episode
      )
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Episode Management</h1>
          <p className="text-zinc-400 mt-1">
            Manage episodes for all series in your catalog
          </p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Episode
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
          <p className="text-zinc-400 text-sm">Total Episodes</p>
          <p className="text-2xl font-bold text-white mt-1">{stats.total}</p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
          <p className="text-zinc-400 text-sm">Published</p>
          <p className="text-2xl font-bold text-green-400 mt-1">{stats.published}</p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
          <p className="text-zinc-400 text-sm">Drafts</p>
          <p className="text-2xl font-bold text-yellow-400 mt-1">{stats.draft}</p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
          <p className="text-zinc-400 text-sm">Total Views</p>
          <p className="text-2xl font-bold text-blue-400 mt-1">
            {stats.totalViews.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
          <input
            type="text"
            placeholder="Search episodes..."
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
            <label className="block text-sm text-zinc-400 mb-2">Content</label>
            <select
              value={filterContent}
              onChange={(e) => setFilterContent(e.target.value)}
              className="px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
            >
              <option value="ALL">All Content</option>
              {mockContent.map((content) => (
                <option key={content.id} value={content.id}>
                  {content.title}
                </option>
              ))}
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

      {/* Episodes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginatedEpisodes.map((episode) => (
          <div
            key={episode.id}
            className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-zinc-700 transition-colors group"
          >
            <div className="relative aspect-video">
              {episode.thumbnail ? (
                <Image
                  src={episode.thumbnail}
                  alt={episode.title}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-purple-900/50 via-zinc-800 to-zinc-900">
                  <Play className="w-12 h-12 text-zinc-600 mb-2" />
                  <span className="text-zinc-500 text-sm">No Thumbnail</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute top-3 left-3">
                <span
                  className={cn(
                    "px-2 py-1 text-xs font-medium rounded-full",
                    episode.status === "PUBLISHED"
                      ? "bg-green-500/90 text-white"
                      : "bg-yellow-500/90 text-white"
                  )}
                >
                  {episode.status}
                </span>
              </div>
              <div className="absolute top-3 right-3">
                <span className="px-2 py-1 bg-black/70 text-white text-xs font-medium rounded">
                  S{episode.season}E{episode.number}
                </span>
              </div>
              <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1 bg-black/70 text-white text-xs rounded">
                <Clock className="w-3 h-3" />
                {formatDuration(episode.duration)}
              </div>
              <button className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                <Play className="w-12 h-12 text-white" fill="white" />
              </button>
            </div>
            <div className="p-4">
              <p className="text-zinc-500 text-xs mb-1">{episode.contentTitle}</p>
              <h3 className="text-white font-semibold line-clamp-1">{episode.title}</h3>
              <div className="flex items-center gap-4 mt-3 text-sm text-zinc-400">
                <div className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  {episode.views.toLocaleString()}
                </div>
              </div>
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-zinc-800">
                <button
                  onClick={() => handleOpenModal(episode)}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors text-sm"
                >
                  <Edit className="w-4 h-4" />
                  Edit
                </button>
                <button
                  onClick={() => handleToggleStatus(episode.id)}
                  className={cn(
                    "p-2 rounded-lg transition-colors",
                    episode.status === "PUBLISHED"
                      ? "bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-500"
                      : "bg-green-500/10 hover:bg-green-500/20 text-green-500"
                  )}
                  title={episode.status === "PUBLISHED" ? "Unpublish" : "Publish"}
                >
                  {episode.status === "PUBLISHED" ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(episode.id)}
                  className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredEpisodes.length === 0 && (
        <div className="text-center py-12">
          <Play className="w-16 h-16 text-zinc-700 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No episodes found</h3>
          <p className="text-zinc-500">
            Try adjusting your search or filters
          </p>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
          <p className="text-sm text-zinc-500">
            Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
            {Math.min(currentPage * itemsPerPage, filteredEpisodes.length)} of{" "}
            {filteredEpisodes.length} episodes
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
            <h3 className="text-xl font-semibold text-white mb-2">Delete Episode</h3>
            <p className="text-zinc-400 mb-6">
              Are you sure you want to delete this episode? This action cannot be undone.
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
                {editingEpisode ? "Edit Episode" : "Add New Episode"}
              </h3>
              <button
                onClick={handleCloseModal}
                className="p-2 hover:bg-zinc-800 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-zinc-400" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              {/* Content Selection */}
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Select Content *
                </label>
                <select
                  value={formData.contentId}
                  onChange={(e) => setFormData({ ...formData, contentId: e.target.value })}
                  className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="">Select a series...</option>
                  {mockContent.map((content) => (
                    <option key={content.id} value={content.id}>
                      {content.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Episode Title *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Enter episode title"
                  className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder:text-zinc-500 focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              {/* Season, Episode, Duration */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    Season *
                  </label>
                  <input
                    type="number"
                    value={formData.season}
                    onChange={(e) =>
                      setFormData({ ...formData, season: parseInt(e.target.value) || 1 })
                    }
                    min={1}
                    className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    Episode # *
                  </label>
                  <input
                    type="number"
                    value={formData.number}
                    onChange={(e) =>
                      setFormData({ ...formData, number: parseInt(e.target.value) || 1 })
                    }
                    min={1}
                    className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    Duration (sec)
                  </label>
                  <input
                    type="number"
                    value={formData.duration}
                    onChange={(e) =>
                      setFormData({ ...formData, duration: parseInt(e.target.value) || 0 })
                    }
                    min={0}
                    className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Enter episode description"
                  rows={3}
                  className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder:text-zinc-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                />
              </div>

              {/* Thumbnail */}
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Thumbnail URL
                </label>
                <div className="flex gap-3">
                  <input
                    type="url"
                    value={formData.thumbnail}
                    onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })}
                    placeholder="https://example.com/thumbnail.jpg"
                    className="flex-1 px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder:text-zinc-500 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                  <button className="px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-zinc-400 hover:bg-zinc-700 transition-colors">
                    <Upload className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Video URL */}
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Video URL
                </label>
                <input
                  type="url"
                  value={formData.videoUrl}
                  onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                  placeholder="https://example.com/video.mp4"
                  className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder:text-zinc-500 focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              {/* Status */}
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value as "DRAFT" | "PUBLISHED" })
                  }
                  className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="DRAFT">Draft</option>
                  <option value="PUBLISHED">Published</option>
                </select>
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
                disabled={!formData.title || !formData.contentId}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-600/50 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
              >
                <Save className="w-5 h-5" />
                {editingEpisode ? "Save Changes" : "Add Episode"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
