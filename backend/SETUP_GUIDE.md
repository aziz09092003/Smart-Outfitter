# Backend Setup Guide

## Issues Found & Fixed ✅

### 1. Firebase Admin SDK Not Initialized
**Problem:** Firebase authentication was being used but Firebase Admin SDK was never initialized in server.js.
**Fix:** Added Firebase Admin initialization code to server.js

### 2. Missing Firebase Private Key
**Problem:** `.env` file has placeholder text instead of actual Firebase private key.
**Action Required:** You need to get your actual Firebase private key.

### 3. MongoDB Atlas Connection
**Status:** Connection string exists in `.env` file.
**Action Required:** Verify credentials are correct.

---

## Setup Steps

### Step 1: Get Your MongoDB Atlas Connection String
Your current connection string is:
```
mongodb+srv://developer:aziz0909@cluster0.bsjqh0f.mongodb.net/virtual-stylist
```

**To verify or get a new connection string:**

1. Go to [MongoDB Atlas](https://cloud.mongodb.com/)
2. Log in to your account
3. Click on your cluster (Cluster0)
4. Click "Connect" button
5. Choose "Connect your application"
6. Copy the connection string
7. Replace `<password>` with your actual password
8. Update `MONGODB_URI` in your `.env` file

**Common MongoDB Atlas Issues:**
- ❌ Wrong username/password
- ❌ IP address not whitelisted (add `0.0.0.0/0` for testing)
- ❌ Network access restrictions
- ❌ Cluster paused (free tier)

### Step 2: Get Your Firebase Admin SDK Credentials

**Option A: Using Service Account Key (Recommended)**

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `virtual-stylist-ac44a`
3. Click the gear icon ⚙️ → Project settings
4. Go to "Service accounts" tab
5. Click "Generate new private key"
6. Download the JSON file
7. Open the JSON file and copy the values:

```env
FIREBASE_PROJECT_ID=<project_id from JSON>
FIREBASE_CLIENT_EMAIL=<client_email from JSON>
FIREBASE_PRIVATE_KEY="<private_key from JSON>"
```

**Important:** The private key should include `\n` characters. Keep it in quotes.

Example:
```env
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgk...\n-----END PRIVATE KEY-----\n"
```

**Option B: If you already have the service account JSON file**

1. Place `serviceAccountKey.json` in backend folder
2. Update server.js to use it:
```javascript
import serviceAccount from './serviceAccountKey.json' assert { type: 'json' };

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});
```

### Step 3: Install Dependencies (if not already done)

```bash
cd backend
npm install
```

### Step 4: Start the Backend Server

```bash
npm run dev
```

**Expected Output:**
```
✅ Firebase Admin initialized
✅ MongoDB connected successfully
📊 Database: virtual-stylist
🚀 Backend server is running on port 5000
📍 Environment: development
```

---

## Troubleshooting

### MongoDB Connection Errors

**Error: "Authentication failed"**
- Check username and password in connection string
- Verify database user exists in MongoDB Atlas

**Error: "Connection timed out"**
- Add your IP address to MongoDB Atlas Network Access
- Or add `0.0.0.0/0` to allow all IPs (for testing only)

**Error: "Server selection timeout"**
- Check your internet connection
- Verify cluster is not paused
- Check if cluster name is correct

### Firebase Errors

**Error: "Failed to parse private key"**
- Ensure private key includes `\n` characters
- Keep private key wrapped in quotes
- Check for missing BEGIN/END markers

**Error: "Project ID does not match"**
- Verify FIREBASE_PROJECT_ID matches your Firebase project
- Check Firebase Console for correct project ID

### Port Already in Use

**Error: "Port 5000 already in use"**
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F

# Or change PORT in .env file
PORT=5001
```

---

## Verification Checklist

- [ ] MongoDB Atlas credentials are correct
- [ ] IP address whitelisted in MongoDB Atlas
- [ ] Firebase private key properly formatted in .env
- [ ] All three Firebase variables set (PROJECT_ID, CLIENT_EMAIL, PRIVATE_KEY)
- [ ] Dependencies installed (`npm install`)
- [ ] No port conflicts
- [ ] Frontend URL matches (currently set to localhost:5174)

---

## Quick Test

After starting the server, test these endpoints:

```bash
# Health check
curl http://localhost:5000/health

# Expected response:
# {"status":"OK","message":"Backend server is running"}
```

---

## Current Configuration Status

✅ `.env` file exists
✅ `.env.example` template created
✅ Firebase Admin initialization added to server.js
✅ Dependencies installed (mongoose, firebase-admin)
⚠️ Firebase private key needs to be updated
⚠️ MongoDB connection needs to be tested

---

## Next Steps

1. **Update Firebase Private Key:** Follow Step 2 above
2. **Test MongoDB Connection:** Run `npm run dev` and check logs
3. **Verify Authentication:** Test login/signup from frontend
4. **Check All Routes:** Test wardrobe, recommendations, history endpoints
