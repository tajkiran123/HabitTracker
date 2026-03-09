// Authentication Module
const AUTH_STATE_KEY = 'habit_tracker_auth_state';

let currentUser = null;
let authListeners = [];

// Load auth state from localStorage
function loadAuthState() {
  try {
    const stored = localStorage.getItem(AUTH_STATE_KEY);
    if (stored) {
      currentUser = JSON.parse(stored);
    }
  } catch (e) {
    console.error('Failed to load auth state:', e);
  }
}

// Save auth state to localStorage
function saveAuthState() {
  if (currentUser) {
    localStorage.setItem(AUTH_STATE_KEY, JSON.stringify(currentUser));
  } else {
    localStorage.removeItem(AUTH_STATE_KEY);
  }
}

// Register a new user
async function registerUser(email, password) {
  if (!window.firebaseInitialized) {
    return { success: false, error: 'Firebase not initialized' };
  }

  try {
    const result = await window.firebaseAuth.createUserWithEmailAndPassword(email, password);
    currentUser = {
      uid: result.user.uid,
      email: result.user.email,
      displayName: email.split('@')[0]
    };
    saveAuthState();
    notifyAuthChange();
    return { success: true, user: currentUser };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// Sign in existing user
async function signInUser(email, password) {
  if (!window.firebaseInitialized) {
    return { success: false, error: 'Firebase not initialized' };
  }

  try {
    const result = await window.firebaseAuth.signInWithEmailAndPassword(email, password);
    currentUser = {
      uid: result.user.uid,
      email: result.user.email,
      displayName: result.user.displayName || email.split('@')[0]
    };
    saveAuthState();
    notifyAuthChange();
    return { success: true, user: currentUser };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// Sign out user
async function signOutUser() {
  if (!window.firebaseInitialized) {
    currentUser = null;
    saveAuthState();
    notifyAuthChange();
    return { success: true };
  }

  try {
    await window.firebaseAuth.signOut();
    currentUser = null;
    saveAuthState();
    notifyAuthChange();
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// Get current user
function getCurrentUser() {
  return currentUser;
}

// Check if user is logged in
function isUserLoggedIn() {
  return currentUser !== null;
}

// Listen for auth changes
function onAuthChange(callback) {
  authListeners.push(callback);
  callback(currentUser);
}

// Notify all listeners of auth change
function notifyAuthChange() {
  authListeners.forEach(callback => {
    try {
      callback(currentUser);
    } catch (e) {
      console.error('Auth listener error:', e);
    }
  });
}

// Initialize Firebase auth listener
function initializeAuthListener() {
  if (!window.firebaseAuth) return;

  window.firebaseAuth.onAuthStateChanged((user) => {
    if (user) {
      currentUser = {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName || user.email.split('@')[0]
      };
    } else {
      currentUser = null;
    }
    saveAuthState();
    notifyAuthChange();
  });
}

// Initialize on load
loadAuthState();
