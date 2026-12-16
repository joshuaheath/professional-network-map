-- ========== Enums ==========
create type public.app_role as enum ('admin', 'consumer');
create type public.profile_visibility as enum ('private', 'users');
create type public.app_theme as enum ('light', 'dark', 'system');
create type public.contact_source as enum ('manual', 'csv', 'demo');

-- ========== Shared trigger function ==========
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ========== Tables ==========
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text check (char_length(full_name) <= 100),
  avatar_url text,
  age integer check (age between 16 and 100),
  location text check (char_length(location) <= 100),
  languages text[] not null default '{}' check (coalesce(array_length(languages, 1), 0) <= 10),
  job_title text check (char_length(job_title) <= 100),
  company text check (char_length(company) <= 100),
  description text check (char_length(description) <= 1000),
  specialty text check (char_length(specialty) <= 100),
  industry_sector text check (char_length(industry_sector) <= 100),
  contact_email text,
  phone text,
  linkedin_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, role)
);

create table public.user_settings (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  share_network boolean not null default false,
  profile_visibility public.profile_visibility not null default 'private',
  default_depth integer not null default 1 check (default_depth between 1 and 2),
  theme public.app_theme not null default 'light',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.skill_clusters (
  id uuid primary key default gen_random_uuid(),
  name text not null unique check (char_length(name) between 1 and 100),
  color text not null check (color ~ '^#[0-9A-Fa-f]{6}$'),
  description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 100),
  cluster_id uuid references public.skill_clusters(id) on delete set null,
  is_certification boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index skills_name_lower_key on public.skills (lower(name));
create index skills_cluster_id_idx on public.skills (cluster_id);

create table public.contacts (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  first_name text not null check (char_length(first_name) between 1 and 50),
  last_name text check (char_length(last_name) <= 50),
  avatar_url text,
  age integer check (age between 16 and 100),
  location text check (char_length(location) <= 100),
  languages text[] not null default '{}' check (coalesce(array_length(languages, 1), 0) <= 10),
  job_title text check (char_length(job_title) <= 100),
  company text check (char_length(company) <= 100),
  description text check (char_length(description) <= 1000),
  specialty text check (char_length(specialty) <= 100),
  industry_sector text check (char_length(industry_sector) <= 100),
  primary_cluster_id uuid references public.skill_clusters(id) on delete set null,
  email text,
  phone text,
  linkedin_url text,
  connected_on date,
  source public.contact_source not null default 'manual',
  linked_profile_id uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index contacts_owner_id_idx on public.contacts (owner_id, last_name, first_name);
create index contacts_owner_cluster_idx on public.contacts (owner_id, primary_cluster_id);
create index contacts_primary_cluster_id_idx on public.contacts (primary_cluster_id);
create index contacts_linked_profile_id_idx on public.contacts (linked_profile_id);
create unique index contacts_owner_email_key on public.contacts (owner_id, lower(email)) where email is not null;

create table public.contact_skills (
  id uuid primary key default gen_random_uuid(),
  contact_id uuid not null references public.contacts(id) on delete cascade,
  skill_id uuid not null references public.skills(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (contact_id, skill_id)
);
create index contact_skills_skill_id_idx on public.contact_skills (skill_id);

create table public.profile_skills (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  skill_id uuid not null references public.skills(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (profile_id, skill_id)
);
create index profile_skills_skill_id_idx on public.profile_skills (skill_id);

create table public.contact_links (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  contact_a_id uuid not null references public.contacts(id) on delete cascade,
  contact_b_id uuid not null references public.contacts(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (contact_a_id <> contact_b_id)
);
create unique index contact_links_pair_key on public.contact_links (least(contact_a_id, contact_b_id), greatest(contact_a_id, contact_b_id));
create index contact_links_owner_id_idx on public.contact_links (owner_id);
create index contact_links_contact_a_id_idx on public.contact_links (contact_a_id);
create index contact_links_contact_b_id_idx on public.contact_links (contact_b_id);

create table public.teams (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  name text not null check (char_length(name) between 3 and 60),
  description text check (char_length(description) <= 1000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index teams_owner_id_idx on public.teams (owner_id, created_at desc);

create table public.team_roles (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 100),
  required_skill_ids uuid[] not null default '{}',
  specialty text check (char_length(specialty) <= 100),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index team_roles_team_id_idx on public.team_roles (team_id);

create table public.team_members (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams(id) on delete cascade,
  team_role_id uuid not null references public.team_roles(id) on delete cascade,
  contact_id uuid not null references public.contacts(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (team_id, contact_id)
);
create index team_members_team_role_id_idx on public.team_members (team_role_id);
create index team_members_contact_id_idx on public.team_members (contact_id);

-- ========== Grants ==========
grant select, insert, update on public.profiles to authenticated;
grant select, insert, update, delete on public.user_roles to authenticated;
grant select, insert, update on public.user_settings to authenticated;
grant select, insert, update, delete on public.skill_clusters, public.skills, public.contacts,
  public.contact_skills, public.profile_skills, public.contact_links, public.teams,
  public.team_roles, public.team_members to authenticated;
grant all on public.profiles, public.user_roles, public.user_settings, public.skill_clusters,
  public.skills, public.contacts, public.contact_skills, public.profile_skills,
  public.contact_links, public.teams, public.team_roles, public.team_members to service_role;

-- ========== Row level security on ==========
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.user_settings enable row level security;
alter table public.skill_clusters enable row level security;
alter table public.skills enable row level security;
alter table public.contacts enable row level security;
alter table public.contact_skills enable row level security;
alter table public.profile_skills enable row level security;
alter table public.contact_links enable row level security;
alter table public.teams enable row level security;
alter table public.team_roles enable row level security;
alter table public.team_members enable row level security;

-- ========== Security-definer helpers ==========
create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = _user_id and role = _role
  )
$$;

create or replace function public.is_profile_visible(_profile_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_settings
    where user_id = _profile_id and profile_visibility = 'users'
  )
$$;

-- ========== Policies ==========
-- profiles
create policy "Profiles are readable by owner, admins, or when shared with signed-in users"
  on public.profiles for select to authenticated
  using (
    id = (select auth.uid())
    or (select public.has_role((select auth.uid()), 'admin'))
    or public.is_profile_visible(id)
  );
create policy "Users create their own profile"
  on public.profiles for insert to authenticated
  with check (id = (select auth.uid()));
create policy "Users update their own profile"
  on public.profiles for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

-- user_roles
create policy "Users read their own roles, admins read all"
  on public.user_roles for select to authenticated
  using (user_id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'admin')));
create policy "Admins add roles"
  on public.user_roles for insert to authenticated
  with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins change roles"
  on public.user_roles for update to authenticated
  using ((select public.has_role((select auth.uid()), 'admin')))
  with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins remove roles"
  on public.user_roles for delete to authenticated
  using ((select public.has_role((select auth.uid()), 'admin')));

-- user_settings (owner only)
create policy "Users read their own settings"
  on public.user_settings for select to authenticated
  using (user_id = (select auth.uid()));
create policy "Users create their own settings"
  on public.user_settings for insert to authenticated
  with check (user_id = (select auth.uid()));
create policy "Users update their own settings"
  on public.user_settings for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

-- skill_clusters
create policy "Signed-in users read clusters"
  on public.skill_clusters for select to authenticated using (true);
create policy "Admins add clusters"
  on public.skill_clusters for insert to authenticated
  with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins change clusters"
  on public.skill_clusters for update to authenticated
  using ((select public.has_role((select auth.uid()), 'admin')))
  with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins remove clusters"
  on public.skill_clusters for delete to authenticated
  using ((select public.has_role((select auth.uid()), 'admin')));

-- skills
create policy "Signed-in users read skills"
  on public.skills for select to authenticated using (true);
create policy "Users add unclustered skills, admins add any"
  on public.skills for insert to authenticated
  with check (cluster_id is null or (select public.has_role((select auth.uid()), 'admin')));
create policy "Admins change skills"
  on public.skills for update to authenticated
  using ((select public.has_role((select auth.uid()), 'admin')))
  with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins remove skills"
  on public.skills for delete to authenticated
  using ((select public.has_role((select auth.uid()), 'admin')));

-- contacts (owner only)
create policy "Owners read their contacts"
  on public.contacts for select to authenticated
  using (owner_id = (select auth.uid()));
create policy "Owners add their contacts"
  on public.contacts for insert to authenticated
  with check (owner_id = (select auth.uid()));
create policy "Owners update their contacts"
  on public.contacts for update to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));
create policy "Owners delete their contacts"
  on public.contacts for delete to authenticated
  using (owner_id = (select auth.uid()));

-- contact_skills (through the owning contact)
create policy "Owners read their contact skills"
  on public.contact_skills for select to authenticated
  using (contact_id in (select id from public.contacts where owner_id = (select auth.uid())));
create policy "Owners add their contact skills"
  on public.contact_skills for insert to authenticated
  with check (contact_id in (select id from public.contacts where owner_id = (select auth.uid())));
create policy "Owners update their contact skills"
  on public.contact_skills for update to authenticated
  using (contact_id in (select id from public.contacts where owner_id = (select auth.uid())))
  with check (contact_id in (select id from public.contacts where owner_id = (select auth.uid())));
create policy "Owners delete their contact skills"
  on public.contact_skills for delete to authenticated
  using (contact_id in (select id from public.contacts where owner_id = (select auth.uid())));

-- profile_skills
create policy "Profile skills follow profile visibility"
  on public.profile_skills for select to authenticated
  using (
    profile_id = (select auth.uid())
    or (select public.has_role((select auth.uid()), 'admin'))
    or public.is_profile_visible(profile_id)
  );
create policy "Users add their own profile skills"
  on public.profile_skills for insert to authenticated
  with check (profile_id = (select auth.uid()));
create policy "Users update their own profile skills"
  on public.profile_skills for update to authenticated
  using (profile_id = (select auth.uid()))
  with check (profile_id = (select auth.uid()));
create policy "Users delete their own profile skills"
  on public.profile_skills for delete to authenticated
  using (profile_id = (select auth.uid()));

-- contact_links (owner only)
create policy "Owners read their links"
  on public.contact_links for select to authenticated
  using (owner_id = (select auth.uid()));
create policy "Owners add their links"
  on public.contact_links for insert to authenticated
  with check (owner_id = (select auth.uid()));
create policy "Owners update their links"
  on public.contact_links for update to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));
create policy "Owners delete their links"
  on public.contact_links for delete to authenticated
  using (owner_id = (select auth.uid()));

-- teams (owner only)
create policy "Owners read their teams"
  on public.teams for select to authenticated
  using (owner_id = (select auth.uid()));
create policy "Owners add their teams"
  on public.teams for insert to authenticated
  with check (owner_id = (select auth.uid()));
create policy "Owners update their teams"
  on public.teams for update to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));
