# APK build notes

This project contains a native module (`llama.rn`), so it cannot run inside standard Expo Go.

Build a standalone APK with:
```bash
npm install
npx eas-cli login
npx eas-cli build --platform android --profile preview
```

The first build compiles native code. It is separate from AI inference: after installation and model selection, chat inference runs on the Android device.
