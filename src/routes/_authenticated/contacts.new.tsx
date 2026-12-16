import { createFileRoute, Link } from "@tanstack/react-router";
import { UserRoundPlus } from "lucide-react";

import { PagePlaceholder } from "@/components/page-placeholder";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/contacts/new")({
  head: () => ({
    meta: [
      { title: "Add contact — Professional Networking Map" },
      { name: "description", content: "Add a new person to your network." },
      { property: "og:title", content: "Add contact — Professional Networking Map" },
      { property: "og:description", content: "Add a new person to your network." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: NewContactPage,
});

function NewContactPage() {
  return (
    <PagePlaceholder
      icon={UserRoundPlus}
      title="Add contact"
      description="The form for adding someone to your network by hand."
      planned={[
        "Name, job title, company and contact details",
        "Skills and certifications from the catalogue",
        "Primary skill cluster for the map",
        "Inline checks on every field",
      ]}
    >
      <Button asChild variant="outline" className="rounded-full">
        <Link to="/contacts">Back to contacts</Link>
      </Button>
    </PagePlaceholder>
  );
}
