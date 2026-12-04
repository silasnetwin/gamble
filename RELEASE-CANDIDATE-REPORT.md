# RELEASE CANDIDATE REPORT

Projekt: `Casino_Schule` (`gamble.silasnet.win`)  
Datum: 2026-12-04 (lokal)  
Prüfung: Phase 9 – unabhängiger lokaler Audit / Release-Candidate-Vorbereitung  
Grenzen eingehalten: **kein Deploy, kein Push, keine produktiven DB-Änderungen, keine Migration ausgeführt, keine Secrets ausgegeben, keine produktiven Nutzerdaten verändert.**

## 1) Git-Status / Änderungsübersicht

### Baseline
- Baseline laut Auftrag: `6c8bad5` (bereits auf `origin/main`).
- Branch: `main` (`origin/main...main [ahead 2]`).

### Commits seit `6c8bad5`
1. `4668319` — Harden admin auth and Supabase RLS policies
2. `cae0ba7` — Harden stat sync, remove client KLIPY key, add edge function

Beide Commits sind **lokal**, nicht gepusht.

### Uncommittete Änderungen (bei Audit gefunden)
- `M supabase-setup.sql`
- `M supabase/functions/klipy-gifs/index.ts`
- `?? PHASE-8-VALIDATION.md`
- `?? SECURITY-GO-LIVE-CHECKLIST.md`

### Inhalt der uncommitteten Änderungen
- `supabase-setup.sql`: obere Grenzen für `invested/revenue/best_win/spins/playtime_ms` in `sync_my_game_stats` ergänzt; **zusätzlich in Phase 9 lokal korrigiert**: fehlendes `AS $$` und fehlerhaftes `end; ;` auf korrektes `$$;` (klarer SQL-Syntaxfehler; siehe Befunde).
- `supabase/functions/klipy-gifs/index.ts`: CORS-Allowlist statt `*`, JWT-Auth (`auth.getUser()`), Request-Size-Guard (früh), Body-Limit, Path-Allowlist, Param-Clamping, `customer_id` an User-ID gebunden, generische Fehlerantworten.
- `PHASE-8-VALIDATION.md`, `SECURITY-GO-LIVE-CHECKLIST.md`: Audit-/Go-Live-Dokumentation.

### Unbeabsichtigte Dateien / Secrets
- Keine unabsichtigt geänderten Code-Dateien außerhalb des Hardening-Scopes festgestellt.
- `.env` / `.env.local` sind **gitignored** und **nicht getrackt** (`git ls-files` leer für `.env*`).
- Getrackte env-Datei: nur `.env.example` (Platzhalter).
- Keine Secrets in Frontend-Code gefunden (`service_role`/`KLIPY_API_KEY`/`adminByPw` nicht vorhanden; kein Admin-Passwort-Bypass).

## 2) Security-Stand (Re-Check)

| Bereich | Ergebnis | Evidenz / Bewertung |
|---|---|---|
| Admin-Authentifizierung | PASS | Kein clientseitiges Admin-Passwort/Bypass in `script.js`; Admin über `profiles.is_admin` (DB-Rolle). `logout` entfernt nur alten lokalen `gs_admin_pw`-Restkey (harmlos). |
| Supabase RLS / Policies | PASS (static) | RLS aktiv; Update-Policies mit `WITH CHECK`; `profiles`-Update auf sichere Spalten begrenzt (`revoke update ...`, `grant update` nur sichere Spalten). `is_admin`-Self-Escalation-Trigger vorhanden. |
| RPC `sync_my_game_stats` | PASS (static, nach lokalem Fix) | `SECURITY DEFINER`, `search_path=public`, Auth an `auth.uid()` gebunden, keine fremde User-ID, Null/Negativ/Upper-Bounds, monotone Guards, `FOR UPDATE`, EXECUTE nur `authenticated`. **Syntaxfehler in HEAD/Arbeitsstand gefunden und lokal behoben.** |
| KLIPY Edge Function | PASS (lokal getestet, Teil) | Kein Frontend-Key; Server-Proxy mit Path-Allowlist, JWT-Auth, Origin-Allowlist, Size-Guard, Param-Limits, generische Fehler. Lokale Request-Tests bestanden (siehe Tests). |
| Frontend-Secrets | PASS | Keine `KLIPY_API_KEY`/`service_role`/Admin-PW im Frontend. |
| XSS-Restflächen | TEILWEISE / Restrisiko | Viele `innerHTML`-Stellen (historisch 75); zentrale Chat/Profile-Pfade nutzen `esc()`/`escAttr()`/`safeCssUrl()`/`youtubeId()`-Whitelist. Keine vollständige Zeilen-für-Zeilen-Verifikation aller Pfade in Phase 9. |
| Session-Verwaltung | PASS (Grundlage) | Supabase Auth Session/JWT; Edge Function fordert Bearer-JWT und validiert per `auth.getUser()`. |
| Fehlerbehandlung | PASS (lokal) | Edge Function gibt generische Fehlercodes; keine Secrets/Stacktraces im lokalen Test sichtbar. Frontend hat RPC-Fallback bei fehlender Migration. |

## 3) Gefundene Probleme / Fixes in Phase 9

