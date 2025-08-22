import React from 'react';
import { Moon, User, Search, Plus, LogOut } from 'lucide-react';
import { ViewMode } from '../types/dream';
import { useAuth } from '../hooks/useAuth';

interface HeaderProps {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  onNewDream: () => void;
  onSearch: (query: string) => void;
  onAuthClick: () => void;
}

export default function Header({ viewMode, setViewMode, onNewDream, onSearch, onAuthClick }: HeaderProps) {
  const { user, signOut } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-black/90 via-gray-900/90 to-black/90 backdrop-blur-lg border-b border-gray-700/30">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-full flex items-center justify-center shadow-lg">
            <Moon className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
            Dream Catcher
          </h1>
        </div>

        {/* Search Bar */}
        <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search dreams..."
              className="w-full pl-10 pr-4 py-2 bg-gray-800/50 border border-gray-600/30 rounded-full text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent"
              onChange={(e) => onSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center space-x-4">
          {user && (
            <>
              {/* Mode Toggle */}
              <div className="flex items-center bg-gray-800/50 rounded-full p-1 border border-gray-600/30">
                <button
                  onClick={() => setViewMode('private')}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    viewMode === 'private'
                      ? 'bg-purple-600 text-white shadow-lg'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  Private
                </button>
                <button
                  onClick={() => setViewMode('public')}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    viewMode === 'public'
                      ? 'bg-purple-600 text-white shadow-lg'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  Public
                </button>
              </div>

              {/* New Dream Button */}
              <button
                onClick={onNewDream}
                className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white p-2 rounded-full shadow-lg transform hover:scale-105 transition-all"
              >
                <Plus className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Profile/Auth */}
          {user ? (
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold text-white">
                    {user.username.charAt(0).toUpperCase()}
                  </span>
                </div>
                <span className="text-white text-sm font-medium hidden sm:block">
                  {user.username}
                </span>
              </div>
              <button
                onClick={signOut}
                className="text-gray-400 hover:text-white transition-colors p-1"
                title="Sign out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onAuthClick}
              className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-4 py-2 rounded-full font-medium transition-all transform hover:scale-105"
            >
              Enter Realm
            </button>
          )}
        </div>
      </div>
    </header>
  );
}