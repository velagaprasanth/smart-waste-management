# 🔥 Setting Up New Firebase Account - Step by Step Guide

## 📋 **Prerequisites**
- Google Account (different from current one if needed)
- Access to Google Firebase Console

## 🚀 **Step 1: Create New Firebase Project**

### 1. **Go to Firebase Console**
- Visit: https://console.firebase.google.com/
- Sign in with your desired Google account

### 2. **Create New Project**
- Click "Add project" or "Create a project"
- **Project Name**: `smart-waste-management-new` (or your preferred name)
- **Project ID**: Will be auto-generated (note this down)
- **Google Analytics**: Enable if desired
- Click "Create project"

### 3. **Enable Required Services**

#### **Authentication:**
- Go to "Authentication" → "Get started"
- Click "Sign-in method" tab
- Enable "Email/Password"
- Enable "Google" (optional)

#### **Realtime Database:**
- Go to "Realtime Database" → "Create database"
- Choose location (preferably closest to your users)
- Start in "Test mode" for now
- Note the database URL (will look like: `https://your-project-id-default-rtdb.region.firebasedatabase.app/`)

#### **Firestore (Optional):**
- Go to "Firestore Database" → "Create database"
- Start in "Test mode"
- Choose location

## 🔧 **Step 2: Get New Configuration**

### 1. **Web App Configuration**
- In Firebase Console, click the web icon `</>`
- **App nickname**: `smart-waste-web`
- **Firebase Hosting**: Check if you want
- Click "Register app"

### 2. **Copy Configuration**
You'll get something like this:
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "your-new-project.firebaseapp.com",
  projectId: "your-new-project",
  storageBucket: "your-new-project.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456789",
  databaseURL: "https://your-new-project-default-rtdb.region.firebasedatabase.app/"
};
```

## 📝 **Step 3: Update Your Project**

I'll help you update the configuration files with your new Firebase details.

**Please provide me with your new Firebase configuration object from Step 2 above.**

## 🔐 **Step 4: Database Security Rules**

### **Realtime Database Rules** (for development):
```json
{
  "rules": {
    ".read": true,
    ".write": true
  }
}
```

### **Production Rules** (more secure):
```json
{
  "rules": {
    "pickups": {
      ".read": "auth != null",
      ".write": "auth != null",
      "$pickupId": {
        ".validate": "newData.hasChildren(['wasteType', 'address', 'userEmail'])"
      }
    },
    "users": {
      "$uid": {
        ".read": "$uid === auth.uid",
        ".write": "$uid === auth.uid"
      }
    }
  }
}
```

## 🌐 **Step 5: Update Environment Variables**

After you provide the new config, I'll update:
- `.env`
- `.env.production` 
- `src/config/firebase.js`

## ✅ **What This Will Give You**
- Fresh Firebase project with your control
- Separate authentication system
- Clean database
- Your own project dashboard
- Full admin access

**Please share your new Firebase configuration, and I'll update all the necessary files!**