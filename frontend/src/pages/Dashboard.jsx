import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  SparklesIcon,
  ClockIcon,
  Cog6ToothIcon,
  PhotoIcon,
} from '@heroicons/react/24/outline';

const Dashboard = () => {
  const quickActions = [
    {
      title: 'Setup Persona',
      description: 'Define your style preferences',
      icon: SparklesIcon,
      link: '/persona',
      color: 'bg-purple-500',
    },
    {
      title: 'Choose Event',
      description: 'Select occasion and weather',
      icon: ClockIcon,
      link: '/event',
      color: 'bg-blue-500',
    },
    {
      title: 'Upload Wardrobe',
      description: 'Add your clothing items',
      icon: PhotoIcon,
      link: '/wardrobe',
      color: 'bg-green-500',
    },
    {
      title: 'Get Suggestions',
      description: 'AI-powered outfit recommendations',
      icon: SparklesIcon,
      link: '/suggestions',
      color: 'bg-pink-500',
    },
  ];

  const recentOutfits = [
    {
      id: 1,
      name: 'Casual Friday',
      date: '2025-11-28',
      mood: 'Relaxed',
    },
    {
      id: 2,
      name: 'Office Meeting',
      date: '2025-11-27',
      mood: 'Professional',
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 px-2 md:px-0">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-primary-600 to-purple-600 dark:from-primary-900 dark:to-purple-900 rounded-2xl p-6 md:p-8 text-white"
      >
        <h1 className="text-3xl font-bold mb-2">Welcome to Your Virtual Stylist</h1>
        <p className="text-lg opacity-90">
          Let AI help you discover the perfect outfit for any occasion
        </p>
      </motion.div>

      {/* Quick Actions */}
      <div className="w-full">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <motion.div
                key={action.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={action.link}
                  className="block bg-white dark:bg-gray-800 rounded-xl p-6 hover:shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700 group"
                >
                  <div className={`${action.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {action.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {action.description}
                  </p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Recent Outfits */}
      <div className="w-full">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Recent Outfits
        </h2>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          {recentOutfits.length > 0 ? (
            <div className="space-y-4">
              {recentOutfits.map((outfit) => (
                <div
                  key={outfit.id}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition"
                >
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {outfit.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {outfit.mood} • {outfit.date}
                    </p>
                  </div>
                  <Link
                    to={`/history/${outfit.id}`}
                    className="text-primary-600 dark:text-primary-400 hover:underline"
                  >
                    View
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-600 dark:text-gray-400 py-8">
              No recent outfits. Start by creating your first outfit!
            </p>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">
            Wardrobe Items
          </h3>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">0</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">
            Saved Outfits
          </h3>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">0</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">
            AI Suggestions
          </h3>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">0</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
