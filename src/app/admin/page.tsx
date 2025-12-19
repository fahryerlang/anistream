"use client";

import { useState, useEffect } from "react";
import {
  Film,
  Users,
  Eye,
  TrendingUp,
  PlayCircle,
  Clock,
  Star,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Mock stats data
const statsData = {
  totalContent: 156,
  totalUsers: 12450,
  totalViews: 892340,
  activeSubscriptions: 8920,
  contentGrowth: 12.5,
  userGrowth: 8.3,
  viewGrowth: 23.1,
  subscriptionGrowth: -2.4,
};

// Mock recent content
const recentContent = [
  {
    id: "1",
    title: "Demon Slayer: Kimetsu no Yaiba",
    type: "SERIES",
    views: 45230,
    addedAt: "2024-01-15",
    status: "PUBLISHED",
  },
  {
    id: "2",
    title: "Jujutsu Kaisen Season 2",
    type: "SERIES",
    views: 38910,
    addedAt: "2024-01-14",
    status: "PUBLISHED",
  },
  {
    id: "3",
    title: "Suzume no Tojimari",
    type: "MOVIE",
    views: 28450,
    addedAt: "2024-01-13",
    status: "PUBLISHED",
  },
  {
    id: "4",
    title: "Solo Leveling",
    type: "SERIES",
    views: 52100,
    addedAt: "2024-01-12",
    status: "DRAFT",
  },
  {
    id: "5",
    title: "The Boy and the Heron",
    type: "MOVIE",
    views: 19800,
    addedAt: "2024-01-11",
    status: "PUBLISHED",
  },
];

// Mock recent users
const recentUsers = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    joinedAt: "2024-01-15",
    subscription: "PREMIUM",
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    joinedAt: "2024-01-14",
    subscription: "FREE",
  },
  {
    id: "3",
    name: "Mike Johnson",
    email: "mike@example.com",
    joinedAt: "2024-01-13",
    subscription: "PREMIUM",
  },
  {
    id: "4",
    name: "Sarah Wilson",
    email: "sarah@example.com",
    joinedAt: "2024-01-12",
    subscription: "FREE",
  },
  {
    id: "5",
    name: "Chris Brown",
    email: "chris@example.com",
    joinedAt: "2024-01-11",
    subscription: "PREMIUM",
  },
];

// Mock popular genres
const popularGenres = [
  { name: "Action", count: 45, percentage: 28 },
  { name: "Romance", count: 32, percentage: 20 },
  { name: "Fantasy", count: 28, percentage: 17 },
  { name: "Comedy", count: 25, percentage: 15 },
  { name: "Drama", count: 20, percentage: 12 },
  { name: "Others", count: 12, percentage: 8 },
];

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  growth: number;
  color: string;
}

