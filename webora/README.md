# Webora

A React Native Expo TypeScript Android application configured with a modular folder architecture, typed React Navigation, ESLint, and reusable UI components.

## Tech Stack

- **Framework:** React Native + Expo
- **Language:** TypeScript (`strict: true`)
- **Navigation:** React Navigation (Native Stack + Bottom Tabs)
- **Icons:** `@expo/vector-icons` (Ionicons)
- **Linting:** ESLint (`eslint-config-expo`)

## Project Structure

```text
webora/
├── assets/                 # App icons, splash, and static media
├── src/
│   ├── components/         # Reusable UI components (Card, ScreenContainer)
│   ├── constants/          # App-wide configuration constants
│   ├── hooks/              # Custom React hooks
│   ├── navigation/         # RootStackNavigator & BottomTabNavigator
│   ├── screens/            # Home, Explore, Profile, and Details screens
│   ├── services/           # API clients and external services
│   ├── theme/              # Color palette, spacing, and radii tokens
│   ├── types/              # Shared TypeScript & navigation types
│   └── utils/              # Shared helper utilities
├── App.tsx                 # App entry point wrapped in SafeAreaProvider
├── app.json                # Expo configuration (Android package: com.webora.app)
├── eslint.config.js        # ESLint flat config using eslint-config-expo
├── package.json            # Dependencies and scripts
└── tsconfig.json           # TypeScript configuration
```

## Getting Started

1. **Navigate to the project directory:**
   ```bash
   cd webora
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Run on Android:**
   ```bash
   npm run android
   ```
   Or scan the QR code in the terminal using the **Expo Go** app on an Android device.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm start` | Start the Expo development server |
| `npm run android` | Start the app on an Android emulator or device |
| `npm run web` | Start the app in a web browser |
| `npm run lint` | Run ESLint across the project |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |
