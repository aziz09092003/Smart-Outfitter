import express from 'express';
import axios from 'axios';
import { verifyAuth } from '../middleware/auth.js';
import { UserContext } from '../models/UserContext.js';
import { WardrobeItem } from '../models/WardrobeItem.js';

const router = express.Router();

/**
 * POST /api/recommend
 * Get AI outfit recommendation
 */
router.post('/', verifyAuth, async (req, res) => {
  try {
    const userId = req.userId;

    // Fetch user context
    const context = await UserContext.findOne({ userId });

    if (!context) {
      return res.status(400).json({ 
        error: 'Please set up your persona and event first' 
      });
    }

    // Fetch user wardrobe
    const wardrobe = await WardrobeItem.find({ userId });

    if (wardrobe.length === 0) {
      return res.status(400).json({ 
        error: 'Please add items to your wardrobe first' 
      });
    }

    // Convert wardrobe items to AI engine format
    const wardrobeForAI = wardrobe.map(item => ({
      id: item.itemId,
      category: item.category,
      imageUrl: item.imageUrl,
      color: item.color,
      season: item.season,
      style: item.style,
    }));

    // Call AI Engine
    const aiEngineUrl = process.env.AI_ENGINE_URL || 'http://localhost:5001';
    
    try {
      const aiResponse = await axios.post(`${aiEngineUrl}/recommend`, {
        gender: context.gender,
        mood: context.mood,
        event: context.event,
        favoriteColor: context.favoriteColor,
        weather: context.weather,
        wardrobe: wardrobeForAI,
      });

      const recommendation = aiResponse.data;

      res.json({ 
        success: true, 
        recommendation,
        context 
      });
    } catch (aiError) {
      console.error('AI Engine error:', aiError.message);
      
      // Fallback: Return random items from wardrobe
      const tops = wardrobeForAI.filter(item => item.category === 'top');
      const bottoms = wardrobeForAI.filter(item => item.category === 'bottom');
      const shoes = wardrobeForAI.filter(item => item.category === 'shoes');
      const accessories = wardrobeForAI.filter(item => item.category === 'accessory');

      const recommendation = {
        top: tops[Math.floor(Math.random() * tops.length)],
        bottom: bottoms[Math.floor(Math.random() * bottoms.length)],
        shoes: shoes[Math.floor(Math.random() * shoes.length)],
        accessory: accessories[Math.floor(Math.random() * accessories.length)],
        confidenceScore: 70,
        aiComment: 'This outfit matches your style preferences!',
      };

      res.json({ 
        success: true, 
        recommendation,
        context,
        fallback: true 
      });
    }
  } catch (error) {
    console.error('Error getting recommendation:', error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
