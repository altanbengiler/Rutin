<img src="icon.svg" width="68" alt="Rutin">

# Rutin

[ Türkçe ](README.tr.md) · [Architecture](docs/architecture.md) · [Privacy](docs/privacy.md) · [Security](SECURITY.md)

Rutin is a Turkish habit tracker for Android. Plan a morning and evening routine on one card, or aim for three workouts a week and decide the days as you go. Editing a schedule keeps earlier days on their historical plan.

| Today | Progress | Profile |
| --- | --- | --- |
| ![Daily plan](docs/screenshots/phone.png) | ![Progress by week](docs/screenshots/phone-stats.png) | ![Profile settings](docs/screenshots/phone-profile.png) |

Sample data · 412 × 915 browser previews · 5.0.3 source preview

## Try it locally

Use Node.js 24 and npm. The personal edition opens from a local file.

```sh
npm ci --ignore-scripts
npm run build
```

Open `Rutin-Kisisel.html`. Use a sample profile. Android supplies scheduled notifications, the device lock and encrypted device storage. Browser storage depends on the browser profile and file location. Export an encrypted backup before moving files.

## Build Android

Install JDK 17, Android SDK 35 and Build Tools 35.0.0. Set ANDROID_HOME to the SDK location. Run from the repository root.

```sh
./android/gradlew -p android :app:assembleDeviceTest :app:lintRelease
```

The test variant uses the local debug certificate. Install on a fresh emulator. An existing installation requires its original signing key for an in-place update. Keep signing keys outside the repository.

## Run tests

```sh
npx playwright install chromium
npm test
```

Set CHROME_PATH to use an installed Chrome. Tests use synthetic data and a loopback server on port 4318. Run the separate storage suite with `./android/storage-test/gradlew -p android/storage-test test`. The optional upgrade suite needs separately signed APK pairs and Android SDK tools. See [Contributing](CONTRIBUTING.md).

## Optional web edition

`npm start` serves a separate web application on [localhost](http://127.0.0.1:4173). The account server is experimental. Keep it local with sample data. Review [data flows](docs/privacy.md) before enabling accounts.

[Release notes](CHANGELOG.md) · [Roadmap](docs/roadmap.md) · [Rights and credits](NOTICE.md)
