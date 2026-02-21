import mongoose from 'mongoose';

const historySchema = new mongoose.Schema({
  historyId: {
    type: String,
    required: true,
    unique: true,
  },
  userId: {
    type: String,
    required: true,
    index: true,
  },
  outfit: {
    top: Object,
    bottom: Object,
    shoes: Object,
    accessory: Object,
    outerwear: Object,
  },
  context: {
    mood: String,
    event: String,
    weather: Object,
  },
  confidenceScore: Number,
  aiComment: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Index for userId and date
historySchema.index({ userId: 1, createdAt: -1 });

export const History = mongoose.model('History', historySchema);
