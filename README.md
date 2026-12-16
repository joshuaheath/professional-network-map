# Professional Network Map

Here is the full Product Requirements Document for this app. Use it as the source of truth for this and all future prompts.

---

TASK FOR THIS STEP ONLY:

Build the foundation of the Professional Networking Map app described in the PRD in project Knowledge. Use React + TypeScript + Tailwind + shadcn/ui with Supabase.

For this step only:

1. Create the FULL database schema from the PRD "Data Model and Entities" section (all tables, enums, foreign keys, cascades, unique constraints, indexes on owner_id, cluster_id and link pairs). Store roles in a separate user_roles table and check them with a has_role() security-definer function.

2. Enable RLS on every table with the owner-only policies described in the PRD. share_network defaults to false.

3. Add a trigger so a new sign-up automatically gets a profiles row, a user_settings row and the 'consumer' role.

4. Seed the 8 skill clusters (with colours) and about 60 skills listed in the PRD.

5. Add email/password auth with /login and /register pages, plus a simple landing page at /.

6. Build the authenticated layout: top navbar (Map, Contacts, Teams, Profile, Settings, plus global search and an avatar menu with logout), and placeholder pages for every route in "Application Pages and Navigation". Protect all of them so they need a signed-in user.

Design: soft light-blue gradient background, clean modern look, matching the concept description in the PRD.

Do NOT build: admin panel, LinkedIn sign-in, AI features, dark mode, ads/payments.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c99dcc93-6423-43a8-8b18-f50505f6e236).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
