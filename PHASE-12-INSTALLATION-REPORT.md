# PHASE 12 – INSTALLATION & LOCAL SUPABASE START REPORT

Projekt: `C:\Users\silas\Documents\dev\Webseiten\Casino_Schule`  
Datum: 2026-12-04  
Status: **STOPP – Isolation nicht eindeutig nachweisbar (Ports auf 0.0.0.0 gebunden). Lokaler Stack wurde gestoppt.**

## Grenzen / Sicherheit

- Kein Production-Zugriff, kein `supabase login`, kein `supabase link`, kein `db push`, kein `functions deploy`.
- Keine produktive Migration ausgeführt.
- Keine produktiven Secrets gelesen/kopiert/verwendet (`.env`/`.env.local` nicht gelesen).
- Kein Push, kein Deploy.
- Lokale Testzugangsdaten wurden von der Supabase CLI lokal ausgegeben; **nicht in diesem Bericht wiedergegeben**.

## Schritt 1 – Docker Desktop

### Voraussetzungen (geprüft)
- WSL2: vorhanden/OK (`wsl --version` zeigte WSL 3.0.5.0, Kernel 6.18.58.1-1; `wsl --status` Standardversion 2, Ubuntu vorhanden).
- Virtualisierung/Hypervisor: `HypervisorPresent=True` (CIM-Virtualisierungsflags waren irreführend/negativ, aber WSL2/Hypervisor aktiv).
- Node.js: `v26.13.1` (npm `11.16.0`).

### Installation
- Quelle: offizielle Docker-URL `https://desktop.docker.com/win/main/amd64/Docker%20Desktop%20Installer.exe` (nur Download von docker.com).
- Installer gespeichert temporär, dann per-user/WSL2-Backend installiert: `DockerDesktopInstaller.exe install --accept-license --backend=wsl-2`.
- Exit-Code: `0`.
- Docker Desktop gestartet.

### Prüfung
- `docker version`: erfolgreich (Client/Server Docker Engine 29.10.1, Docker Desktop 4.101.0).
- `docker info`: nicht separat als Vollausgabe dokumentiert; Engine antwortete über `docker version`/Containerbetrieb.

## Schritt 2 – Supabase CLI

- Node.js geprüft: `v26.13.1`.
- Installiert als lokale Dev-Abhängigkeit: `npm install --save-dev supabase` (keine globale Installation).
- CLI-Version: `npx supabase --version` → `3.5.0`.

## Schritt 3 – Lokales Supabase initialisieren

### Vorher
- Git-Status gesichert (uncommittete Hardening-Änderungen + untracked Audit-Dateien vorhanden).
- Bestehender `supabase/functions/klipy-gifs/index.ts`-Code vor Init in Temp-Backup gesichert.
- Keine `.env`/Secret-Dateien gelesen oder kopiert.

### Init
- `npx supabase init` ausgeführt (ohne `--force`).
- Ergebnis: `Finished supabase init.`
- Erzeugt: `supabase/config.jsonc`, `supabase/.gitignore`.
- Bestehende Edge Function **erhalten** (`supabase/functions/klipy-gifs/index.ts` unverändert vorhanden).
- Config geprüft: kein gehostetes Projekt verlinkt, kein `supabase login/link`, `project_id` ist lokaler Name (`Casino_Schule`).

### Nicht ausgeführt (wie gefordert)
- Kein `supabase login`
- Kein `supabase link`
- Kein `supabase db push`
- Kein `supabase functions deploy`

## Schritt 4 – Isoliertes Netzwerk

- Eigenes Docker-Netzwerk erstellt: `casino_schule_staging_net` (bridge, lokal, `internal=false`).
- Netzwerk wurde bei `supabase start` per `--network-id casino_schule_staging_net` verwendet (CLI unterstützt das).
- Kein Cloudflare-Tunnel, keine Router-Portfreigabe durch mich.
- **Aber:** Docker-Port-Bindings der Supabase-Dienste waren auf `0.0.0.0`/`[::]` veröffentlicht (siehe unten) → Isolation **nicht eindeutig nachweisbar**.

## Schritt 5 – Supabase starten

- Befehl: `npx supabase start --network-id casino_schule_staging_net` (mit Docker im PATH).
- Stack startete und zog lokale Images.
- Lokale Endpoints wurden von CLI ausgegeben (127.0.0.1-Adressen). Zugangsdaten **nicht** im Bericht.

