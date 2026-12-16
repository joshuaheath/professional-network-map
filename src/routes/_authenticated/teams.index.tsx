import { createFileRoute } from "@tanstack/react-router";
import { UsersRound } from "lucide-react";

import { PagePlaceholder } from "@/components/page-placeholder";

export const Route = createFileRoute("/_authenticated/teams/")({
  head: () => ({
    meta: [
      { title: "Teams — Professional Networking Map" },
      { name: "description", content: "Build project teams from people in your network." },
      { property: "og:title", content: "Teams — Professional Networking Map" },
      { property: "og:description", content: "Build project teams from people in your network." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: TeamsPage,
});

function TeamsPage() {
  return (
    <PagePlaceholder
      icon={UsersRound}
      title="Teams"
      description="Hypothetical project teams you put together from your contacts."
      planned={[
        "A card per team with member count",
        "How much of each team's needed skills is covered",
        "Create, rename and delete teams",
        "Open a team to staff its roles",
      ]}
    />
  );
}
