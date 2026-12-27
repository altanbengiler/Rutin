# Data flows / Veri akışı

- Android stores personal records through LocalStore and Vault with Android Keystore and AES-GCM. The main manifest requests no Internet permission. Notification content can appear on the lock screen. Health Connect step and sleep access requires permission.
- The personal browser edition uses browser storage. Plain JSON exports can contain notes and photos. CSV reports can contain habit history. Keep exports private. A folder selected for backup can be synced by its provider.
- The web edition can send account data and habit records to its server. The server stores local files or uses PostgreSQL, keeps backup copies and can send verification messages via SMTP. Sharing a tracking code with sharing enabled permits an administrator to view a summary. Review retention, deletion, consent and hosting before any public deployment.

Android kayıtları cihaz anahtarıyla şifreler. Bildirimler kilit ekranında görünebilir. Adım ve uyku verileri izinle okunur. Tarayıcı kayıtları ve düz dışa aktarımlar hassas bilgiler içerebilir. Seçilen yedek klasörünü sağlayıcısı buluta eşitleyebilir. Hesaplı sürümde kayıtlar sunucuya gider. Paylaşım açıkken kodu bilen yönetici özeti görebilir. Gerçek kullanıcılara açmadan önce saklama, silme ve izin süreçlerini incele.
