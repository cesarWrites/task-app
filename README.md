# To-Do App
Live URL: https://task-app-red-ten.vercel.app
<p>Test account: </p>
<p> Email: cesarwrites24@gmail.com</p>  <p>Password: secret8 </p>

## What was built
## Features
<ul>
<li>auth</li>
<li>lists</li>
<li>items</li>
<li>open counts</li>
<li>per-user data isolation</li>
</ul>

## Stack and hosting
React + Vite, Supabase (Auth + Postgres with row-level security), hosted on Vercel.

## Security
Passwords hashed by Supabase Auth (bcrypt); secrets via env vars; RLS policies
restrict every row to its owner; HTTPS everywhere.

## Run locally
1. git clone ... && cd task-app && npm install
2. Create a free Supabase project; run supabase/schema.sql in the SQL editor
3. cp .env.example .env.local and fill in URL + anon key
4. npm run dev

## Known issues
Does not have the reset password feature