# Firebase Setup Guide for Smart Waste Management

## Quick Setup Steps

1. **Go to Firebase Console**
   - Visit: https://console.firebase.google.com/
   - Sign in with your Google account

2. **Create a New Project**
   - Click "Add project"
   - Name it "Smart Waste Management" (or any name you prefer)
   - Follow the setup wizard

3. **Enable Authentication**
   - In your project, go to "Authentication"
   - Click "Get started"
   - Go to "Sign-in method" tab
   - Enable "Email/Password" authentication

4. **Enable Firestore Database**
   - Go to "Firestore Database"
   - Click "Create database"
   - Choose "Start in test mode" for now
   - Select a location closest to you

5. **Get Your Configuration**
   - Go to Project Settings (gear icon)
   - Scroll down to "Your apps"
   - Click "Add app" and select Web (</>) icon
   - Register your app with a nickname like "Smart Waste Web"
   - Copy the `firebaseConfig` object

6. **Update the Configuration**
   - Open `src/firebase/config.js`
   - Replace the placeholder config with your actual config

## Example Configuration

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyBxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdefghijklmnopqr"
};
```

## Features Enabled

✅ **Dual Authentication System**
- Firebase Auth for user management
- Backend API for additional features
- Automatic fallback between systems

✅ **Full-Screen Layout**
- Website now uses 100% viewport height
- Responsive design maintained
- Clean, professional appearance

✅ **Real Data Integration**
- No mock data in production
- Live backend API on port 3001
- Firebase Firestore for user profiles

## Current Status

- ✅ Frontend running on http://localhost:5173
- ✅ Backend API running on http://localhost:3001
- ✅ Authentication system ready
- ⚠️ Firebase config needs your actual credentials

Once you update the Firebase config with your project details, the authentication will work seamlessly with both Firebase and the backend API.