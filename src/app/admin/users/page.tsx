"use client";

import { useState } from "react";
import {
  Search,
  Filter,
  MoreVertical,
  Edit,
  Trash2,
  Ban,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  X,
  Save,
  Mail,
  Calendar,
  Crown,
  User,
  Shield,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Mock users data
const mockUsers = [
  {
    id: "1",
    name: "John Doe",
    email: "john.doe@example.com",
    role: "USER",
    subscription: "PREMIUM",
    status: "ACTIVE",
    joinedAt: "2024-01-15",
    lastActive: "2024-01-20",
    watchTime: 4520,
    avatar: null,
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane.smith@example.com",
    role: "USER",
    subscription: "FREE",
    status: "ACTIVE",
    joinedAt: "2024-01-14",
    lastActive: "2024-01-19",
    watchTime: 1230,
    avatar: null,
  },
  {
    id: "3",
    name: "Mike Johnson",
    email: "mike.j@example.com",
    role: "ADMIN",
    subscription: "PREMIUM",
    status: "ACTIVE",
    joinedAt: "2023-12-01",
    lastActive: "2024-01-20",
    watchTime: 8920,
    avatar: null,
  },
  {
    id: "4",
    name: "Sarah Wilson",
    email: "sarah.w@example.com",
    role: "USER",
    subscription: "FREE",
    status: "SUSPENDED",
    joinedAt: "2024-01-10",
    lastActive: "2024-01-15",
    watchTime: 560,
    avatar: null,
  },
  {
    id: "5",
    name: "Chris Brown",
    email: "chris.b@example.com",
    role: "USER",
    subscription: "PREMIUM",
    status: "ACTIVE",
    joinedAt: "2024-01-08",
    lastActive: "2024-01-18",
    watchTime: 3450,
    avatar: null,
  },
  {
    id: "6",
    name: "Emily Davis",
    email: "emily.d@example.com",
    role: "MODERATOR",
    subscription: "PREMIUM",
    status: "ACTIVE",
    joinedAt: "2023-11-20",
    lastActive: "2024-01-20",
    watchTime: 6780,
    avatar: null,
  },
  {
    id: "7",
    name: "Alex Turner",
    email: "alex.t@example.com",
    role: "USER",
    subscription: "FREE",
    status: "ACTIVE",
    joinedAt: "2024-01-05",
    lastActive: "2024-01-17",
    watchTime: 890,
    avatar: null,
  },
  {
    id: "8",
    name: "Lisa Anderson",
    email: "lisa.a@example.com",
    role: "USER",
    subscription: "PREMIUM",
    status: "INACTIVE",
    joinedAt: "2023-10-15",
    lastActive: "2023-12-20",
    watchTime: 12340,
    avatar: null,
  },
];

interface UserFormData {
  name: string;
  email: string;
  role: "USER" | "MODERATOR" | "ADMIN";
  subscription: "FREE" | "PREMIUM";
  status: "ACTIVE" | "INACTIVE" | "SUSPENDED";
}

const initialFormData: UserFormData = {
  name: "",
  email: "",
  role: "USER",
  subscription: "FREE",
  status: "ACTIVE",
};

function formatWatchTime(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours > 0) {
    return `${hours}h ${mins}m`;
  }
  return `${mins}m`;
}