create policy "Owners delete their teams"
  on public.teams for delete to authenticated
  using (owner_id = (select auth.uid()));

-- team_roles (through the owning team)
create policy "Owners read their team roles"
  on public.team_roles for select to authenticated
  using (team_id in (select id from public.teams where owner_id = (select auth.uid())));
create policy "Owners add their team roles"
  on public.team_roles for insert to authenticated
  with check (team_id in (select id from public.teams where owner_id = (select auth.uid())));
create policy "Owners update their team roles"
  on public.team_roles for update to authenticated
  using (team_id in (select id from public.teams where owner_id = (select auth.uid())))
  with check (team_id in (select id from public.teams where owner_id = (select auth.uid())));
create policy "Owners delete their team roles"
  on public.team_roles for delete to authenticated
  using (team_id in (select id from public.teams where owner_id = (select auth.uid())));

-- team_members (through the owning team)
create policy "Owners read their team members"
  on public.team_members for select to authenticated
  using (team_id in (select id from public.teams where owner_id = (select auth.uid())));
create policy "Owners add their team members"
  on public.team_members for insert to authenticated
  with check (team_id in (select id from public.teams where owner_id = (select auth.uid())));
create policy "Owners update their team members"
  on public.team_members for update to authenticated
  using (team_id in (select id from public.teams where owner_id = (select auth.uid())))
  with check (team_id in (select id from public.teams where owner_id = (select auth.uid())));
