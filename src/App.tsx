import React, { useState } from 'react';
import Header from './components/Header';
import DreamCard from './components/DreamCard';
import DreamForm from './components/DreamForm';
import AuthModal from './components/AuthModal';
import { useDreams } from './hooks/useDreams';
import { useAuth } from './hooks/useAuth';
import { Dream } from './types/dream';

function App() {
  const { user, loading: authLoading } = useAuth();
  const {
    dreams,
    viewMode,
    setViewMode,
    searchQuery,
    setSearchQuery,
    addDream,
    updateDream,
    likeDream,
  } = useDreams();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingDream, setEditingDream] = useState<Dream | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const handleNewDream = () => {
    setEditingDream(null);
    setIsFormOpen(true);
  };

  const handleEditDream = (dream: Dream) => {
    setEditingDream(dream);
    setIsFormOpen(true);
  };

  const handleSaveDream = (dreamData: Partial<Dream>) => {
    if (editingDream) {
      updateDream({ ...dreamData, id: editingDream.id });
    } else {
      addDream(dreamData);
    }
    setIsFormOpen(false);
    setEditingDream(null);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleAuthClick = () => {
    setIsAuthModalOpen(true);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Entering the dream realm...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-4 -left-4 w-72 h-72 bg-purple-600 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob"></div>
        <div className="absolute -top-4 -right-4 w-72 h-72 bg-indigo-600 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-800 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob animation-delay-4000"></div>
      </div>

      <Header
        viewMode={viewMode}
        setViewMode={setViewMode}
        onNewDream={handleNewDream}
        onSearch={handleSearch}
        onAuthClick={handleAuthClick}
      />

      <main className="relative z-10 container mx-auto px-4 py-8">
        {user ? (
          <>
            {/* Welcome Section */}
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent mb-4">
                Welcome to the Mystery
              </h1>
              <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                {viewMode === 'private'
                  ? 'Your personal dream journal - capture and reflect on your nocturnal adventures'
                  : 'Discover and share dreams from the shadows - connect with fellow dream walkers'}
              </p>
            </div>

            {/* Dreams Feed */}
            <div className="max-w-2xl mx-auto space-y-8">
              {dreams.length === 0 ? (
                <div className="text-center py-16">
                  <div className="w-24 h-24 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
                    <span className="text-2xl">🌙</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {viewMode === 'private' ? 'No dreams in the shadows yet' : 'No dreams found'}
                  </h3>
                  <p className="text-gray-400 mb-6">
                    {viewMode === 'private'
                      ? 'Begin your journey into the mysterious realm of dreams'
                      : searchQuery
                      ? 'Try a different search term or explore other mysteries'
                      : 'Be the first to share your dreams with the shadow realm'}
                  </p>
                  {viewMode === 'private' && (
                    <button
                      onClick={handleNewDream}
                      className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-6 py-3 rounded-full font-medium transition-all transform hover:scale-105"
                    >
                      Capture Your First Dream
                    </button>
                  )}
                </div>
              ) : (
                dreams.map((dream) => (
                  <DreamCard
                    key={dream.id}
                    dream={dream}
                    onLike={likeDream}
                    onEdit={viewMode === 'private' ? handleEditDream : undefined}
                    isOwner={viewMode === 'private'}
                  />
                ))
              )}
            </div>
          </>
        ) : (
          /* Landing Page for Non-Authenticated Users */
          <div className="text-center py-20">
            <div className="w-32 h-32 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-full mx-auto mb-8 flex items-center justify-center shadow-2xl">
              <span className="text-4xl">🌙</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-purple-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent mb-6">
              Dream Catcher
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
              Enter the mysterious realm where dreams come alive. Capture your nocturnal adventures, 
              share them with fellow dream walkers, or keep them hidden in the shadows of your private journal.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <button
                onClick={handleAuthClick}
                className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-8 py-4 rounded-full font-medium text-lg transition-all transform hover:scale-105 shadow-lg"
              >
                Enter the Mystery
              </button>
            </div>
            
            {/* Features */}
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto mt-16">
              <div className="bg-gray-900/50 border border-gray-700/30 rounded-xl p-6 backdrop-blur-lg">
                <div className="w-12 h-12 bg-purple-600/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <span className="text-2xl">📝</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Capture Dreams</h3>
                <p className="text-gray-400">Record your dreams with text, voice, and images to preserve every mysterious detail.</p>
              </div>
              
              <div className="bg-gray-900/50 border border-gray-700/30 rounded-xl p-6 backdrop-blur-lg">
                <div className="w-12 h-12 bg-indigo-600/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <span className="text-2xl">🌐</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Share & Discover</h3>
                <p className="text-gray-400">Connect with other dreamers and explore the collective unconscious together.</p>
              </div>
              
              <div className="bg-gray-900/50 border border-gray-700/30 rounded-xl p-6 backdrop-blur-lg">
                <div className="w-12 h-12 bg-purple-600/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <span className="text-2xl">🔒</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Private Journal</h3>
                <p className="text-gray-400">Keep your most personal dreams safe in your encrypted shadow vault.</p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Dream Form Modal */}
      {user && (
        <DreamForm
          isOpen={isFormOpen}
          onClose={() => {
            setIsFormOpen(false);
            setEditingDream(null);
          }}
          onSave={handleSaveDream}
          initialDream={editingDream}
        />
      )}

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </div>
  );
}

export default App;