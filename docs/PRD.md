# Professional Networking Map (PNM) — Product Requirements Document

> **Build target:** Lovable (React + TypeScript + Tailwind + shadcn/ui, Supabase for auth, Postgres database, and storage).
> **Source documents:** Project Charter, Business Model Canvas, WBS (Weeks 1–2 and 3–8), RACI, Stakeholder Register, Risk Register, and the "Friend-of-friend" concept image.
> Items marked **[ASSUMPTION]** fill gaps in the source documents or resolve conflicts between them.

---

# Project Overview

**Professional Networking Map (PNM)** is a web app that works alongside LinkedIn. It shows a user's professional connections as an **interactive network map** instead of a list. Connections are grouped visually into **skill clusters** such as "Software Development", "Database", "Mobile Development" and "Mechanical Engineering". The user sits at the center of the map. Lines show who knows whom, up to **friend-of-friend (2 levels)**.

Users can:
- Import or manually add their connections.
- Search and filter connections.
- Open detailed profiles.
- Build hypothetical **project teams** with skill-based recommendations.
- See **gaps** in their network.

**Visual reference (concept image):** a soft blue gradient background. Circular photo or avatar nodes with thin dark borders. The user's own node is larger and in the center. Black connecting lines. Large cluster labels sit next to each group of nodes.

**Tech stack:**
- React, TypeScript, Tailwind, shadcn/ui
- Supabase (Auth, Postgres with Row Level Security, Storage for profile images)
- Graph rendering with `react-force-graph-2d` (or `reactflow`)

**[ASSUMPTION]** The charter names PostgreSQL. The Business Model Canvas and WBS name Azure and Docker. Supabase Postgres and Supabase Storage replace these because they are native to Lovable and meet the same requirements.

---

# Problem Statement

LinkedIn users often have hundreds or thousands of connections. LinkedIn and contacts apps show them as flat lists with limited search. This makes it hard to:
- Understand how contacts relate to each other.
- Find people by specialty, industry or skill.
- Spot second-degree connections who could make an introduction.
- Put together a project team from people you already know.
- See which skill areas are missing from your network.

PNM makes a network easy to take in at a glance, much as a normalized table makes data easier to understand. It turns contacts into a visual ecosystem that users can act on.

---

# Goals and Success Criteria

| Goal | Success criterion |
|---|---|
| Visual exploration of connections | The network map renders every contact grouped by skill cluster, with 1st- and 2nd-degree edges shown correctly |
| Advanced filtering | Filters return the correct results with ≥95% accuracy against a seeded test dataset |
| Team recommendations | For a team with required skills, the recommender suggests contacts whose skills match those requirements, ranked by match score |
| Performance | The map stays usable (pan, zoom, filter in under 2 seconds) for networks of at least **500 contacts** |
| User satisfaction | ≥80% of beta testers give positive feedback in user acceptance testing |
| Security | No critical security vulnerabilities before deployment. Users can never see another user's private data |
| Delivery | A working MVP is deployed at a public URL with all core features demonstrable |

---

# Target Users

**Primary (most important customers):**
- **Recruiters and hiring managers.** They find candidates and referrals inside their own network.
- **Project managers.** They put together hypothetical project teams by skill.

**Secondary archetypes:**
- **Senior professionals.** They manage large networks.
- **Students.** They find career contacts and mentors.
- **Entrepreneurs.** They find co-founders and collaborators.

**System roles:**
- **Consumer.** A standard user who manages only their own network, profile and teams.
- **Admin.** Manages users, skill clusters and the skills catalogue, and views system statistics.

---

# Core Features

1. **Authentication.** Email and password sign-up and sign-in through Supabase Auth. Optional "Sign in with LinkedIn" through Supabase's LinkedIn (OIDC) provider.
2. **Network Map ("Network at a glance").** An interactive force-directed graph.
   - The user is at the center. Contacts are grouped into labeled skill clusters.
   - Shows contact-to-contact links (friend-of-friend, maximum depth 2).
   - Supports zoom, pan and drag. Clicking a node opens a profile side panel.
