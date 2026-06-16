# StudCO Mobile App

StudCO is a React Native + Expo mobile app for Nigerian students to connect, share academic resources, form study groups, and use AI-powered study support.

## Current MVP

- Onboarding screen
- Community feed
- Resource library
- Study groups
- AI assistant screen placeholder
- Student profile
- Android package configured as `com.studco.app`
- EAS build profiles for APK preview and Play Store AAB production builds

## Local Setup

Install Node.js LTS, then run:

```bash
npm install
npm run start
```

To test on Android:

```bash
npm run android
```

## Google Play Build

Install and log in to EAS:

```bash
npm install -g eas-cli
eas login
eas init
eas build --platform android --profile production
```

Upload the generated `.aab` file to Google Play Console.

## Before Play Store Submission

- Replace placeholder app icons in `assets/`
- Add production authentication
- Add backend APIs for resources, groups, feed, and AI
- Keep OpenAI/AI provider keys only on the backend
- Add privacy policy, terms, and account deletion flow
- Complete Google Play Data Safety declarations accurately
- Run closed testing if required by your Play Console account
