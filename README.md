# Golden Spin (Casino Schule)

A browser-based play-money slot project (**no real money, no gambling payouts**) with a modern UI, accounts, chat, and leaderboard.

**Live:** https://gamble.silasnet.win

## Overview

Golden Spin is a static frontend app backed by Supabase for authentication, profile data, social features, and persistence.

## Features

- **Slot gameplay:** 5 reels, 10 paylines, free spins, big-win effects, turbo/auto mode, quick stop, sound/animations
- **Accounts (Supabase):** registration/login, profile sync, persistent game state
- **Profiles:** avatar/banner, bio, name effects, public profile page (`/@username`), copyable profile/user IDs
- **Social:** global chat, DMs, friendships, reactions, GIFs, voice messages
- **Leaderboard:** global and friends views
- **Admin panel:** available for accounts with `is_admin = true` in the database (press `F1` in-game)
- **Mobile support:** responsive layout, mobile menu, full-screen chat

## Tech Stack

- **Frontend:** HTML, CSS, Vanilla JavaScript
- **Backend services:** Supabase (Auth, Database, Storage, Realtime)
- **Hosting:** Static hosting (e.g. GitHub Pages / custom domain)

## Project Structure

```text
.
├── index.html                 # Main app entry
├── Golden Spin.html           # Compatibility copy of index.html
├── style.css                  # Styles
├── script.js                  # App logic
├── supabase-setup.sql         # Supabase schema, RLS, storage, realtime, migrations
├── 404.html                   # Redirect for /@username on static hosts
├── Chat/index.html            # Redirect to #chat
├── assets/                    # SVG assets
├── CNAME                      # Custom domain (GitHub Pages)
└── .env.example               # Example local env values
```

## Local Development

Run a local static server (do not open via double-click), so routing/modules work correctly:

```bash
python -m http.server 8080
```

Then open: `http://localhost:8080/`

## Supabase Setup

1. Create a Supabase project
2. Run the SQL from `supabase-setup.sql` in the Supabase SQL Editor
3. Check/set `SUPABASE_URL` and `SUPABASE_ANON_KEY` in `script.js`
4. Configure Supabase Auth URLs (Site URL + Redirect URLs), for example:
   - `http://localhost:8080`
   - `https://gamble.silasnet.win`

> The anon key is intended for frontend use, but only safe when RLS policies are configured correctly.

### Updating an existing database

Re-run the current contents of `supabase-setup.sql` in the SQL Editor. The migrations are written to be idempotent.

## Admin Access

Admin access is role-based in the database (not frontend-only):

```sql
update public.profiles
set is_admin = true
where username = 'YOUR_USERNAME';
```

Then sign in with that account and press **F1** in-game.

## Deployment (GitHub Pages)

- Push the repository to GitHub
- Enable GitHub Pages: `Settings → Pages → Deploy from branch → main / (root)`
- Verify `CNAME` for the custom domain
- Configure DNS at your domain provider
- Add the production domain to Supabase Auth redirect URLs

## Security Notes

- **Play money only.** No real gambling, no real-money payouts.
- Frontend validation is not sufficient for critical security guarantees. Use RLS/RPC/Edge Functions for sensitive operations.
- Never expose a `service_role` key in frontend code.

## License

No license file is currently included in this repository. Add a license before public distribution.