3. **Contacts CRUD.** Add, view, edit and delete contacts manually.
4. **LinkedIn data import.** Upload LinkedIn's official "Connections" CSV export, with a preview and duplicate detection. Users can also load a **demo/mock dataset**.
5. **Search and filtering.** Search by name. Filter by job title, company, professional specialty, industry sector, skills and certifications, age range, location and language. Filters apply to both the map and the list view.
6. **Contact profiles.** Show all profile fields, skills, cluster, links to other contacts, and the teams the contact belongs to.
7. **My profile.** The user edits their own profile with the same fields and uploads an avatar.
8. **Team Builder.** Create a hypothetical team, define required roles and skills, and add contacts.
   - The **recommendation engine** ranks contacts by how well they match the team's requirements.
   - Teams appear highlighted on the map.
9. **Network gap insights.** Show skill clusters or required skills that have few or no contacts ("You have 0 contacts in Data Science").
10. **Privacy and consent.** Network sharing is **off by default**. A user's contacts are only ever visible to others if they opt in.
11. **Settings.** Profile visibility, network sharing opt-in, default map depth (1 or 2), theme (light or dark), data export, and account deletion.
12. **Admin panel.** Manage users and roles, the skill clusters and skills catalogue, and view basic counts.

---

# Functional Requirements

**FR-1 Authentication**
- FR-1.1 Users can register and sign in with email and password. Passwords are handled by Supabase Auth and are never stored by the app.
- FR-1.2 Users can sign in with LinkedIn (OIDC) to pull their name, email and profile photo. **[ASSUMPTION]** This is stretch-level and depends on LinkedIn developer approval.
- FR-1.3 Sessions persist across reloads. Logout clears the session.
- FR-1.4 On first sign-up, the app creates a `profiles` row, a `user_settings` row, and the role `consumer`.

**FR-2 Contacts**
- FR-2.1 The user can create, read, update and delete contacts that they own.
- FR-2.2 Contacts have the fields listed under "Contact" in the Data Model.
- FR-2.3 The user can attach skills and certifications from the catalogue and add new free-text skills. New skills are saved to the catalogue, unclustered.
- FR-2.4 The user can link two of their contacts ("A knows B"). This creates friend-of-friend edges.
- FR-2.5 Deleting a contact also deletes its links and team memberships, after a confirmation dialog.

**FR-3 Import**
- FR-3.1 The user uploads a LinkedIn Connections CSV with these columns: First Name, Last Name, URL, Email Address, Company, Position, Connected On.
- FR-3.2 The app shows a preview table, maps columns to fields, flags duplicates (same LinkedIn URL or email), and imports the selected rows.
- FR-3.3 The app infers a skill cluster from the job title through keyword rules. The user can override it.
- FR-3.4 A "Load demo network" button seeds about 60 realistic mock contacts with skills, clusters and links. A "Clear demo data" button removes them.

**FR-4 Network Map**
- FR-4.1 The map renders the user's node in the center. It is larger than the others and shows the user's avatar or initials.
- FR-4.2 Contacts render as circular avatar nodes, with initials if no photo exists. They are grouped spatially by skill cluster, and each cluster has a visible label.
- FR-4.3 Edges: user→contact (1st degree) and contact→contact (2nd degree). A depth toggle switches between 1 and 2 levels. The maximum is 2.
- FR-4.4 Hovering a node shows a tooltip with name, title and company. Clicking a node opens a side panel with a profile summary and a "View full profile" link.
- FR-4.5 Active filters dim or hide non-matching nodes. A legend shows cluster colours.
- FR-4.6 Controls: zoom in, zoom out, fit to screen, reset layout, and switch between **Map view and List view**.

**FR-5 Search and Filter**
- FR-5.1 Global search by name, title or company.
- FR-5.2 Multi-select filters: job title, company, specialty, industry sector, skills/certifications, location, language. An age range slider.
- FR-5.3 Filters combine with AND across categories and OR within a category. The result count is shown. A "Clear all" button resets everything.

