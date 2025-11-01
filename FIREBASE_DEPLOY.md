# Firebase Hosting Deployment Guide

## Prerequisites

1. **Install Firebase CLI** (if not already installed):
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**:
   ```bash
   firebase login
   ```

## Deployment Steps

### 1. Initialize Firebase (if not already done)
```bash
firebase init hosting
```
When prompted:
- Select "Use an existing project"
- Choose "omsawant-54e55"
- Public directory: `.` (current directory)
- Configure as single-page app: `No` (we're using index.html directly)
- Set up automatic builds: `No`

### 2. Deploy to Firebase Hosting
```bash
firebase deploy --only hosting
```

### 3. Your site will be live at:
- **Live URL**: https://omsawant-54e55.web.app
- **Alternative URL**: https://omsawant-54e55.firebaseapp.com

## Additional Firebase Features (Optional)

If you want to use Firebase Analytics or other features, you can create a `firebase-config.js` file:

```javascript
// firebase-config.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCotMkF2BXck3EkUcB1ndmyAXVQf4QpHO0",
  authDomain: "omsawant-54e55.firebaseapp.com",
  projectId: "omsawant-54e55",
  storageBucket: "omsawant-54e55.firebasestorage.app",
  messagingSenderId: "328328540642",
  appId: "1:328328540642:web:13b054bac572297f9c49bb",
  measurementId: "G-95FC7RS2RL"
};

// Initialize Firebase (only if using Firebase services)
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
```

## Quick Deploy Commands

```bash
# Deploy only hosting
firebase deploy --only hosting

# View deployment history
firebase hosting:channel:list

# Rollback to previous version
firebase hosting:clone SOURCE_SITE_ID:SOURCE_CHANNEL_ID TARGET_SITE_ID:live
```

## Troubleshooting

- **Permission denied**: Make sure you're logged in with `firebase login`
- **Project not found**: Verify the project ID in `.firebaserc`
- **Build errors**: Check that all files are in the public directory

## Continuous Deployment (Optional)

You can set up GitHub Actions for automatic deployment on push to main branch. Let me know if you want help setting that up!