### Beobachteter Containerstatus (Auszug)

| Container | Status | Ports (beobachtet) |
|---|---|---|
| supabase_db_Casino_Schule | Up (healthy) | `0.0.0.0:54322->5432/tcp`, `[::]:54322->5432/tcp` |
| supabase_kong_Casino_Schule | Up (healthy) | `0.0.0.0:54321->8000/tcp`, `[::]:54321->8000/tcp` |
| supabase_studio_Casino_Schule | Up (healthy) | `0.0.0.0:54323->3000/tcp`, `[::]:54323->3000/tcp` |
| supabase_inbucket_Casino_Schule | Up (healthy) | `0.0.0.0:54324->8025/tcp`, `[::]:54324->8025/tcp` |
| supabase_analytics_Casino_Schule | Up (healthy) | `0.0.0.0:54327->4000/tcp`, `[::]:54327->4000/tcp` |
| supabase_auth/rest/realtime/storage/pg_meta/edge_runtime | Up/healthy | interne Ports |
| supabase_vector_Casino_Schule | Restarting | — |

### Kritischer Befund
- Mehrere Dienste waren auf **allen Interfaces** (`0.0.0.0` und IPv6 `[::]`) gebunden, nicht ausschließlich auf `127.0.0.1`.
- Damit ist die geforderte Isolation („ausschließlich an 127.0.0.1 binden / keine öffentliche Erreichbarkeit“) **nicht eindeutig nachweisbar**.
- Konsequenz: **Stack wurde gestoppt** (`npx supabase stop`).

## Schritt 6 – Sicherheitsprüfung

| Prüfung | Ergebnis |
|---|---|
| Keine Verbindung zu Production | OK (kein login/link/push/deploy; lokale CLI) |
| Keine produktiven Secrets verwendet | OK (keine `.env` gelesen/kopiert) |
| Keine produktiven Daten geladen | OK |
| Docker-Dienste nicht öffentlich erreichbar | **NICHT NACHWEISBAR** (0.0.0.0-Bindings beobachtet) → Stack gestoppt |
| Bestehende Projektdateien erhalten | OK (Edge Function erhalten) |
| Git-Änderungen nachvollziehbar | OK (siehe unten) |

## Schritt 7 – Git-Änderungen (durch Phase 12 / Umgebung)

- `M .gitignore` (node_modules/supabase temp ignores hinzugefügt)
- `M supabase-setup.sql` (vorherige lokale Audit-Korrektur; Phase 12 hat sie nicht beabsichtigt geändert)
- `M supabase/functions/klipy-gifs/index.ts` (vorherige lokale Audit-Korrektur)
- `?? package.json`, `?? package-lock.json` (lokale Supabase-CLI Dev-Dependency)
- `?? supabase/config.jsonc`, `?? supabase/.gitignore` (Supabase init)
- `??` bestehende untracked Audit-Reports aus vorherigen Phasen

**Hinweis:** `node_modules/` wurde lokal erstellt, ist aber durch `.gitignore` ignoriert.

## Fehlgeschlagene / blockierte Punkte

1. **Isolation nicht erfüllt:** Supabase veröffentlichte Ports auf `0.0.0.0`/`[::]` statt nur `127.0.0.1`.
2. `supabase_vector_Casino_Schule` war im Restart-Loop (Nebenbefund).
3. `docker info` nicht separat protokolliert (Engine war jedoch funktionsfähig).
4. Produktive SQL-Migration bewusst **nicht** ausgeführt.

## Nächste erforderliche Schritte (vor weiterem Test)

1. Bindung auf `127.0.0.1` erzwingen (Supabase-Config/CLI-Option prüfen oder lokale Firewall-Regel nur mit deiner Freigabe; keine Systemänderung ohne Freigabe).
2. Danach `supabase start` erneut, Ports prüfen (`127.0.0.1` only), dann erst SQL-Migration lokal testen.
3. Entscheiden, ob `package.json`/`package-lock.json`/`supabase/config.jsonc` im Repo bleiben sollen (nach Review).

## STOPP

Wegen nicht eindeutig nachweisbarer Netzwerk-Isolation (0.0.0.0-Bindings) wurde der lokale Supabase-Stack gestoppt. Keine Migration, kein Deploy, kein Push.