**FR-6 Team Builder**
- FR-6.1 The user can create, edit and delete teams. Each team has a name, description and a list of required roles, where each role has required skills.
- FR-6.2 The recommendation engine computes a match score for each contact and role:
  `score = (matched required skills ÷ total required skills) × 100`, plus a +10 bonus if the contact's specialty matches the role.
  The top 5 contacts per role are shown with their matched skills.
- FR-6.3 The user can add or remove contacts from roles. A contact can hold one role per team.
- FR-6.4 "Show on map" highlights the team's members and dims everyone else.
- FR-6.5 Optional: an "AI suggest" button calls the Lovable AI gateway to explain the recommendations or suggest roles from a team description. **[ASSUMPTION]** Rule-based scoring is the MVP. AI is an enhancement.

**FR-7 Gap Insights**
- FR-7.1 The dashboard card lists skill clusters with 0–2 contacts.
- FR-7.2 In a team, the app flags any required skill that no contact has: "No contacts with *Kubernetes*. Consider expanding your network."

**FR-8 Privacy and Settings**
- FR-8.1 `share_network` defaults to `false`. A user's contacts are never returned to another user unless that user has opted in.
- FR-8.2 Profile visibility can be: private, or visible to signed-in users.
- FR-8.3 Data export downloads all of the user's contacts as CSV.
- FR-8.4 Account deletion removes all data the user owns, after typed confirmation.

**FR-9 Admin**
- FR-9.1 Admins can view a list of users, change a user's role, and deactivate accounts.
- FR-9.2 Admins can create, read, update and delete skill clusters (with a colour) and skills, and assign skills to clusters.
- FR-9.3 Admins see counts of users, contacts and teams.
- FR-9.4 Admin routes are hidden from and blocked for consumers, in both the UI and the database (Row Level Security).

---

# Non-Functional Requirements

- **Security:**
  - Supabase RLS is enabled on every table. Users can only access rows where `owner_id = auth.uid()`, except for admin policies.
  - Roles are stored in a separate `user_roles` table and checked through a `has_role()` security-definer function. Roles are never stored on profiles.
  - All traffic uses HTTPS. No secrets are kept in client code.
  - All inputs are validated with Zod to prevent injection and XSS.
- **Privacy:**
  - Follows the principles of PIPEDA (Canada) and GDPR: opt-in sharing, data export, full deletion.
  - Only data the user has permission to see is stored.
- **Performance:**
  - The map handles 500+ nodes smoothly.
  - Queries are indexed on `owner_id`, `cluster_id` and link pairs.
  - Network queries are limited to depth 2. The list view is paginated with 50 rows per page.
- **Usability:**
  - Clean, modern design with the light-blue gradient look from the concept image.
  - Responsive web layout (desktop first, works on tablet and mobile).
  - Empty states guide the user to "Import CSV" or "Load demo network".
- **Accessibility:** WCAG 2.1 AA contrast, keyboard navigation for all non-map controls, alt text on avatars. The list view is the accessible alternative to the map.
- **Reliability:** Loading skeletons, toast messages for errors, and friendly fallback screens when an import or data load fails.
- **Maintainability:** Typed Supabase client, reusable components, and Supabase migrations kept in version control.

---

# User Stories

1. As a **new user**, I want to sign up and load a demo network so that I can explore the app straight away.
2. As a **user**, I want to import my LinkedIn connections CSV so that I don't have to type my contacts in by hand.
3. As a **user**, I want to see my contacts as a map grouped by skill so that I can understand my network at a glance.
4. As a **user**, I want to see friend-of-friend links so that I can find people who could introduce me to others.
5. As a **recruiter**, I want to filter by skill, location and industry so that I can quickly find suitable candidates in my network.
6. As a **project manager**, I want to define a team's required roles and get ranked contact suggestions so that I can staff a project from people I know.
7. As a **user**, I want to see which skill areas are missing from my network so that I know where to make new connections.
8. As a **user**, I want to add, edit and delete contacts manually so that my network stays accurate.
9. As a **user**, I want my network to stay private by default so that nobody sees my contacts without my consent.
10. As a **user**, I want to export my data and delete my account so that I stay in control of my information.
11. As an **admin**, I want to manage skill clusters and user roles so that the map stays well organized and the system stays secure.

