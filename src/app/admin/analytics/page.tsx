"use client";

import { useState } from "react";
import {
  TrendingUp,
  Users,
  Eye,
  Clock,
  Play,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Film,
  Tv,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Mock analytics data
const overviewStats = {
  totalViews: 892340,
  viewsGrowth: 23.5,
  watchTime: 1245680, // minutes
  watchTimeGrowth: 18.2,
  activeUsers: 8920,
  activeUsersGrowth: 12.8,
  newSubscriptions: 342,
  subscriptionsGrowth: -5.4,
};

const topContent = [
  { id: "1", title: "Attack on Titan: The Final Season", views: 89450, type: "SERIES" },
  { id: "2", title: "Solo Leveling", views: 52100, type: "SERIES" },
  { id: "3", title: "Demon Slayer: Kimetsu no Yaiba", views: 45230, type: "SERIES" },
  { id: "4", title: "Jujutsu Kaisen", views: 38910, type: "SERIES" },
  { id: "5", title: "Spy x Family", views: 34200, type: "SERIES" },
  { id: "6", title: "Your Name", views: 28450, type: "MOVIE" },
  { id: "7", title: "Suzume no Tojimari", views: 24800, type: "MOVIE" },
  { id: "8", title: "The Boy and the Heron", views: 19800, type: "MOVIE" },
];

const viewsData = [
  { day: "Mon", views: 12500 },
  { day: "Tue", views: 15200 },
  { day: "Wed", views: 18900 },
  { day: "Thu", views: 14300 },
  { day: "Fri", views: 22100 },
  { day: "Sat", views: 28500 },
  { day: "Sun", views: 31200 },
];

const deviceStats = [
  { device: "Mobile", percentage: 45, color: "#8B5CF6" },
  { device: "Desktop", percentage: 32, color: "#3B82F6" },
  { device: "Tablet", percentage: 15, color: "#22C55E" },
  { device: "Smart TV", percentage: 8, color: "#F97316" },
];

const genrePerformance = [
  { genre: "Action", views: 245000, growth: 15.2 },
  { genre: "Romance", views: 189000, growth: 22.8 },
  { genre: "Fantasy", views: 167000, growth: 8.4 },
  { genre: "Comedy", views: 134000, growth: -3.2 },
  { genre: "Drama", views: 112000, growth: 5.6 },
];

const recentActivity = [
  { type: "view", user: "John D.", content: "Attack on Titan S4E28", time: "2 min ago" },
  { type: "signup", user: "Sarah W.", content: "Premium subscription", time: "5 min ago" },
  { type: "view", user: "Mike J.", content: "Solo Leveling E12", time: "8 min ago" },
  { type: "complete", user: "Emily D.", content: "Finished Jujutsu Kaisen S2", time: "12 min ago" },
  { type: "view", user: "Alex T.", content: "Spy x Family S2E1", time: "15 min ago" },
];

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M";
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + "K";
  }
  return num.toString();
}

function formatWatchTime(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  if (hours >= 1000) {
    return (hours / 1000).toFixed(1) + "K hrs";
  }
  return hours.toLocaleString() + " hrs";
}

