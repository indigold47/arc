# Firebase Setup Guide

## 1. Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Name it "goddess-arc" (or whatever you prefer)
4. Disable Google Analytics (not needed for MVP)
5. Click "Create project"

## 2. Enable Authentication

1. In your Firebase project, go to **Build > Authentication**
2. Click "Get started"
3. Enable **Email/Password** provider:
   - Click Email/Password > Enable > Save
4. Enable **Google** provider:
   - Click Google > Enable
   - Set a project support email
   - Save

## 3. Create Firestore Database

1. Go to **Build > Firestore Database**
2. Click "Create database"
3. Choose **Start in test mode** (we'll add proper rules next)
4. Select a region close to your users (e.g., `us-central1` or `europe-west1`)
5. Click "Enable"

## 4. Set Security Rules

Go to **Firestore Database > Rules** and replace with:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

Click "Publish".

## 5. Register a Web App

1. Go to **Project Settings** (gear icon)
2. Scroll down to "Your apps"
3. Click the web icon (`</>`)
4. Register app name: "Goddess Arc"
5. Don't check Firebase Hosting (we're using Vercel)
6. Click "Register app"
7. Copy the config values

## 6. Set Environment Variables

Create a `.env` file in the project root (copy from `.env.example`):

```bash
cp .env.example .env
```

Fill in the values from the Firebase config:

```
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=goddess-arc.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=goddess-arc
VITE_FIREBASE_STORAGE_BUCKET=goddess-arc.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

## 7. Run the App

```bash
npm run dev
```

Visit `http://localhost:5173` — you should see the login screen.

## 8. Vercel Deployment

1. Push your code to GitHub
2. Import the repo in [Vercel](https://vercel.com)
3. Add the same environment variables in **Settings > Environment Variables**
4. Deploy

Vercel will auto-deploy on every push to `main`.
