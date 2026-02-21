import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { wardrobeAPI } from '../services/api';
import toast from 'react-hot-toast';

const UserContext = createContext({});

export const useUser = () => useContext(UserContext);

export const UserProvider = ({ children }) => {
  const { user } = useAuth();
  const [userContext, setUserContext] = useState({
    gender: '',
    mood: '',
    favoriteColor: '',
    event: '',
    weather: null,
    stylePreferences: {
      trendy: 50,
      casual: 50,
    },
  });

  const [wardrobe, setWardrobe] = useState([]);
  const [currentOutfit, setCurrentOutfit] = useState(null);
  const [loading, setLoading] = useState(false);

  // Load wardrobe when user logs in
  useEffect(() => {
    if (user) {
      loadWardrobe();
    }
  }, [user]);

  const updateUserContext = async (updates) => {
    if (!user) return;
    const newContext = { ...userContext, ...updates };
    setUserContext(newContext);
  };

  const loadWardrobe = async () => {
    if (!user) return;
    setLoading(true);

    try {
      const response = await wardrobeAPI.getWardrobe(user.uid);
      if (response.success && response.items) {
        setWardrobe(response.items);
        console.log('Wardrobe loaded:', response.items.length, 'items');
      }
    } catch (error) {
      console.error('Error loading wardrobe:', error);
      toast.error('Failed to load wardrobe');
    } finally {
      setLoading(false);
    }
  };

  const addToWardrobe = async (item) => {
    if (!user) {
      toast.error('Please login first');
      return;
    }

    try {
      // Save to backend API
      const response = await wardrobeAPI.uploadItem({
        category: item.category,
        imageUrl: item.imageUrl,
        color: item.color || '#000000',
        season: item.season || 'all',
        style: item.style || 'casual',
      });

      if (response.success && response.item) {
        // Update local state with backend response
        const newWardrobe = [...wardrobe, response.item];
        setWardrobe(newWardrobe);
        
        console.log('Item added to wardrobe successfully');
        return response.item;
      }
    } catch (error) {
      console.error('Error adding to wardrobe:', error);
      toast.error(error.response?.data?.error || 'Failed to add item to wardrobe');
      throw error;
    }
  };

  const removeFromWardrobe = async (itemId) => {
    if (!user) return;

    try {
      // Delete from backend API
      await wardrobeAPI.deleteItem(itemId);

      // Update local state
      const newWardrobe = wardrobe.filter((item) => item.itemId !== itemId && item.id !== itemId);
      setWardrobe(newWardrobe);

      console.log('Item removed from wardrobe');
    } catch (error) {
      console.error('Error removing from wardrobe:', error);
      toast.error('Failed to remove item');
      throw error;
    }
  };

  const value = {
    userContext,
    updateUserContext,
    wardrobe,
    addToWardrobe,
    removeFromWardrobe,
    currentOutfit,
    setCurrentOutfit,
    loading,
    loadWardrobe,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};
