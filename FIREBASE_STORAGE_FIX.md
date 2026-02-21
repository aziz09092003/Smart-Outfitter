# Firebase Storage Setup - FIX CORS ERROR

## Problem
Your console shows:
```
Access to XMLHttpRequest at 'https://firebasestorage.googleapis.com/...' 
has been blocked by CORS policy
```

This means Firebase Storage security rules are blocking uploads.

## Solution - Update Firebase Storage Rules

### Step 1: Go to Firebase Console
1. Open [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **virtual-stylist-ac44a**

### Step 2: Update Storage Rules
1. Click **"Storage"** in the left menu
2. Click **"Rules"** tab at the top
3. Replace the rules with this:

```javascript
rules_version = '2';

service firebase.storage {
  match /b/{bucket}/o {
    // Allow authenticated users to upload/read their own wardrobe items
    match /wardrobes/{userId}/{allPaths=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Allow authenticated users to read/write their outfit images
    match /outfits/{userId}/{allPaths=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Public read access for all files (optional - remove if you want private)
    match /{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

4. Click **"Publish"** button

### Step 3: Verify Storage Bucket
In Firebase Console → Storage:
- Check if bucket name is: `virtual-stylist-ac44a.firebasestorage.app`
- If different, update your `.env` file

### Step 4: Restart Frontend
After updating rules, refresh your browser or restart:
```bash
# The frontend should auto-reload, or press Ctrl+R in browser
```

## Quick Test After Fix
1. Go to http://localhost:5173
2. Try uploading an item again
3. Check console - errors should be gone
4. Item should upload successfully

## Alternative: More Permissive Rules (Development Only)
If you want to test quickly, use these rules (NOT for production):

```javascript
rules_version = '2';

service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

This allows any authenticated user to upload/read files.

## Current Storage Bucket URL
Based on your config: `virtual-stylist-ac44a.firebasestorage.app`

Make sure this matches what's shown in Firebase Console → Storage.