export default function Analytics() {
  const [timeRange, setTimeRange] = useState<"7d" | "30d" | "90d">("7d");
  const maxViews = Math.max(...viewsData.map((d) => d.views));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Analytics</h1>
          <p className="text-zinc-400 mt-1">
            Track performance and user engagement metrics
          </p>
        </div>
        <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-lg p-1">
          {(["7d", "30d", "90d"] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-md transition-colors",
                timeRange === range
                  ? "bg-purple-600 text-white"
                  : "text-zinc-400 hover:text-white"
              )}
            >
              {range === "7d" ? "7 Days" : range === "30d" ? "30 Days" : "90 Days"}
            </button>
          ))}
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-purple-500/10 rounded-lg">
              <Eye className="w-6 h-6 text-purple-500" />
            </div>
            <div
              className={cn(
                "flex items-center gap-1 text-sm font-medium",
                overviewStats.viewsGrowth >= 0 ? "text-green-500" : "text-red-500"
              )}
            >
              {overviewStats.viewsGrowth >= 0 ? (
                <ArrowUpRight className="w-4 h-4" />
              ) : (
                <ArrowDownRight className="w-4 h-4" />
              )}
              {Math.abs(overviewStats.viewsGrowth)}%
            </div>
          </div>
          <p className="text-2xl font-bold text-white mt-4">
            {formatNumber(overviewStats.totalViews)}
          </p>
          <p className="text-zinc-400 text-sm mt-1">Total Views</p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-blue-500/10 rounded-lg">
              <Clock className="w-6 h-6 text-blue-500" />
            </div>
            <div
              className={cn(
                "flex items-center gap-1 text-sm font-medium",
                overviewStats.watchTimeGrowth >= 0 ? "text-green-500" : "text-red-500"
              )}
            >
              {overviewStats.watchTimeGrowth >= 0 ? (
                <ArrowUpRight className="w-4 h-4" />
              ) : (
                <ArrowDownRight className="w-4 h-4" />
              )}
              {Math.abs(overviewStats.watchTimeGrowth)}%
            </div>
          </div>
          <p className="text-2xl font-bold text-white mt-4">
            {formatWatchTime(overviewStats.watchTime)}
          </p>
          <p className="text-zinc-400 text-sm mt-1">Watch Time</p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-green-500/10 rounded-lg">
              <Users className="w-6 h-6 text-green-500" />
            </div>
            <div
              className={cn(
                "flex items-center gap-1 text-sm font-medium",
                overviewStats.activeUsersGrowth >= 0 ? "text-green-500" : "text-red-500"
              )}
            >
              {overviewStats.activeUsersGrowth >= 0 ? (
                <ArrowUpRight className="w-4 h-4" />
              ) : (
                <ArrowDownRight className="w-4 h-4" />
              )}
              {Math.abs(overviewStats.activeUsersGrowth)}%
            </div>
          </div>
          <p className="text-2xl font-bold text-white mt-4">
            {formatNumber(overviewStats.activeUsers)}
          </p>
          <p className="text-zinc-400 text-sm mt-1">Active Users</p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-orange-500/10 rounded-lg">
              <TrendingUp className="w-6 h-6 text-orange-500" />
            </div>
            <div
              className={cn(
                "flex items-center gap-1 text-sm font-medium",
                overviewStats.subscriptionsGrowth >= 0 ? "text-green-500" : "text-red-500"
              )}
            >
              {overviewStats.subscriptionsGrowth >= 0 ? (
                <ArrowUpRight className="w-4 h-4" />
              ) : (
                <ArrowDownRight className="w-4 h-4" />
              )}
              {Math.abs(overviewStats.subscriptionsGrowth)}%
            </div>
          </div>
          <p className="text-2xl font-bold text-white mt-4">
            {overviewStats.newSubscriptions}
          </p>
          <p className="text-zinc-400 text-sm mt-1">New Subscriptions</p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Views Chart */}
        <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Views Over Time</h3>
          <div className="h-64 flex items-end gap-2">
            {viewsData.map((data) => (
              <div key={data.day} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex flex-col items-center">
                  <span className="text-xs text-zinc-400 mb-2">
                    {formatNumber(data.views)}
                  </span>
                  <div
                    className="w-full bg-gradient-to-t from-purple-600 to-purple-400 rounded-t-lg transition-all duration-300 hover:from-purple-500 hover:to-purple-300"
                    style={{
                      height: `${(data.views / maxViews) * 180}px`,
                    }}
                  />
                </div>
                <span className="text-xs text-zinc-500">{data.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Device Stats */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Device Breakdown</h3>
          <div className="space-y-4">
            {deviceStats.map((device) => (
              <div key={device.device}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-white">{device.device}</span>
                  <span className="text-sm text-zinc-400">{device.percentage}%</span>
                </div>
                <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${device.percentage}%`,
                      backgroundColor: device.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Content */}
        <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
          <div className="p-6 border-b border-zinc-800">
            <h3 className="text-lg font-semibold text-white">Top Content</h3>
          </div>
          <div className="divide-y divide-zinc-800">
            {topContent.map((content, index) => (
              <div
                key={content.id}
                className="flex items-center gap-4 p-4 hover:bg-zinc-800/30 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 font-semibold">
                  {index + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-medium truncate">{content.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    {content.type === "SERIES" ? (
                      <Tv className="w-3 h-3 text-blue-400" />
                    ) : (
                      <Film className="w-3 h-3 text-purple-400" />
                    )}
                    <span className="text-xs text-zinc-500">{content.type}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-white font-medium">
                    {formatNumber(content.views)}
                  </p>
                  <p className="text-xs text-zinc-500">views</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Genre Performance & Recent Activity */}
        <div className="space-y-6">
          {/* Genre Performance */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Genre Performance</h3>
            <div className="space-y-3">
              {genrePerformance.map((genre) => (
                <div
                  key={genre.genre}
                  className="flex items-center justify-between p-3 bg-zinc-800/50 rounded-lg"
                >
                  <div>
                    <p className="text-white font-medium">{genre.genre}</p>
                    <p className="text-xs text-zinc-500">
                      {formatNumber(genre.views)} views
                    </p>
                  </div>
                  <div
                    className={cn(
                      "flex items-center gap-1 text-sm font-medium",
                      genre.growth >= 0 ? "text-green-500" : "text-red-500"
                    )}
                  >
                    {genre.growth >= 0 ? (
                      <ArrowUpRight className="w-3 h-3" />
                    ) : (
                      <ArrowDownRight className="w-3 h-3" />
                    )}
                    {Math.abs(genre.growth)}%
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div
                    className={cn(
                      "p-1.5 rounded-full mt-0.5",
                      activity.type === "view" && "bg-blue-500/10",
                      activity.type === "signup" && "bg-green-500/10",
                      activity.type === "complete" && "bg-purple-500/10"
                    )}
                  >
                    {activity.type === "view" && (
                      <Play className="w-3 h-3 text-blue-500" />
                    )}
                    {activity.type === "signup" && (
                      <Users className="w-3 h-3 text-green-500" />
                    )}
                    {activity.type === "complete" && (
                      <TrendingUp className="w-3 h-3 text-purple-500" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white">
                      <span className="font-medium">{activity.user}</span>{" "}
                      <span className="text-zinc-400">
                        {activity.type === "view" && "watched"}
                        {activity.type === "signup" && "subscribed to"}
                        {activity.type === "complete" && "completed"}
                      </span>
                    </p>
                    <p className="text-xs text-zinc-500 truncate">{activity.content}</p>
                  </div>
                  <span className="text-xs text-zinc-600 whitespace-nowrap">
                    {activity.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
