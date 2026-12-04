# Golden Spin

**Golden Spin** ist ein browserbasierter Spielgeld-Slot (kein Echtgeld, kein Glücksspiel) mit modernem UI, Accounts, Chat und Leaderboard.

**Live:** https://gamble.silasnet.win

## Features

- **Slot:** 5 Walzen, 10 Gewinnlinien, Freispiele, Big-Win-Effekte, Turbo/Auto, Schnellstopp, Sound/Animationen
- **Accounts (Supabase):** Registrierung/Login, Profil-Sync, persistenter Spielstand
- **Profile:** Avatar/Banner, Bio, Namenseffekte, öffentliche Profilseite (`/@username`), kopierbare Profil-/User-ID
- **Social:** Global Chat, DMs, Freundschaften, Reaktionen, GIFs, Sprachnachrichten
- **Leaderboard:** Gesamt & Freunde
- **Admin:** Admin-Panel (F1) für Konten mit `is_admin = true` in der Datenbank
- **Mobile:** responsives Layout, Mobile-Menü, Full-Screen-Chat

## Projektstruktur

```text
.
├── index.html            # Haupt-App (Einstieg)
├── Golden Spin.html      # Kopie von index.html (Kompatibilität/Alter Link)
├── style.css             # Styles
├── script.js             # App-Logik
├── supabase-setup.sql    # Supabase Schema, RLS, Storage, Realtime, Migrationen
├── 404.html              # Redirect für /@username auf Static Hosts
├── Chat/index.html       # Redirect zu #chat
├── assets/               # SVG-Assets
├── CNAME                 # Custom Domain (GitHub Pages)
└── .env.example          # Beispiel für lokale Env-Werte
```

## Lokal starten

Die App als statische Seite über einen lokalen Server starten (nicht per Doppelklick), damit Routing/Module sauber funktionieren:

```bash
python -m http.server 8080
```

Dann öffnen: http://localhost:8080/

## Supabase einrichten

1. Supabase-Projekt anlegen.
2. SQL aus `supabase-setup.sql` im Supabase SQL Editor ausführen.
3. In `script.js` `SUPABASE_URL` und `SUPABASE_ANON_KEY` prüfen/eintragen.
4. In Supabase Auth die URL-Konfiguration setzen (Site URL + Redirect URLs), z. B.:
   - `http://localhost:8080`
   - `https://gamble.silasnet.win`

> Der Anon Key ist für Frontend-Apps vorgesehen, aber nur zusammen mit korrekt konfigurierten RLS-Policies sicher.

### Bestehende Datenbank aktualisieren

Wenn das Projekt schon läuft, den aktuellen Inhalt von `supabase-setup.sql` erneut im SQL Editor ausführen. Die Migrationen sind idempotent (u. a. `public_uid`-UUID für bestehende Profile).

## Admin-Zugriff

Admin ist rollenbasiert in der Datenbank (nicht nur Frontend):

```sql
update public.profiles
set is_admin = true
where username = 'DEIN_USERNAME';
```

Danach im Spiel mit dem Konto einloggen und **F1** drücken.

## Deployment (GitHub Pages)

- Repository nach GitHub pushen
- GitHub Pages aktivieren: `Settings → Pages → Deploy from branch → main / (root)`
- Custom Domain in `CNAME` prüfen
- DNS beim Domain-Provider passend setzen
- Supabase Auth Redirect URLs für die Domain ergänzen

## Hinweise

- **Nur Spielgeld.** Kein echtes Glücksspiel, keine Echtgeld-Auszahlungen.
- Frontend-Validierung ist keine echte Sicherheit. Kritische Werte/Aktionen langfristig serverseitig absichern (RLS/RPC/Edge Functions).
- Keine `service_role` Keys im Frontend verwenden.

## Lizenz

Noch keine Lizenz festgelegt.