create policy "Owners delete their team members"
  on public.team_members for delete to authenticated
  using (team_id in (select id from public.teams where owner_id = (select auth.uid())));

-- ========== Lock down helper functions ==========
do $$
begin
  if exists (select 1 from pg_policies where roles && array['public', 'anon']::name[] and concat(qual, ' ', with_check) ~ '(^|[^A-Za-z0-9_.]|public\.)has_role\(') then
    raise exception 'a policy that calls has_role still applies to anon: add to authenticated before this revoke';
  end if;
end $$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;
revoke execute on function public.is_profile_visible(uuid) from public, anon;
grant execute on function public.is_profile_visible(uuid) to authenticated, service_role;

-- ========== Validation triggers ==========
create or replace function public.validate_contact_link()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if (select count(*) from public.contacts
      where id in (new.contact_a_id, new.contact_b_id) and owner_id = new.owner_id) <> 2 then
    raise exception 'Both contacts in a link must belong to the link owner';
  end if;
  return new;
end;
$$;

create or replace function public.validate_team_member()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if not exists (select 1 from public.team_roles r where r.id = new.team_role_id and r.team_id = new.team_id) then
    raise exception 'The role does not belong to this team';
  end if;
  if not exists (
    select 1 from public.teams t
    join public.contacts c on c.owner_id = t.owner_id
    where t.id = new.team_id and c.id = new.contact_id
  ) then
    raise exception 'The contact does not belong to the team owner';
  end if;
  return new;
