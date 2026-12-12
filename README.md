# To-Do App
Live: https://your-app.vercel.app
Test account: judge@example.com / <password>

## What was built
Short feature list (auth, lists, items, open counts, per-user data isolation).

## Stack and hosting
React + Vite, Supabase (Auth + Postgres with row-level security), hosted on Vercel.

## Security
Passwords hashed by Supabase Auth (bcrypt); secrets via env vars; RLS policies
restrict every row to its owner; HTTPS everywhere.

## Run locally
1. git clone ... && cd todo-app && npm install
2. Create a free Supabase project; run supabase/schema.sql in the SQL editor
3. cp .env.example .env.local and fill in URL + anon key
4. npm run dev

## Known issues
List honestly (e.g. edit uses a browser prompt; no password reset).