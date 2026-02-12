
# SecureRBAC Hub Setup Guide

This app provides a complete Role-Based Access Control (RBAC) system using React and Supabase.

## 1. Supabase Setup

### Step 1: Create a Project
1. Go to [Supabase](https://supabase.com) and create a new project.
2. Note your `Project URL` and `Anon Key` from **Project Settings > API**.

### Step 2: Database Tables
Run the following SQL in the Supabase **SQL Editor**:

```sql
-- 1. Create a table for public profiles
create table profiles (
  id uuid references auth.users on delete cascade not null primary key,
  full_name text,
  role text check (role in ('admin', 'editor', 'user')) default 'user',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Set up Row Level Security (RLS)
alter table profiles enable row level security;

-- 3. Create policies
create policy "Public profiles are viewable by everyone." on profiles
  for select using (true);

create policy "Users can insert their own profile." on profiles
  for insert with check (auth.uid() = id);

create policy "Users can update own profile." on profiles
  for update using (auth.uid() = id);

-- 4. Automatically create profile on signup (Trigger)
create function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, role)
  values (new.id, new.raw_user_meta_data->>'full_name', 'user');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
```

### Step 3: Auth Settings
1. Go to **Authentication > Providers**.
2. Enable **GitHub** (requires Client ID and Secret from GitHub Developer Settings).
3. Ensure **Email** is enabled.
4. Set up **Redirect URLs** in Authentication Settings to include your Vercel URL (e.g., `https://your-app.vercel.app`).

## 2. GitHub Configuration

To enable GitHub Login:
1. Go to [GitHub Developer Settings](https://github.com/settings/developers).
2. Create a "New OAuth App".
3. **Homepage URL**: Your app's Vercel URL.
4. **Callback URL**: `https://[PROJECT_REF].supabase.co/auth/v1/callback`

## 3. Vercel Deployment

1. Connect your GitHub repository to Vercel.
2. Add the following **Environment Variables**:
   - `SUPABASE_URL`: Your Supabase Project URL.
   - `SUPABASE_ANON_KEY`: Your Supabase Anon Key.
3. Deploy!

## 4. Local Development

Ensure your environment variables are available locally. If using Vite, they should be prefixed with `VITE_` or handled by your bundler. This specific implementation uses `process.env` which is common in Vercel/Next/CRA environments.
