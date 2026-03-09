// Firebase Configuration
// Replace these with your Firebase project credentials
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyDemoKey123456789", // Replace with your API key
  authDomain: "habittracker-project.firebaseapp.com", // Replace with your domain
  projectId: "habittracker-project", // Replace with your project ID
  storageBucket: "habittracker-project.appspot.com", // Replace with your bucket
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};

// Initialize Firebase (called in index.html)
async function initializeFirebase() {
  try {
    // Dynamically load Firebase SDK
    if (!window.firebase) {
      const scripts = [
        'https://www.gstatic.com/firebasejs/10.5.0/firebase-app.js',
        'https://www.gstatic.com/firebasejs/10.5.0/firebase-auth.js',
        'https://www.gstatic.com/firebasejs/10.5.0/firebase-firestore.js'
      ];
      
      for (const src of scripts) {
        await new Promise((resolve, reject) => {
          const script = document.createElement('script');
          script.src = src;
          script.onload = resolve;
          script.onerror = reject;
          document.head.appendChild(script);
        });
      }
    }

    // Initialize Firebase
    firebase.initializeApp(FIREBASE_CONFIG);
    window.firebaseAuth = firebase.auth();
    window.firebaseDb = firebase.firestore();
    window.firebaseInitialized = true;
    
    return true;
  } catch (error) {
    console.warn('Firebase not available. Using local storage only.', error);
    window.firebaseInitialized = false;
    return false;
  }
}
