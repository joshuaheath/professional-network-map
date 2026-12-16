import { createFileRoute, Link } from "@tanstack/react-router";
import { Filter, Network, UsersRound } from "lucide-react";

import { Logo } from "@/components/logo";
import { NetworkIllustration } from "@/components/network-illustration";
import { Button } from "@/components/ui/button";
import { useSessionUser } from "@/hooks/use-session-user";

const DESCRIPTION =
  "See your professional network as an interactive map, grouped by skill. Find the right people, spot gaps and build teams from contacts you already have.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Professional Networking Map — your network at a glance" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Professional Networking Map — your network at a glance" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const FEATURES = [
  {
    icon: Network,
    title: "A map, not a list",
    body: "Your contacts gather into labelled skill clusters around you, with lines showing who knows whom.",
  },
  {
    icon: Filter,
    title: "Find the right person fast",
    body: "Search and filter by skill, company, industry, location or language, on the map or in a list.",
  },
  {
    icon: UsersRound,
    title: "Build teams from people you know",
    body: "Describe the roles you need and get ranked suggestions, plus the skill gaps in your network.",
  },
];

function Landing() {
  const user = useSessionUser();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link to="/" aria-label="Networking Map home">
          <Logo />
        </Link>
        <div className="flex items-center gap-2">
          {user ? (
            <Button asChild className="rounded-full">
              <Link to="/dashboard">Open my map</Link>
            </Button>
          ) : (
            <>
              <Button asChild variant="ghost" className="rounded-full">
                <Link to="/login">Log in</Link>
              </Button>
              <Button asChild className="rounded-full">
                <Link to="/register">Sign up</Link>
              </Button>
            </>
          )}
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-16 sm:px-6">
        <section className="grid items-center gap-10 pt-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:pt-16">
          <div>
            <p className="inline-flex rounded-full border border-ink/70 bg-card/70 px-3 py-1 text-xs font-semibold tracking-wide text-foreground uppercase">
              Works alongside LinkedIn
            </p>
            <h1 className="mt-5 text-4xl leading-[1.08] font-semibold text-foreground sm:text-5xl lg:text-6xl">
              Your network, at a glance.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              Professional Networking Map turns hundreds of connections into one picture: grouped by
              skill, linked up to friend-of-friend, and ready to search.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full">
                <Link to={user ? "/dashboard" : "/register"}>
                  {user ? "Open my map" : "Create your map"}
                </Link>
              </Button>
              {user ? null : (
                <Button asChild size="lg" variant="outline" className="rounded-full">
                  <Link to="/login">Log in</Link>
                </Button>
              )}
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Private by default — nobody sees your contacts unless you choose to share.
            </p>
          </div>

          <div className="glass-panel rounded-3xl p-3 sm:p-5">
            <NetworkIllustration className="h-auto w-full" />
          </div>
        </section>

        <section aria-label="What you can do" className="mt-16 grid gap-5 md:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, body }) => (
            <article key={title} className="glass-panel rounded-2xl p-6">
              <div className="flex size-11 items-center justify-center rounded-full border border-ink/80 bg-accent text-accent-foreground">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-foreground">{title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{body}</p>
            </article>
          ))}
        </section>
      </main>

      <footer className="border-t border-border/70 py-6 text-center text-sm text-muted-foreground">
        Professional Networking Map
      </footer>
    </div>
  );
}
