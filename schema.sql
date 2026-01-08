-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Users table (extends Supabase auth.users if needed, or standalone)
create table public.users (
  id uuid references auth.users not null primary key,
  email text,
  preferences jsonb default '{}'::jsonb,
  onboarding_date timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Goals table
create type goal_type as enum ('SMOKE_FREE', 'EAT_WELL', 'MOVE_MORE');

create table public.goals (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  type goal_type not null,
  target_values jsonb, -- e.g. { "cigs_per_day": 0, "minutes": 30 }
  start_date date not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Resources table
create type resource_type as enum ('PODCAST', 'ARTICLE');
create type resource_category as enum ('SMOKE', 'EAT', 'MOVE');

create table public.resources (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  type resource_type not null,
  category resource_category not null,
  url text not null,
  image_url text,
  duration_minutes int, -- relevant for podcasts/reads
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Daily Logs table
create table public.daily_logs (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  date date not null,
  did_smoke boolean,
  mood_score int check (mood_score >= 1 and mood_score <= 10),
  activity_minutes int,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(user_id, date)
);

-- RLS Policies (Basic setup)
alter table public.users enable row level security;
alter table public.goals enable row level security;
alter table public.resources enable row level security;
alter table public.daily_logs enable row level security;

create policy "Users can view their own data" on public.users for select using (auth.uid() = id);
create policy "Users can view their own goals" on public.goals for select using (auth.uid() = user_id);
create policy "Users can insert their own goals" on public.goals for insert with check (auth.uid() = user_id);
create policy "Everyone can view resources" on public.resources for select using (true);
create policy "Users can view their own logs" on public.daily_logs for select using (auth.uid() = user_id);
create policy "Users can insert their own logs" on public.daily_logs for insert with check (auth.uid() = user_id);
