# HabitTracker with Cross-Device Sync

A Progressive Web App (PWA) for tracking daily habits with cloud synchronization across devices.

## Features

âœ… **Track Habits** - Add, manage, and track daily habits with consistency charts
âœ… **Cross-Device Sync** - Sign in from any device to see your same habits
âœ… **Offline Support** - Works offline, syncs when back online
âœ… **Progressive Web App** - Install as an app on any device
âœ… **Beautiful UI** - Dark theme with smooth animations
âœ… **Charts & Analytics** - Monthly, yearly, and consistency breakdowns

## Setup Guide

### Option 1: Local Development (Without Cloud Sync)

1. Clone or download the project
2. Open `index.html` in a local web server
3. Data will be stored locally on that device

### Option 2: With Cloud Sync (Firebase)

#### Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Add Project"
3. Name it "HabitTracker" (or any name)
4. Enable Google Analytics (optional)
5. Click "Create Project"

#### Step 2: Set Up Authentication

1. In Firebase console, go to **Build** â†’ **Authentication**
2. Click **Get started**
3. Enable **Email/Password** provider:
   - Click Email/Password
   - Toggle "Enable"
   - Click Save

#### Step 3: Set Up Firestore Database

1. In Firebase console, go to **Build** â†’ **Firestore Database**
2. Click **Create Database**
3. Choose region (closest to you)
4. Start in **Production mode**
5. Click **Create**

#### Step 4: Update Security Rules

1. Go to **Firestore Database** â†’ **Rules** tab
2. Replace the default rules with:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow users to read/write their own data
    match /users/{uid}/data/{document=**} {
      allow read, write: if request.auth.uid == uid;
    }
  }
}
```

3. Click **Publish**

#### Step 5: Get Your Firebase Config

1. In Firebase console, go to **Project Settings** (gear icon)
2. Go to **Your apps** section
3. Click the web icon (</> )
4. Copy your Firebase config object
5. It should look like:
```json
{
  "apiKey": "AIzaSyDemoKey...",
  "authDomain": "habittracker-project.firebaseapp.com",
  "projectId": "habittracker-project",
  "storageBucket": "habittracker-project.appspot.com",
  "messagingSenderId": "123456789",
  "appId": "1:123456789:web:abcdef123456"
}
```

#### Step 6: Update Configuration

1. Open `src/firebase-config.js` in this project
2. Replace the `FIREBASE_CONFIG` object with your actual Firebase credentials:

```javascript
const FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

#### Step 7: Enable HTTPS or Localhost

Firebase requires HTTPS or localhost. Deploy your app using:

- **Vercel** (free, recommended)
- **Firebase Hosting** (free tier available)
- **GitHub Pages**
- Or run locally with `python -m http.server`

### Option 3: Deploy to Firebase Hosting

1. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```

2. Login to Firebase:
   ```bash
   firebase login
   ```

3. Initialize your project:
   ```bash
   firebase init
   ```
   - Select "Hosting"
   - Choose your HabitTracker project
   - Set public directory to `./` (current directory)
   - Don't overwrite index.html

4. Deploy:
   ```bash
   firebase deploy
   ```

Your app will be live at: `https://your-project-id.web.app`

## Usage

### Sign Up

1. Click the **Sign In** button (top right)
2. Switch to **Sign Up** tab
3. Enter email and password
4. Click **Create Account**
5. Your account is created and synced

### Sign In

1. Click **Sign In** button
2. Enter your email and password
3. Your habits sync from the cloud

### Continue Offline

Click **Continue Offline** to use the app without an account. Your data stays local.

### Add Habits

1. Type habit name in the input field
2. Click **Add Habit**
3. Mark today's checkbox to complete the habit
4. Data syncs automatically when online

### Features

- **Calendar** - View monthly and yearly habit patterns
- **Charts** - See consistency trends
- **Widget** - Add a home screen widget (mobile) or separate window (desktop)
- **Delete All** - Clear all habits and data

## How Sync Works

1. **Automatic Sync** - Changes sync to cloud when online (every 2 seconds)
2. **Offline Support** - Works offline, queues changes
3. **Merge Logic** - If multiple devices edit, latest changes win
4. **Real-time** - Same data on all signed-in devices

## Technologies

- **Frontend**: HTML5, CSS3, Canvas API
- **Backend**: Firebase (Auth + Firestore)
- **Offline**: localStorage + Service Worker
- **PWA**: Web App Manifest + Service Worker

## Troubleshooting

### Firebase Not Initializing
- Check you have HTTPS or localhost
- Verify Firebase credentials in `src/firebase-config.js`
- Check browser console for errors

### Data Not Syncing
- Ensure you're signed in
- Check internet connection
- Verify Firestore rules are correct
- Check Firebase project quota

### Sign Up Fails
- Verify Email/Password auth is enabled in Firebase
- Check password is at least 6 characters
- Try a different email if already registered

## Privacy & Security

- âœ… End-to-end on client side (your password never stored locally)
- âœ… Firebase encryption in transit and at rest
- âœ… Only you can access your data (Firestore rules enforced)
- âœ… Data isolated per user UID
- âœ… No third-party tracking

## File Structure

```
â”œâ”€â”€ index.html           # Main app
â”œâ”€â”€ manifest.json        # PWA manifest
â”œâ”€â”€ sw.js               # Service worker
â”œâ”€â”€ src/firebase-config.js   # Firebase configuration
â”œâ”€â”€ src/auth.js             # Authentication module
â”œâ”€â”€ src/sync.js             # Cloud sync module
â””â”€â”€ README.md           # This file
```

## License

MIT - Feel free to use and modify

## Support

For issues with Firebase setup, visit [Firebase Docs](https://firebase.google.com/docs)
