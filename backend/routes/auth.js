import express from 'express';
import { verifyAuth } from '../middleware/auth.js';

const router = express.Router();

/**
 * POST /api/auth/verify
 * Verify authentication token
 */
router.post('/verify', verifyAuth, (req, res) => {
  res.json({ 
    success: true, 
    userId: req.userId,
    message: 'Token is valid' 
  });
});

export default router;
