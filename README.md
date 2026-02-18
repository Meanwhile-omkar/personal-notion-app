# Gambit - Personal Content Strategy Notebook

> *Plan your gambits. Every piece of content is a calculated move toward something larger.*

A premium, single-user PWA for capturing and organizing content ideas with dark glassmorphism aesthetics.

## ✨ Features

### Core Functionality
- **Fast Capture** - Create entries in under 20 seconds via typing or persistent voice-to-text
- **Dynamic Content Types** - User-configurable tabs (LinkedIn, Instagram, etc.) that you can add, rename, delete, and reorder
- **Smart Organization** - Filter by content type and tags, search across all entries
- **Content Pipeline** - Track status from Raw Idea → Developed → Ready to Post → Posted
- **Persistent Voice-to-Text** - Continuous speech recognition that auto-restarts (doesn't stop on silence)
- **Real-time Sync** - All changes sync instantly via Firestore
- **Offline Support** - PWA with offline persistence and background sync

### Design
- **Dark Glassmorphism** aesthetic with ambient gradient orbs
- **Film grain texture** overlay for premium feel
- **Instrument Serif** for headings (rare, editorial serif)
- **DM Sans** for body text (clean, modern sans-serif)
- **Warm amber** accent color (#c9a84c)
- Mobile-first responsive design

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- Firebase account (free tier is fine)
- Modern browser (Chrome/Edge recommended for voice features)

### Firebase Setup

1. **Create Firebase Project**
   - Go to [Firebase Console](https://console.firebase.google.com)
   - Create a new project called "Gambit" (or any name)

2. **Enable Authentication**
   - Go to Authentication → Get Started
   - Enable **Email/Password** sign-in method
   - Add a test user (you'll use this to log in)

3. **Create Firestore Database**
   - Go to Firestore Database → Create Database
   - Start in **Production mode**
   - Choose a location close to you

4. **Set Firestore Security Rules**
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /settings/{userId} {
         allow read, write: if request.auth.uid == userId;
       }
       match /entries/{userId}/items/{entryId} {
         allow read, write: if request.auth.uid == userId;
       }
     }
   }
   ```

5. **Get Firebase Credentials**
   - Go to Project Settings (gear icon) → General
   - Scroll to "Your apps" → Web app → Config
   - Copy the config values

6. **Configure Environment Variables**
   ```bash
   # Create .env.local file
   cp .env.local.example .env.local
   ```

   Then edit `.env.local` and add your Firebase credentials:
   ```
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```

### Local Development

```bash
# Install dependencies (already done)
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

### Build for Production

```bash
# Build the app
npm run build

# Test production build locally
npm start
```

## 📱 PWA Installation

### On Android (Chrome)
1. Open the app in Chrome
2. Tap the three dots menu → "Install app" or "Add to Home Screen"
3. The app will appear on your home screen like a native app

### On iOS (Safari)
1. Open the app in Safari
2. Tap the Share button → "Add to Home Screen"
3. Name it "Gambit" and tap Add

## 🎯 Usage Guide

### Creating an Entry
1. Click **"+ New Entry"** button
2. Optionally add a title
3. Write your content or use voice input (tap microphone)
4. Select content type (LinkedIn, Instagram, etc.)
5. Add tags by typing and pressing Enter
6. Set status (Raw/Developed/Ready/Posted)
7. Click **Save**

### Voice Input
- Tap the microphone button to start
- Speak naturally - it will keep listening until you tap stop
- Transcribed text appears in real-time
- The browser may auto-stop after silence, but it will automatically restart
- Works best in Chrome/Edge on desktop and Android

### Filtering & Search
- Use **tabs** to filter by content type
- Click **tags** to filter by multiple tags (OR logic)
- Use the **search bar** to find entries by title, content, or tags
- View **pipeline summary** to see counts by status

### Managing Content Types
1. Click **"⚙ Manage Types"** button
2. **Add** new types by typing a name and clicking Add
3. **Rename** types by clicking the pencil icon
4. **Delete** types with the trash icon (with confirmation)
5. **Reorder** using the up/down arrows
6. "All" type cannot be deleted (it's the master view)

## 🏗️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Database:** Firebase Firestore
- **Authentication:** Firebase Auth
- **Styling:** Tailwind CSS
- **Icons:** Heroicons
- **Fonts:** Google Fonts (Instrument Serif, DM Sans)
- **Voice:** Web Speech API
- **PWA:** next-pwa (coming soon)
- **Deployment:** Vercel (recommended)

## 📂 Project Structure

```
src/
├── app/              # Next.js pages
│   ├── login/        # Login page
│   └── dashboard/    # Main dashboard
├── components/
│   ├── auth/         # AuthProvider
│   ├── dashboard/    # TopBar, TabBar, EntryGrid, etc.
│   ├── entry/        # EntryModal, VoiceButton, form fields
│   ├── settings/     # ManageTypesModal
│   └── ui/           # Reusable components (Button, Modal, etc.)
├── hooks/            # Custom React hooks
│   ├── useAuth.ts
│   ├── useEntries.ts
│   ├── useContentTypes.ts
│   ├── useVoiceInput.ts
│   └── useSearch.ts
├── lib/              # Firebase config, helpers, constants
├── types/            # TypeScript interfaces
└── styles/           # Global CSS
```

## 🎨 Design Tokens

```css
/* Colors */
background: #08080f
text-primary: #e8e6e0
text-secondary: #6b6875
accent-amber: #c9a84c
accent-violet: #8b5cf6

/* Fonts */
Headings: Instrument Serif (400, italic)
Body: DM Sans (300, 400, 500)

/* Effects */
Glassmorphism: backdrop-filter blur(20px), rgba(255,255,255,0.04)
Film grain: 4% opacity SVG noise filter
Ambient orbs: Radial gradients (indigo, amber, violet)
```

## 🚧 Roadmap (Future)

- **PWA Enhancements:** Full offline mode, background sync, install prompt
- **Export:** JSON/CSV/Markdown export
- **Rich Text:** Markdown support with preview
- **Analytics:** Track content pipeline velocity
- **AI Features:** Tag suggestions, content rewriting (maybe)

## 📝 Notes

- **Single User Only:** This app is designed for one person. No collaboration features.
- **No Rich Text:** Plain text only to keep capture fast and focused
- **No Images:** Text-based ideas only (for now)
- **Voice Support:** Best in Chrome/Edge. Safari has limited support. Firefox doesn't support Speech API.

## 🤝 Support

For issues or questions:
- Check the [Firebase Console](https://console.firebase.google.com) for auth/database issues
- Verify `.env.local` credentials are correct
- Check browser console for errors
- Ensure microphone permissions are granted for voice features

---

**Built with Claude Code** 🎯

*A chess move where you sacrifice something small to win something bigger.*
