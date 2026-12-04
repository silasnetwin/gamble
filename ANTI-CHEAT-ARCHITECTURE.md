# ANTI-CHEAT-ARCHITECTURE (Konzept, nicht implementiert)

Projekt: `Casino_Schule` (`gamble.silasnet.win`)  
Status: **Planungskonzept** – keine Implementierung, keine DB-Migration, kein Deploy.

## Ziel

Die bestehende Spielmechanik (Slots, Einsatz, Gewinnmultiplikatoren, XP/Level, Balance, Stats, Leaderboard) soll erhalten bleiben, aber die **Integrität** der Spielwerte muss vom Client entkoppelt werden. Aktuell kann ein authentifizierter Client über `sync_my_game_stats` monotone Werte selbst melden (bewusstes Restrisiko, kein echter Anti-Cheat).

## Leitprinzipien

- **Server authoritative:** Client sendet nur Intentionen (z. B. "Spin mit Einsatz X"), niemals resultierende Balance/XP/Stats als Wahrheit.
- **Minimal-invasive Migration:** bestehende UI/Spielgefühl beibehalten; Frontend ruft neue RPC/Edge-Function auf statt Werte zu synchronisieren.
- **Defense in depth:** RLS + DB-Constraints + RPC-Validierung + Transaktionen + Idempotenz.
- **Auditierbar:** jede geld-/xp-relevante Aktion erzeugt einen serverseitigen Ledger-Eintrag.

## 1) Serverseitige Spin-Berechnung

### Ablauf
1. Client ruft `rpc_place_spin(p_bet_amount, p_client_request_id)` auf (auth required).
2. Server (Postgres-Funktion, `SECURITY DEFINER`, `search_path=public`) in **einer Transaktion**:
   - lädt `profiles`-Zeile `FOR UPDATE` (Sperre gegen Race Conditions).
   - validiert Einsatz gegen erlaubte Werte (`10,20,50,100,200,500,1000` o. ä. aus Server-Konfig-Tabelle) und gegen Balance.
   - zieht Einsatz atomar ab (`balance = balance - bet`).
   - erzeugt Ergebnis serverseitig (RNG + Gewinnlogik identisch zur bestehenden Mechanik, aber in SQL/Edge-Code versioniert).
   - berechnet Gewinn, XP, Level-Delta, neue Stats.
   - schreibt Ergebnis + neuen Zustand atomar.
   - gibt nur das Ergebnis an Client zurück (`reels/symbols`, `win`, `mult`, `balance`, `xp`, `level`, `stats_delta`).
3. Client rendert nur das serverseitige Ergebnis (Animation darf bleiben, Ergebnis steht vorher fest).

### RNG
- Bevorzugt: Postgres `gen_random_bytes()` / `pgcrypto` oder kontrollierte serverseitige Zufallsquelle; alternativ Supabase Edge Function mit kryptografischem RNG.
- RNG-Seed/Ergebnis im Spin-Ledger speichern (für Audit, nicht an Client als manipulierbarer Seed).

## 2) Serverseitige Belohnungsberechnung

- Gewinn, XP, Level, Best-Win, Revenue werden **nur serverseitig** aus dem Spin-Ergebnis berechnet.
- Client darf keine `xp/balance/revenue/best_win`-Werte setzen.
- Bestehende Formeln werden in eine versionierte Server-Funktion/Config übernommen (damit Balancing nachvollziehbar bleibt).
- Bonus/Promo-Belohnungen (falls später) als eigene serverseitige Transaktion mit Typ + Ledger.

## 3) Serverseitige Balance-Verwaltung

- `profiles.balance` nur durch serverseitige RPCs/Trigger änderbar.
- Direkte `UPDATE`-Rechte auf Balance/XP/Stats für `authenticated` bleiben entzogen.
- Balance-Invarianten per Constraint/Check wo möglich:
  - `balance >= 0`
  - `xp >= 0`, `level >= 1`
  - `spins >= 0`, `invested >= 0`, `revenue >= 0`, `best_win >= 0`, `playtime_ms >= 0`
- Optional: `balance` als abgeleitetes Feld aus Ledger prüfen (später), initial als authoritative Feld mit Ledger.

