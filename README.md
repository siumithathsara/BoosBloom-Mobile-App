<div align="center">

# 🌿 BossBloom

**Turn every deadline into a boss. Grow a garden with every focus session.**

![Expo](https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React%20Native-TypeScript-61DAFB?logo=react&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Auth%20%2B%20Firestore-FFCA28?logo=firebase&logoColor=black)
![Platform](https://img.shields.io/badge/Platform-Android-3DDC84?logo=android&logoColor=white)

**ITS 2127 Advanced Mobile Developer · Final Project**
Graduate Diploma in Software Engineering, IJSE

</div>

---

## 📌 Project information

| | |
|---|---|
| **Student** | Imakshi Siumi |
| **Student ID** | 252762033 |
| **App** | BossBloom (cross-platform mobile app, React Native + Expo) |
| **Backend** | Firebase Authentication + Cloud Firestore |
| **Source code** | https://github.com/siumithathsara/BoosBloom-Mobile-App |
| **📥 APK download** | [Google Drive link](https://drive.google.com/file/d/1oiVcvpy3oss9PthupDbyuJWCBzhHdXws/view?usp=sharing) |
| **GitHub Release** | [`v1.0` release](https://github.com/siumithathsara/BoosBloom-Mobile-App/releases) (APK attached) |
| **Built from tag** | `v1.0` |

---

## 📑 Table of contents

1. [About the app](#-about-the-app)
2. [What makes it different](#-what-makes-it-different)
3. [Features](#-features)
4. [Install the APK (quick start)](#-install-the-apk-quick-start)
5. [How to use the app](#-how-to-use-the-app)
6. [Screens](#-screens)
7. [Game rules](#-game-rules)
8. [Garden shop catalog](#-garden-shop-catalog)
9. [Coursework requirements checklist](#-coursework-requirements-checklist)
10. [Tech stack and native features](#-tech-stack-and-native-features)
11. [Architecture](#-architecture)
12. [Run from source](#-run-from-source)
13. [Troubleshooting](#-troubleshooting)
14. [Known limitations and future work](#-known-limitations-and-future-work)
15. [Author](#-author)

---

## 🌱 About the app

**BossBloom** is a mobile app for students. Every assignment or exam becomes a **boss** with health points (HP). You defeat the boss by actually studying: only a completed **focus session** damages it. Every session also grows a **tree** that you plant in your own **garden**, which you can decorate and expand with the coins you earn.

The app turns "I should study" into a small game with a real deadline behind it.

## 💡 What makes it different

Habit apps usually reward you for ticking a task. Focus timers usually only count time. BossBloom connects both to a **real deadline**:

1. A deadline (assignment or exam) is a **Boss**. Its HP is the study time you estimated (hours × 60 minutes).
2. You split the boss into **Quests** (small study tasks, each with a duration).
3. A quest is completed **only by finishing a focus session**. Ticking a box does nothing, so you cannot cheat the boss.
4. Leaving the app during a session **withers your tree** and gives no reward.
5. The app calculates how much you must study **per day** to defeat the boss before the due date, and warns you when that plan is unrealistic.

## ✨ Features

| Area | What you can do |
|---|---|
| 🔐 **Authentication** | Register, log in, log out, reset password by email (Firebase Auth). The session is remembered between launches |
| 👹 **Bosses (CRUD)** | Create, view, edit and delete bosses with a title, due date and estimated study hours. Deleting a boss also deletes its quests in one atomic batch |
| 📜 **Quests (CRUD)** | Create, view, edit and delete quests inside a boss, each with its own duration |
| ⏱️ **Focus mode** | Countdown timer, a tree that grows through stages, screen stays awake, haptic feedback, and the tree withers if you leave the app |
| 🎮 **Game system** | XP, levels, coins, daily streaks and a bonus for defeating a boss |
| 🌳 **Garden** | Pan and zoom a garden world, drag and place trees and decorations, a sky that follows the real time of day, clouds, butterflies and swaying trees |
| 🛒 **Shop** | Decorations, fence styles that unlock with garden level, and land expansion |
| 📅 **Daily study target** | Shows how many minutes per day you need to beat each boss on time |
| 🔔 **Notifications** | Deadline reminders, an optional daily study reminder, and an in-app notification bell with live alerts |
| 👤 **Profile** | Photo from camera or gallery, editable name, personal stats |
| 🌗 **Themes** | Light, dark or system theme with a glass-style design, remembered between launches |

---

## 📲 Install the APK (quick start)

1. Download the APK from the **Google Drive link** or the **GitHub Release** above, on an Android phone.
2. Open the downloaded file.
3. If asked, allow **"Install unknown apps"** for your browser or Files app (a one-time permission for that app only).
4. If Google Play Protect shows a warning, tap **Install anyway**.
5. Open **BossBloom**, register an account and create your first boss.

> The phone needs about **500 MB to 1 GB of free storage** to install the APK, and an internet connection to log in and sync.

## 🧭 How to use the app

A quick **3 minute walkthrough**:

1. **Register** an account (name, email, password).
2. Open the **Bosses** tab and tap **New boss**. Enter a name, pick a due date and choose how many study hours it needs (for example "Assignment, 6h").
3. Open the boss and tap **Add quest**. Create a quest such as "Read chapter 3" for 5 to 240 minutes.
4. Open the **Focus** tab, pick a quest and tap **Start focus**. Watch the tree grow. Stay in the app until the timer ends.
5. You earn **XP and coins**, the boss loses HP, and a new tree appears in your tray.
6. Open the **Garden** tab. Tap the tree in the tray, then tap the garden to plant it. Hold a tree for a moment, then drag it to move it. Pinch to zoom.
7. Visit the **Shop** (from the garden or the coin counter on the home screen) to spend coins on decorations, fences and more land.
8. Check the **bell** icon for deadline alerts, and **Profile** (tap your avatar) to change your photo, name and theme.

> **Tip:** try leaving the app for more than 10 seconds during a focus session to see the tree wither.

---

## 🖼️ Screens

| Screen | Purpose |
|---|---|
| **Welcome** | Landing screen with the app logo and Get started / Login buttons |
| **Login · Register · Forgot password** | Authentication screens with highlighted input fields |
| **Home** | Level and XP ring, coins, streak, your next boss (a monster that reacts to its HP), today's quests and a garden preview |
| **Bosses** | List of all bosses with HP bars, due dates and daily targets; add, edit, delete |
| **Boss detail · Boss form · Quest form** | Manage a boss and its quests |
| **Focus** | Pick a quest, run the timer, watch the tree grow, see your rewards |
| **Garden** | The interactive garden world and your tree tray |
| **Shop** | Decorations, fences and land upgrades |
| **Profile** | Photo, name, stats, reminders and theme |
| **Notifications** | Live alerts and the list of scheduled reminders |

<!--
Screenshots (optional): add images to docs/screenshots/ and uncomment.

| Home | Focus | Garden |
|---|---|---|
| ![Home](docs/screenshots/home.png) | ![Focus](docs/screenshots/focus.png) | ![Garden](docs/screenshots/garden.png) |
-->

---

## 🎮 Game rules

| Rule | Value |
|---|---|
| Boss HP | estimated hours × 60 |
| Quest length | 5 to 240 minutes |
| Quest damage to the boss | equal to its minutes |
| Quest XP | minutes ÷ 3 |
| Coins | XP ÷ 5 |
| Level up | needs `100 × level` XP |
| Level titles | Novice, Apprentice (level 3), Scholar (level 5), Master (level 10) |
| Boss defeated | bonus of +100 XP and +50 coins |
| Tree type | under 25 min: round · 25 to 59 min: pine · 60 min or more: blossom |
| Leaving the app | more than 10 seconds withers the tree, no reward |
| Streak | +1 for each day with a completed session, resets if a day is missed |
| Withered trees | appear in your garden until you clear them |

## 🛒 Garden shop catalog

**Land expansion**

| Garden size | Price |
|---|---|
| Small yard | free (starting size) |
| Medium garden | 60 coins |
| Large garden | 120 coins |
| Estate | 200 coins |

**Fences** (a fence unlocks when your garden reaches the required size)

| Fence | Price | Needs |
|---|---|---|
| Wooden | free | Small yard |
| Bamboo | 30 | Small yard |
| Stone | 40 | Medium garden |
| Hedge | 50 | Medium garden |
| White picket | 60 | Large garden |
| Iron | 90 | Large garden |
| Golden | 120 | Estate |

**Decorations**

| Item | Price | Item | Price |
|---|---|---|---|
| Flower bed | 10 | Scarecrow | 25 |
| Signpost | 12 | Swing | 45 |
| Lantern | 15 | Stone well | 50 |
| Haystack | 18 | Fountain | 60 |
| Bench | 20 | Garden hut | 80 |

---

## ✅ Coursework requirements checklist

| Requirement | How BossBloom meets it |
|---|---|
| **Cross-platform frontend** | React Native with Expo and TypeScript |
| **Backend** | Firebase Authentication and Cloud Firestore (data persists in the cloud) |
| **Authentication** | Register, login, logout, password reset; session persisted with AsyncStorage; route guards redirect signed-out users |
| **Full CRUD on a central model** | Bosses and quests (create, read, update, delete), plus garden items |
| **State management** | React Context with custom hooks (`AuthContext`, `GameContext`, `LoaderContext`, `MenuContext`, `AlertsContext`) and a real-time Firestore listener |
| **Async handling** | Loading, error and empty states on every data screen; loading overlay for actions |
| **Navigation** | Expo Router with Stack, Tab and a custom side menu |
| **UI / UX** | Responsive layouts, light and dark themes, reusable components, animations, haptics |
| **Native device features** | Camera and gallery, local notifications, haptics, keep-awake, app state detection |
| **Security** | Firestore security rules so users can access only their own data |
| **Build** | Android APK built with EAS Build (`preview` profile) |
| **Git and documentation** | Public repository, README with setup and run instructions, release tag `v1.0` |

---

## 🛠️ Tech stack and native features

| Layer | Technology |
|---|---|
| App framework | React Native with Expo SDK 58, TypeScript |
| Navigation | Expo Router (file-based routing) |
| Styling | NativeWind (Tailwind CSS for React Native) |
| Backend | Firebase Authentication, Cloud Firestore |
| State | React Context and custom hooks |
| Graphics and motion | `react-native-svg`, `react-native-reanimated`, `react-native-gesture-handler`, `expo-linear-gradient` |

| Native feature | Library |
|---|---|
| Camera and photo gallery | `expo-image-picker`, `expo-image-manipulator` |
| Local notifications | `expo-notifications` |
| Haptic feedback | `expo-haptics` |
| Keep the screen awake while focusing | `expo-keep-awake` |
| Detect leaving the app | React Native `AppState` |
| Remember login and theme | `@react-native-async-storage/async-storage` |

---

## 🏗️ Architecture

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

| Context | Purpose |
|---|---|
| `AuthContext` | The signed-in user, the `onAuthStateChanged` listener, and an initialising state |
| `GameContext` | The player's profile and stats, kept in sync with a Firestore real-time listener (`onSnapshot`), so XP and coins update everywhere instantly |
| `LoaderContext` | Global loading overlay for async actions |
| `MenuContext` | Side menu open and close |
| `AlertsContext` | Live alerts for the notification bell |

**How login navigation works:** the login screen only calls Firebase. When the auth state changes, `AuthContext` stores the user, and the route guards in the layouts redirect automatically (signed-in users to the app, signed-out users to the welcome screen).

### Firestore data model

```
users/{uid}                 name, email, photo, xp, level, coins, streak,
                            lastActiveDate, focusMinutes, bossesDefeated,
                            gardenLevel, fenceStyle, fences[]
  ├── bosses/{id}           title, dueDate, maxHp, hp, status, createdAt
  ├── quests/{id}           title, bossId, minutes, damage, xpReward, isComplete, createdAt
  └── trees/{id}            type, status, minutes, x, y, createdAt   (trees and decorations)
```

Completing a quest (XP, coins, level, streak, boss HP and a new tree) happens in a **single Firestore transaction** (`src/service/game.service.ts`), so a failure can never leave the data half-updated. Shop purchases use transactions too.

### Security

- Firebase Authentication with email and password.
- Firestore security rules (`firestore.rules`): a signed-in user can read and write only `users/{their own uid}` and its sub-collections. Everything else is denied. The rules also validate that coins and XP are never negative and limit the photo size.
- Route guards in the app redirect signed-out users to the welcome screen.

---

## 💻 Run from source

### Prerequisites

- Node.js 18 or newer, and Git
- The **Expo Go** app on your phone (or the APK from above)
- A Firebase project (or use the one already configured, see the note below)

### 1. Clone and install

```bash
git clone https://github.com/siumithathsara/BoosBloom-Mobile-App.git
cd BoosBloom-Mobile-App
npm install
```

### 2. Firebase setup (only if you use your own project)

1. Create a project at https://console.firebase.google.com
2. **Authentication** → Sign-in method → enable **Email/Password**
3. **Firestore Database** → create a database
4. **Firestore → Rules** → paste the contents of `firestore.rules` → Publish
5. Project settings → add a **Web app** → copy the config
6. Paste the config into `src/service/firebase.ts`

> The repository already contains the author's Firebase web config, so the app runs out of the box. A Firebase web config is not a secret; access is protected by the security rules above.

### 3. Run

```bash
npx expo start -c
```

Scan the QR code with Expo Go.

> Camera permission and notifications work fully only in the installed APK. Expo Go has limited native support for them.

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

## 🩺 Troubleshooting

| Problem | Fix |
|---|---|
| "App not installed" | Free up storage (about 1 GB), uninstall any older BossBloom, then install again |
| Install blocked | Allow **Install unknown apps** for your browser or Files app, and tap **Install anyway** on the Play Protect warning |
| Notifications do not appear | Allow notifications for BossBloom in the phone settings, then use **Profile → Send a test reminder** |
| Camera does not open | Allow camera access in the phone settings (the app shows an **Open settings** shortcut) |
| Cannot log in or data does not load | Check the internet connection; login and sync need it |
| Expo Go shows an old version | Run `npx expo start -c` and fully close and reopen Expo Go |

---

## 🚧 Known limitations and future work

- XP and coin rewards are calculated in the app. In production this would move to **Cloud Functions** so users cannot tamper with their own stats.
- Profile photos are stored as a small base64 string in Firestore (256 px, compressed). Production would use **Firebase Storage**.
- Reminders are **local** notifications scheduled on the device, not server push notifications.
- Android only (no iOS build). An internet connection is needed for login and syncing; there is no full offline mode.
- Trees and decorations are drawn with SVG. They can be swapped for artwork through `src/constants/treeImages.ts`.

---

## 👩‍💻 Author

**Imakshi Siumi** · Student ID `252762033`
ITS 2127 Advanced Mobile Developer · Final Project · IJSE
