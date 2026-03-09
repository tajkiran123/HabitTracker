// Cloud Sync Module
const SYNC_DEBOUNCE_TIME = 2000; // 2 seconds
const LOCAL_SYNC_KEY = 'habit_tracker_local_sync';
const REMOTE_SYNC_KEY = 'habit_tracker_remote_sync_time';
let syncTimeout = null;
let isInitialSyncDone = false;
let syncListeners = [];

// Get user data path in Firestore
function getUserDataPath(uid) {
  return `users/${uid}/data`;
}

// Upload local state to cloud
async function uploadToCloud(state, uid) {
  if (!window.firebaseDb || !uid) {
    return { success: false, error: 'Not authenticated' };
  }

  try {
    const docRef = window.firebaseDb.collection('users').doc(uid).collection('data').doc('habits');
    await docRef.set({
      habits: state.habits,
      lastModified: new Date().toISOString(),
      deviceId: getDeviceId()
    }, { merge: true });
    
    localStorage.setItem(REMOTE_SYNC_KEY, new Date().toISOString());
    notifySyncChange({ status: 'synced', timestamp: new Date().toISOString() });
    return { success: true };
  } catch (error) {
    console.error('Cloud upload failed:', error);
    notifySyncChange({ status: 'error', error: error.message });
    return { success: false, error: error.message };
  }
}

// Download state from cloud
async function downloadFromCloud(uid) {
  if (!window.firebaseDb || !uid) {
    return { success: false, state: null, error: 'Not authenticated' };
  }

  try {
    const docRef = window.firebaseDb.collection('users').doc(uid).collection('data').doc('habits');
    const docSnap = await docRef.get();
    
    if (docSnap.exists) {
      const cloudData = docSnap.data();
      const localTime = localStorage.getItem(REMOTE_SYNC_KEY);
      
      // Check if cloud data is newer
      if (!localTime || new Date(cloudData.lastModified) > new Date(localTime)) {
        localStorage.setItem(REMOTE_SYNC_KEY, cloudData.lastModified);
        notifySyncChange({ status: 'synced', timestamp: cloudData.lastModified });
        return { 
          success: true, 
          state: { habits: cloudData.habits },
          timestamp: cloudData.lastModified
        };
      }
    }
    return { success: true, state: null };
  } catch (error) {
    console.error('Cloud download failed:', error);
    notifySyncChange({ status: 'error', error: error.message });
    return { success: false, state: null, error: error.message };
  }
}

// Get unique device ID
function getDeviceId() {
  let deviceId = localStorage.getItem('habit_tracker_device_id');
  if (!deviceId) {
    deviceId = 'device_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
    localStorage.setItem('habit_tracker_device_id', deviceId);
  }
  return deviceId;
}

// Debounced sync function
function syncToCloud(state, uid, immediate = false) {
  if (!isOnline()) {
    notifySyncChange({ status: 'offline' });
    return;
  }

  clearTimeout(syncTimeout);

  const doSync = async () => {
    await uploadToCloud(state, uid);
  };

  if (immediate) {
    doSync();
  } else {
    syncTimeout = setTimeout(doSync, SYNC_DEBOUNCE_TIME);
  }
}

// Perform initial sync on app load
async function performInitialSync(state, uid) {
  if (isInitialSyncDone || !window.firebaseDb || !uid) {
    return state;
  }

  try {
    notifySyncChange({ status: 'syncing' });
    
    // Try to download cloud state
    const downloadResult = await downloadFromCloud(uid);
    
    if (downloadResult.success && downloadResult.state) {
      // Cloud has newer data, merge with local
      const merged = mergeState(state, downloadResult.state);
      isInitialSyncDone = true;
      notifySyncChange({ status: 'synced', timestamp: downloadResult.timestamp });
      return merged;
    } else if (downloadResult.success) {
      // No cloud data or local is newer, upload local
      await uploadToCloud(state, uid);
      isInitialSyncDone = true;
      return state;
    }
  } catch (error) {
    console.error('Initial sync failed:', error);
    notifySyncChange({ status: 'error', error: error.message });
  }
  
  isInitialSyncDone = true;
  return state;
}

// Merge local and cloud states
function mergeState(localState, cloudState) {
  if (!cloudState || !cloudState.habits) return localState;
  
  const mergedHabits = {};
  const habitsById = {};
  
  // Index local habits by id
  localState.habits.forEach(habit => {
    habitsById[habit.id] = { ...habit, source: 'local' };
  });
  
  // Merge with cloud habits
  cloudState.habits.forEach(cloudHabit => {
    if (habitsById[cloudHabit.id]) {
      // Merge checks from both sources
      const merged = habitsById[cloudHabit.id];
      merged.checks = { ...cloudHabit.checks, ...merged.checks };
    } else {
      // Add cloud habit
      habitsById[cloudHabit.id] = cloudHabit;
    }
  });
  
  return { habits: Object.values(habitsById) };
}

// Listen for online/offline changes
function setupSyncListener() {
  window.addEventListener('online', () => {
    const user = getCurrentUser();
    if (user) {
      notifySyncChange({ status: 'online' });
      // Trigger sync when back online
      if (window.syncState) {
        syncToCloud(window.syncState, user.uid, true);
      }
    }
  });
  
  window.addEventListener('offline', () => {
    notifySyncChange({ status: 'offline' });
  });
}

// Check if device is online
function isOnline() {
  return navigator.onLine;
}

// Listen for sync changes
function onSyncChange(callback) {
  syncListeners.push(callback);
}

// Notify sync listeners
function notifySyncChange(status) {
  syncListeners.forEach(callback => {
    try {
      callback(status);
    } catch (e) {
      console.error('Sync listener error:', e);
    }
  });
}

// Setup on load
setupSyncListener();
