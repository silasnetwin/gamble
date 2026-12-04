# PHASE 8 – PRE-DEPLOY VALIDATION

Projekt: `Casino_Schule`  
Datum: 2026-12-04 (lokale Prüfung)  
Scope: statische Prüfung + lokale Edge-Function-Request-Tests. **Kein Deploy, kein Push, keine produktiven DB-Zugriffe, keine echten Secrets.**

## Umgebung / Einschränkungen

| Check | Ergebnis |
|---|---|
| `psql` verfügbar | Nein |
| `docker` verfügbar | Nein |
| `supabase` CLI verfügbar | Nein |
| `deno` verfügbar | Ja (`deno check` + lokaler `deno run` möglich) |
| Isolierte PostgreSQL-Test-DB | **Nicht verfügbar** |

**Einschränkung:** SQL-Migration wurde **nicht** in einer echten Postgres/Supabase-DB ausgeführt. SQL-Ergebnisse unten sind statische Code-Reviews, keine Ausführungsbeweise.

## 1) SQL / Migration (`supabase-setup.sql`)

| Testfall | Erwartet | Tatsächlich | Status | Hinweis |
|---|---|---|---|---|
| RPC-Syntax `sync_my_game_stats` | Gültige `CREATE FUNCTION ... AS $$ ... $$;` Syntax | Vor Fix fehlte `$$` nach `AS` und es gab ein extra `;` (würde fehlschlagen). Syntax lokal korrigiert. | **FAIL → FIXED (static)** | Gefunden/gefixt in dieser Phase. |
| `SECURITY DEFINER` + `search_path` | `SECURITY DEFINER` + `set search_path = public` | Vorhanden. | PASS (static) |  |
| EXECUTE-Rechte | Kein Public/Anon-Execute, nur `authenticated` | `REVOKE ALL ... FROM public; GRANT EXECUTE ... TO authenticated;` vorhanden. | PASS (static) |  |
| Auth-Bindung | RPC wirkt nur auf `auth.uid()` | `uid := auth.uid()`; `profile_not_found`/`not_authenticated`; Update `where id = uid`. Kein User-ID-Parameter. | PASS (static) | Fremdprofil-Update über RPC nicht möglich. |
| Parameter-Validierung | Null/negativ/extrem abgelehnt | Null/negativ geprüft; obere Grenzen für alle Felder vorhanden (nach Fix). | PASS (static) |  |
| Monotone Guards | kumulative Werte dürfen nicht sinken | Guards für `xp/invested/revenue/best_win/spins/playtime_ms/level`; `balance` darf sinken. | PASS (static) | Manipulation nach oben weiterhin möglich (Designlimit). |
| Column-Privileges | Kein direkter Client-Update auf geschützte Spalten | `REVOKE UPDATE ON public.profiles FROM anon, authenticated;` + `GRANT UPDATE` nur auf sichere Profilfelder. | PASS (static) | Bricht alte direkte Stat-Updates (Frontend nutzt RPC/Fallback). |
| RLS Policies / WITH CHECK | Eigene Update-Policies mit `WITH CHECK` | `profiles/messages/dm_messages` Update-Policies mit `WITH CHECK`; `is_admin`-Self-Escalation-Trigger vorhanden. | PASS (static) |  |
| Wiederholbarkeit | Migration mehrfach ausführbar | Viele `IF NOT EXISTS`/`DROP POLICY IF EXISTS`/`CREATE OR REPLACE`; `ADD COLUMN IF NOT EXISTS`; aber z. B. `REVOKE/GRANT`/Trigger-Replace sind nicht transaktional abgesichert als Ganzes. | **PARTIAL (static)** | In echter DB testen. |
| Auswirkung auf Bestandsdaten | Keine Löschung/Reset | Kein `DELETE/TRUNCATE/DROP TABLE`; `public_uid` nur Backfill bei `NULL`. | PASS (static) |  |
| Ausführung in isolierter DB | Migration läuft durch | Nicht ausgeführt (keine lokale Postgres-DB). | **NOT TESTED** | Benötigt Supabase/Postgres-Testumgebung. |

## 2) KLIPY Edge Function (`supabase/functions/klipy-gifs/index.ts`)

Lokaler Lauf: `deno run --allow-net --allow-env` mit **Dummy-Env** (`KLIPY_API_KEY=dummy`, `SUPABASE_URL=https://example.invalid`, `SUPABASE_ANON_KEY=dummy`). Keine echten Secrets.

