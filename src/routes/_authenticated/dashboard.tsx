import { createFileRoute, Link } from "@tanstack/react-router";
import { Network } from "lucide-react";

import { PagePlaceholder } from "@/components/page-placeholder";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [
      { title: "Network at a glance — Professional Networking Map" },
      { name: "description", content: "Your professional network as an interactive map." },
      { property: "og:title", content: "Network at a glance — Professional Networking Map" },
      { property: "og:description", content: "Your professional network as an interactive map." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  return (
    <PagePlaceholder
      icon={Network}
      title="Network at a glance"
      description="Your interactive network map will live here, with you in the centre and your contacts grouped by skill."
      planned={[
        "Full-width map with labelled skill clusters",
        "Friend-of-friend lines with a depth switch",
        "Filters, cluster legend and map or list view",
        "Totals for contacts, clusters, teams and gaps",
      ]}
    >
      <Button asChild className="rounded-full">
        <Link to="/import">Import LinkedIn CSV</Link>
      </Button>
      <Button asChild variant="outline" className="rounded-full">
        <Link to="/contacts/new">Add contact</Link>
      </Button>
    </PagePlaceholder>
  );
}
