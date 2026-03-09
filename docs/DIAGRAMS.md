# HabitTracker - System Diagrams & Visual Reference

## 1. Overall Architecture

```
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚                        User's Devices                         â”‚
â”œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚                                                               â”‚
â”‚  Device A (Desktop):          Device B (Mobile):             â”‚
â”‚  â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”    â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”       â”‚
â”‚  â”‚  HabitTracker App    â”‚    â”‚  HabitTracker App    â”‚       â”‚
â”‚  â”‚                      â”‚    â”‚                      â”‚       â”‚
â”‚  â”‚  â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”  â”‚    â”‚  â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”  â”‚       â”‚
â”‚  â”‚  â”‚ Add Habit      â”‚  â”‚    â”‚  â”‚ Add Habit      â”‚  â”‚       â”‚
â”‚  â”‚  â”‚ Gym â†’ Synced   â”‚  â”‚    â”‚  â”‚ Meditation â†’ ? â”‚  â”‚       â”‚
â”‚  â”‚  â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜  â”‚    â”‚  â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜  â”‚       â”‚
â”‚  â”‚        â†“             â”‚    â”‚        â†“             â”‚       â”‚
â”‚  â”‚  localStorage        â”‚    â”‚  localStorage        â”‚       â”‚
â”‚  â”‚  + uploadToCloud()   â”‚    â”‚  + uploadToCloud()   â”‚       â”‚
â”‚  â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜    â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜       â”‚
â”‚           â†“                               â†“                  â”‚
â”‚           â”œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤                  â”‚
â”‚           â”‚               â”‚               â”‚                  â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¼â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¼â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¼â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
            â”‚               â”‚               â”‚
   HTTPS    â”‚               â”‚               â”‚    HTTPS
   Secure   â”‚               â”‚               â”‚    Secure
            â”‚               â”‚               â”‚
            â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¼â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                            â†“
        â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
        â”‚       Firebase Cloud (HTTPS)          â”‚
        â”‚                                       â”‚
        â”‚  Authentication:                      â”‚
        â”‚  â€¢ Email verification âœ“              â”‚
        â”‚  â€¢ Password hashing                  â”‚
        â”‚  â€¢ User UID tokens                   â”‚
        â”‚                                       â”‚
        â”‚  Firestore Database:                 â”‚
        â”‚  /users/{uid}/data/habits            â”‚
        â”‚  â”œâ”€ habits: [...]                   â”‚
        â”‚  â”œâ”€ lastModified: timestamp         â”‚
        â”‚  â””â”€ deviceId: string                â”‚
        â”‚                                       â”‚
        â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

---

## 2. Data Sync Flow

```
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚                    USER ADDS A HABIT                                â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                              â†“
                    â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                    â”‚  Click "Add Habit"  â”‚
                    â”‚  Input: "Morning Jog"â”‚
                    â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                              â†“
                    â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                    â”‚  addHabit()         â”‚
                    â”‚  state.habits.push()â”‚
                    â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                              â†“
                    â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                    â”‚  saveState()        â”‚
                    â”‚  localStorage save  â”‚
                    â”‚  (INSTANT!)         â”‚
                    â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                              â†“
                    â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                    â”‚  IF user logged in: â”‚
                    â”‚  syncToCloud()      â”‚
                    â”‚  (2 sec debounce)   â”‚
                    â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                              â†“
                    â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                    â”‚  uploadToCloud()    â”‚
                    â”‚  .set() to Firestoreâ”‚
                    â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                              â†“
                    â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                    â”‚  notifySyncChange() â”‚
                    â”‚  Update badge to:   â”‚
                    â”‚  [âœ“] Synced         â”‚
                    â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

---

## 3. Authentication Flow

### Sign Up

