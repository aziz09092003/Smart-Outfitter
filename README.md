# AI-Based Virtual Outfit Stylist

A full-stack application that provides personalized outfit recommendations using AI, taking into account user preferences, weather conditions, and occasions.

## Features

- 🔐 User authentication (Email/Password, Google OAuth)
- 👤 Personalized user profiles (gender, mood, favorite color, style preferences)
- 🌤️ Weather-based outfit recommendations
- 👗 Virtual wardrobe management
- 🤖 AI-powered outfit suggestions
- 👕 Interactive avatar with outfit preview
- 📜 Outfit history tracking
- 🎨 Dark/Light theme support
- 📱 Fully responsive design

## Project Structure

```
├── frontend/          # React.js + Vite frontend
├── backend/           # Node.js + Express.js API
├── ai-engine/         # Python Flask ML service
└── README.md
```

## Quick Start

### Prerequisites

- Node.js (v16 or higher)
- Python (v3.8 or higher)
- Firebase account
- OpenWeatherMap API key

### Setup Instructions

#### 1. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

#### 2. Backend Setup
```bash
cd backend
npm install
npm start
```

#### 3. AI Engine Setup
```bash
cd ai-engine
pip install -r requirements.txt
python app.py
```

### Environment Variables

Create `.env` files in each directory:

**Frontend (.env)**
```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_API_URL=http://localhost:5000
```

**Backend (.env)**
```
PORT=5000
FIREBASE_SERVICE_ACCOUNT=path/to/serviceAccountKey.json
OPENWEATHER_API_KEY=your_openweather_key
AI_ENGINE_URL=http://localhost:5001
```

**AI Engine (.env)**
```
FLASK_PORT=5001
```

## Tech Stack

### Frontend
- React.js (Vite)
- Tailwind CSS
- Framer Motion
- React Router
- Firebase (Auth, Firestore, Storage)
- Fabric.js
- Axios

### Backend
- Node.js
- Express.js
- Firebase Admin SDK
- Axios

### AI Engine
- Python
- Flask
- scikit-learn
- numpy
- pandas

## API Documentation

### Backend API Endpoints

#### Authentication
- POST `/auth/verify` - Verify Firebase token

#### User Context
- POST `/user/context` - Save user context
- GET `/user/context/:userId` - Get user context

#### Wardrobe
- POST `/wardrobe/upload` - Upload wardrobe item
- GET `/wardrobe/:userId` - Get user wardrobe
- PATCH `/wardrobe/:itemId` - Update wardrobe item
- DELETE `/wardrobe/:itemId` - Delete wardrobe item

#### History
- POST `/history/save` - Save outfit
- GET `/history/:userId` - Get outfit history
- DELETE `/history/:outfitId` - Delete outfit

#### Avatar
- POST `/avatar/layers` - Get avatar layers

### AI Engine API

#### Recommendations
- POST `/recommend` - Get outfit recommendation

## Firebase Structure

```
users/
  {uid}/
    context/
      - gender
      - mood
      - favoriteColor
      - event
      - stylePreferences
    wardrobe/
      {itemId}/
        - category
        - imageUrl
        - color
        - pattern
        - season
    history/
      {outfitId}/
        - outfit
        - mood
        - event
        - timestamp
        - aiComment
    avatar/
      - avatarUrl
      - lastUpdated
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

MIT License

## Contact

Your Name - your.email@example.com

Project Link: [https://github.com/yourusername/outfit-stylist](https://github.com/yourusername/outfit-stylist)