---

# Application Pages and Navigation

**Public routes:**
- `/` **Landing.** Hero section with a short map illustration, value proposition, and Sign up / Log in buttons.
- `/login` and `/register` **Authentication.** Email and password forms, plus a "Continue with LinkedIn" button.

**Authenticated routes:** top navbar with logo, nav links, global search and an avatar menu. A collapsible left sidebar holds filters on the Map and Contacts pages.
- `/dashboard` **Network at a glance (home).**
  - A full-width network map takes up most of the page.
  - A filter sidebar, depth toggle, map/list toggle and cluster legend.
  - Stat cards: total contacts, clusters, teams, gaps.
  - A gap insights card.
- `/contacts` **Contacts (CRUD).** Searchable, sortable, paginated table. Buttons: Add contact, Import CSV, Load demo data. Each row has Edit and Delete actions.
- `/contacts/new` and `/contacts/:id/edit` **Contact form.**
- `/contacts/:id` **Contact profile.** All fields, skill badges, cluster badge, linked contacts (with add/remove), and team memberships.
- `/import` **CSV import wizard.** Three steps: upload → preview and map columns → confirm.
- `/teams` **Teams list.** Cards with member count and coverage %.
- `/teams/:id` **Team Builder.** Team details, a roles editor, recommended contacts for each role, a gap warning, and "Show on map".
- `/profile` **My profile.** View and edit my own profile and avatar.
- `/settings` **Settings.** Privacy (profile visibility, network sharing opt-in), map defaults, theme, export data, delete account.
- `/admin` **Admin** (admins only). Tabs: Users, Skill Clusters & Skills, Stats.

**Navbar links:** Map · Contacts · Teams · Profile · Settings · (Admin).

---

# User Flows

**Flow 1: Onboarding**
1. Register.
2. The app creates the profile, settings and consumer role automatically.
3. The user is redirected to `/dashboard` and sees an empty state with three options: "Import LinkedIn CSV", "Add contact" and "Load demo network".
4. The user chooses one and the map renders.

**Flow 2: Import connections**
1. Go to `/import` and upload the CSV.
2. The app parses the file client-side (PapaParse) and shows a preview with duplicate flags and an inferred cluster for each row.
3. The user deselects any rows they don't want and confirms.
4. The app bulk-inserts the contacts.
5. A toast reports "X imported, Y skipped". The user is redirected to the map.

**Flow 3: Explore the map**
1. On the dashboard, apply filters in the sidebar. Non-matching nodes dim.
2. Toggle depth to 2 to show friend-of-friend edges.
3. Click a node to open the side panel, then click "View full profile".

**Flow 4: Build a team**
1. Go to `/teams` and click "New team". Enter a name and description.
2. Add roles, for example "Backend Dev" with the skills PostgreSQL and Node.js.
3. Recommendations appear for each role. The user clicks "Add" on a contact.
4. A gap warning appears for any uncovered skill.
5. Click "Show on map" to see the team highlighted.

**Flow 5: Manage a contact**
- Go to `/contacts` and click "Add". Fill in the form and choose skills. Save, and the new node appears on the map.
- Edit and delete work the same way. Delete shows a confirmation dialog first.

**Flow 6: Privacy**
- Go to `/settings` and toggle "Share my network". A confirmation dialog explains what becomes visible. The setting is saved.

**Flow 7: Admin**
- Go to `/admin`, open Skill Clusters, and add a cluster with a name and colour.
- Assign skills to the cluster. The map's legend and grouping update.

---

# Data Model and Entities

All tables have `id uuid pk default gen_random_uuid()`, `created_at` and `updated_at`.

