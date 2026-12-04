# STAGING ENVIRONMENT REPORT

Projekt: `Casino_Schule`  
Datum: 2026-12-04 (lokal)  
Phase: 10 – Isolated staging environment setup (Vorbereitung)  
Status: **STOPP – sichere isolierte DB-Testumgebung konnte nicht eingerichtet werden (fehlende Voraussetzungen).**

## Grenzen (eingehalten)

- Kein Produktivzugriff, keine Produktivmigration, kein Deploy, kein Push.
- Keine echten Secrets verwendet/ausgegeben.
- Keine bestehende Entwicklungsumgebung verändert, keine Software installiert.
- `.env` im Repo ist vorhanden aber **gitignored/ungetrackt**; wurde nicht gelesen/verwendet.
- Edge-Function-Tests nur mit Dummy-Env (`KLIPY_API_KEY=dummy`, `SUPABASE_URL=https://example.invalid`, `SUPABASE_ANON_KEY=dummy`).

## 1) Vorhandene Werkzeuge

| Tool | Status | Pfad / Hinweis |
|---|---|---|
| Node.js | vorhanden | `C:\Program Files\nodejs\node.exe` |
| npm | vorhanden | `C:\Program Files\nodejs\npm.ps1` |
| Deno | vorhanden | `...\DenoLand.Deno_Microsoft.Winget.Source_8wekyb3d8bbwe\deno.exe` |
| Git | vorhanden | `C:\Program Files\Git\cmd\git.exe` |
| PostgreSQL (`psql`) | **nicht vorhanden** | — |
| Docker | **nicht vorhanden** | — |
| Supabase CLI | **nicht vorhanden** | — |

## 2) Isolierungsbewertung

| Anforderung | Bewertung |
|---|---|
| Keine Verbindung zur produktiven Supabase-DB | Erfüllbar nur, wenn keine Prod-Credentials/DB-URL verwendet werden. Aktuell **keine isolierte DB verfügbar**; daher keine SQL-Ausführung. |
| Keine produktiven API-Keys | Erfüllt für durchgeführte lokale Tests (nur Dummy-Env). |
| Keine echten Nutzerdaten | Erfüllt (keine DB-Verbindung). |
| Separate Testkonten | **Nicht eingerichtet** (kein isoliertes Supabase/Auth-Testprojekt vorhanden). |
| Separate Test-Secrets | Für lokale Edge-Function-Smokes möglich (Dummy). Für echte JWT/E2E nötig: separates Supabase-Testprojekt mit Test-Secrets. |
| Keine produktiven Domains/Deployments | Erfüllt. |

## 3) SQL-Testvorbereitung (nur vorbereitet, NICHT ausgeführt)

**Nicht ausgeführt**, da keine nachweislich isolierte lokale PostgreSQL/Supabase-Testdatenbank vorhanden ist.

### Geplanter sicherer Testaufbau (wenn isolierte DB verfügbar)
- Neue leere lokale Postgres-DB oder lokales Supabase-Testprojekt (separat, keine Prod-URL/Keys).
- `supabase-setup.sql` in dieser isolierten DB ausführen.
- Danach Schema/RLS/Grants/RPC mit separaten Testrollen/Users prüfen.

### Vorbereitete SQL-Testfälle

| Bereich | Testfall | Erwartet | Status |
|---|---|---|---|
| Tabellen/Spalten | Tabellen/Spalten aus Setup existieren (`profiles`, `messages`, `banners`, `dm_*`, `presence` etc.) | Schema vollständig | NOT TESTED |
| RLS | RLS aktiv auf relevanten Tabellen | `rowsecurity=true` | NOT TESTED |
| Policies | Update-Policies besitzen `WITH CHECK` (profiles/messages/dm_messages) | Kein WITH-CHECK-Fehlschluss | NOT TESTED |
| Column Grants | `authenticated` kann nur sichere `profiles`-Spalten updaten; keine `balance/xp/is_admin` etc. | Direkter Update auf geschützte Spalten scheitert | NOT TESTED |
| RPC `sync_my_game_stats` | Existenz/Signatur/Return | RPC aufrufbar nur wie definiert | NOT TESTED |
| SECURITY DEFINER / search_path | Funktion hat `SECURITY DEFINER` und `search_path=public` | Korrekte Attribute | NOT TESTED |
| EXECUTE | `anon/public` kein EXECUTE; `authenticated` EXECUTE | Berechtigungen korrekt | NOT TESTED |
| Auth-Bindung RPC | Aufruf ohne Auth | Fehler `not_authenticated` | NOT TESTED |
| Fremd-User | RPC versucht fremdes Profil zu ändern | Unmöglich (kein user_id-Parameter, nutzt `auth.uid()`) | NOT TESTED (statisch PASS) |
| Negative Werte | negative Parameter | Fehler `invalid_*` | NOT TESTED |
| Extrem hohe Werte | > Upper Bounds | Fehler `invalid_*` | NOT TESTED |
| Monotone Guards | kumulative Werte kleiner als bestehend | Fehler `*_cannot_decrease` | NOT TESTED |
| Balance | Balance darf sinken/steigen im erlaubten Rahmen | Kein Monotonie-Fehler | NOT TESTED |
| Trigger Admin-Self-Escalation | User setzt eigenes `is_admin` | Trigger blockiert | NOT TESTED |
| Migration-Wiederholbarkeit | SQL erneut ausführen | Keine zerstörerischen Fehler / idempotent wo vorgesehen | NOT TESTED |