```
         User Input              Validation            Firebase API
         â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€            â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€            â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
             â”‚                      â”‚                      â”‚
      â”Œâ”€â”€â”€â”€â”€â”€â–¼â”€â”€â”€â”€â”€â”€â”€â”€â”      â”Œâ”€â”€â”€â”€â”€â”€â–¼â”€â”€â”€â”€â”€â”€â”€â”€â”      â”Œâ”€â”€â”€â”€â”€â”€â–¼â”€â”€â”€â”€â”€â”€â”€â”€â”
      â”‚ Email: alice@  â”‚ â”€â”€â†’ â”‚ Email valid?  â”‚ â”€â”€â†’  â”‚ Create user   â”‚
      â”‚ Pass: SecureP. â”‚ â”€â”€â†’ â”‚ Pass >= 6ch?  â”‚ â”€â”€â†’  â”‚ Hash password â”‚
      â”‚ Confirm: match?â”‚ â”€â”€â†’ â”‚ Match?        â”‚ â”€â”€â†’  â”‚ Create UID    â”‚
      â””â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”˜      â””â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”˜      â””â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”˜
             â”‚                      â”‚                      â”‚
             â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”´â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                                    â†“
                        â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                        â”‚ Create currentUser:   â”‚
                        â”‚ {                     â”‚
                        â”‚  uid: "abc123",       â”‚
                        â”‚  email: "alice@...",  â”‚
                        â”‚  displayName: "alice" â”‚
                        â”‚ }                     â”‚
                        â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                                    â†“
                        â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                        â”‚ localStorage.setItem()â”‚
                        â”‚ Auth state persisted  â”‚
                        â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                                    â†“
                        â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                        â”‚ performInitialSync()  â”‚
                        â”‚ Download cloud data   â”‚
                        â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                                    â†“
                        â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                        â”‚ render()              â”‚
                        â”‚ Show all habits       â”‚
                        â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

### Sign In

```
    Email & Password       Firebase Checks        Result
    â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€      â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€    â”€â”€â”€â”€â”€â”€
           â”‚                      â”‚                  â”‚
    â”Œâ”€â”€â”€â”€â”€â”€â–¼â”€â”€â”€â”€â”€â”€â”        â”Œâ”€â”€â”€â”€â”€â”€â–¼â”€â”€â”€â”€â”€â”€â”€â”€â”    â”Œâ”€â”€â–¼â”€â”€â”€â”€â”€â”
    â”‚ alice@      â”‚ â”€â”€â”€â”€â†’  â”‚ Email exists? â”‚    â”‚ UID or â”‚
    â”‚ SecurePass  â”‚        â”‚ Password OK?  â”‚    â”‚ âœ— Errorâ”‚
    â””â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”˜        â””â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”˜    â””â”€â”€â”¬â”€â”€â”€â”€â”€â”˜
           â”‚                      â”‚                 â”‚
           â”‚                 â”Œâ”€â”€â”€â”€â–¼â”€â”€â”€â”€â”€â”          â”‚
           â”‚                 â”‚ Valid! âœ“  â”‚          â”‚
           â”‚                 â””â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”˜          â”‚
           â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”´â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                                  â†“
                    â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                    â”‚ Set currentUser from   â”‚
                    â”‚ Firebase response      â”‚
                    â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                                  â†“
                    â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                    â”‚ performInitialSync()   â”‚
                    â”‚ Get user's cloud data  â”‚
                    â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                                  â†“
                    â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                    â”‚ Merge with local data  â”‚
                    â”‚ (if conflicts)         â”‚
                    â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                                  â†“
                    â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                    â”‚ render() with all data â”‚
                    â”‚ Show synced habits     â”‚
                    â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

---

## 4. Firestore Database Structure

```
firestore/
â””â”€â”€ users/ (collection)
    â”‚
    â””â”€â”€ {uid_abc123} (document)
        â”‚
        â”œâ”€â”€ data/ (collection)
        â”‚   â”‚
        â”‚   â””â”€â”€ habits (document)
        â”‚       â”‚
        â”‚       â”œâ”€â”€ habits: [
        â”‚       â”‚   {
        â”‚       â”‚     id: "habit_1",
        â”‚       â”‚     name: "Gym",
        â”‚       â”‚     checks: {
        â”‚       â”‚       "2024-01-15": true,
        â”‚       â”‚       "2024-01-16": false,
        â”‚       â”‚       "2024-01-17": true
        â”‚       â”‚     }
        â”‚       â”‚   },
        â”‚       â”‚   {
        â”‚       â”‚     id: "habit_2",
        â”‚       â”‚     name: "Meditation",
        â”‚       â”‚     checks: {...}
        â”‚       â”‚   }
        â”‚       â”‚ ]
        â”‚       â”‚
        â”‚       â”œâ”€â”€ lastModified: "2024-01-17T14:30:00Z"
        â”‚       â”‚
        â”‚       â””â”€â”€ deviceId: "device_abc123_1234567890"
        â”‚
        â””â”€â”€ profile/ (collection)
            â””â”€â”€ account (document)
                â”œâ”€â”€ email: "alice@example.com"
                â”œâ”€â”€ displayName: "alice"
                â””â”€â”€ createdAt: "2024-01-01T10:00:00Z"
```

