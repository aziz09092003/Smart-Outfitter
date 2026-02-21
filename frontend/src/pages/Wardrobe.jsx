import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useUser } from '../contexts/UserContext';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';
import {
  PhotoIcon,
  TrashIcon,
  PlusIcon,
  ArrowLeftIcon,
} from '@heroicons/react/24/outline';

const Wardrobe = () => {
  const { user } = useAuth();
  const { wardrobe, addToWardrobe, removeFromWardrobe } = useUser();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  
  const [uploading, setUploading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('top');
  const [filterCategory, setFilterCategory] = useState('all');

  const categories = [
    { value: 'top', label: 'Tops', icon: '👕' },
    { value: 'bottom', label: 'Bottoms', icon: '👖' },
    { value: 'shoes', label: 'Shoes', icon: '👟' },
    { value: 'accessory', label: 'Accessories', icon: '👜' },
    { value: 'outerwear', label: 'Outerwear', icon: '🧥' },
  ];

  const seasons = ['spring', 'summer', 'fall', 'winter', 'all'];
  const styles = ['casual', 'formal', 'sporty', 'elegant', 'trendy'];

  const handleFileSelect = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }

    // Check file size (max 1MB for base64)
    if (file.size > 1024 * 1024) {
      toast.error('Image size must be less than 1MB');
      return;
    }

    if (!user) {
      toast.error('Please login first');
      return;
    }

    setUploading(true);

    try {
      // Convert image to base64
      const base64Image = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      console.log('Image converted to base64');

      // Add to wardrobe with base64 image
      const newItem = {
        category: selectedCategory,
        imageUrl: base64Image,
        color: '#000000',
        season: 'all',
        style: 'casual',
      };

      await addToWardrobe(newItem);
      toast.success('Item added to wardrobe!');
      
    } catch (error) {
      console.error('Upload error:', error);
      toast.error(error.message || 'Failed to upload item');
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleDelete = async (itemId) => {
    if (confirm('Are you sure you want to delete this item?')) {
      await removeFromWardrobe(itemId);
      toast.success('Item removed from wardrobe');
    }
  };

  const filteredWardrobe = filterCategory === 'all' 
    ? wardrobe 
    : wardrobe.filter(item => item.category === filterCategory);

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition"
          >
            <ArrowLeftIcon className="w-6 h-6 text-gray-600 dark:text-gray-400" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              My Wardrobe
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              {wardrobe.length} items in your collection
            </p>
          </div>
        </div>
        <button
          onClick={() => navigate('/suggestions')}
          className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition"
        >
          Get Outfit Suggestions
        </button>
      </div>

      {/* Upload Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg mb-8"
      >
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Add New Item
        </h2>
        
        <div className="grid grid-cols-5 gap-3 mb-4">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedCategory === cat.value
                  ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-primary-300'
              }`}
            >
              <div className="text-3xl mb-1">{cat.icon}</div>
              <div className="text-sm font-medium text-gray-900 dark:text-white">
                {cat.label}
              </div>
            </button>
          ))}
        </div>

        <div className="relative">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="w-full p-8 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl hover:border-primary-500 transition group disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <PhotoIcon className="w-12 h-12 mx-auto mb-3 text-gray-400 group-hover:text-primary-500 transition" />
            <p className="text-gray-600 dark:text-gray-400 font-medium">
              {uploading ? 'Uploading...' : 'Click to upload or drag and drop'}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              PNG, JPG up to 10MB
            </p>
          </button>
        </div>
      </motion.div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        <button
          onClick={() => setFilterCategory('all')}
          className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition ${
            filterCategory === 'all'
              ? 'bg-primary-600 text-white'
              : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
          }`}
        >
          All Items
        </button>
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setFilterCategory(cat.value)}
            className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition ${
              filterCategory === cat.value
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            {cat.icon} {cat.label}
          </button>
        ))}
      </div>

      {/* Wardrobe Grid */}
      {filteredWardrobe.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredWardrobe.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg group"
            >
              <div className="relative aspect-square bg-gray-100 dark:bg-gray-700">
                <img
                  src={item.imageUrl}
                  alt={item.category}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => handleDelete(item.id)}
                  className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <TrashIcon className="w-5 h-5" />
                </button>
              </div>
              <div className="p-3">
                <p className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                  {item.category}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                  {item.style} • {item.season}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-12 text-center">
          <PhotoIcon className="w-16 h-16 mx-auto mb-4 text-gray-400" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            No items in this category
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Start building your wardrobe by uploading some clothes
          </p>
        </div>
      )}
    </div>
  );
};

export default Wardrobe;
