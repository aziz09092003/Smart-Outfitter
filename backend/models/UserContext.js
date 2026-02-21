import mongoose from 'mongoose';

const userContextSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    unique: true,
    index: true,
  },
  gender: String,
  mood: String,
  favoriteColor: String,
  event: String,
  stylePreferences: [String],
  weather: {
    temp: Number,
    condition: String,
    description: String,
    icon: String,
  },
  profile: {
    name: String,
    email: String,
    photoURL: String,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export const UserContext = mongoose.model('UserContext', userContextSchema);
