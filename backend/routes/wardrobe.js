import express from 'express';
import { verifyAuth } from '../middleware/auth.js';
import { WardrobeItem } from '../models/WardrobeItem.js';

const router = express.Router();

/**
 * POST /api/wardrobe/upload
 * Upload a wardrobe item
 */
router.post('/upload', verifyAuth, async (req, res) => {
  try {
    const userId = req.userId;
    const { category, imageUrl, color, season, style } = req.body;

    const item = new WardrobeItem({
      itemId: Date.now().toString(),
      userId,
      category,
      imageUrl,
      color,
      season,
      style,
    });

    await item.save();

    res.json({ success: true, item, message: 'Item added to wardrobe' });
  } catch (error) {
    console.error('Error uploading wardrobe item:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/wardrobe/:userId
 * Get user's wardrobe
 */
router.get('/:userId', verifyAuth, async (req, res) => {
  try {
    const userId = req.params.userId;

    // Verify user can only access their own wardrobe
    if (userId !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized access' });
    }

    const items = await WardrobeItem.find({ userId });

    res.json({ success: true, items });
  } catch (error) {
    console.error('Error fetching wardrobe:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * DELETE /api/wardrobe/:itemId
 * Delete a wardrobe item
 */
router.delete('/:itemId', verifyAuth, async (req, res) => {
  try {
    const userId = req.userId;
    const itemId = req.params.itemId;

    const result = await WardrobeItem.deleteOne({ userId, itemId });

    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'Item not found' });
    }

    res.json({ success: true, message: 'Item deleted successfully' });
  } catch (error) {
    console.error('Error deleting wardrobe item:', error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
