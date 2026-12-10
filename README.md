# Nexora AI — Android on-device AI starter

This version is designed so inference happens **on the Android phone itself**.
It does not call OpenAI, Gemini, Ollama, or a cloud AI inference server.

## What it includes
- Expo React Native Android app
- Dark Nexora chat UI
- `llama.rn` (llama.cpp) native integration scaffold
- Import a compatible `.gguf` model from Android storage
- Run chat locally after a model is loaded
- No laptop/server required while chatting

## Important limitations
- This is an Android-focused native project, not an APK binary.
- The first model file must be downloaded or copied onto the phone. Model files can be hundreds of MB or more.
- Performance and supported model size depend on your phone's RAM, chipset, Android version and free storage.
- The initial app build needs Android build tooling. You can use a trusted computer once or a supported cloud build workflow; that build service only compiles the APK and does not host your AI.
- Do not expect high-quality video generation on a typical phone. This starter does not include video generation.
- The included app is a starter and needs device testing before public release.

## Run on Android

### Requirements
- Node.js LTS and Java 17
- Android Studio / Android SDK for local builds, OR an Expo/EAS build account for a cloud APK build
- A compatible Android phone with enough free storage and RAM

### Install dependencies
```bash
npm install
```

### Build a development APK
```bash
npx expo prebuild --platform android
cd android
./gradlew assembleDebug
```
On Windows, use `gradlew.bat assembleDebug`.
APK output: `android/app/build/outputs/apk/debug/app-debug.apk`.

For an EAS build:
```bash
npm install -g eas-cli
eas login
eas build --platform android --profile preview
```
The `preview` profile is configured to produce an APK.

### Use a model
1. Download a compatible GGUF chat model to your phone from a trusted model publisher.
2. In Nexora AI, tap **Choose model file** and select the `.gguf` file.
3. Wait for the model to load. Keep the app open.
4. Chat offline. No laptop or server is involved after the model is on your phone.

Suggested starting point: a small 0.5B–1.5B quantized instruct GGUF model. The exact model choice should depend on the phone's RAM. Larger models can fail to load or make the phone slow/hot.

## Technical notes
- Uses `llama.rn` native bindings. Expo Go cannot run this native module; install a development/standalone build.
- Android storage access uses the system document picker, so the app does not need broad storage permission.
- Model file stays on the phone. The app does not upload it.
- Keep the phone cool and close other apps if memory is low.
- Never expose or share personal files while selecting a model.

## Not included yet
- iOS support
- Image generation
- Speech recognition / voice output
- PDF import/summarisation UI
- User accounts or cloud sync
- Video generation


## Build an APK without owning a laptop (GitHub Actions)
This repository includes `.github/workflows/android-apk.yml`.

1. Create a GitHub repository and upload the extracted project files to it (or push the project from a computer once).
2. Open the repository's **Actions** tab.
3. Select **Build Nexora AI Android APK** and choose **Run workflow** (or push to `main`).
4. When the workflow finishes, open its run and download the `nexora-ai-android-apk` artifact.
5. Extract the artifact and install `app-debug.apk` on your Android phone. Android may ask you to allow installation from that source.

GitHub Actions compiles the app only. It does not run the AI model or host user data. The model runs locally on the phone after you select the GGUF file.