end;
$$;

create trigger contact_links_validate before insert or update on public.contact_links
  for each row execute function public.validate_contact_link();
create trigger team_members_validate before insert or update on public.team_members
  for each row execute function public.validate_team_member();

-- ========== updated_at triggers ==========
create trigger profiles_set_updated_at before update on public.profiles for each row execute function public.set_updated_at();
create trigger user_roles_set_updated_at before update on public.user_roles for each row execute function public.set_updated_at();
create trigger user_settings_set_updated_at before update on public.user_settings for each row execute function public.set_updated_at();
create trigger skill_clusters_set_updated_at before update on public.skill_clusters for each row execute function public.set_updated_at();
create trigger skills_set_updated_at before update on public.skills for each row execute function public.set_updated_at();
create trigger contacts_set_updated_at before update on public.contacts for each row execute function public.set_updated_at();
create trigger contact_skills_set_updated_at before update on public.contact_skills for each row execute function public.set_updated_at();
create trigger profile_skills_set_updated_at before update on public.profile_skills for each row execute function public.set_updated_at();
create trigger contact_links_set_updated_at before update on public.contact_links for each row execute function public.set_updated_at();
create trigger teams_set_updated_at before update on public.teams for each row execute function public.set_updated_at();
create trigger team_roles_set_updated_at before update on public.team_roles for each row execute function public.set_updated_at();
create trigger team_members_set_updated_at before update on public.team_members for each row execute function public.set_updated_at();

