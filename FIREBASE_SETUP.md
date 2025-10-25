# Firebase Setup Guide

## 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Enter project name: `smart-waste-management`
4. Enable Google Analytics (optional)
5. Create project

## 2. Configure Authentication

1. In Firebase Console, go to **Authentication**
2. Click **Get started**
3. Go to **Sign-in method** tab
4. Enable **Email/Password** provider
5. Save changes

## 3. Configure Firestore Database

1. Go to **Firestore Database**
2. Click **Create database**
3. Choose **Start in test mode** (for development)
4. Select your preferred location
5. Create database

## 4. Configure Storage

1. Go to **Storage**
2. Click **Get started**
3. Keep default security rules for now
4. Choose same location as Firestore
5. Done

## 5. Get Configuration Keys

1. Go to **Project Settings** (gear icon)
2. Scroll down to "Your apps"
3. Click **Web app** icon (</>)
4. Register your app with nickname: `smart-waste-web`
5. Copy the configuration object

## 6. Update Application Config

Replace the content in `src/config/firebase.js`:

```javascript
const firebaseConfig = {
  apiKey: "your-api-key-here",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id"
};

export default firebaseConfig;
```

## 7. Initial Data Structure

### Users Collection
```
users/{userId}
{
  name: string,
  email: string,
  role: "citizen" | "collector" | "admin",
  phone: string,
  address: string,
  points: number,
  createdAt: timestamp
}
```

### Pickup Requests Collection
```
pickupRequests/{requestId}
{
  userId: string,
  type: "plastic" | "paper" | "e-waste" | "organic",
  status: "pending" | "assigned" | "collected" | "completed",
  address: string,
  coordinates: { lat: number, lng: number },
  scheduledDate: timestamp,
  collectorId: string,
  photos: string[],
  points: number,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### Collection Centers
```
collectionCenters/{centerId}
{
  name: string,
  address: string,
  coordinates: { lat: number, lng: number },
  acceptedWasteTypes: string[],
  contactInfo: {
    phone: string,
    email: string
  },
  operatingHours: {
    open: string,
    close: string,
    days: string[]
  },
  isActive: boolean
}
```

## 8. Security Rules (Firestore)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read/write their own profile
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Pickup requests
    match /pickupRequests/{requestId} {
      allow read, write: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth != null && 
        (resource.data.userId == request.auth.uid || 
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ["admin", "collector"]);
    }
    
    // Collection centers - read only for users
    match /collectionCenters/{centerId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == "admin";
    }
  }
}
```

## 9. Storage Rules

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /pickup-photos/{userId}/{fileName} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    match /profile-photos/{userId}/{fileName} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## 10. Environment Variables (Optional)

Create `.env` file in project root:
```
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

Then update `firebase.js` to use environment variables:
```javascript
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};
```