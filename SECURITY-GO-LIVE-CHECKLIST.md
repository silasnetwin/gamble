# SECURITY GO-LIVE CHECKLIST – gamble.silasnet.win

Stand: lokaler Security-Hardening-Stand (Commits `4668319`, `cae0ba7`, weitere lokale Änderungen).  
**Wichtig:** Keine produktiven DB-Migrationen/Deploys automatisch ausführen. Reihenfolge einhalten.

## 0) Vor jedem Schritt

- [ ] DB-Backup / Snapshot im Supabase-Projekt erstellen.
- [ ] Bestätigen, dass die lokalen Commits geprüft sind (kein Push erfolgt).
- [ ] Wartungsfenster/kurze Ankündigung einplanen (Stat-Sync-Verhalten ändert sich).

## 1) Supabase (zuerst)

1. **SQL ausführen (SQL Editor):**
   - [ ] `supabase-setup.sql` vollständig oder mindestens die neuen Blöcke prüfen/ausführen.
   - [ ] Enthält: `public_uid`-Backfill, `WITH CHECK` für Update-Policies, Spalten-Restriktion auf `public.profiles`, RPC `sync_my_game_stats`.
   - [ ] Nach dem Lauf: Schema-Reload (`notify pgrst, 'reload schema';` ist enthalten).
2. **RPC prüfen:**
   - [ ] `public.sync_my_game_stats(...)` existiert.
   - [ ] EXECUTE nur für `authenticated` (nicht `anon`/`public`).
   - [ ] Funktion läuft als `SECURITY DEFINER` mit `search_path = public`.
   - [ ] Direkter `update` auf geschützte Profil-Spalten (balance/xp/...) als normaler Client schlägt fehl.
3. **RLS/Policies prüfen:**
   - [ ] RLS aktiv auf allen relevanten Tabellen.
   - [ ] `profiles` Update nur eigene Zeile + nur sichere Spalten per Column-Grant.
   - [ ] `is_admin`-Self-Escalation-Trigger aktiv.
4. **KLIPY / Edge Function:**
   - [ ] Alten exponierten KLIPY-Key **rotieren** und alten Key deaktivieren.
   - [ ] Neuen Key nur als Supabase Secret setzen (`KLIPY_API_KEY`), nie ins Frontend.
   - [ ] Edge Function `supabase/functions/klipy-gifs` deployen.
   - [ ] Edge Function Secrets vorhanden (`KLIPY_API_KEY`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`).
   - [ ] Funktionstest: eingeloggter Nutzer erhält GIF-Ergebnisse; ohne JWT kein Zugriff.
5. **Auth:**
   - [ ] Site URL / Redirect URLs korrekt (`https://gamble.silasnet.win`, ggf. localhost).

## 2) Frontend deployen (nach DB/RPC)

- [ ] Erst deployen, wenn RPC + Spalten-Restriktion aktiv sind (oder bewusst mit Fallback-Risiko).
- [ ] Nach Deploy: Browser Hard-Reload.
- [ ] Smoke-Test: Login, Profil speichern, Spielrunde + Stat-Sync, Chat, GIF-Suche, Leaderboard.

## 3) GitHub Pages / Hosting

- [ ] HTTPS erzwungen (GitHub Pages: “Enforce HTTPS”).
- [ ] Custom Domain/DNS/CNAME unverändert korrekt.
- [ ] Security-Header (wenn CDN/Proxy vorhanden): HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, Frame-Protection/frame-ancestors, CSP kompatibel.
- [ ] Ohne CDN: Einschränkung dokumentieren (GitHub Pages setzt nicht alle Header).

## 4) Nach dem Go-Live prüfen

- [ ] Normaler User: kein Admin-Panel-Zugriff ohne `profiles.is_admin=true`.
- [ ] Normaler User: direkter Profil-Update auf `balance/xp/...` wird abgelehnt.
- [ ] Stat-Sync funktioniert über RPC.
- [ ] GIFs laden über Edge Function (kein KLIPY-Key im Browser/Network-Request-URL).
- [ ] Keine Console-Errors auf der Live-Seite.
- [ ] Bestehende Nutzerdaten unverändert (Stichprobe).

## 5) Manuelle Bestätigungen (durch Owner)

- [ ] “SQL-Migration auf Prod ausführen” bestätigt.
- [ ] “KLIPY-Key rotieren/deaktivieren” bestätigt.
- [ ] “Edge Function deployen” bestätigt.
- [ ] “Frontend push/deploy” bestätigt.
- [ ] Optional: strengere Anti-Cheat-Serverlogik (Spin serverseitig) als nächstes Projekt beauftragen.
