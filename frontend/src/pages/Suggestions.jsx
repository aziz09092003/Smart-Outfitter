import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useUser } from '../contexts/UserContext';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';
import { ArrowPathIcon, SparklesIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';

const Suggestions = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { wardrobe, userContext, currentOutfit, setCurrentOutfit } = useUser();
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState(null);

  const getRecommendation = async () => {
    if (wardrobe.length === 0) {
      toast.error('Please add items to your wardrobe first');
      return;
    }

    if (!userContext.gender || !userContext.event) {
      toast.error('Please complete persona and event setup');
      return;
    }

    setLoading(true);

    try {
      const token = await user.getIdToken();
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/recommend`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setRecommendation(response.data.recommendation);
      setCurrentOutfit(response.data.recommendation);
      toast.success('New outfit generated!');
    } catch (error) {
      console.error('Recommendation error:', error);
      toast.error(error.response?.data?.error || 'Failed to get recommendation');
    } finally {
      setLoading(false);
    }
  };

  const saveOutfit = async () => {
    if (!recommendation) return;

    try {
      const token = await user.getIdToken();
      await axios.post(
        `${import.meta.env.VITE_API_URL}/history/save`,
        {
          outfit: recommendation,
          mood: userContext.mood,
          event: userContext.event,
          aiComment: recommendation.aiComment,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success('Outfit saved to history!');
    } catch (error) {
      console.error('Save error:', error);
      toast.error('Failed to save outfit');
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition"
          >
            <ArrowLeftIcon className="w-6 h-6 text-gray-600 dark:text-gray-400" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              AI Outfit Suggestions
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Get personalized outfit recommendations
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={getRecommendation}
            disabled={loading}
            className="flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 text-white rounded-lg font-semibold transition"
          >
            {loading ? (
              <ArrowPathIcon className="w-5 h-5 animate-spin" />
            ) : (
              <SparklesIcon className="w-5 h-5" />
            )}
            {loading ? 'Generating...' : recommendation ? 'Regenerate' : 'Generate Outfit'}
          </button>
          {recommendation && (
            <button
              onClick={saveOutfit}
              className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition"
            >
              Save Outfit
            </button>
          )}
        </div>
      </div>

      {!recommendation && !loading && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-2xl p-16 text-center"
        >
          <SparklesIcon className="w-20 h-20 mx-auto mb-6 text-primary-600" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
            Ready to Get Styled?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
            Click the "Generate Outfit" button to get AI-powered outfit recommendations based on your preferences, event, and weather.
          </p>
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto text-left">
            <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
              <div className="text-3xl mb-2">👤</div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                Your Persona
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                {userContext.gender ? `${userContext.gender}, ${userContext.mood}` : 'Not set'}
              </p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
              <div className="text-3xl mb-2">📅</div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                Event Type
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400 capitalize">
                {userContext.event || 'Not set'}
              </p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
              <div className="text-3xl mb-2">👕</div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                Wardrobe Items
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                {wardrobe.length} items
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {loading && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-16 text-center">
          <div className="animate-spin rounded-full h-20 w-20 border-b-4 border-primary-600 mx-auto mb-6"></div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
            AI is Styling Your Outfit...
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Analyzing your wardrobe and preferences
          </p>
        </div>
      )}

      {recommendation && !loading && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-6"
        >
          {/* AI Comment */}
          <div className="bg-gradient-to-r from-primary-600 to-purple-600 rounded-2xl p-6 text-white">
            <div className="flex items-start gap-3">
              <SparklesIcon className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-lg mb-1">AI Stylist Says:</h3>
                <p className="text-white/90">{recommendation.aiComment}</p>
                <div className="mt-3 inline-block px-3 py-1 bg-white/20 rounded-full text-sm">
                  Confidence: {recommendation.confidenceScore}%
                </div>
              </div>
            </div>
          </div>

          {/* Outfit Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['top', 'bottom', 'shoes', 'accessory'].map((category) => (
              recommendation[category] && (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg"
                >
                  <div className="aspect-square bg-gray-100 dark:bg-gray-700">
                    <img
                      src={recommendation[category].imageUrl}
                      alt={category}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 dark:text-white capitalize mb-1">
                      {category}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 capitalize">
                      {recommendation[category].style}
                    </p>
                  </div>
                </motion.div>
              )
            ))}
          </div>

          {/* Actions */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
              What's Next?
            </h3>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={getRecommendation}
                className="flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition"
              >
                <ArrowPathIcon className="w-5 h-5" />
                Try Another Combination
              </button>
              <button
                onClick={saveOutfit}
                className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition"
              >
                Save to History
              </button>
              <button
                className="px-6 py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white rounded-lg font-medium transition"
              >
                View on Avatar
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Suggestions;
