"use client";

import { FolderOpen, Plus, Search, Star, Clock, Tag } from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function Sidebar({ isOpen }: SidebarProps) {
  if (!isOpen) return null;

  return (
    <div className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h1 className="text-xl font-bold">NoteCanvas</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Ultimate Free Notes</p>
      </div>

      {/* Search */}
      <div className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search notes..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm"
          />
        </div>
      </div>

      {/* Quick Access */}
      <div className="px-4 py-2">
        <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase mb-2">
          Quick Access
        </h3>
        <div className="space-y-1">
          <button className="w-full flex items-center gap-3 px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
            <Clock className="w-4 h-4" />
            <span className="text-sm">Recent</span>
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
            <Star className="w-4 h-4" />
            <span className="text-sm">Favorites</span>
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
            <Tag className="w-4 h-4" />
            <span className="text-sm">Tags</span>
          </button>
        </div>
      </div>

      {/* Notebooks */}
      <div className="flex-1 px-4 py-2 overflow-y-auto">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">
            Notebooks
          </h3>
          <button className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <div className="space-y-1">
          <button className="w-full flex items-center gap-3 px-3 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg">
            <FolderOpen className="w-4 h-4" />
            <span className="text-sm">Untitled Note</span>
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="text-xs text-gray-500 dark:text-gray-400">
          <p>🎨 100% Free Forever</p>
          <p>🔒 Privacy-First Design</p>
          <p>⚡ Ultra-Fast Performance</p>
        </div>
      </div>
    </div>
  );
}