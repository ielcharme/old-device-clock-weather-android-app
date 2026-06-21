# Horloge météo Android pour anciens appareils

Transformez un vieux téléphone Huawei, Android ou HarmonyOS en horloge météo plein écran, sans barre de navigateur.

![Aperçu de l'horloge météo](assets/old-device-clock-weather-preview.png)

## Ce que contient ce dépôt

- `apps/android-clock-weather` : projet Android natif minimal pour générer un APK sans bordure.
- `skills/old-device-clock-weather` : skill Codex et starter web/PWA réutilisable.
- `assets/old-device-clock-weather-preview.png` : aperçu du rendu en mode paysage.

## Pourquoi cette version

La version PWA fonctionne bien sur beaucoup d'appareils, mais certains vieux téléphones affichent encore la barre du navigateur après l'ajout à l'écran d'accueil. Cette version Android règle ce problème avec une vraie application :

- affichage paysage forcé
- mode plein écran immersif
- pas de barre d'adresse
- écran gardé allumé
- météo locale via Open-Meteo
- interface en français
- horloge flip clock avec animation chiffre par chiffre
- assets chargés localement depuis l'APK

## Construire l'APK

1. Installez Android Studio.
2. Ouvrez ce dossier :

```text
apps/android-clock-weather
```

3. Laissez Android Studio installer Gradle et le SDK Android si nécessaire.
4. Cliquez sur `Build > Build Bundle(s) / APK(s) > Build APK(s)`.
5. Le fichier APK debug sera créé ici :

```text
apps/android-clock-weather/app/build/outputs/apk/debug/app-debug.apk
```

## Installer sur un vieux Huawei

1. Copiez `app-debug.apk` sur le téléphone.
2. Autorisez l'installation d'applications inconnues dans les paramètres.
3. Ouvrez le fichier APK et installez-le.
4. Lancez `Horloge météo`, puis posez le téléphone à l'horizontale.

## Utiliser le skill Codex

Depuis Codex, vous pouvez aussi installer le skill :

```bash
python3 ~/.codex/skills/.system/skill-installer/scripts/install-skill-from-github.py \
  --repo ielcharme/old-device-clock-weather-android-app \
  --path skills/old-device-clock-weather
```

Puis demandez :

```text
Utilise le skill old-device-clock-weather pour créer une horloge météo pour mon ancien téléphone Android.
```

## Notes

- La météo nécessite internet.
- La météo locale nécessite l'autorisation de localisation.
- Si l'utilisateur refuse la localisation, l'application utilise la position par défaut ou une position manuelle dans la logique du starter.
- Sur certains appareils, la barre système peut réapparaître après un geste depuis le bord de l'écran. L'application repasse en plein écran quand elle reprend le focus.
