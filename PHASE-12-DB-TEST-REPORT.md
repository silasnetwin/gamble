# PHASE 12 – LOCAL DB TEST REPORT

Datum: 2026-12-04  
Umgebung: lokale isolierte Supabase-DB (Docker, `supabase_db_Casino_Schule`, localhost). **Keine Prod-DB, keine Prod-Secrets, keine echten Nutzerdaten.**  
Stack nach Tests gestoppt.

## Ausgeführte Migration

- `supabase-setup.sql` wurde in die lokale isolierte DB eingespielt (`psql -v ON_ERROR_STOP=1 -f ...`).
- Dabei gefundene echte SQL-Syntaxfehler wurden lokal behoben:
  - `DO`-Block (public_uid/not-null) war ungültig (`do begin` / `end ;`) → korrigiert auf `DO $$ ... END $$;`.
  - `sync_my_game_stats` hatte ungültiges `as`/`end; ;` (PowerShell-Interpolation hatte `$` entfernt) → korrigiert auf `AS $$ ... END; $$;`.
- Zusätzliches Hardening: `EXECUTE` für `anon` explizit entzogen (`revoke ... from anon`), nur `authenticated` (+postgres/service_role) behält EXECUTE.

## Testergebnisse (lokale DB)

| Test | Erwartet | Tatsächlich | Ergebnis |
|---|---|---|---|
| Tabellen vorhanden (`profiles/messages/saved_wins/friendships`) | vorhanden | vorhanden | PASS |
| RLS aktiv (`profiles/messages/saved_wins/friendships/dm_messages`) | true | true | PASS |
| Update-Policies mit `WITH CHECK` (profiles/messages/dm_messages/friendships) | vorhanden | vorhanden | PASS |
| `profiles`-UPDATE-Spalten für `authenticated` | nur sichere Spalten | UPDATE nur auf username/display_name/bio/avatar_url/banner_url/name_effect/is_public/show_balance/show_stats/updated_at; keine balance/xp/is_admin/... | PASS |
| `sync_my_game_stats` vorhanden | vorhanden | vorhanden | PASS |
| `sync_my_game_stats` SECURITY DEFINER | true | true | PASS |
| EXECUTE-Rechte | nicht anon/public, nur authenticated | anon entfernt; authenticated EXECUTE | PASS |
| RPC ohne Auth (`jwt.claims` leer) | Fehler | `not_authenticated` | PASS |
| RPC gültiger eigener Update | Erfolg, Werte aktualisiert | `OK`, Werte aktualisiert | PASS |
| RPC negativer Wert (`xp=-1`) | Fehler | `invalid_xp` | PASS |
| RPC extremer Wert (`balance` > Limit) | Fehler | `invalid_balance` | PASS |
| RPC monotone Abnahme (`xp` sinkt) | Fehler | `xp_cannot_decrease` | PASS |
| Direkter UPDATE geschützte Spalte (`balance`) als authenticated | abgelehnt | `permission denied for table profiles` | PASS |
| Admin-Self-Escalation (`is_admin=true`) als authenticated | abgelehnt | `permission denied for table profiles` (Column-Grant; Trigger zusätzlich vorhanden) | PASS |
| Anon EXECUTE RPC | abgelehnt | `permission denied for function sync_my_game_stats` | PASS |
| Erlaubter Profil-Update (`username/bio`) als authenticated | erlaubt | UPDATE 1 | PASS |

## Nicht getestet / Grenzen

- Kein Test gegen echte Prod-/Staging-Supabase.
- Kein gültiger End-to-End JWT-Test über Supabase Auth API (nur DB-seitige JWT-Claim-Simulation).
- Edge-Function-E2E mit gültigem lokalem Supabase-User/JWT nicht ausgeführt.
- Netzwerk-Isolation des lokalen Stacks bleibt eingeschränkt nachweisbar (Docker publiziert Ports auf `::` zusätzlich zu 127.0.0.1; Stack nach Tests gestoppt).
- Kein Deploy/Push-der-DB nach Prod.

## Fazit

Die SQL-Migration ist **im isolierten lokalen Supabase-DB-Test** erfolgreich gelaufen; die gefundenen Syntax-/Privilege-Probleme wurden lokal behoben. Verbleibendes Risiko vor Staging: E2E über echte Supabase-Auth/Edge-Function und das Architektur-Risiko (kein server-authoritativer Anti-Cheat).