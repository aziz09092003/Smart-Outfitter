import express from 'express';
import axios from 'axios';
import { verifyAuth } from '../middleware/auth.js';
import { UserContext } from '../models/UserContext.js';

const router = express.Router();

/**
 * POST /api/user/context
 * Save or update user context (persona, event, weather)
 */
router.post('/context', verifyAuth, async (req, res) => {
  try {
    const { gender, mood, favoriteColor, event, stylePreferences, geoLocation } = req.body;
    const userId = req.userId;

    // Fetch weather if geoLocation is provided
    let weather = null;
    if (geoLocation) {
      try {
        const weatherResponse = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?lat=${geoLocation.lat}&lon=${geoLocation.lon}&appid=${process.env.OPENWEATHER_API_KEY}&units=metric`
        );
        
        weather = {
          temp: weatherResponse.data.main.temp,
          condition: weatherResponse.data.weather[0].main,
          description: weatherResponse.data.weather[0].description,
          icon: weatherResponse.data.weather[0].icon,
        };
      } catch (error) {
        console.error('Weather API error:', error);
      }
    }

    // Create context object
    const contextData = {
      userId,
      gender,
      mood,
      favoriteColor,
      event,
      stylePreferences,
      weather,
      updatedAt: new Date(),
    };

    // Save to MongoDB (upsert - update if exists, create if not)
    await UserContext.findOneAndUpdate(
      { userId },
      contextData,
      { upsert: true, new: true }
    );

    res.json({ 
      success: true, 
      context: contextData,
      message: 'User context updated successfully' 
    });
  } catch (error) {
    console.error('Error updating user context:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/user/context
 * Get user context
 */
router.get('/context', verifyAuth, async (req, res) => {
  try {
    const userId = req.userId;

    const context = await UserContext.findOne({ userId });

    res.json({ success: true, context });
  } catch (error) {
    console.error('Error fetching user context:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/user/profile
 * Get user profile
 */
router.get('/profile', verifyAuth, async (req, res) => {
  try {
    const userId = req.userId;

    const userContext = await UserContext.findOne({ userId });

    if (!userContext) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ success: true, profile: userContext.profile || {} });
  } catch (error) {
    console.error('Error fetching user profile:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * PUT /api/user/profile
 * Update user profile
 */
router.put('/profile', verifyAuth, async (req, res) => {
  try {
    const userId = req.userId;
    const updates = req.body;

    await UserContext.findOneAndUpdate(
      { userId },
      { 
        profile: updates,
        updatedAt: new Date()
      },
      { upsert: true }
    );

    res.json({ success: true, message: 'Profile updated successfully' });
  } catch (error) {
    console.error('Error updating user profile:', error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
