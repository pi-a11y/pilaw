
# π.Law - Setup and Connection Guide

This guide provides all the steps to connect your π.Law application to your live Google Cloud Firestore database.

---

## Step 1: Configure Firebase Credentials

Your application connects to Firebase using the configuration in `firebase.ts`. You have already updated this file with your project's specific credentials.

**File:** `firebase.ts`
```javascript
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Firebase configuration for your Vertex AI Studio app
const firebaseConfig = {
  apiKey: "AIzaSyD7xkq-FaGqR_BhP4HnT0eKxD5zOXvBY9I",
  authDomain: "cs-poc-3ahre1iyegozwlw2ffahafz.firebaseapp.com",
  projectId: "cs-poc-3ahre1iyegozwlw2ffahafz",
  storageBucket: "cs-poc-3ahre1iyegozwlw2ffahafz.appspot.com",
  messagingSenderId: "1090482374745",
  appId: "1:1090482374745:web:5df83932be1038b22cbf17",
};

// Initialize Firebase and Firestore
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
```

---

## Step 2: Update Firestore Security Rules

By default, your database is locked. You must update its security rules to allow your app to read and write data.

1.  **Navigate to Firestore Rules:**
    *   Go to the [Firebase Console](https://console.firebase.google.com/).
    *   Select your project (`cs-poc-3ahre1iyegozwlw2ffahafz`).
    *   Go to **Firestore Database** > **Rules** tab.

2.  **Replace the rules** with the following code to enable access for development:
    ```
    rules_version = '2';
    service cloud.firestore {
      match /databases/{database}/documents {
        // WARNING: This is insecure and should ONLY be used for initial development.
        match /{document=**} {
          allow read, write: if true;
        }
      }
    }
    ```

3.  Click **"Publish"**. After a minute, any "Missing or insufficient permissions" errors in your app will be resolved.

---

## Step 3: Verify Collection Paths

The application is now configured to read from collections with a `dev_` prefix (e.g., `dev_cases`, `dev_clients`). This is managed in the `config.ts` file. If your collection names are different, you can easily update them in that file.

After completing these steps, your application will be fully connected and will display the live data from your Firestore database.
