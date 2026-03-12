# Task Manager Setup Instructions

Follow these steps to configure your Supabase database and connect it to your application.

## 1. Setup Supabase Database

1. Create a new project on [Supabase.com](https://supabase.com/).
2. Navigate to the **SQL Editor** in your Supabase dashboard.
3. Open the `supabase-schema.sql` file provided in this repository.
4. Copy the entire contents of the SQL file and paste it into the Supabase SQL Editor.
5. Click **Run** to execute the query. This will:
   - Create custom Enum types (`task_status`, `task_priority`)
   - Create the `tasks` table
   - Enable Row Level Security (RLS)
   - Add RLS policies to restrict task access to their owners
   - Create performance indexes

## 2. Configure Environment Variables

1. In your project root, rename `.env.local.example` to `.env.local`.
   *(If you are on Windows, you can copy it via Explorer or `cp .env.local.example .env.local`)*
2. In your Supabase dashboard, go to **Project Settings** -> **API**.
3. Copy the **Project URL** and paste it as `NEXT_PUBLIC_SUPABASE_URL` in `.env.local`.
4. Copy the **anon public API key** and paste it as `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local`.

## 3. Start the Development Server

If not already running:

```bash
npm install
npm run dev
```

Your app will be running at [http://localhost:3000](http://localhost:3000). You can now sign up, log in, and start managing tasks!
