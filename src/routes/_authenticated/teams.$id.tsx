import { createFileRoute, Link } from "@tanstack/react-router";
import { Puzzle } from "lucide-react";

import { PagePlaceholder } from "@/components/page-placeholder";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/teams/$id")({
  head: () => ({
    meta: [
      { title: "Team builder — Professional Networking Map" },
      { name: "description", content: "Define roles and find the best-matching contacts." },
      { property: "og:title", content: "Team builder — Professional Networking Map" },
      { property: "og:description", content: "Define roles and find the best-matching contacts." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: TeamBuilderPage,
});

function TeamBuilderPage() {
  return (
    <PagePlaceholder
      icon={Puzzle}
      title="Team builder"
      description="Define the roles a team needs and see who in your network fits best."
      planned={[
        "Team details and a roles editor",
        "Top 5 suggested contacts per role, with match score",
        "Warnings for skills nobody in your network has",
        "Show the team highlighted on the map",
      ]}
    >
      <Button asChild variant="outline" className="rounded-full">
        <Link to="/teams">Back to teams</Link>
      </Button>
    </PagePlaceholder>
  );
}