## 4) Edge-Function-Tests

### Lokaler Testaufbau (sicher/isoliert)
- Runtime: Deno lokal.
- Env: nur Dummy-Werte, keine echten KLIPY/Supabase-Secrets.
- Kein Deploy, kein Zugriff auf produktive Supabase.

### Ergebnisse (bereits lokal ausgeführt, Phase 8; reproduzierbar lokal mit Dummy-Env)

| Testfall | Erwartet | Tatsächlich | Ergebnis |
|---|---|---|---|
| OPTIONS (erlaubter Origin) | 200 + CORS-Header | 200, Allow-Origin `https://gamble.silasnet.win` | PASS |
| GET / falsche Methode | 405 | 405 `method_not_allowed` | PASS |
| POST ohne JWT | 401 | 401 `unauthorized` | PASS |
| POST mit ungültigem JWT | 401, kein Leak | 401 `unauthorized` | PASS |
| Disallowed Origin | kein CORS-Reflect auf bösen Origin | Fallback auf erlaubten Origin | PASS |
| Zu großer Request (`Content-Length: 99999`) | 413 | 413 `payload_too_large` | PASS |
| `node --check` / `deno check` | Syntax/Typen OK | PASS | PASS |

### Nicht testbare Edge-Function-Fälle (fehlende isolierte Test-Auth)
| Testfall | Grund | Status |
|---|---|---|
| Gültiges JWT (End-to-End) | Benötigt separates Supabase-Testprojekt + Test-User + Test-JWT | NOT TESTED |
| Ungültiges JSON nach Auth | Auth blockiert vorher ohne Test-JWT | NOT TESTED |
| Ungültige Parameter nach Auth | Auth blockiert vorher ohne Test-JWT | NOT TESTED |
| Nicht erlaubter Pfad nach Auth | Auth blockiert vorher ohne Test-JWT | NOT TESTED |
| Echte KLIPY-Upstream-Antwort | Würde echten KLIPY-Key/Upstream benötigen | NOT TESTED (nicht zulässig) |

## 5) Fehlgeschlagene / blockierende Punkte

- **BLOCKER:** Keine isolierte PostgreSQL/Supabase-Testdatenbank verfügbar (`psql`/`docker`/`supabase` fehlen).
- **BLOCKER für E2E:** Kein separates Supabase-Testprojekt/Testkonten/Test-Secrets eingerichtet.
- **Bekanntes Restrisiko (nicht Phase-10-Blocker, aber Release-relevant):** RPC verhindert DB-Direktmanipulation, aber nicht server-authoritative Spielberechnung (monotone Inflation möglich).

## 6) Nächste erforderliche Schritte (nur nach Freigabe)

1. **Freigabe entscheiden:** Soll eine lokale isolierte Testumgebung eingerichtet werden? Dafür wäre mindestens eines nötig:
   - Docker + Supabase CLI (lokaler Supabase-Stack), oder
   - lokale PostgreSQL-Installation.
   *(Keine Installation ohne ausdrückliche Zustimmung.)*
2. Alternativ: separates **Supabase Staging-Projekt** (nicht Prod) manuell anlegen; Test-User/Test-Secrets dort konfigurieren.
3. `supabase-setup.sql` nur dort ausführen (nach Backup/Snapshot im Staging-Projekt).
4. SQL-Testfälle oben ausführen (RLS, Grants, RPC, Trigger, EXECUTE).
5. Edge Function in Staging deployen/testen mit Test-JWT (kein Prod-Key/keine Prod-DB).
6. Erst nach bestandenen Staging-Tests: Go-Live-Checkliste für Prod abarbeiten.

## STOPP

Die SQL-Migration wurde **nicht** ausgeführt, weil keine nachweislich isolierte Testdatenbank vorhanden ist. Für die sichere Ausführung fehlt eine isolierte DB/Supabase-Staging-Umgebung (und ggf. die Zustimmung zur Installation von Docker/Supabase CLI/PostgreSQL).