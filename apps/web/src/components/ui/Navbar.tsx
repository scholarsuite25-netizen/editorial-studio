"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PenTool, LayoutTemplate, BarChart3, Settings, LogOut, User } from "lucide-react";
import { useAuthStore } from "@/store/authStore";

export function Navbar() {
  const { user, isAuthenticated, logout } = useAuthStore();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/70 backdrop-blur-xl transition-all">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-black text-white">
              <PenTool size={18} />
            </div>
            <span className="text-xl font-semibold tracking-tight">Editorial Studio</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/templates" className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-black transition-colors">
              <LayoutTemplate size={16} />
              Templates
            </Link>
            <Link href="/newsletters" className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-black transition-colors">
              <PenTool size={16} />
              Editor
            </Link>
            <Link href="/analytics" className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-black transition-colors">
              <BarChart3 size={16} />
              Analytics
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <div className="flex items-center gap-4 border-l border-gray-200 pl-4">
              <div className="flex items-center gap-2">
                <img src={user?.avatar} alt="Avatar" className="h-8 w-8 rounded-full bg-gray-100" />
                <span className="text-sm font-medium text-gray-700 hidden sm:block">{user?.name}</span>
              </div>
              <button onClick={logout} className="p-2 text-gray-400 hover:text-red-500 rounded-full transition-colors" title="Log Out">
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <Link href="/login">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 rounded-full bg-black px-5 py-2 text-sm font-medium text-white shadow-sm hover:bg-gray-800 transition-colors"
              >
                <User size={16} />
                Sign In
              </motion.button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