| ID | Problem | Schwere | Behandlung |
|---|---|---|---|
| P9-1 | `sync_my_game_stats` in `supabase-setup.sql` war syntaktisch ungültig (`as ` statt `as $$`, `end; ;` statt `end; $$;`) – Migration würde fehlschlagen. | Hoch (Release-Blocker für Migration) | **Lokal behoben** in `supabase-setup.sql`. Nicht deployed/migriert. |
| P9-2 | RPC akzeptierte vorher keine oberen Grenzen für einige Stat-Felder. | Mittel | Lokal behoben (uncommitted, aus Phase 8). |
| P9-3 | KLIPY-Proxy war ohne Auth/CORS/Size-Limit. | Mittel/Hoch | Lokal behoben (uncommitted, aus Phase 8). |
| P9-4 | Monotone Stat-Inflation via RPC möglich (kein echter Anti-Cheat). | Hoch (Integrität) | **Nicht behoben** (Architektur). Konzept in `ANTI-CHEAT-ARCHITECTURE.md`. |
| P9-5 | XSS nicht vollständig beweisbar eliminiert. | Mittel | Nicht vollständig behoben; bestehende Escapes vorhanden, Restreview nötig. |

## 4) Tests (erneut ausgeführt)

| Test | Erwartet | Tatsächlich | Ergebnis |
|---|---|---|---|
| `node --check script.js` | Syntax OK | Exit 0 | PASS |
| `deno check supabase/functions/klipy-gifs/index.ts` | Typen/Syntax OK | Exit 0 | PASS |
| Edge Function lokal (Dummy-Env, kein echtes Secret): OPTIONS erlaubt | 200 + CORS | 200, CORS `https://gamble.silasnet.win` | PASS (Phase 8 Evidence) |
| Edge Function lokal: POST ohne JWT | 401 | 401 `unauthorized` | PASS (Phase 8) |
| Edge Function lokal: POST ungültiger JWT | 401 | 401 `unauthorized` | PASS (Phase 8) |
| Edge Function lokal: falsche Methode | 405 | 405 | PASS (Phase 8) |
| Edge Function lokal: Oversize `Content-Length` | 413 | 413 | PASS (Phase 8) |
| Edge Function lokal: disallowed Origin | kein Reflect | CORS fiel auf erlaubten Default zurück | PASS (Phase 8) |
| Git/Secret-Check | keine getrackten Secrets | `.env` nicht getrackt, nur `.env.example` getrackt | PASS |
| Statische Security-Invarianten (`script.js`) | keine Admin-PW/KLIPY-Key/service_role | nicht gefunden (`gs_admin_pw` nur als Cleanup-Removal) | PASS |

## 5) Nicht durchgeführte Tests (ausdrücklich)

- **NOT TESTED:** Ausführung von `supabase-setup.sql` in isolierter/realer Postgres/Supabase-DB (kein lokales `psql`/`docker`/`supabase` CLI; keine Prod-Migration erlaubt).
- **NOT TESTED:** Live-RLS-Verhalten gegen echte Supabase-DB.
- **NOT TESTED:** RPC-End-to-End mit echten Auth-Usern (inkl. negativ/extrem/monoton/fremd-ID) gegen echte DB.
- **NOT TESTED:** Edge Function mit gültigem Supabase-JWT / echter KLIPY-Integration.
- **NOT TESTED:** Post-Auth-Pfade der Edge Function (invalid JSON/path/params nach erfolgreicher Auth).
- **NOT TESTED:** Browser-E2E gegen produktive Supabase-Instanz nach Migration.
- **NOT TESTED:** Rate-Limit/Missbrauchstest unter Last.

## 6) Release-/Go-Live-Hinweise

- Vor Staging/Prod: DB-Backup, SQL in Staging anwenden, RPC/RLS/Grants prüfen.
- KLIPY-Key rotieren/deaktivieren; neuen Key nur als Supabase Secret setzen.
- Edge Function deployen und mit gültigem Test-User prüfen.
- Erst danach Frontend deployen.
- `SECURITY-GO-LIVE-CHECKLIST.md` befolgen.

## 7) Entscheidung

**NOT READY FOR STAGING**

Begründung (faktenbasiert):
1. **SQL-Migration nicht ausgeführt/getestet** in einer echten DB (kein lokales Postgres/Supabase). Zusätzlich war die RPC in HEAD syntaktisch defekt; lokal gefixt, aber der Fix ist noch uncommittet und ungetestet in DB.
2. **E2E-Sicherheitsnachweise fehlen**: gültiger-JWT-Flow der Edge Function, Live-RLS/RPC-Verhalten und Post-Deploy-Integration sind nicht getestet.
3. **Integritätsrisiko bleibt offen**: authentifizierte Nutzer können monotone Stats/Balance über RPC weiterhin selbst melden (kein server-authoritativer Spin). Für ein Glücksspiel-ähnliches System ist das vor Staging mit Echtgeld-/Wettbewerbsanspruch kritisch; für rein lokales Demo-Staging nur mit klarer Kennzeichnung akzeptabel.
4. Es existieren **uncommittete lokale Änderungen** (inkl. SQL-Fix) und **2 nicht gepushte Commits**; Release-Kandidat ist noch nicht konsistent versioniert.

**Würde READY FOR STAGING werden, wenn mindestens:** SQL in isolierter/Staging-DB erfolgreich ausgeführt + RPC/RLS/Edge-Function-E2E getestet + uncommittete Fixes bewusst committed (nach Freigabe) + Restrisiko "kein Anti-Cheat" explizit akzeptiert/dokumentiert.