export default function UserManagement() {
  const [users, setUsers] = useState(mockUsers);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRole, setFilterRole] = useState<"ALL" | "USER" | "MODERATOR" | "ADMIN">("ALL");
  const [filterStatus, setFilterStatus] = useState<"ALL" | "ACTIVE" | "INACTIVE" | "SUSPENDED">("ALL");
  const [filterSubscription, setFilterSubscription] = useState<"ALL" | "FREE" | "PREMIUM">("ALL");
  const [showFilters, setShowFilters] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState<typeof mockUsers[0] | null>(null);
  const [formData, setFormData] = useState<UserFormData>(initialFormData);
  const [currentPage, setCurrentPage] = useState(1);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  const [showActionMenu, setShowActionMenu] = useState<string | null>(null);
  const itemsPerPage = 8;

  // Filter users
  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = filterRole === "ALL" || user.role === filterRole;
    const matchesStatus = filterStatus === "ALL" || user.status === filterStatus;
    const matchesSubscription = filterSubscription === "ALL" || user.subscription === filterSubscription;
    return matchesSearch && matchesRole && matchesStatus && matchesSubscription;
  });

  // Pagination
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Stats
  const stats = {
    total: users.length,
    active: users.filter((u) => u.status === "ACTIVE").length,
    premium: users.filter((u) => u.subscription === "PREMIUM").length,
    admins: users.filter((u) => u.role === "ADMIN" || u.role === "MODERATOR").length,
  };

  const handleOpenModal = (user?: typeof mockUsers[0]) => {
    if (user) {
      setEditingUser(user);
      setFormData({
        name: user.name,
        email: user.email,
        role: user.role as "USER" | "MODERATOR" | "ADMIN",
        subscription: user.subscription as "FREE" | "PREMIUM",
        status: user.status as "ACTIVE" | "INACTIVE" | "SUSPENDED",
      });
    } else {
      setEditingUser(null);
      setFormData(initialFormData);
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingUser(null);
    setFormData(initialFormData);
  };

  const handleSave = () => {
    if (editingUser) {
      setUsers(
        users.map((user) =>
          user.id === editingUser.id
            ? {
                ...user,
                name: formData.name,
                email: formData.email,
                role: formData.role,
                subscription: formData.subscription,
                status: formData.status,
              }
            : user
        )
      );
    }
    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    setUsers(users.filter((user) => user.id !== id));
    setShowDeleteConfirm(null);
  };

  const handleToggleStatus = (id: string, newStatus: "ACTIVE" | "SUSPENDED") => {
    setUsers(
      users.map((user) =>
        user.id === id ? { ...user, status: newStatus } : user
      )
    );
    setShowActionMenu(null);
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "ADMIN":
        return <Shield className="w-4 h-4 text-red-400" />;
      case "MODERATOR":
        return <Crown className="w-4 h-4 text-yellow-400" />;
      default:
        return <User className="w-4 h-4 text-zinc-400" />;
    }
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case "ADMIN":
        return "bg-red-500/10 text-red-400";
      case "MODERATOR":
        return "bg-yellow-500/10 text-yellow-400";
      default:
        return "bg-zinc-700 text-zinc-400";
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "ACTIVE":
        return "bg-green-500/10 text-green-400";
      case "INACTIVE":
        return "bg-zinc-700 text-zinc-400";
      case "SUSPENDED":
        return "bg-red-500/10 text-red-400";
      default:
        return "bg-zinc-700 text-zinc-400";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">User Management</h1>
        <p className="text-zinc-400 mt-1">
          Manage user accounts, roles, and subscriptions
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
          <p className="text-zinc-400 text-sm">Total Users</p>
          <p className="text-2xl font-bold text-white mt-1">{stats.total}</p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
          <p className="text-zinc-400 text-sm">Active Users</p>
          <p className="text-2xl font-bold text-green-400 mt-1">{stats.active}</p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
          <p className="text-zinc-400 text-sm">Premium Users</p>
          <p className="text-2xl font-bold text-yellow-400 mt-1">{stats.premium}</p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
          <p className="text-zinc-400 text-sm">Staff Members</p>
          <p className="text-2xl font-bold text-purple-400 mt-1">{stats.admins}</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
          <input
            type="text"
            placeholder="Search users by name or email..."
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
            <label className="block text-sm text-zinc-400 mb-2">Role</label>
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value as typeof filterRole)}
              className="px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
            >
              <option value="ALL">All Roles</option>
              <option value="USER">User</option>
              <option value="MODERATOR">Moderator</option>
              <option value="ADMIN">Admin</option>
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
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
              <option value="SUSPENDED">Suspended</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-zinc-400 mb-2">Subscription</label>
            <select
              value={filterSubscription}
              onChange={(e) => setFilterSubscription(e.target.value as typeof filterSubscription)}
              className="px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
            >
              <option value="ALL">All Plans</option>
              <option value="FREE">Free</option>
              <option value="PREMIUM">Premium</option>
            </select>
          </div>
        </div>
      )}

      {/* Users Table */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-zinc-800/50">
              <tr>
                <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-4">
                  User
                </th>
                <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-4">
                  Role
                </th>
                <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-4">
                  Subscription
                </th>
                <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-4">
                  Status
                </th>
                <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-4">
                  Watch Time
                </th>
                <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-4">
                  Joined
                </th>
                <th className="text-right text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-4">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {paginatedUsers.map((user) => (
                <tr
                  key={user.id}
                  className="hover:bg-zinc-800/30 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-white font-medium">{user.name}</p>
                        <p className="text-zinc-500 text-sm">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full",
                        getRoleBadgeColor(user.role)
                      )}
                    >
                      {getRoleIcon(user.role)}
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={cn(
                        "px-2.5 py-1 text-xs font-medium rounded-full",
                        user.subscription === "PREMIUM"
                          ? "bg-yellow-500/10 text-yellow-400"
                          : "bg-zinc-700 text-zinc-400"
                      )}
                    >
                      {user.subscription}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={cn(
                        "px-2.5 py-1 text-xs font-medium rounded-full",
                        getStatusBadgeColor(user.status)
                      )}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-zinc-400">
                    {formatWatchTime(user.watchTime)}
                  </td>
                  <td className="px-6 py-4 text-zinc-400 text-sm">
                    {new Date(user.joinedAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2 relative">
                      <button
                        onClick={() => handleOpenModal(user)}
                        className="p-2 hover:bg-zinc-800 rounded-lg transition-colors text-zinc-400 hover:text-white"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() =>
                          setShowActionMenu(showActionMenu === user.id ? null : user.id)
                        }
                        className="p-2 hover:bg-zinc-800 rounded-lg transition-colors text-zinc-400 hover:text-white"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>
                      {showActionMenu === user.id && (
                        <div className="absolute right-0 top-full mt-1 w-48 bg-zinc-800 border border-zinc-700 rounded-lg shadow-xl z-10 py-1">
                          {user.status === "ACTIVE" ? (
                            <button
                              onClick={() => handleToggleStatus(user.id, "SUSPENDED")}
                              className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:bg-zinc-700 transition-colors"
                            >
                              <Ban className="w-4 h-4" />
                              Suspend User
                            </button>
                          ) : (
                            <button
                              onClick={() => handleToggleStatus(user.id, "ACTIVE")}
                              className="w-full flex items-center gap-2 px-4 py-2 text-sm text-green-400 hover:bg-zinc-700 transition-colors"
                            >
                              <CheckCircle className="w-4 h-4" />
                              Activate User
                            </button>
                          )}
                          <button
                            onClick={() => {
                              setShowDeleteConfirm(user.id);
                              setShowActionMenu(null);
                            }}
                            className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:bg-zinc-700 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                            Delete User
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <User className="w-16 h-16 text-zinc-700 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No users found</h3>
            <p className="text-zinc-500">
              Try adjusting your search or filters
            </p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-4">
          <p className="text-sm text-zinc-500">
            Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
            {Math.min(currentPage * itemsPerPage, filteredUsers.length)} of{" "}
            {filteredUsers.length} users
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
            <h3 className="text-xl font-semibold text-white mb-2">Delete User</h3>
            <p className="text-zinc-400 mb-6">
              Are you sure you want to delete this user? This action cannot be undone and will remove all associated data.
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

      {/* Edit User Modal */}
      {showModal && editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl w-full max-w-lg">
            <div className="flex items-center justify-between p-6 border-b border-zinc-800">
              <h3 className="text-xl font-semibold text-white">Edit User</h3>
              <button
                onClick={handleCloseModal}
                className="p-2 hover:bg-zinc-800 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-zinc-400" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              {/* User Info Display */}
              <div className="flex items-center gap-4 p-4 bg-zinc-800/50 rounded-lg">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xl font-semibold">
                  {formData.name.charAt(0)}
                </div>
                <div>
                  <p className="text-white font-medium">{formData.name}</p>
                  <p className="text-zinc-500 text-sm flex items-center gap-1">
                    <Mail className="w-4 h-4" />
                    {formData.email}
                  </p>
                  <p className="text-zinc-500 text-sm flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    Joined {new Date(editingUser.joinedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {/* Role */}
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Role
                </label>
                <select
                  value={formData.role}
                  onChange={(e) =>
                    setFormData({ ...formData, role: e.target.value as typeof formData.role })
                  }
                  className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="USER">User</option>
                  <option value="MODERATOR">Moderator</option>
                  <option value="ADMIN">Admin</option>
                </select>
              </div>

              {/* Subscription */}
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Subscription
                </label>
                <select
                  value={formData.subscription}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      subscription: e.target.value as typeof formData.subscription,
                    })
                  }
                  className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="FREE">Free</option>
                  <option value="PREMIUM">Premium</option>
                </select>
              </div>

              {/* Status */}
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      status: e.target.value as typeof formData.status,
                    })
                  }
                  className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="ACTIVE">Active</option>
                  <option value="INACTIVE">Inactive</option>
                  <option value="SUSPENDED">Suspended</option>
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
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
              >
                <Save className="w-5 h-5" />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
