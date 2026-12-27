<img src="icon.svg" width="68" alt="Rutin">

# Rutin

[English](README.md) · [Mimari](docs/architecture.md) · [Gizlilik](docs/privacy.md) · [Güvenlik](SECURITY.md)

Rutin, günlük alışkanlıklarını Türkçe takip edebileceğin bir Android uygulaması. Diş fırçalamayı sabah ve akşam aynı kartta işaretleyebilir, spora gideceğin günleri önceden seçmeden haftada üç gün hedefi koyabilirsin. Plan değişikliklerinde önceki günlerin takvimi korunur.

| Bugün | İstatistikler | Profil |
| --- | --- | --- |
| ![Günlük plan](docs/screenshots/phone.png) | ![Haftalık ilerleme](docs/screenshots/phone-stats.png) | ![Profil ayarları](docs/screenshots/phone-profile.png) |

5.0.3 kaynak önizlemesi · Tarayıcıda örnek kayıtlarla 412 × 915 ekran boyutunda hazırlandı.

## Bilgisayarda deneme

Node.js 24 ve npm ile proje klasöründe çalıştır.

```sh
npm ci --ignore-scripts
npm run build
```

Rutin-Kisisel.html dosyasını aç ve örnek kullanıcıyla dene. Tarayıcı verileri dosyanın konumuna ve tarayıcı profiline bağlıdır. Taşımadan önce parolalı yedek al. Android sürümünde zamanlanmış bildirimler, cihaz kilidi ve şifreli yerel depolama bulunur.

## Android için derleme

JDK 17, Android SDK 35 ve Build Tools 35.0.0 kur. ANDROID_HOME değişkenini SDK klasörüne ayarla.

```sh
./android/gradlew -p android :app:assembleDeviceTest :app:lintRelease
```

Test paketi bilgisayarındaki geliştirme anahtarıyla imzalanır. İlk deneme için boş bir emülatör kullan. Mevcut uygulamanın güncellenmesi aynı imzayı gerektirir.

## Testler ve web sürümü

```sh
npx playwright install chromium
npm test
```

Android depolama testleri için `./android/storage-test/gradlew -p android/storage-test test` çalıştır. Deneysel hesaplı web sürümünü `npm start` ile [yerel adreste](http://127.0.0.1:4173) örnek verilerle açabilirsin.

[Sürüm notları](CHANGELOG.md) · [Yol haritası](docs/roadmap.md) · [Haklar](NOTICE.md)
