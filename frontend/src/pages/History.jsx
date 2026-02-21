import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';
import { ClockIcon, TrashIcon, SparklesIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';

const History = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const token = await user.getIdToken();
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/history/${user.uid}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setHistory(response.data.items || []);
    } catch (error) {
      console.error('Fetch history error:', error);
      toast.error('Failed to load history');
    } finally {
      setLoading(false);
    }
  };

  const deleteOutfit = async (outfitId) => {
    if (!confirm('Are you sure you want to delete this outfit?')) return;

    try {
      const token = await user.getIdToken();
      await axios.delete(
        `${import.meta.env.VITE_API_URL}/history/${outfitId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setHistory(history.filter((item) => item.id !== outfitId));
      toast.success('Outfit deleted from history');
    } catch (error) {
      console.error('Delete error:', error);
      toast.error('Failed to delete outfit');
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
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
              Outfit History
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              {history.length} saved outfits
            </p>
          </div>
        </div>
      </div>

      {history.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {history.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg group"
            >
              {/* Outfit Preview */}
              <div className="grid grid-cols-2 gap-1 bg-gray-100 dark:bg-gray-700 p-2">
                {['top', 'bottom', 'shoes', 'accessory'].map((category) => (
                  item.outfit[category] && (
                    <div key={category} className="aspect-square bg-white dark:bg-gray-600 rounded">
                      <img
                        src={item.outfit[category].imageUrl}
                        alt={category}
                        className="w-full h-full object-cover rounded"
                      />
                    </div>
                  )
                ))}
              </div>

              {/* Outfit Details */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white capitalize mb-1">
                      {item.event || 'Outfit'}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <ClockIcon className="w-4 h-4" />
                      {formatDate(item.createdAt)}
                    </div>
                  </div>
                  <button
                    onClick={() => deleteOutfit(item.id)}
                    className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition opacity-0 group-hover:opacity-100"
                  >
                    <TrashIcon className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Mood:</span>
                    <span className="font-medium text-gray-900 dark:text-white capitalize">
                      {item.mood}
                    </span>
                  </div>

                  {item.aiComment && (
                    <div className="bg-primary-50 dark:bg-primary-900/20 p-3 rounded-lg">
                      <div className="flex items-start gap-2">
                        <SparklesIcon className="w-4 h-4 text-primary-600 flex-shrink-0 mt-0.5" />
                        <p className="text-xs text-gray-700 dark:text-gray-300">
                          {item.aiComment}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <button className="w-full mt-4 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition">
                  Reuse This Outfit
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-2xl p-16 text-center"
        >
          <ClockIcon className="w-20 h-20 mx-auto mb-6 text-gray-400" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
            No Saved Outfits Yet
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Start creating and saving your favorite outfit combinations
          </p>
          <a
            href="/suggestions"
            className="inline-block px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition"
          >
            Get Outfit Suggestions
          </a>
        </motion.div>
      )}
    </div>
  );
};

export default History;
