# To-Do App
Live URL: https://task-app-red-ten.vercel.app

## Test Account

The following account is provided for evaluation purposes.

Email: cesarwrites24@gmail.com

Password: secret8

The account contains sample task lists with both completed and outstanding tasks.

## Demo Video

A short walkthrough demonstrating the application's main functionality.

Video: https://drive.google.com/drive/folders/17q44v7aS5bYuR2WedF0JVu_1lTUp0c9G?usp=sharing

## What was built
## Users can 
Create an account and log in securely.

Create, rename and manage task lists.

Add, edit and delete tasks within lists.

Mark tasks as completed or reopen them.

View the number of outstanding tasks in each list

## Stack and hosting
React + Vite, Supabase (Auth + Postgres with row-level security), hosted on Vercel.

## Security
Passwords hashed by Supabase Auth (bcrypt); secrets via env vars; RLS policies
restrict every row to its owner; HTTPS everywhere.

## Run locally
1. git clone https://github.com/cesarWrites/task-app.git && cd task-app && npm install
2. Create a free Supabase project; run supabase/schema.sql in the SQL editor
3. cp .env.example .env.local and fill in URL + anon key
4. npm run dev

## Known issues
Does not have the reset password feature