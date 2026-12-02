# Golden Spin

Ein moderner **Spielgeld-Slot** im Browser – mit Accounts, Profilen, Chat/DMs, Leaderboard und Admin-Tools.  
**Kein echtes Glücksspiel.** Nur Spielgeld.

## Features

- **Slot Gameplay:** 5 Walzen, Gewinnlinien, Freispiele, Big/Win-Effekte, Turbo/Auto, Sound/Vibration/Animationen
- **Accounts (Supabase):** Registrierung/Login, „Angemeldet bleiben“, Profil-Sync in DB
- **Profile:** Avatar/Banner, Bio, Namenseffekte, Privacy, öffentlicher Profil-Link (`/@username`)
- **Social:** Global Chat, DMs, Freundesanfragen, Reaktionen, GIFs, Sprachnachrichten
- **Leaderboard:** Alle / Nur Freunde
- **Admin (DB-Rolle):** Admin-Panel (F1) für Konten mit `is_admin=true`
- **Mobile:** Responsive Layout, Mobile-Menü, Full-Screen-Chat
- **Deploy-ready:** `index.html`, `404.html`, `CNAME` für GitHub Pages/Custom Domain

## Projektstruktur

- `Golden Spin.html` / `index.html` – App-Markup
- `style.css` – Styles
- `script.js` – App-Logik
- `supabase-setup.sql` – Supabase Schema/RLS/Storage/Realtime
- `404.html` – Redirect für `/@username` auf Static Hosts
- `CNAME` – Custom Domain (`gamble.silasnet.win`)

## Lokal starten

Da es eine statische Web-App ist, einfach über einen lokalen Server starten (nicht nur Datei doppelklicken, wegen Module/CORS/Browser-Verhalten):

```bash
# Beispiel (Python)
python -m http.server 8080
```

Dann öffnen: `http://localhost:8080/`

## Supabase Setup

1. Supabase-Projekt anlegen
2. SQL aus `supabase-setup.sql` im SQL Editor ausführen
3. In `script.js` `SUPABASE_URL` und `SUPABASE_ANON_KEY` prüfen/eintragen
4. Auth URL Configuration in Supabase setzen (Site URL + Redirect URLs), z. B.:
   - `http://localhost:8080`
   - `https://gamble.silasnet.win`

> Der Anon Key ist für Frontend-Apps vorgesehen, **aber** nur sicher mit korrekt konfigurierten RLS Policies.

## Admin-Zugriff

Admin ist **nicht** passwortbasiert im Frontend, sondern über DB-Rolle:

```sql
update public.profiles
set is_admin = true
where username = 'DEIN_USERNAME';
```

Danach im Spiel F1 drücken (eingeloggt im Admin-Konto).

## Deployment (GitHub Pages)

- Repo pushen
- GitHub Pages: `Settings → Pages → Deploy from branch → main / (root)`
- Custom Domain in `CNAME` eintragen/prüfen
- DNS beim Domain-Provider passend setzen
- Supabase Auth Redirect URLs für die Domain ergänzen

## Sicherheitshinweise

- Frontend-only Validierung ist **keine echte Sicherheit**. Kritische Spielwerte/Admin-Aktionen sollten langfristig über serverseitige RPCs/Edge Functions abgesichert werden.
- RLS Policies in Supabase prüfen und regelmäßig testen.
- Keine `service_role` Keys im Frontend verwenden.

## Lizenz

Noch keine Lizenzdatei definiert. Bei Bedarf `LICENSE` ergänzen.