| Entity | Key fields |
|---|---|
| **profiles** | `id` (fk to auth.users), `full_name`, `avatar_url`, `age` (int, optional), `location`, `languages` (text[]), `job_title`, `company`, `description`, `specialty`, `industry_sector`, `contact_email`, `phone`, `linkedin_url` |
| **user_roles** | `user_id` (fk), `role` (enum: `admin`, `consumer`). Unique (user_id, role) |
| **user_settings** | `user_id` (pk/fk), `share_network` (bool, default **false**), `profile_visibility` (enum: `private`, `users`, default `private`), `default_depth` (int 1–2, default 1), `theme` (enum: `light`, `dark`, `system`) |
| **skill_clusters** | `name` (unique), `color` (hex), `description` |
| **skills** | `name` (unique, case-insensitive), `cluster_id` (fk, nullable), `is_certification` (bool) |
| **contacts** | `owner_id` (fk to profiles), `first_name`, `last_name`, `avatar_url`, `age`, `location`, `languages` (text[]), `job_title`, `company`, `description`, `specialty`, `industry_sector`, `primary_cluster_id` (fk), `email`, `phone`, `linkedin_url`, `connected_on` (date), `source` (enum: `manual`, `csv`, `demo`), `linked_profile_id` (fk to profiles, nullable; set when the contact is also a PNM user) |
| **contact_skills** | `contact_id` (fk, cascade), `skill_id` (fk). Unique pair |
| **profile_skills** | `profile_id` (fk), `skill_id` (fk). Unique pair |
| **contact_links** | `owner_id`, `contact_a_id`, `contact_b_id` (fk, cascade). Unique unordered pair. Check: a ≠ b |
| **teams** | `owner_id`, `name`, `description` |
| **team_roles** | `team_id` (fk, cascade), `title`, `required_skill_ids` (uuid[]), `specialty` |
| **team_members** | `team_id` (fk, cascade), `team_role_id` (fk), `contact_id` (fk, cascade). Unique (team_id, contact_id) |

**Relationships:**
- A profile has many contacts, teams and contact_links.
- A contact has many skills (through contact_skills) and many links.
- A skill belongs to at most one cluster.
- A team has many roles, and a role has many members.

**RLS rules:**
- Owner-only access on contacts, links, teams, roles, members and settings.
- `profiles`: readable by the owner, by admins, and by signed-in users only when `profile_visibility = 'users'`.
- Second-degree data from another PNM user (through `linked_profile_id`) is returned **only** if that user's `share_network = true`.
- Clusters and skills: readable by all signed-in users. Only admins can write, except that any user can insert new skills.

**Seed data:**
- About 8 clusters: Software Development, Database, Mobile Development, Mechanical Engineering, Data Science, Design/UX, Project Management, Recruiting/HR.
- About 60 skills spread across the clusters.
- The demo network: about 60 contacts and about 40 links.

---

# Validation Rules

- **Email:** valid format. Unique per owner among contacts.
- **Password:** at least 8 characters, including at least 1 letter and 1 number.
- **Names:** first name required, 1–50 characters. Last name optional, at most 50 characters. Letters, spaces, hyphens and apostrophes only.
- **Age:** optional integer from 16 to 100.
- **Job title, company, specialty, industry, location:** each at most 100 characters.
- **Description:** at most 1000 characters.
- **LinkedIn URL:** optional. Must match `https://(www.)linkedin.com/in/...`.
- **Phone:** optional. Must match E.164 or common formats (7–20 characters: digits, spaces, `+ - ( )`).
- **Languages:** at most 10. **Skills per contact:** at most 30.
- **Avatar upload:** JPG, PNG or WebP only, at most 2 MB.
- **CSV import:** `.csv` only, at most 5 MB, at most 5,000 rows. Must contain First Name and Last Name columns. Rows without a first name are skipped and reported.
- **Team:** name required (3–60 characters). At least 1 role before recommendations show. Each role needs a title and at least 1 required skill.
- **Contact link:** both contacts must belong to the same owner. No self-links and no duplicate links.
- **Cluster colour:** valid hex code. Cluster names are unique.
- Every form shows errors inline next to the field. Submit buttons are disabled while saving.

---

# Acceptance Criteria