---

## 5. Authentication State Machine

```
                  â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                  â”‚   App Load/Refresh   â”‚
                  â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                             â†“
              â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
              â”‚ Load localStorage for auth state â”‚
              â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                                 â†“
                    â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                    â”‚ currentUser exists?        â”‚
                    â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                           Yes â†™  â†– No
                              â”‚    â”‚
                â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜     â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
                â†“                                   â†“
        â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”        â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
        â”‚  LOGGED_IN State  â”‚        â”‚   LOGGED_OUT State   â”‚
        â”‚                   â”‚        â”‚                      â”‚
        â”‚ â€¢ Badge shows     â”‚        â”‚ â€¢ Badge shows "Sign" â”‚
        â”‚   user email      â”‚        â”‚ â€¢ Modal shows forms  â”‚
        â”‚ â€¢ Can sync data   â”‚        â”‚ â€¢ Offline mode only  â”‚
        â”‚ â€¢ Cloud backup    â”‚        â”‚ â€¢ No Firebase calls  â”‚
        â”‚ â€¢ Download on app â”‚        â”‚ â€¢ Local storage only â”‚
        â”‚   load            â”‚        â”‚                      â”‚
        â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜        â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
                  â”‚   Sign Out()               â”‚   Sign Up/In()
                  â”‚        â†“                   â”‚        â†“
                  â”‚   Clear state              â”‚   Verify email+pass
                  â”‚   Remove localStorage      â”‚   Create user (signup)
                  â”‚                            â”‚   Verify credentials (signin)
                  â”‚                            â”‚   Set currentUser
                  â”‚                            â”‚   Save to localStorage
                  â”‚   â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”   â”‚
                  â””â”€â”€â†’â”‚ LOGGED_OUT State   â”‚â†â”€â”€â”˜
                      â”‚  (refreshes)       â”‚
                      â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

---

## 6. Sync Status Indicator

```
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚         Badge (Top Right of App)                            â”‚
â”œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚                                                             â”‚
â”‚  Status              Color    Icon    Last Sync           â”‚
â”‚  â”€â”€â”€â”€â”€â”€              â”€â”€â”€â”€â”€    â”€â”€â”€â”€    â”€â”€â”€â”€â”€â”€â”€â”€            â”‚
â”‚                                                             â”‚
â”‚  SYNCED              Green    â—       2 seconds ago       â”‚
â”‚  â””â”€ Data backed up              âœ“ Shows email            â”‚
â”‚     Not changing                                          â”‚
â”‚                                                             â”‚
â”‚  SYNCING             Yellow   â—       In progress...      â”‚
â”‚  â””â”€ Data uploading                                        â”‚
â”‚     Changes being sent                                    â”‚
â”‚                                                             â”‚
â”‚  OFFLINE             Gray     â—       Waiting for...      â”‚
â”‚  â””â”€ No internet                Changes queued            â”‚
â”‚     Local storage active                                  â”‚
â”‚                                                             â”‚
â”‚  ERROR               Red      â—       Failed at...        â”‚
â”‚  â””â”€ Sync failed                Check connection          â”‚
â”‚     Retrying...                                           â”‚
â”‚                                                             â”‚
â”‚  SIGNED_OUT          Gray     â—‹       Sign In             â”‚
â”‚  â””â”€ Not logged in              Offline mode              â”‚
â”‚     Local only                                            â”‚
â”‚                                                             â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜


Updates Automatically As You Use App:

User Action              Indicator           Cloud Status
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€           â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€           â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
Add habit              â— âœ“ Synced
                       â†“ (2 sec later)
                       â— Yellow Syncing
                       â†“ (1 sec)
                       â— Green Synced      [Data in Firebase]

