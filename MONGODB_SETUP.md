# MongoDB Atlas IP Whitelist Setup

## Issue
Your MongoDB Atlas connection is failing because your IP address is not whitelisted.

Error:
```
Could not connect to any servers in your MongoDB Atlas cluster
```

## Solution - Add Your IP to Whitelist

### Step 1: Login to MongoDB Atlas
1. Go to [MongoDB Atlas](https://cloud.mongodb.com/)
2. Login with your credentials

### Step 2: Navigate to Network Access
1. Click on "Network Access" in the left sidebar (under Security)
2. Or navigate directly to: Security → Network Access

### Step 3: Add IP Address
**Option A: Add Your Current IP (Recommended for Production)**
1. Click "Add IP Address" button
2. Click "Add Current IP Address"
3. Add a description (e.g., "My Home IP")
4. Click "Confirm"

**Option B: Allow Access from Anywhere (Development Only)**
1. Click "Add IP Address" button
2. Click "Allow Access from Anywhere"
3. This adds `0.0.0.0/0` (all IPs)
4. ⚠️ **WARNING**: Only use this for development/testing
5. Click "Confirm"

### Step 4: Wait for Changes to Deploy
- Wait 1-2 minutes for changes to take effect
- MongoDB Atlas will show "Pending" → "Active"

### Step 5: Restart Your Backend
```bash
cd backend
npm run dev
```

You should now see:
```
✅ Firebase Admin initialized
✅ MongoDB connected successfully
📊 Database: virtual-stylist
🚀 Backend server is running on port 5000
```

## Troubleshooting

### Still Can't Connect?
1. **Check Connection String**: Verify username and password are correct
2. **Database User Exists**: Go to Database Access and ensure user exists
3. **Cluster Not Paused**: Free tier clusters pause after inactivity
4. **VPN/Proxy**: If using VPN, your IP might be different

### Get Your Current IP
Run this in PowerShell:
```powershell
(Invoke-WebRequest -Uri "https://api.ipify.org").Content
```

### Check Cluster Status
1. Go to "Database" in MongoDB Atlas
2. Check if cluster shows "Active" (not "Paused")
3. If paused, click "Resume" button

## Current Configuration
- **Cluster**: cluster0.29lg9wt.mongodb.net
- **Username**: ranaabdulazizayub_db_user
- **Database**: virtual-stylist

