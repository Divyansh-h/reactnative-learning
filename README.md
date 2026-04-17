# LifeFlow 🌊

LifeFlow is a premium, production-ready React Native lifestyle management application built with Expo to help you track habits, manage daily expenses, log your mood, and stay focused.

## ✨ Features

*   **🔒 Authentication:** Secure Firebase Email/Password authentication with persistent local sessions using `SecureStore`.
*   **🏡 Dynamic Dashboard:** An API-powered daily hub featuring live motivational quotes (`zenquotes.io`), time-aware greetings, and a quick overview of your metrics.
*   **🔥 Habit Tracking:** Build routines with a real-time Firestore-backed habit tracker. It features flatlist-optimized rendering, streak counts, and satisfying completion micro-animations.
*   **📖 Mood Journal:** Chronicle your daily thoughts utilizing an interactive emoji selector. Your entries are mapped to a beautiful, staggered animated vertical timeline.
*   **💸 Expense Tracker:** Manage your finances confidently. Features aggregated math hooks to summarize Today and This Week's spending, specific category iconography, and rigid form validations via a Floating Action Button (FAB).
*   **⏱️ Focus Timer (Pomodoro):** A robust global Pomodoro timer (25 min focus / 5 min break) featuring a custom SVG animated circular progress ring, haptic vibrations upon completion, and session history locally cached via `AsyncStorage`.
*   **🌗 Premium Theming:** A dynamic, context-aware design system featuring Light and Dark modes, pastel linear gradients, smooth shadow depths, and curated typography.
*   **🛡️ Production Ready:** Graceful crash recovery with an app-wide `ErrorBoundary`, seamless `Skeleton` loading states throughout, typed robustly in TypeScript, and engineered with offline data-fallback structures.

## 🛠️ Tech Stack

*   **Framework:** React Native + Expo (TypeScript)
*   **Navigation:** Expo Router (`@react-navigation/drawer` & Stack)
*   **Backend & Database:** Firebase Auth & Cloud Firestore
*   **State Management:** React Context API + Custom Hooks
*   **Animations:** `react-native-reanimated` + `react-native-svg`
*   **Local Storage:** `AsyncStorage` + `expo-secure-store`

## 🚀 Getting Started

### Prerequisites

*   Node.js (v18+)
*   npm or yarn
*   Expo CLI (`npm install -g expo-cli`)
*   Expo Go App on your mobile device (or iOS Simulator / Android Emulator)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/yourusername/lifeflow.git
    cd lifeflow
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  *(Optional but Recommended)* **Firebase Setup:**
    By default, the app is engineered to use secure local fallback mock-data if API keys are missing so you can preview the UI. To enable full cloud sync:
    *   Create a Firebase project.
    *   Enable Authentication (Email/Password) and Cloud Firestore.
    *   Add a `.env` file to the root of the project with your Expo Public variables:
        ```env
        EXPO_PUBLIC_FIREBASE_API_KEY="your_api_key"
        EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN="your_auth_domain"
        EXPO_PUBLIC_FIREBASE_PROJECT_ID="your_project_id"
        EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET="your_storage_bucket"
        EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="your_messaging_sender_id"
        EXPO_PUBLIC_FIREBASE_APP_ID="your_app_id"
        ```

4.  **Start the app:**
    ```bash
    npx expo start
    ```
    Press `i` for iOS Simulator, `a` for Android Emulator, or scan the QR code using your phone's Expo Go app!

## 📁 Project Structure

```text
LifeFlow/
├── app/                  # Expo Router layout & screens
├── components/           # Reusable UI elements (Cards, Buttons, Charts)
├── context/             # Global Providers (Auth, Theme, Timer)
├── hooks/               # Firebase & Logic hooks
├── screens/             # Core screen interfaces
├── services/            # Firebase init & API integrations
└── theme/               # Colors, spacing, & typography tokens
```
