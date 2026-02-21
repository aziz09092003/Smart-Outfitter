import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useUser } from '../contexts/UserContext';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import axios from 'axios';
import toast from 'react-hot-toast';

const Event = () => {
  const navigate = useNavigate();
  const { userContext, updateUserContext } = useUser();
  
  const [selectedEvent, setSelectedEvent] = useState('');
  const [weather, setWeather] = useState(null);
  const [loadingWeather, setLoadingWeather] = useState(false);

  const events = [
    { value: 'office', icon: '💼', label: 'Office', description: 'Professional workplace' },
    { value: 'party', icon: '🎉', label: 'Party', description: 'Social gathering' },
    { value: 'casual', icon: '👕', label: 'Casual', description: 'Everyday comfort' },
    { value: 'date', icon: '💕', label: 'Date Night', description: 'Romantic evening' },
    { value: 'formal', icon: '🎩', label: 'Formal Event', description: 'Special occasion' },
    { value: 'gym', icon: '💪', label: 'Gym/Sports', description: 'Workout session' },
  ];

  useEffect(() => {
    fetchWeather();
  }, []);

  const fetchWeather = async () => {
    setLoadingWeather(true);
    try {
      if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const { latitude, longitude } = position.coords;
            
            const response = await axios.get(
              `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${import.meta.env.VITE_WEATHER_API_KEY}&units=metric`
            );
            
            const weatherData = {
              temp: Math.round(response.data.main.temp),
              condition: response.data.weather[0].main,
              description: response.data.weather[0].description,
              icon: response.data.weather[0].icon,
              location: response.data.name,
            };
            
            setWeather(weatherData);
            await updateUserContext({ weather: weatherData });
          },
          (error) => {
            console.error('Geolocation error:', error);
            toast.error('Could not get your location');
          }
        );
      }
    } catch (error) {
      console.error('Weather fetch error:', error);
    } finally {
      setLoadingWeather(false);
    }
  };

  const handleContinue = async () => {
    if (!selectedEvent) {
      toast.error('Please select an event');
      return;
    }

    await updateUserContext({ event: selectedEvent });
    toast.success('Event saved!');
    navigate('/wardrobe');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        {/* Header with Back Button */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition"
            >
              <ArrowLeftIcon className="w-6 h-6 text-gray-600 dark:text-gray-400" />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Select Event
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Choose the occasion for your outfit
              </p>
            </div>
          </div>
        </div>

        {/* Weather Card */}
        {weather && (
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-1">{weather.location}</h3>
                <p className="text-lg capitalize">{weather.description}</p>
              </div>
              <div className="text-right">
                <div className="text-5xl font-bold">{weather.temp}°C</div>
                <img
                  src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
                  alt={weather.condition}
                  className="w-20 h-20 mx-auto"
                />
              </div>
            </div>
          </div>
        )}

        {loadingWeather && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Fetching weather...</p>
          </div>
        )}

        {/* Event Selection */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Choose Your Event
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Select the occasion to get the perfect outfit recommendation
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {events.map((event) => (
              <motion.button
                key={event.value}
                type="button"
                onClick={() => setSelectedEvent(event.value)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`p-6 rounded-xl border-2 transition-all text-left ${
                  selectedEvent === event.value
                    ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20 shadow-lg'
                    : 'border-gray-200 dark:border-gray-700 hover:border-primary-300'
                }`}
              >
                <div className="text-4xl mb-3">{event.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                  {event.label}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {event.description}
                </p>
              </motion.button>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => navigate('/persona')}
              className="flex-1 px-6 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
            >
              Back to Persona
            </button>
            <button
              onClick={handleContinue}
              disabled={!selectedEvent}
              className="flex-1 px-6 py-3 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 text-white rounded-lg font-semibold transition disabled:cursor-not-allowed"
            >
              Continue to Wardrobe
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Event;
