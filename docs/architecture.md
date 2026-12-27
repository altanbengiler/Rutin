# Architecture / Mimari

```mermaid
flowchart TD
  Source[personal/src] --> Bundle[personal/build.cjs]
  Bundle --> HTML[Rutin-Kisisel.html]
  HTML --> Browser[Browser storage]
  HTML --> WebView[Android WebView]
  WebView --> Bridge[MainActivity]
  Bridge --> Store[LocalStore and Vault]
  Store --> DB[Encrypted records in SQLite]
  Store --> Backup[Local backup copies]
  Bridge --> Agenda[Agenda and Recurring]
  Agenda --> Alarm[Android AlarmManager]
  Web[index.html and accounts.js] --> API[Node HTTP API]
  API --> JSON[Local JSON]
  API --> PG[Optional PostgreSQL]
  API --> Mail[Optional SMTP]
```

The personal bundle uses dated habit versions and explicit completion records. Android rebuilds reminders locally. The web edition has its own entry point and account store.

Kişisel sürüm tarihli planları ve işaretlemeleri cihazda tutar. Android hatırlatmaları yerel olarak planlar. Hesaplı sürüm kendi sunucusunu ve veri deposunu kullanır.
