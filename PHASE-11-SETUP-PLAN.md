# PHASE 11 – LOCAL STAGING SETUP PLAN (Windows 11)

Projekt: `Casino_Schule`  
Datum: 2026-12-04  
Modus: **Nur Planung/Prüfung. Nichts installiert, keine Container gestartet, keine Systemeinstellungen geändert, kein Prod-Zugriff.**

## 1) Voraussetzungen – Ist-Stand (geprüft)

| Voraussetzung | Ist | Bewertung |
|---|---|---|
| Windows | Windows 11 Pro 10.0.26200 (64-bit) | OK |
| RAM | 15.81 GB gesamt | Grenzwertig, aber für lokalen Supabase-Stack meist ausreichend (wenn wenig andere Last) |
| Freier Speicher (C:) | 139.25 GB frei / 930.43 GB gesamt | OK |
| Docker Desktop | Nicht gefunden (`docker` nicht im PATH, `Docker Desktop.exe` Standardpfad nicht vorhanden) | **FEHLT** |
| Docker Engine / Docker CLI | Nicht gefunden | **FEHLT** |
| Supabase CLI | Nicht gefunden | **FEHLT** |
| WSL2 | `wsl.exe` vorhanden, `wsl --status` erfolgreich | OK (Voraussetzung für Docker WSL2-Backend) |
| Node.js | vorhanden | OK |
| Deno | vorhanden | OK |
| Git | vorhanden | OK |

**Fehlende Voraussetzungen:** Docker Desktop (WSL2-Backend) + Supabase CLI. Vor Installation ist ausdrückliche Freigabe nötig.

## 2) Sicherheitskonzept (verbindlich)

Ziel: vollständig isolierte lokale Testumgebung, **kein** Production-Kontakt.

### Harte Regeln
- **Kein `supabase link`** und kein `supabase login` mit Prod-Kontext nötig/erlaubt für lokale Tests.
- **Keine** produktiven Supabase-URLs/Keys/DB-Credentials verwenden.
- **Keine** `.env`-Werte aus dem Repo in lokale Supabase-Kommandos übernehmen.
- Nur **lokale** Supabase-Standard-Endpoints (`http://127.0.0.1:54321` etc., werden von `supabase start` lokal erzeugt).
- Nur **Dummy-Secrets** für KLIPY (`KLIPY_API_KEY=dummy`) in lokalen Edge-Function-Tests.
- Nur **Testkonten** (lokal angelegte Nutzer) und **Testdaten**.
- Kein Deploy (`supabase functions deploy`), kein Push, keine Migration gegen Remote/Prod.
- Keine produktiven Domains/CORS-Origins außer lokalen Test-Origins.

### .env / Secret-Schutz
- Bestehende `.env` im Projekt **nicht lesen, nicht kopieren, nicht verwenden**.
- Für lokale Funktionstests nur explizite Dummy-Env im Terminal/isolierter Test-Env-Datei außerhalb des Git-Trackings verwenden (und nur Dummy-Werte).
- `.gitignore` enthält bereits `.env`; vor jedem Schritt `git status` prüfen, dass keine Secret-Datei staged ist.
- Niemals `SUPABASE_SERVICE_ROLE_KEY`/Prod-Anon-Key aus Prod verwenden. Lokale Supabase CLI erzeugt eigene lokale Keys.

## 3) Benötigte Installationen (nur nach Freigabe)

1. **Docker Desktop für Windows** (WSL2 backend)
   - Zweck: Container-Runtime für lokalen Supabase-Stack (Postgres, Auth, Storage, Edge Runtime etc.).
   - Windows-11/WSL2-Hinweis: Docker Desktop soll WSL2-Backend nutzen; keine Hyper-V-Umstellung ohne Freigabe.
2. **Supabase CLI (Windows)**
   - Zweck: `supabase init/start/stop/status/db reset/functions serve`.
   - Mögliche Quellen: offizielle Supabase-CLI-Release/WinGet/Scoop (genauer Installationsweg erst nach Freigabe wählen).

**Nicht installieren ohne explizite Zustimmung.**

## 4) Benötigte Projektdateien für lokale Supabase-Konfiguration (Prüfung)

Aktuell vorhanden:
- `supabase-setup.sql` (SQL-Migration/Schema/Policies/RPC)
- `supabase/functions/klipy-gifs/index.ts` (Edge Function)

Für lokalen Supabase-CLI-Betrieb typischerweise benötigt (noch **nicht** erstellt):
- `supabase/config.toml` (lokale Projektkonfiguration; muss ohne Prod-Links/Prod-Refs erstellt werden)
- optional `supabase/migrations/<timestamp>_init.sql` (Kopie/angepasste Version des SQL für reproduzierbare lokale Migrationen)
- optional lokale Test-Env-Datei nur mit **Dummy**-Werten für `supabase functions serve` (nicht committen)

