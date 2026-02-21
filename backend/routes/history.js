import express from 'express';
import { verifyAuth } from '../middleware/auth.js';
import { History } from '../models/History.js';

const router = express.Router();

/**
 * POST /api/history/save
 * Save an outfit to history
 */
router.post('/save', verifyAuth, async (req, res) => {
  try {
    const userId = req.userId;
    const { outfit, context, confidenceScore, aiComment } = req.body;

    const historyItem = new History({
      historyId: Date.now().toString(),
      userId,
      outfit,
      context,
      confidenceScore,
      aiComment,
    });

    await historyItem.save();

    res.json({ 
      success: true, 
      historyItem,
      message: 'Outfit saved to history' 
    });
  } catch (error) {
    console.error('Error saving outfit:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/history/:userId
 * Get user's outfit history
 */
router.get('/:userId', verifyAuth, async (req, res) => {
  try {
    const userId = req.params.userId;

    // Verify user can only access their own history
    if (userId !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized access' });
    }

    const items = await History.find({ userId })
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({ success: true, items });
  } catch (error) {
    console.error('Error fetching history:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * DELETE /api/history/:outfitId
 * Delete an outfit from history
 */
router.delete('/:outfitId', verifyAuth, async (req, res) => {
  try {
    const userId = req.userId;
    const historyId = req.params.outfitId;

    const result = await History.deleteOne({ userId, historyId });

    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'Outfit not found' });
    }

    res.json({ success: true, message: 'Outfit deleted from history' });
  } catch (error) {
    console.error('Error deleting outfit:', error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
