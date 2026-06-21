---
name: old-device-clock-weather
description: Créer ou personnaliser une mini app PWA d'horloge météo pour anciens iPad, tablettes, petits appareils et vieux téléphones. Utilisez ce skill pour transformer un appareil inutilisé en écran toujours allumé avec heure, date en français, météo locale, prévision courte et installation sur l'écran d'accueil.
---

# Old Device Clock Weather

## Purpose

Create a simple always-on clock and local weather installable PWA for older touchscreen devices. Prefer static HTML/CSS/JavaScript that can run from a local server, LAN URL, or GitHub Pages-style hosting.

## Default Approach

1. Build a static installable PWA unless the user explicitly asks for a native app, APK, or app-store package.
2. Use the bundled starter at `assets/starter-clock-weather/` when creating a new app.
3. Use `scripts/create-clock-weather-app.py --dest <path>` to copy the starter into the target project.
4. Keep dependencies at zero by default. Do not add React, build tools, Tailwind, package managers, or transpilers unless the user asks.
5. Use browser geolocation first. Provide manual latitude/longitude fallback through URL query parameters or editable constants.
6. Use Open-Meteo Forecast API by default because it can provide current weather and short forecasts without an API key.
7. When the user asks for a true borderless Android/HarmonyOS phone app, use the native wrapper in `apps/android-clock-weather/`.

## Product Requirements

Include these features unless the user scopes them out:

- large readable time
- French UI labels by default
- date and weekday
- year in the displayed date
- per-digit flip clock cards
- fixed visible colon between hour and minute digits
- landscape-first layouts for old Android phones, old iPads, and older tablet browsers
- current local weather
- short forecast, usually 3 days
- clear loading and error states
- manual refresh action
- full-screen friendly layout
- installable PWA manifest, app icon, and service worker app-shell cache
- low-brightness dark mode suitable for nightstands
- burn-in mitigation for OLED screens through subtle periodic layout movement
- no login or backend requirement

## Older Device Constraints

Code for older browsers:

- Use plain scripts, not ES modules.
- Use `var` and function declarations in bundled starter code.
- Use `XMLHttpRequest` instead of relying only on `fetch`.
- Keep service worker code dependency-free and defensive; the app must still run when service workers are unsupported.
- Avoid CSS variables, complex grid-only layouts, and framework-generated CSS.
- Keep touch targets large.
- Avoid animations that constantly repaint the whole page.
- Animate only the digit that changes; keep the colon static.
- Make all critical text fit in portrait and landscape.
- Prefer landscape display for old phones; use media queries for low-height landscape screens, iPads, tablets, and narrow fallback portrait screens.

## Weather Data

Default Open-Meteo endpoint pattern:

```text
https://api.open-meteo.com/v1/forecast?latitude=<lat>&longitude=<lon>&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto&forecast_days=3
```

Implementation rules:

- Use `timezone=auto` for weather timestamps.
- Cache the latest successful weather response in `localStorage`.
- Show stale cached data if the network fails.
- Refresh weather every 15 minutes by default.
- Keep clock updates local to the device and independent of weather refresh.
- Use `?demo=1` only for screenshots or previews when deterministic weather data is useful.
- If the user asks for a commercial or production deployment, check the current weather provider terms and pricing before finalizing provider choice.

## App Packaging Guidance

- Default to PWA for the smallest cross-device install path.
- Explain that one binary cannot cover iOS, Android, HarmonyOS, and every other mobile OS.
- If the user asks for a true Android APK, use `apps/android-clock-weather/`: it loads the starter app from Android assets in a fullscreen immersive WebView.
- If the user asks for store downloads, use this PWA as the core and plan separate wrappers: Android APK/AAB, iOS app package, and HarmonyOS package.
- Keep app-store wrapper work outside the starter unless explicitly requested.

## App Creation Workflow

1. Ask only for missing essentials that cannot be inferred: target device class, preferred units, fixed location if geolocation is not acceptable, and whether a phone will be placed in landscape.
2. Create or update the static app.
3. Verify it opens locally in a browser.
4. If possible, test at phone landscape, tablet landscape, and narrow portrait fallback sizes.
5. Report the local path and how to serve it on the same Wi-Fi network.

## Installation Notes for Users

For a simple local test, serve the generated folder:

```bash
python3 -m http.server 8080
```

Then open `http://<computer-lan-ip>:8080` on the old device. For iPad or iPhone, add the page to the home screen for a kiosk-like experience. On Android or HarmonyOS browsers, use the browser install/add-to-home-screen action when available.