**Wichtig:** Keine Konfiguration mit produktiven Zugangsdaten erstellen. Kein `project_id`/Ref auf Prod verlinken.

## 5) Konkreter Installations-/Setup-Plan (nach Freigabe)

### Phase A – Freigabe & Vorbereitung
1. Freigabe für Docker Desktop + Supabase CLI Installation einholen.
2. Vorab prüfen: keine laufenden produktiven DB-Operationen; Repo-Status notieren.

### Phase B – Docker Desktop (nach Freigabe)
1. Docker Desktop installieren (offizieller Installer).
2. WSL2-Backend verwenden (Windows 11 Standardpfad).
3. Docker Desktop starten, `docker version` / `docker run hello-world` lokal prüfen.
4. **Keine** Prod-Credentials konfigurieren.

### Phase C – Supabase CLI (nach Freigabe)
1. Supabase CLI installieren.
2. `supabase --version` prüfen.
3. Kein `supabase login` / kein `supabase link` erforderlich.

### Phase D – Lokales Projekt initialisieren (isoliert)
1. Im Projektordner `supabase init` (erstellt lokale `supabase/config.toml`).
2. Prüfen, dass config **keine** Prod-Ref enthält.
3. `supabase start` (zieht/startet lokale Container; erster Lauf lädt Images).
4. Lokale URLs/Keys nur als lokale Testwerte behandeln; nicht committen.

### Phase E – SQL-Migration lokal testen
1. SQL in isolierter lokaler DB anwenden (z. B. über lokalen SQL-Editor/`psql` der lokalen Supabase-DB oder Migration-Datei + `supabase db reset`).
2. Testfälle ausführen: RLS, WITH CHECK, Column Grants, RPC `sync_my_game_stats`, SECURITY DEFINER/search_path, EXECUTE, Admin-Self-Escalation-Trigger.
3. Nur Testkonten/Testdaten.

### Phase F – Edge Function lokal testen
1. `supabase functions serve klipy-gifs` lokal mit Dummy-Env (`KLIPY_API_KEY=dummy`, lokale Supabase URL/Anon Key vom lokalen Stack).
2. Tests: OPTIONS, fehlendes JWT, ungültiges JWT, gültiges JWT (lokaler Testuser), ungültige Parameter/JSON, nicht erlaubte Pfade/Origins, Größenlimit, Fehlerbehandlung.
3. Keine echten KLIPY-Calls nötig für Auth/Validation-Tests; für Upstream-Erfolgstest nur Mock/Stub oder explizit getrennt.

## 6) Mögliche Probleme / Risiken

- **Docker/WSL2:** WSL2-Backend/Virtualisierung evtl. nicht vollständig aktiv; Lösung kann BIOS/Windows-Feature-Änderung erfordern (nur mit Freigabe).
- **RAM (15.81 GB):** lokaler Supabase-Stack kann knapp werden bei paralleler Last; ggf. andere Apps schließen.
- **Erst-Download:** Docker-Images für Supabase sind groß; Zeit/Netzwerk nötig.
- **Ports belegt:** lokale Standardports (54321/54322/54323 etc.) könnten belegt sein.
- **Windows Pfad/CRLF:** bereits bekannte LF/CRLF-Hinweise; keine funktionale Auswirkung, aber auf Diffs achten.
- **SQL-Migration:** aktuell im Repo gefundener Syntaxfehler wurde lokal im Working Tree korrigiert, aber Fix ist uncommittet und noch nicht in isolierter DB ausgeführt.
- **Secret-Leak-Risiko:** wenn versehentlich `.env` oder Prod-Keys verwendet werden. Mitigation: keine `.env` lesen, kein link/deploy, nur Dummy/Local.

## 7) Geschätzter Speicherbedarf

| Komponente | Grobe Schätzung |
|---|---:|
| Docker Desktop + WSL2-Distro/Engine | ~2–6 GB |
| Supabase lokale Docker Images (erster Pull) | ~6–12 GB |
| Container-Volumes/DB-Daten (lokal, klein) | ~1–5 GB |
| Puffer / temporär | ~2–4 GB |
| **Gesamt grob** | **~11–27 GB** |

Verfügbar auf C:: **139.25 GB** (ausreichend).

## 8) Voraussetzungen-Status / STOPP

- Planung abgeschlossen.
- **Setup kann noch nicht gestartet werden**, weil Docker Desktop und Supabase CLI fehlen.
- Nächster Schritt nur nach deiner Freigabe: Installation von Docker Desktop + Supabase CLI (ich installiere nichts ohne Zustimmung).

## 9) Freigabe-Anfrage (benötigt)

Bitte bestätige explizit:
1. Darf Docker Desktop installiert werden?
2. Darf Supabase CLI installiert werden?
3. Darf danach eine **lokale** Supabase-Testumgebung gestartet werden (`supabase init/start`, nur lokal, keine Prod-Verbindung)?

Ohne diese Freigabe: **keine Installation, kein Container-Start, keine Konfigurationsänderung.**