Delete habit           â— âœ“ Synced
                       â†“ (immediately)
                       â— Yellow Syncing
                       â†“ (1 sec)
                       â— Green Synced      [Deleted in Firebase]

Mark complete          â— âœ“ Synced
                       â†“ (immediately)
                       â— Yellow Syncing
                       â†“ (1 sec)
                       â— Green Synced      [Updated in Firebase]

Go offline             â— Gray Offline       [No sync while offline]
                       â†“ (queue changes)

Come online            â— Yellow Syncing     [Auto-syncs queued changes]
                       â†“ (1-2 sec)
                       â— Green Synced       [Caught up!]
```

---

## 7. Multi-Device Sync Sequence

```
Timeline: User has Device A (Desktop) and Device B (Mobile)

Time    Device A              Device B              Firebase Cloud
â”€â”€â”€â”€    â”€â”€â”€â”€â”€â”€â”€â”€              â”€â”€â”€â”€â”€â”€â”€â”€              â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
0s      Sign in â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â†’ Verify email+pass
        with alice@email.com  
        
1s      Download cloud â†â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ Return user data
        data (empty)          [waiting]
        
2s      Show empty table      
        [Ready for input]

5s      Add "Gym" â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â†’ Store habit
        [syncing]             [waiting]              in /users/{uid}/data
        Ready
        
6s      âœ“ Synced             
                              User opens                     
                              same URL                        
                              
7s                            Sign in â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â†’ Verify creds
                              with alice@email
                              
8s                            Download â†â”€â”€â”€â”€â”€â”€â”€ Return: 
                              cloud data        "Gym" habit
                              [Receiving]
                              
9s                            âœ“ Shows "Gym"
                              [In sync!]
                              
12s                           Mark complete â”€â”€â”€â†’ Update checks
                              [syncing]         
                              
13s                           âœ“ Synced        âœ“ Data updated

14s     [Still shows âœ“]
        User refreshes

15s     Download â†â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ Return latest:
        latest data                                "Gym" marked
        
16s     âœ“ Shows "Gym"
        marked complete
        [Both devices in sync!]
```

---

## 8. Offline â†’ Online Sync

```
Device Goes Offline

  â”‚
  â”œâ”€ App still works normally
  â”œâ”€ Changes saved to localStorage
  â”œâ”€ Badge shows "Offline"
  â””â”€ Sync calls queued
  
       No Internet __________________________
       â†“
       â”œâ”€ User adds "Swimming"
       â”‚  [Local save: OK âœ“]
       â”‚  [Cloud sync: Queued]
       â”‚
       â”œâ”€ Mark "Gym" complete
       â”‚  [Local save: OK âœ“]
       â”‚  [Cloud sync: Queued]
       â”‚
       â””â”€ Delete "Reading"
          [Local save: OK âœ“]
          [Cloud sync: Queued]


Device Comes Online

       Internet Returns ________________________
       â†“
       Badge updates: "Syncing..."
       â†“
       All queued changes upload:
       â”œâ”€ Add "Swimming"
       â”œâ”€ Mark "Gym" complete
       â””â”€ Delete "Reading"
       â†“
       Firebase receives all changes
       â†“
       Badge updates: "Synced" âœ“
       â†“
       Other devices refresh:
       They see all 3 changes!
```

---

## 9. File Loading & Initialization

```
User opens HabitTracker
        â†“
Load index.html
    â”œâ”€ <script src="src/firebase-config.js"></script>
    â”œâ”€ <script src="src/auth.js"></script>
    â”œâ”€ <script src="src/sync.js"></script>
    â””â”€ Main <script> block
        â†“
Execute src/firebase-config.js
    â””â”€ Define FIREBASE_CONFIG (with YOUR credentials)
        â†“
Execute src/auth.js
    â”œâ”€ Load auth state from localStorage
    â”œâ”€ Initialize authListeners array
    â””â”€ Ready to accept auth commands
        â†“
Execute src/sync.js
    â”œâ”€ Load sync state
    â”œâ”€ Initialize syncListeners array
    â”œâ”€ Setup online/offline detection
    â””â”€ Ready for cloud sync
        â†“
