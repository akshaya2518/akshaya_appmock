# Webora — Cybersecurity Awareness & Website Risk Analyzer (v1.0.0)

Webora is a React Native Expo TypeScript Android application designed to help users recognize suspicious websites, understand domain and HTTPS fundamentals, practice identifying phishing patterns, track their cybersecurity learning progress, and access official Indian cybercrime reporting resources.

## Key Features

- **Design System & Themes:** Navy blue, white, and cyan cybersecurity UI with dynamic Light / Dark themes, typography scale, reusable buttons/cards/icon badges, and responsive layouts.
- **Animated Splash & Onboarding:** Pulsing shield splash screen and 3-slide onboarding flow with persistent completion state.
- **Authentication & Guest Access:** Firebase Email/Password registration, login, logout, forgot password, email verification, password visibility toggle, and guest mode.
- **Home Dashboard & Modules Hub:** Personalized welcome banner, integrated URL scanner, recent scans, learning resources, safety tips, and full navigation to every module.
- **Website URL Validation:** Safe URL parsing, clipboard Paste/Clear controls, HTTPS/HTTP checks, and malformed/unsupported scheme blocking with unit tests.
- **Risk Indicator Engine:** Detects misspelled domains (typosquatting), suspicious subdomains, IP-based URLs, unusual characters (`@`, punycode, non-ASCII), misleading domains, URL shorteners, insecure HTTP, risky TLDs, and sensitive keywords.
- **Website Analysis & Risk Visualization:** Animated scanning progress, 0–100 circular risk score gauge (Low / Medium / High Concern), warning breakdown, positive observations, recommendations, and educational disclaimer.
- **Domain & HTTPS Awareness:** Visual URL anatomy and clear guidance explaining why HTTPS is not proof of legitimacy.
- **Cybersecurity Learning Center:** 7 lessons covering fake websites, phishing, shopping scams, banking fraud, fake login pages, domain impersonation, and social engineering.
- **Awareness Simulator:** Interactive fictional website previews for practicing safe vs. suspicious link detection without real phishing pages.
- **30-Question Cybersecurity Quiz:** Instant feedback, explanations, score calculation, progress tracking, and retry support.
- **Learning Progress Dashboard:** Per-user local tracking of completed lessons, quiz scores, learning percentage, badges/achievements, and streaks.
- **Safety Guidelines & Reporting:** OTP safety, bank contact procedures, evidence preservation, and verified official Indian resources (`1930`, `cybercrime.gov.in`, `CERT-In`, `RBI Sachet`).
- **Scan History & PDF Reports:** Per-user local scan history with search, risk filtering, delete options, and downloadable/shareable PDF analysis reports.
- **Personal Reference Library:** Offline bookmarking with categories, search, and delete options.
- **Awareness Notifications:** Android-compatible local reminders for daily cybersecurity tips, learning nudges, and quiz practice.
- **Profile & Settings:** Profile editing, theme toggle, language preference, notification settings, Privacy Policy, Terms of Service, About page, logout, and account deletion.

## Technologies

- **Framework:** React Native, Expo (SDK 58)
- **Language:** TypeScript (`strict: true`)
- **Navigation:** React Navigation (Native Stack + Bottom Tabs)
- **Auth:** Firebase Authentication
- **Storage:** `@react-native-async-storage/async-storage`
- **Reports & Sharing:** `expo-print`, `expo-sharing`
- **Notifications:** `expo-notifications`
- **Clipboard:** `expo-clipboard`
- **Testing & Quality:** Node.js built-in test runner (`node --test`), ESLint (`eslint-config-expo`)

## Setup

```bash
cd webora
npm install
```

To enable live Firebase authentication, copy `.env.example` to `.env` and fill in your Firebase project keys:

```bash
cp .env.example .env
```

## Run & Test

```bash
npm start          # Start Expo dev server
npm run android    # Run on Android emulator or device
npm test           # Run unit tests (URL validator, risk engine, quiz bank)
npm run typecheck  # Run TypeScript check
npm run lint       # Run ESLint
```

## Android APK Build (EAS)

- **Android Package:** `com.webora.app`
- **Build Profile:** `preview` (`buildType: "apk"` in `eas.json`)
- **EAS Build / Download Page:** https://expo.dev/accounts/akashya/projects/webora/builds/ac80c028-6908-4c05-a924-5550170a1cc2

To trigger a new APK build:

```bash
npx eas-cli build --profile preview --platform android
```

## Disclaimer

Webora is an educational cybersecurity awareness application. Risk scores and indicators are heuristic estimates only, not guaranteed fraud probabilities. For active cyber fraud in India, call **1930** or visit **https://cybercrime.gov.in**.