function StatCard({ title, value, icon, growth, color }: StatCardProps) {
  const isPositive = growth >= 0;

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-zinc-700 transition-colors">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-zinc-400 text-sm font-medium">{title}</p>
          <p className="text-2xl font-bold text-white mt-2">
            {typeof value === "number" ? value.toLocaleString() : value}
          </p>
        </div>
        <div className={cn("p-3 rounded-lg", color)}>{icon}</div>
      </div>
      <div className="flex items-center gap-1 mt-4">
        {isPositive ? (
          <ArrowUpRight className="w-4 h-4 text-green-500" />
        ) : (
          <ArrowDownRight className="w-4 h-4 text-red-500" />
        )}
        <span
          className={cn(
            "text-sm font-medium",
            isPositive ? "text-green-500" : "text-red-500"
          )}
        >
          {Math.abs(growth)}%
        </span>
        <span className="text-zinc-500 text-sm">vs last month</span>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard Overview</h1>
          <p className="text-zinc-400 mt-1">
            Welcome back, Admin! Here&apos;s what&apos;s happening with AniStream.
          </p>
        </div>
        <div className="flex items-center gap-2 text-zinc-400">
          <Calendar className="w-4 h-4" />
          <span className="text-sm">
            {currentTime.toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Content"
          value={statsData.totalContent}
          icon={<Film className="w-6 h-6 text-purple-500" />}
          growth={statsData.contentGrowth}
          color="bg-purple-500/10"
        />
        <StatCard
          title="Total Users"
          value={statsData.totalUsers}
          icon={<Users className="w-6 h-6 text-blue-500" />}
          growth={statsData.userGrowth}
          color="bg-blue-500/10"
        />
        <StatCard
          title="Total Views"
          value={statsData.totalViews}
          icon={<Eye className="w-6 h-6 text-green-500" />}
          growth={statsData.viewGrowth}
          color="bg-green-500/10"
        />
        <StatCard
          title="Active Subscriptions"
          value={statsData.activeSubscriptions}
          icon={<TrendingUp className="w-6 h-6 text-orange-500" />}
          growth={statsData.subscriptionGrowth}
          color="bg-orange-500/10"
        />
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Content */}
        <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
          <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Recent Content</h2>
            <a
              href="/admin/content"
              className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
            >
              View All
            </a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-zinc-800/50">
                <tr>
                  <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3">
                    Title
                  </th>
                  <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3">
                    Type
                  </th>
                  <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3">
                    Views
                  </th>
                  <th className="text-left text-xs font-medium text-zinc-400 uppercase tracking-wider px-6 py-3">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {recentContent.map((content) => (
                  <tr
                    key={content.id}
                    className="hover:bg-zinc-800/30 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <PlayCircle className="w-5 h-5 text-zinc-500" />
                        <span className="text-white font-medium">
                          {content.title}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={cn(
                          "px-2 py-1 text-xs font-medium rounded-full",
                          content.type === "SERIES"
                            ? "bg-blue-500/10 text-blue-400"
                            : "bg-purple-500/10 text-purple-400"
                        )}
                      >
                        {content.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-zinc-400">
                      {content.views.toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={cn(
                          "px-2 py-1 text-xs font-medium rounded-full",
                          content.status === "PUBLISHED"
                            ? "bg-green-500/10 text-green-400"
                            : "bg-yellow-500/10 text-yellow-400"
                        )}
                      >
                        {content.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Popular Genres */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
          <div className="p-6 border-b border-zinc-800">
            <h2 className="text-lg font-semibold text-white">Popular Genres</h2>
          </div>
          <div className="p-6 space-y-4">
            {popularGenres.map((genre) => (
              <div key={genre.name}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-white">{genre.name}</span>
                  <span className="text-sm text-zinc-400">
                    {genre.count} titles
                  </span>
                </div>
                <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500"
                    style={{ width: `${genre.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Users */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
          <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Recent Users</h2>
            <a
              href="/admin/users"
              className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
            >
              View All
            </a>
          </div>
          <div className="divide-y divide-zinc-800">
            {recentUsers.map((user) => (
              <div
                key={user.id}
                className="p-4 hover:bg-zinc-800/30 transition-colors flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold">
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-white font-medium">{user.name}</p>
                    <p className="text-zinc-500 text-sm">{user.email}</p>
                  </div>
                </div>
                <span
                  className={cn(
                    "px-2 py-1 text-xs font-medium rounded-full",
                    user.subscription === "PREMIUM"
                      ? "bg-yellow-500/10 text-yellow-400"
                      : "bg-zinc-700 text-zinc-400"
                  )}
                >
                  {user.subscription}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
          <div className="p-6 border-b border-zinc-800">
            <h2 className="text-lg font-semibold text-white">Quick Stats</h2>
          </div>
          <div className="p-6 grid grid-cols-2 gap-6">
            <div className="text-center p-4 bg-zinc-800/50 rounded-xl">
              <div className="flex justify-center mb-3">
                <Star className="w-8 h-8 text-yellow-500" />
              </div>
              <p className="text-2xl font-bold text-white">4.8</p>
              <p className="text-zinc-400 text-sm">Avg. Rating</p>
            </div>
            <div className="text-center p-4 bg-zinc-800/50 rounded-xl">
              <div className="flex justify-center mb-3">
                <Clock className="w-8 h-8 text-blue-500" />
              </div>
              <p className="text-2xl font-bold text-white">45m</p>
              <p className="text-zinc-400 text-sm">Avg. Watch Time</p>
            </div>
            <div className="text-center p-4 bg-zinc-800/50 rounded-xl">
              <div className="flex justify-center mb-3">
                <PlayCircle className="w-8 h-8 text-green-500" />
              </div>
              <p className="text-2xl font-bold text-white">892</p>
              <p className="text-zinc-400 text-sm">Total Episodes</p>
            </div>
            <div className="text-center p-4 bg-zinc-800/50 rounded-xl">
              <div className="flex justify-center mb-3">
                <Film className="w-8 h-8 text-purple-500" />
              </div>
              <p className="text-2xl font-bold text-white">24</p>
              <p className="text-zinc-400 text-sm">Movies</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
