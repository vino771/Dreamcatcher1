import { useState, useEffect } from 'react';
import { Dream, ViewMode } from '../types/dream';

// Mock data for demonstration
const mockDreams: Dream[] = [
  {
    id: '1',
    title: 'Flying Over Mountains',
    content: 'I dreamt I was soaring above snow-capped mountains with crystal clear skies. The wind felt so real against my face, and I could see eagles flying alongside me. There was this incredible sense of freedom and peace that I had never experienced before in waking life.',
    images: [
      'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    tags: ['flying', 'mountains', 'peaceful', 'freedom'],
    isPublic: true,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
    likes: 12,
    likedBy: [],
    author: {
      id: 'user1',
      username: 'SkyDreamer',
    }
  },
  {
    id: '2',
    title: 'Underwater City',
    content: 'I found myself swimming through the streets of a beautiful underwater city. The buildings were made of coral and glowed with bioluminescent light. Fish swam around me like birds in the sky, and I could breathe perfectly underwater.',
    images: [
      'https://images.pexels.com/photos/64219/dolphin-marine-mammals-water-sea-64219.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    tags: ['underwater', 'city', 'magical', 'ocean'],
    isPublic: true,
    createdAt: new Date('2024-01-14'),
    updatedAt: new Date('2024-01-14'),
    likes: 8,
    likedBy: [],
    author: {
      id: 'user2',
      username: 'OceanExplorer',
    }
  },
  {
    id: '3',
    title: 'Childhood Home',
    content: 'I was back in my childhood home, but it was different somehow. The rooms were bigger, filled with warm golden light, and my grandmother was there baking cookies. Everything felt so vivid and emotional.',
    images: [],
    tags: ['childhood', 'home', 'family', 'nostalgic'],
    isPublic: false,
    createdAt: new Date('2024-01-13'),
    updatedAt: new Date('2024-01-13'),
    likes: 0,
    likedBy: [],
    author: {
      id: 'user1',
      username: 'DreamKeeper',
    }
  }
];

export function useDreams() {
  const [dreams, setDreams] = useState<Dream[]>(mockDreams);
  const [filteredDreams, setFilteredDreams] = useState<Dream[]>(mockDreams);
  const [viewMode, setViewMode] = useState<ViewMode>('public');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    let filtered = dreams;

    // Filter by view mode
    if (viewMode === 'private') {
      filtered = dreams.filter(dream => !dream.isPublic);
    } else {
      filtered = dreams.filter(dream => dream.isPublic);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(dream =>
        dream.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dream.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dream.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    setFilteredDreams(filtered);
  }, [dreams, viewMode, searchQuery]);

  const addDream = (dreamData: Partial<Dream>) => {
    const newDream: Dream = {
      id: Date.now().toString(),
      title: dreamData.title || '',
      content: dreamData.content || '',
      images: dreamData.images || [],
      audioUrl: dreamData.audioUrl,
      tags: dreamData.tags || [],
      isPublic: dreamData.isPublic || false,
      createdAt: new Date(),
      updatedAt: new Date(),
      likes: 0,
      likedBy: [],
      author: {
        id: 'user1',
        username: 'DreamKeeper',
      }
    };

    setDreams(prev => [newDream, ...prev]);
  };

  const updateDream = (dreamData: Partial<Dream>) => {
    if (!dreamData.id) return;

    setDreams(prev =>
      prev.map(dream =>
        dream.id === dreamData.id
          ? { ...dream, ...dreamData, updatedAt: new Date() }
          : dream
      )
    );
  };

  const likeDream = (dreamId: string) => {
    setDreams(prev =>
      prev.map(dream =>
        dream.id === dreamId
          ? { ...dream, likes: dream.likes + 1 }
          : dream
      )
    );
  };

  const deleteDream = (dreamId: string) => {
    setDreams(prev => prev.filter(dream => dream.id !== dreamId));
  };

  return {
    dreams: filteredDreams,
    viewMode,
    setViewMode,
    searchQuery,
    setSearchQuery,
    addDream,
    updateDream,
    likeDream,
    deleteDream,
  };
}