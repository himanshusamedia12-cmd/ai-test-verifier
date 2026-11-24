-- Migration: Row Level Security policies

-- users: see and update only your own row
create policy "Users can view their own row"
  on public.users for select to authenticated
  using ((select auth.uid()) = id);

create policy "Users can update their own row"
  on public.users for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- projects: full access to your own projects
create policy "Users can view their own projects"
  on public.projects for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can create their own projects"
  on public.projects for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update their own projects"
  on public.projects for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users can delete their own projects"
  on public.projects for delete to authenticated
  using ((select auth.uid()) = user_id);

-- requirements, test_cases, bug_reports, fix_suggestions:
-- the same four policies, created in a loop
do $$
declare
  t text;
begin
  foreach t in array array['requirements', 'test_cases', 'bug_reports', 'fix_suggestions']
  loop
    execute format(
      $f$create policy "Users can view their own rows" on public.%I
         for select to authenticated
         using ((select auth.uid()) = user_id)$f$, t);

    execute format(
      $f$create policy "Users can insert rows in their own projects" on public.%I
         for insert to authenticated
         with check (
           (select auth.uid()) = user_id
           and exists (
             select 1 from public.projects p
             where p.id = project_id and p.user_id = (select auth.uid())
           )
         )$f$, t);

    execute format(
      $f$create policy "Users can update rows in their own projects" on public.%I
         for update to authenticated
         using ((select auth.uid()) = user_id)
         with check (
           (select auth.uid()) = user_id
           and exists (
             select 1 from public.projects p
             where p.id = project_id and p.user_id = (select auth.uid())
           )
         )$f$, t);

    execute format(
      $f$create policy "Users can delete their own rows" on public.%I
         for delete to authenticated
         using ((select auth.uid()) = user_id)$f$, t);
  end loop;
end
$$;

-- test_runs: no update policy, so only the worker can write results
create policy "Users can view their own test runs"
  on public.test_runs for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can queue test runs in their own projects"
  on public.test_runs for insert to authenticated
  with check (
    (select auth.uid()) = user_id
    and status = 'queued'
    and exists (
      select 1 from public.projects p
      where p.id = project_id and p.user_id = (select auth.uid())
    )
  );

create policy "Users can delete their own test runs"
  on public.test_runs for delete to authenticated
  using ((select auth.uid()) = user_id);