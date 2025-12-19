"use client";

import Link from "next/link";
import { X, Home, Film, Tv, TrendingUp, List, Settings, LogOut } from "lucide-react";
import { useUIStore } from "@/store";
import { cn } from "@/lib/utils";

const menuItems = [
  { href: "/", icon: Home, label: "Beranda" },
  { href: "/anime", icon: Tv, label: "Anime" },
  { href: "/movies", icon: Film, label: "Film" },
  { href: "/new", icon: TrendingUp, label: "Baru & Populer" },
  { href: "/my-list", icon: List, label: "Daftar Saya" },
];

export function MobileSidebar() {
  const { sidebarOpen, setSidebarOpen } = useUIStore();

  return (
    <>
      {/* Overlay */}
      <div
        className={cn(
          "fixed inset-0 bg-black/60 z-40 md:hidden transition-opacity",
          sidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 bottom-0 w-64 bg-slate-950 z-50 md:hidden transform transition-transform",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-800">
          <span className="text-xl font-bold text-red-500">AniStream</span>
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-2 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4">
          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-lg transition-colors"
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Bottom Section */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-800">
          <ul className="space-y-2">
            <li>
              <Link
                href="/settings"
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-3 px-4 py-3 text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-lg transition-colors"
              >
                <Settings className="w-5 h-5" />
                Pengaturan
              </Link>
            </li>
            <li>
              <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-lg transition-colors">
                <LogOut className="w-5 h-5" />
                Keluar
              </button>
            </li>
          </ul>
        </div>
      </aside>
    </>
  );
}