Execute main script block
    â”œâ”€ Define all UI elements
    â”œâ”€ Load local state (localStorage)
    â”œâ”€ Call initApp()
    â”‚   â”œâ”€ initializeFirebase() â†’ Load Firebase SDK
    â”‚   â”œâ”€ initializeAuthListener() â†’ Listen for auth
    â”‚   â”œâ”€ setupAuthUI() â†’ Setup event listeners
    â”‚   â”œâ”€ setupSyncUI() â†’ Setup sync display
    â”‚   â”œâ”€ updateAuthUI() â†’ Show login/logged-in state
    â”‚   â””â”€ performInitialSync() â†’ Download cloud data
    â”œâ”€ render() â†’ Display UI
    â””â”€ initAppShell() â†’ Register service worker
        â†“
App Ready! User can:
â”œâ”€ Continue Offline (no account)
â”œâ”€ Sign Up (create account)
â””â”€ Sign In (enter account)
```

---

## 10. Error Handling Flow

```
Any Error Occurs
       â†“
Caught in try/catch
       â†“
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ What type of error?              â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
       â†“
  â”Œâ”€â”€â”€â”€â”´â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
  â†“         â†“         â†“          â†“
Auth     Sync      Network    Other
Error    Error     Error     Error
  â”‚       â”‚        â”‚         â”‚
  â”œâ”€â†’ "Invalid     â””â†’ "Offline  â””â†’ Log to
  â”‚   email"          (auto-retry  console
  â”‚ "Wrong             when online)"
  â”‚  password"    
  â”‚ "Not found"
  â”‚
  â””â”€â†’ Show user-friendly message
      in message box
      
User can then:
â”œâ”€ Try different email
â”œâ”€ Check password
â”œâ”€ Wait for connection
â””â”€ Refresh page to retry
```

---

## 11. Data Merge Algorithm Visual

```
Local Device               Cloud Server
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€              â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

Habits:                    Habits:
1. Gym (checked)           1. Gym (checked)
2. Meditation (unchecked)  2. Yoga (checked)
3. Reading (checked)       3. Reading (unchecked)


                  Merge Algorithm
                       â†“
           1. Index both by habit ID
              
              Local Index:
              "habit_gym" â†’ {name: Gym, checks: {...}}
              "habit_med" â†’ {name: Med, checks: {...}}
              "habit_read" â†’ {name: Read, checks: {...}}
              
              Cloud Index:
              "habit_gym" â†’ {name: Gym, checks: {...}}
              "habit_yoga" â†’ {name: Yoga, checks: {...}}
              "habit_read" â†’ {name: Read, checks: {...}}
              
           2. Merge logic:
              â”œâ”€ Habit exists locally â†’ Keep local + cloud checks
              â”œâ”€ Habit exists in cloud â†’ Add to result
              â”œâ”€ Conflict (same habit diff data) â†’ Later timestamp wins
              â””â”€ Result includes ALL habits from both
              
           3. Final Merged Result:
              
Merged Habits:
1. Gym (checked, from both)
2. Meditation (unchecked, local only)
3. Yoga (checked, cloud only)
4. Reading (merged checks, both)


Result: No data lost. All habits from both sources preserved.
```

---

## 12. Security Model

```
Before Authorization:
                       ________
User tries to access  |        |---- NOT ALLOWED
someone else's data   |Firebase|
                      |Rules   |
                      |________|
                           â†“ Blocked!


With Correct Authorization:
                       ________
User {uid_123}        |        |---- ALLOWED
accesses             |Firebase|
/users/uid_123/...   |Rules   |---- Check: uid_123 == auth.uid
                      |________|
                           â†“ Permission denied for other uids


Firestore Rules:
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
match /users/{uid}/data/{document=**} {
  allow read, write: if request.auth.uid == uid;
}

Translation:
â”œâ”€ "Allow access to /users/{uid}/data/*"
â”œâ”€ "ONLY if the logged-in user ID == {uid}"
â”œâ”€ "So user alice can read/write /users/alice_uid123/data/..."
â”œâ”€ "But user alice CANNOT read /users/bob_uid456/data/..."
â””â”€ "Even if she knows the exact path!"

Result: Impossible to hack. Database enforces it.
```

---

These diagrams should help visualize how the entire system works! ðŸŽ¯
