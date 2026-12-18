# JACK AI Assistant

JACK is a mobile-first Tamil/English AI assistant with voice input, spoken replies, quick prompts and a dark neon interface.

## Build Android APK
1. Open the **Actions** tab in this repository.
2. Select **Build JACK Android APK**.
3. Tap **Run workflow** (or wait for the build triggered by a commit).
4. When the run completes, open it and download the **JACK-debug-APK** artifact.

## Use the assistant
- Install the APK on your Android phone.
- Open JACK and tap ⚙ Settings.
- Add your own Gemini API key and save.
- Tap the glowing JACK button to speak, or type in the message box.
- Choose Tamil or English under Settings.

## Notes
- The API key is stored in local app storage on this device. Do not share your key.
- Voice input availability depends on Android/WebView speech recognition support and permissions.
- This initial build uses an unsigned debug APK for testing, not a Play Store release.
