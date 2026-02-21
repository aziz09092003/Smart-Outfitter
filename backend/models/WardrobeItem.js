import mongoose from 'mongoose';

const wardrobeItemSchema = new mongoose.Schema({
  itemId: {
    type: String,
    required: true,
  },
  userId: {
    type: String,
    required: true,
    index: true,
  },
  category: {
    type: String,
    required: true,
    enum: ['top', 'bottom', 'shoes', 'accessory', 'outerwear'],
  },
  imageUrl: {
    type: String,
    required: true,
  },
  color: String,
  season: {
    type: String,
    enum: ['spring', 'summer', 'fall', 'winter', 'all'],
  },
  style: {
    type: String,
    enum: ['casual', 'formal', 'sporty', 'elegant', 'trendy'],
  },
  uploadedAt: {
    type: Date,
    default: Date.now,
  },
});

// Compound index for userId + itemId
wardrobeItemSchema.index({ userId: 1, itemId: 1 }, { unique: true });

export const WardrobeItem = mongoose.model('WardrobeItem', wardrobeItemSchema);