## 4) Manipulationsschutz für XP und Level

- XP/Level nie vom Client akzeptieren.
- Level aus XP serverseitig ableiten (einzige Quelle: Server-Formel).
- XP nur durch serverseitige Events erhöhen (Spin, definierte Rewards).
- Monotone Guards bleiben als DB-Schutz, aber primärer Schutz ist: Client kann Werte gar nicht schreiben.

## 5) Transaktionssicherheit

- Jede Spielaktion in einer DB-Transaktion:
  - `SELECT ... FOR UPDATE` auf Profil.
  - Einsatzprüfung + Abbuchung.
  - Ergebnisberechnung.
  - Gutschrift/Stats.
  - Ledger-Insert.
  - Commit; bei Fehler kompletter Rollback.
- Keine Teilzustände (z. B. Einsatz abgezogen, Gewinn nicht gutgeschrieben).
- Bei Edge-Function-Architektur: DB-RPC für atomare Schreibschritte nutzen, nicht mehrere unabhängige Client-Updates.

## 6) Schutz gegen doppelte Requests

- `client_request_id` (UUID) pro Spin-Request, vom Client erzeugt.
- Tabelle `spin_requests`/Ledger mit Unique Constraint `(user_id, client_request_id)`.
- Bei Duplicate: gespeichertes Ergebnis zurückgeben (idempotent), keinen zweiten Spin ausführen.
- Zusätzlich serverseitige Rate-Limits:
  - z. B. min. Abstand pro User (z. B. 300–500 ms) / max. Spins pro Minute.
  - DB-basierter Cooldown (`last_spin_at`) oder Rate-Limit-Tabelle.

## 7) Serverseitige Validierung

- Auth: `auth.uid()` Pflicht; keine fremde User-ID.
- Einsatz: nur erlaubte Stufen, Integer/BigInt, > 0, <= Balance.
- Status: User darf spielen (nicht gebannt/gesperrt, falls eingeführt).
- Request-ID: UUID-Format, required.
- Payload-Größe/Typen strikt.
- Fehlercodes generisch, keine internen Details/Secrets.

## 8) Umgang mit bestehenden Nutzerdaten

- **Keine destruktiven Änderungen** ohne Backup/Bestätigung.
- Migrationsplan:
  1. Backup/Snapshot.
  2. Neue Tabellen (`spins`/`economy_ledger`, `spin_requests`) + RPCs hinzufügen (additiv).
  3. Bestehende `profiles`-Werte als Startbestand übernehmen (kein Reset).
  4. Frontend auf neue Spin-RPC umstellen.
  5. Alte `sync_my_game_stats` RPC deaktivieren/entziehen (nach Kompatibilitätsfenster).
  6. Monitoring: Abweichungen, Fehlerquoten, doppelte Request-IDs.
- Kompatibilität: Bestandsprofile behalten Balance/XP/Stats; ab Umstellung werden nur noch serverseitige Deltas angewendet.

## Vorgeschlagene DB-Objekte (künftig)

- `public.spins` / `public.economy_ledger` (append-only): `id`, `user_id`, `request_id`, `bet`, `payout`, `mult`, `symbols`, `xp_delta`, `balance_before/after`, `created_at`.
- `public.game_config`: erlaubte Einsätze, RTP/Multiplikator-Tabellen, XP-Formel-Version.
- RPC `public.place_spin(p_bet bigint, p_request_id uuid)` returns structured result.
- Optional RPC `public.get_my_game_state()`.

## Sicherheitsgrenzen / Nicht-Ziele (dieser Phase)

- Keine Implementierung in diesem Audit.
- Keine Änderung an Live-Daten.
- Keine Garantie gegen Client-seitige UI-Manipulation (nur Darstellung); maßgeblich ist Serverzustand.
- Kein Schutz vor kompromittiertem User-Account (dafür Auth-MFA/Rate-Limits/Monitoring separat).

## Empfehlung

Nächste Umsetzung als eigener, getesteter Change: zuerst additive DB/RPC + Tests in isolierter Umgebung, dann Frontend-Umstellung, dann alte Stat-Sync-Write-Pfade entfernen.
