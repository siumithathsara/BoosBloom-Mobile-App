# BossBloom

**Turn every deadline into a boss. Grow a garden with every focus session.**

BossBloom is a cross-platform mobile app (React Native + Expo) that turns a student's assignments and exams into game bosses. You defeat a boss by actually studying: only a completed **focus session** damages it. Every session also grows a tree in your own garden, which you can decorate and expand with coins.

> Course: ITS 2127 Advanced Mobile Developer (Graduate Diploma in Software Engineering, IJSE)
> Student: `Imakshi siumi` · `252762033`

| | |
|---|---|
| **APK download** | `https://drive.google.com/file/d/1oiVcvpy3oss9PthupDbyuJWCBzhHdXws/view?usp=sharing` |
| **Built from commit / tag** | `<v1.0 or commit hash>` |
| **Backend** | Firebase Authentication + Cloud Firestore |

---

## What makes it different

Habit apps usually reward you for ticking a task. Focus timers usually only count time. BossBloom connects both to a **real deadline**:

1. A deadline (assignment or exam) is a **Boss**. Its HP is the study time you estimated (hours × 60 minutes).
2. You split it into **Quests** (small study tasks, each with a duration).
3. A quest is completed **only by finishing a focus session**. Ticking a box does nothing, so you cannot cheat the boss.
4. Leaving the app during a session withers your tree and gives no reward.
5. The app calculates how much you must study **per day** to defeat the boss before the due date, and warns you when that is unrealistic.

## Features

- **Authentication**: register, login, logout, forgot password (Firebase Auth), session persisted between launches
- **Boss CRUD**: create, read, update, delete bosses (title, due date, estimated hours). Deleting a boss also deletes its quests in one atomic batch
- **Quest CRUD**: create, read, update, delete quests inside a boss
- **Focus mode**: countdown timer, tree that grows through stages, keeps the screen awake, detects leaving the app (`AppState`), haptic feedback
- **Game system**: XP, levels, coins, streaks, boss defeat bonus
- **Garden**: pannable and zoomable world, drag-and-drop trees and decorations, day/night sky that follows the real time, clouds, butterflies, swaying trees
- **Shop**: decorations, fence styles (unlocked by garden level), land expansion (4 garden sizes)
- **Profile**: photo from camera or gallery, edit name, stats, theme (light / dark / system, remembered)
- **Notifications**: deadline reminders (day before at 9:00, due day at 8:00), optional daily study reminder (19:00), in-app notification bell with live alerts
- **UI**: glass-style cards, light and dark themes, side menu, tab + stack navigation

## Native device features

| Feature | Library |
|---|---|
| Camera and photo gallery | `expo-image-picker`, `expo-image-manipulator` |
| Local push notifications | `expo-notifications` |
| Haptic feedback | `expo-haptics` |
| Keep screen awake while focusing | `expo-keep-awake` |
| App state detection (leaving the app) | React Native `AppState` |

## Tech stack

- React Native 0.8x with Expo SDK 58, Expo Router (file-based navigation), TypeScript
- NativeWind (Tailwind CSS for React Native)
- Firebase Authentication and Cloud Firestore
- `react-native-reanimated`, `react-native-gesture-handler`, `react-native-svg`

## Architecture

```
src/
├── app/                     Screens (Expo Router)
│   ├── _layout.tsx          Providers, theme, background
│   ├── index.tsx            Auth guard (redirects)
│   ├── (auth)/              welcome, login, register, forgot-password
│   └── (dashboard)/
│       ├── _layout.tsx      Login guard, side menu
│       ├── profile.tsx, shop.tsx, notifications.tsx
│       └── (tabs)/          home, boss/, focus, garden
├── components/              Reusable UI (BossCard, GardenWorld, Tree, HudBar ...)
├── context/                 Global state (Auth, Game, Loader, Menu, Alerts)
├── hooks/                   useAuth, useGame, useLoader, useMenu, useAlerts
├── service/                 All Firebase calls (auth, boss, quest, tree, game, shop, user, notify)
├── utils/                   Game rules (xp.ts), alerts, photo helper, error messages
├── constants/               Theme, shop catalog, garden levels, config
└── types/                   TypeScript models
```

