-- Migration: create the seven core tables for AI Test Case and Bug Verifier

-- Keeps updated_at current whenever a row changes
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 1. users: mirrors Supabase login accounts
create table public.users (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  full_name text,
  created_at timestamptz not null default now()
);

-- Creates the users row automatically when someone signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.users (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data ->> 'full_name');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 2. projects
create table public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  name text not null,
  description text,
  target_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. requirements
create table public.requirements (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  user_id uuid not null references public.users (id) on delete cascade,
  title text not null,
  source_text text not null,
  summary jsonb,
  status text not null default 'draft'
    check (status in ('draft', 'analyzed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. test_cases
create table public.test_cases (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  requirement_id uuid references public.requirements (id) on delete set null,
  user_id uuid not null references public.users (id) on delete cascade,
  case_code text not null,
  scenario text not null,
  test_type text not null
    check (test_type in ('positive', 'negative', 'boundary', 'error')),
  priority text not null default 'medium'
    check (priority in ('high', 'medium', 'low')),
  steps text,
  input_data text,
  expected_result text not null,
  status text not null default 'not_run'
    check (status in ('not_run', 'passed', 'failed', 'could_not_run')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (project_id, case_code)
);

-- 5. test_runs: also works as the job queue for the worker
create table public.test_runs (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  user_id uuid not null references public.users (id) on delete cascade,
  run_type text not null default 'playwright'
    check (run_type in ('playwright', 'vitest', 'eslint')),
  target_url text,
  status text not null default 'queued'
    check (status in ('queued', 'running', 'passed', 'failed', 'could_not_run')),
  passed_count integer not null default 0,
  failed_count integer not null default 0,
  could_not_run_count integer not null default 0,
  results jsonb,
  logs text,
  error_details text,
  screenshot_paths text[] not null default '{}',
  queued_at timestamptz not null default now(),
  started_at timestamptz,
  finished_at timestamptz
);

-- 6. bug_reports
create table public.bug_reports (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  user_id uuid not null references public.users (id) on delete cascade,
  title text not null,
  description text,
  reproduction_steps text,
  status text not null default 'open'
    check (status in ('open', 'closed')),
  before_run_id uuid references public.test_runs (id) on delete set null,
  after_run_id uuid references public.test_runs (id) on delete set null,
  verification_outcome text
    check (verification_outcome in
      ('appears_fixed', 'remains_reproducible', 'could_not_be_verified')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 7. fix_suggestions
create table public.fix_suggestions (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  user_id uuid not null references public.users (id) on delete cascade,
  bug_report_id uuid references public.bug_reports (id) on delete set null,
  original_code text not null,
  proposed_code text not null,
  explanation text,
  status text not null default 'pending'
    check (status in ('pending', 'copied', 'dismissed')),
  created_at timestamptz not null default now()
);

-- Indexes on foreign keys and on the worker's queue lookup
create index projects_user_id_idx on public.projects (user_id);
create index requirements_project_id_idx on public.requirements (project_id);
create index requirements_user_id_idx on public.requirements (user_id);
create index test_cases_project_id_idx on public.test_cases (project_id);
create index test_cases_requirement_id_idx on public.test_cases (requirement_id);
create index test_cases_user_id_idx on public.test_cases (user_id);
create index test_runs_project_id_idx on public.test_runs (project_id);
create index test_runs_user_id_idx on public.test_runs (user_id);
create index test_runs_status_idx on public.test_runs (status);
create index bug_reports_project_id_idx on public.bug_reports (project_id);
create index bug_reports_user_id_idx on public.bug_reports (user_id);
create index fix_suggestions_project_id_idx on public.fix_suggestions (project_id);
create index fix_suggestions_user_id_idx on public.fix_suggestions (user_id);
create index fix_suggestions_bug_report_id_idx on public.fix_suggestions (bug_report_id);

-- updated_at triggers
create trigger set_projects_updated_at before update on public.projects
  for each row execute function public.set_updated_at();
create trigger set_requirements_updated_at before update on public.requirements
  for each row execute function public.set_updated_at();
create trigger set_test_cases_updated_at before update on public.test_cases
  for each row execute function public.set_updated_at();
create trigger set_bug_reports_updated_at before update on public.bug_reports
  for each row execute function public.set_updated_at();

-- Row Level Security: on now, so nothing is readable until policies exist
alter table public.users enable row level security;
alter table public.projects enable row level security;
alter table public.requirements enable row level security;
alter table public.test_cases enable row level security;
alter table public.test_runs enable row level security;
alter table public.bug_reports enable row level security;
alter table public.fix_suggestions enable row level security;