-- ========== New sign-up: profile + settings + consumer role ==========
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    nullif(left(btrim(coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', '')), 100), '')
  )
  on conflict (id) do nothing;

  insert into public.user_settings (user_id) values (new.id)
  on conflict (user_id) do nothing;

  insert into public.user_roles (user_id, role) values (new.id, 'consumer')
  on conflict (user_id, role) do nothing;

  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.validate_contact_link() from public, anon;
revoke execute on function public.validate_team_member() from public, anon;
revoke execute on function public.set_updated_at() from public, anon;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ========== Seed: skill clusters ==========
insert into public.skill_clusters (name, color, description) values
  ('Software Development', '#2563EB', 'Building and shipping software: languages, frameworks and tooling.'),
  ('Database', '#0D9488', 'Designing, querying and running databases.'),
  ('Mobile Development', '#7C3AED', 'Native and cross-platform apps for phones and tablets.'),
  ('Mechanical Engineering', '#EA580C', 'Designing, analysing and manufacturing physical products.'),
  ('Data Science', '#DB2777', 'Statistics, machine learning and turning data into insight.'),
  ('Design/UX', '#D97706', 'Research, interaction and visual design of products.'),
  ('Project Management', '#16A34A', 'Planning, coordinating and delivering projects.'),
  ('Recruiting/HR', '#DC2626', 'Finding, hiring and supporting people.');

-- ========== Seed: skills ==========
insert into public.skills (name, cluster_id, is_certification)
select s.name, c.id, s.is_certification
from (values
  ('JavaScript', 'Software Development', false),
  ('TypeScript', 'Software Development', false),
  ('Python', 'Software Development', false),
  ('Java', 'Software Development', false),
  ('C#', 'Software Development', false),
  ('React', 'Software Development', false),
  ('Node.js', 'Software Development', false),
  ('REST APIs', 'Software Development', false),
  ('Docker', 'Software Development', false),
  ('Kubernetes', 'Software Development', false),
  ('AWS Certified Developer', 'Software Development', true),
  ('SQL', 'Database', false),
  ('PostgreSQL', 'Database', false),
  ('MySQL', 'Database', false),
  ('MongoDB', 'Database', false),
  ('Redis', 'Database', false),
  ('Database Design', 'Database', false),
  ('Data Modeling', 'Database', false),
  ('Oracle Database', 'Database', false),
  ('Swift', 'Mobile Development', false),
  ('Kotlin', 'Mobile Development', false),
  ('React Native', 'Mobile Development', false),
  ('Flutter', 'Mobile Development', false),
  ('iOS Development', 'Mobile Development', false),
  ('Android Development', 'Mobile Development', false),
  ('Mobile UI', 'Mobile Development', false),
  ('CAD', 'Mechanical Engineering', false),
  ('SolidWorks', 'Mechanical Engineering', false),
  ('AutoCAD', 'Mechanical Engineering', false),
  ('Finite Element Analysis', 'Mechanical Engineering', false),
  ('Thermodynamics', 'Mechanical Engineering', false),
  ('3D Printing', 'Mechanical Engineering', false),
  ('GD&T', 'Mechanical Engineering', false),
  ('Six Sigma Green Belt', 'Mechanical Engineering', true),
  ('Machine Learning', 'Data Science', false),
  ('Statistics', 'Data Science', false),
  ('Pandas', 'Data Science', false),
  ('TensorFlow', 'Data Science', false),
  ('Data Visualization', 'Data Science', false),
  ('R', 'Data Science', false),
  ('Tableau', 'Data Science', false),
  ('Natural Language Processing', 'Data Science', false),
  ('Figma', 'Design/UX', false),
  ('User Research', 'Design/UX', false),
  ('Wireframing', 'Design/UX', false),
  ('Prototyping', 'Design/UX', false),
  ('Interaction Design', 'Design/UX', false),
  ('Design Systems', 'Design/UX', false),
  ('Usability Testing', 'Design/UX', false),
  ('Agile', 'Project Management', false),
  ('Scrum', 'Project Management', false),
  ('Risk Management', 'Project Management', false),
  ('Stakeholder Management', 'Project Management', false),
  ('Budgeting', 'Project Management', false),
  ('Jira', 'Project Management', false),
  ('PMP', 'Project Management', true),
  ('Certified ScrumMaster', 'Project Management', true),
  ('Talent Acquisition', 'Recruiting/HR', false),
  ('Technical Recruiting', 'Recruiting/HR', false),
  ('Interviewing', 'Recruiting/HR', false),
  ('Onboarding', 'Recruiting/HR', false),
  ('Employee Relations', 'Recruiting/HR', false),
  ('Compensation & Benefits', 'Recruiting/HR', false),
  ('SHRM-CP', 'Recruiting/HR', true)
) as s(name, cluster_name, is_certification)
join public.skill_clusters c on c.name = s.cluster_name;