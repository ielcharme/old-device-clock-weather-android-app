# Android APK: Horloge météo

This is a tiny native Android wrapper for the bundled clock/weather web app.

It is designed for old Android and HarmonyOS phones or tablets:

- landscape-only display
- immersive fullscreen mode
- hidden status bar and navigation bar when the system allows it
- screen stays awake
- local app assets loaded from `android_asset`
- no browser address bar
- no React, Capacitor, or runtime framework

## Build With Android Studio

1. Open Android Studio.
2. Choose `Open`.
3. Select this folder:

```text
apps/android-clock-weather
```

4. Let Android Studio install the required Gradle plugin and Android SDK if it asks.
5. Connect the old Huawei/Android phone with USB debugging enabled.
6. Click `Run`, or use `Build > Build Bundle(s) / APK(s) > Build APK(s)`.

The debug APK will be created under:

```text
apps/android-clock-weather/app/build/outputs/apk/debug/app-debug.apk
```

## Install On Old Huawei Phone

If you build an APK and copy it to the phone, enable:

```text
Settings > Security > Install unknown apps
```

Then open the APK on the phone and install it.

## Notes

- Weather needs internet access.
- Local weather needs location permission. If the user denies it, the app falls back to the default/manual location logic from the web starter.
- System navigation bars can reappear temporarily when the user swipes from the screen edge. The app hides them again when focus returns.