| Testfall | Erwartet | Tatsächlich | Status | Hinweis |
|---|---|---|---|---|
| `deno check` | Typprüfung ok | `Check supabase/functions/klipy-gifs/index.ts` erfolgreich. | PASS |  |
| OPTIONS Preflight (Origin erlaubt) | 200 + CORS-Header | `200 OK`, `Access-Control-Allow-Origin: https://gamble.silasnet.win`, Allow-Methods/Headers gesetzt. | PASS |  |
| GET / falsche Methode | 405 | `405 Method Not Allowed`, `{"error":"method_not_allowed"}`. | PASS |  |
| POST ohne JWT | 401 | `401 Unauthorized`, `{"error":"unauthorized"}`. | PASS |  |
| POST mit ungültigem JWT | 401, kein Secret-Leak | `401 Unauthorized`, `{"error":"unauthorized"}`. (Auth-Check schlägt gegen Dummy-Supabase fehl, Funktion fällt sicher auf 401.) | PASS | Kein echter Supabase-User validiert. |
| POST mit gültigem JWT | 200 + GIF-Items | Nicht testbar ohne echten Supabase-User/JWT und echte Funktion-Env. | **NOT TESTED** | Nur mit Test-Supabase-Projekt. |
| Nicht erlaubter Origin | Kein Origin-Reflektieren | Antwort-CORS fiel auf `https://gamble.silasnet.win` zurück (kein `evil.example`-Reflect). | PASS |  |
| Zu großer Request (`Content-Length: 99999`) | 413 vor Auth/Upstream | `413 Payload Too Large`, `{"error":"payload_too_large"}`. | PASS | Reihenfolge im Code korrigiert (Size-Guard vor Auth). |
| Fehlender/ungültiger JSON nach Auth | 400 | Nicht runtime-getestet (Auth blockt vorher). | **NOT TESTED** | Codepfad vorhanden (`invalid_json`). |
| Nicht erlaubter Pfad / ungültige Parameter nach Auth | 400 / sanitisiert | Nicht runtime-getestet (Auth blockt vorher). | **NOT TESTED** | Pfad-Allowlist + Param-Clamping vorhanden. |
| Fehlerantworten ohne Secrets | Keine Secrets/Interna | Antworten enthielten nur generische Fehlercodes (`unauthorized`, `method_not_allowed`, `payload_too_large`). | PASS |  |

## 3) Stat-Sync RPC / Client-Pfad

| Testfall | Erwartet | Tatsächlich | Status | Hinweis |
|---|---|---|---|---|
| Fremde User-ID überschreiben | Nicht möglich | RPC nimmt keine User-ID entgegen; verwendet `auth.uid()`. | PASS (static) |  |
| Negative Werte | Abgelehnt | Guards für alle numerischen Felder. | PASS (static) |  |
| Extrem hohe Werte | Abgelehnt | Upper Bounds für alle Felder. | PASS (static) |  |
| Manipulierte monotone Werte (hoch) | Mögliches Restrisiko | Monotonie verhindert nur Sinken, nicht Inflation. | **FAIL (Design-Risiko)** | Braucht serverseitige Spiel-Logik. |
| Fehlende Authentifizierung | Abgelehnt | `auth.uid() is null -> not_authenticated`. | PASS (static) |  |
| Direkter UPDATE auf geschützte Spalten | Abgelehnt | Column-REVOKE/GRANT auf `profiles`. | PASS (static) | Nicht in echter DB ausgeführt. |
| Frontend Fallback vor Migration | Kein App-Crash | Browser-Smoke: RPC 404 im Network, Console-Warnung, Legacy-Fallback-Pfad aktiv. | PASS (local smoke) | Nach Migration wird Fallback für geschützte Spalten scheitern (gewollt). |

## 4) Gefundene Probleme / Korrekturen

1. **SQL RPC Syntaxfehler (hoch, rollout-blocker)** – korrigiert in `supabase-setup.sql`.
2. **Fehlende Upper Bounds in RPC** – korrigiert in `supabase-setup.sql`.
3. **Edge Function Size-Guard erst nach Auth** – korrigiert (Size-Check vor Auth) in `supabase/functions/klipy-gifs/index.ts`.
4. **Edge Function ohne Rate-Limit** – nicht lokal behoben (Infra/DB nötig). Empfehlung: Supabase Rate-Limit/Quota + ggf. User-Rate-Limit.
5. **Monotone Inflation weiterhin möglich** – nicht behoben (Architektur). Empfehlung: Spin/Reward serverseitig.

## 5) Gesamtergebnis

- **PASS:** JS-Syntax, Deno-Check, Edge-Function-Auth/Method/Size/CORS-Grundschutz, statische RPC-Sicherheitslogik (Auth-Bindung, Column-Restriktion, Monotonie, Bounds).
- **FAIL (Design):** echte Anti-Cheat-Integrität (monotone Inflation möglich).
- **NOT TESTED:** echte SQL-Ausführung in Postgres/Supabase, gültiger-JWT-End-to-End-Flow der Edge Function, Post-Auth-Validierungspfade der Edge Function, Live-RLS-Verhalten.

**Keine produktiven Änderungen durchgeführt.**
