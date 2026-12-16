import { createFileRoute } from "@tanstack/react-router";
import { UserRound } from "lucide-react";

import { PagePlaceholder } from "@/components/page-placeholder";

export const Route = createFileRoute("/_authenticated/profile")({
  head: () => ({
    meta: [
      { title: "My profile — Professional Networking Map" },
      { name: "description", content: "View and edit your own profile." },
      { property: "og:title", content: "My profile — Professional Networking Map" },
      { property: "og:description", content: "View and edit your own profile." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  return (
    <PagePlaceholder
      icon={UserRound}
      title="My profile"
      description="Your own details, as they appear at the centre of your map."
      planned={[
        "Name, job title, company and description",
        "Location, languages and contact details",
        "Your skills and certifications",
        "Upload a profile photo",
      ]}
    />
  );
}
