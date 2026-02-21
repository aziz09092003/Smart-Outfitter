import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useUser } from '../contexts/UserContext';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const Persona = () => {
  const navigate = useNavigate();
  const { updateUserContext } = useUser();
  
  const [formData, setFormData] = useState({
    gender: '',
    mood: '',
    favoriteColor: '#3B82F6',
    stylePreferences: {
      trendy: 50,
      casual: 50,
    },
  });

  const moods = [
    { value: 'happy', emoji: '😊', label: 'Happy' },
    { value: 'sad', emoji: '😢', label: 'Sad' },
    { value: 'relaxed', emoji: '😌', label: 'Relaxed' },
    { value: 'excited', emoji: '🤩', label: 'Excited' },
    { value: 'professional', emoji: '💼', label: 'Professional' },
  ];

  const colors = [
    '#EF4444', '#F59E0B', '#10B981', '#3B82F6', 
    '#8B5CF6', '#EC4899', '#000000', '#FFFFFF'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.gender || !formData.mood) {
      toast.error('Please fill all required fields');
      return;
    }

    await updateUserContext(formData);
    toast.success('Persona saved successfully!');
    navigate('/event');
  };

  return (
    <div className="max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg"
      >
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition"
          >
            <ArrowLeftIcon className="w-6 h-6 text-gray-600 dark:text-gray-400" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Setup Your Persona
            </h1>
          </div>
        </div>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Tell us about yourself to get personalized outfit recommendations
        </p>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Gender Selection */}
          <div>
            <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Gender <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-2 gap-4">
              {['male', 'female'].map((gender) => (
                <button
                  key={gender}
                  type="button"
                  onClick={() => setFormData({ ...formData, gender })}
                  className={`p-6 rounded-xl border-2 transition-all ${
                    formData.gender === gender
                      ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-primary-300'
                  }`}
                >
                  <div className="text-4xl mb-2">
                    {gender === 'male' ? '👨' : '👩'}
                  </div>
                  <div className="text-lg font-medium capitalize text-gray-900 dark:text-white">
                    {gender}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Mood Selection */}
          <div>
            <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Current Mood <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
              {moods.map((mood) => (
                <button
                  key={mood.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, mood: mood.value })}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    formData.mood === mood.value
                      ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20 scale-105'
                      : 'border-gray-200 dark:border-gray-700 hover:border-primary-300'
                  }`}
                >
                  <div className="text-3xl mb-1">{mood.emoji}</div>
                  <div className="text-sm font-medium text-gray-900 dark:text-white">
                    {mood.label}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Favorite Color */}
          <div>
            <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Favorite Color
            </label>
            <div className="grid grid-cols-8 gap-3">
              {colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setFormData({ ...formData, favoriteColor: color })}
                  className={`w-12 h-12 rounded-lg border-4 transition-all ${
                    formData.favoriteColor === color
                      ? 'border-primary-600 scale-110'
                      : 'border-gray-200 dark:border-gray-700'
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          {/* Style Preferences */}
          <div>
            <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Style Preferences
            </label>
            
            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Classic</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {formData.stylePreferences.trendy}%
                  </span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">Trendy</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={formData.stylePreferences.trendy}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      stylePreferences: {
                        ...formData.stylePreferences,
                        trendy: parseInt(e.target.value),
                      },
                    })
                  }
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Formal</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {formData.stylePreferences.casual}%
                  </span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">Casual</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={formData.stylePreferences.casual}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      stylePreferences: {
                        ...formData.stylePreferences,
                        casual: parseInt(e.target.value),
                      },
                    })
                  }
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="flex-1 px-6 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
            >
              Skip for Now
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition"
            >
              Continue to Event Selection
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default Persona;