- **AC-1:** A new user can register, is redirected to the dashboard, and has settings saved with `share_network = false`.
- **AC-2:** "Load demo network" fills the map with about 60 nodes in labeled clusters within 3 seconds.
- **AC-3:** Uploading a valid LinkedIn CSV shows a preview, skips duplicates, and the imported contacts appear on the map and in the list.
- **AC-4:** Clicking a node opens a side panel with the correct name, title, company, cluster and skills.
- **AC-5:** With depth = 2, contact-to-contact links are drawn. With depth = 1, only user→contact edges show.
- **AC-6:** Applying a skill filter shows only contacts with that skill. The result count matches the seeded expected value.
- **AC-7:** Adding, editing and deleting a contact updates both the list and the map without a page reload.
- **AC-8:** In Team Builder, a role that requires 2 skills ranks first any contact who has both (score 100). A skill that no contact has shows a gap warning.
- **AC-9:** "Show on map" highlights only the team's members.
- **AC-10:** User A can never read User B's contacts, whether through the UI or a direct Supabase query. RLS returns 0 rows.
- **AC-11:** A consumer who goes to `/admin` is redirected and sees an "Access denied" toast. An admin can create a cluster, and it appears in the legend.
- **AC-12:** Export downloads a CSV of all the user's contacts. Delete account removes all owned data and signs the user out.
- **AC-13:** The map stays responsive (pan, zoom, filter) with 500 seeded contacts.
- **AC-14:** All forms reject invalid input according to the Validation Rules, with inline messages.

---

# MVP Scope

**In scope:**
- Email and password authentication.
- Optional LinkedIn OIDC sign-in.
- Network map with clusters and depth 1–2.
- Contacts CRUD.
- LinkedIn CSV import and demo data.
- Search and filters.
- Contact profiles and my profile.
- Team Builder with rule-based recommendations.
- Gap insights.
- Privacy settings, export and delete.
- Admin panel.
- Responsive web UI.

**Out of scope (from the charter):**
- A native mobile app.
- Social platforms other than LinkedIn.
- AI resume analysis.
- Job listings or job seeking features.
- Replicating LinkedIn Premium features.
- Real-time messaging.
- Enterprise analytics dashboards.
- Global-scale infrastructure.
- Long-term maintenance.

**Post-MVP:**
- Ads on the free tier, plus a one-time payment to remove them (Business Model Canvas).
- AI-generated team suggestions.
- Gap notifications by email.
- Live import of connections from the LinkedIn API, if access is ever granted.

---

# Assumptions

1. **[ASSUMPTION] LinkedIn data access.** LinkedIn's public API does not give third-party apps access to a user's connections. MVP data therefore comes from the official LinkedIn Connections CSV export, manual entry, and demo data. This follows the fallback plan in Risk Register item 1.4.2. LinkedIn sign-in (OIDC) only provides basic profile data.
2. **[ASSUMPTION] Friend-of-friend links.** These are created by the user ("A knows B") or come from mutual opted-in PNM users. The LinkedIn export does not include them.
3. **[ASSUMPTION] Backend.** Supabase (Postgres, Auth, Storage) replaces the separate backend, Docker containers and Azure storage named in the WBS. RLS covers the access-control and consent tasks (WBS 2.3 and 2.5.2).
4. **[ASSUMPTION] Recommendations.** The charter's "AI-powered team recommendations" are delivered in the MVP as transparent skill-match scoring. A large language model is an optional enhancement.
5. **[ASSUMPTION] Clusters.** Each contact has one primary skill cluster, used for grouping on the map. It is inferred from job title or skills and can be overridden.
6. **[ASSUMPTION] Roles.** Only Admin and Consumer exist in the app. The WBS roles PM, Tester and Consultant are project-team roles, not app roles.
7. **[ASSUMPTION] Team size.** The charter lists 3 developers, while the RACI and stakeholder register list 6 members. This does not affect the app requirements.
8. **[ASSUMPTION] Rate limiting.** Supabase's built-in limits are relied on. The WBS figure of "1 request per 30–60 s" was considered too strict for normal use (Risk Register item 2.2.6).
9. **[ASSUMPTION] Monetization.** Ads and the paid ad-free version are excluded from the MVP. Users will grant permission to use their exported data, and an MVP data volume of up to about 5,000 contacts per user is manageable.