**Layers:** screens never talk to Firebase directly. They call functions in `service/`, and shared state lives in `context/`.

### State management

React Context with custom hooks:

| Context | Purpose |
|---|---|
| `AuthContext` | Current user, `onAuthStateChanged` listener, initialising state |
| `GameContext` | The user's profile and stats, kept in sync with a Firestore real-time listener (`onSnapshot`), so XP and coins update everywhere instantly |
| `LoaderContext` | Global loading overlay for async actions |
| `MenuContext` | Side menu open/close |
| `AlertsContext` | Live alerts for the notification bell (bosses via `onSnapshot`) |

All async screens handle loading, error and empty states.

### Firestore data model

```
users/{uid}                 name, email, photo, xp, level, coins, streak,
                            lastActiveDate, focusMinutes, bossesDefeated,
                            gardenLevel, fenceStyle, fences[]
  ├── bosses/{id}           title, dueDate, maxHp, hp, status, createdAt
  ├── quests/{id}           title, bossId, minutes, damage, xpReward, isComplete, createdAt
  └── trees/{id}            type, status, minutes, x, y, createdAt   (trees and decorations)
```

Completing a quest (XP, coins, level, streak, boss HP, new tree) is done in a **single Firestore transaction** (`src/service/game.service.ts`), so a failure can never leave the data half-updated. Purchases in the shop also use transactions.

### Security

- Firebase Authentication (email and password)
- Firestore security rules (`firestore.rules`): a signed-in user can read and write only `users/{their own uid}` and its sub-collections; everything else is denied. Basic validation (non-negative coins/XP, photo size limit)
- Route guards in the app redirect signed-out users to the welcome screen

## Game rules

| Rule | Value |
|---|---|
| Boss HP | estimated hours × 60 |
| Quest damage | its minutes |
| Quest XP | minutes ÷ 3 |
| Coins | XP ÷ 5 |
| Level up | needs `100 × level` XP |
| Boss defeated | +100 XP, +50 coins |
| Tree type | under 25 min: round, 25 to 59 min: pine, 60+ min: blossom |
| Leaving the app | more than 10 seconds withers the tree, no reward |
| Streak | +1 per day with a completed session, resets if a day is missed |

---

## Getting started

### Prerequisites

- Node.js 18 or newer, Git
- The **Expo Go** app on your phone (or an Android build, see below)
- A Firebase project

### 1. Clone and install

```bash
git clone https://github.com/siumithathsara/BoosBloom-Mobile-App.git
cd BoosBloom-Mobile-App
npm install
```

### 2. Firebase setup

1. Create a project at https://console.firebase.google.com
2. **Authentication** → Sign-in method → enable **Email/Password**
3. **Firestore Database** → create a database (production mode)
4. **Firestore → Rules** → paste the contents of `firestore.rules` → Publish
5. Project settings → add a **Web app** → copy the config
6. Paste the config into `src/service/firebase.ts`

> The repository already contains the author's Firebase web config, so the app runs out of the box. A Firebase web config is not a secret; access is protected by the security rules above.

### 3. Run

```bash
npx expo start -c
```

Scan the QR code with Expo Go.

> Camera permission and notifications behave fully only in the installed APK. Expo Go has limited native support for them.

### 4. Build the Android APK

```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview
```

The `preview` profile in `eas.json` produces an installable `.apk`.

### Testing tip

In `src/constants/config.ts`, set `demo = true` to make **1 minute count as 1 second**, so a long focus session can be shown quickly. Keep it `false` for real use.

---

## Known limitations and future work

- XP and coin rewards are calculated in the app. In production this should move to **Cloud Functions** so users cannot tamper with their own stats
- Profile photos are stored as a small base64 string in Firestore (256 px, compressed). Production would use **Firebase Storage**
- Reminders are **local** notifications (scheduled on the device), not server push notifications
- Trees and decorations are drawn with SVG. They can be swapped for artwork through `src/constants/treeImages.ts`

## Author

`Imakshi Siumi` · ITS 2127 Advanced Mobile Developer final project
