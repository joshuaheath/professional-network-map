import { createFileRoute, Link } from "@tanstack/react-router";
import { IdCard } from "lucide-react";

import { PagePlaceholder } from "@/components/page-placeholder";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/contacts/$id/")({
  head: () => ({
    meta: [
      { title: "Contact profile — Professional Networking Map" },
      { name: "description", content: "Everything you know about one contact." },
      { property: "og:title", content: "Contact profile — Professional Networking Map" },
      { property: "og:description", content: "Everything you know about one contact." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ContactProfilePage,
});

function ContactProfilePage() {
  const { id } = Route.useParams();

  return (
    <PagePlaceholder
      icon={IdCard}
      title="Contact profile"
      description="The full profile for one person in your network."
      planned={[
        "All profile details, skills and cluster",
        "Who this person knows, with add and remove",
        "The teams this person belongs to",
        "Edit and delete actions",
      ]}
    >
      <Button asChild className="rounded-full">
        <Link to="/contacts/$id/edit" params={{ id }}>
          Edit contact
        </Link>
      </Button>
      <Button asChild variant="outline" className="rounded-full">
        <Link to="/contacts">Back to contacts</Link>
      </Button>
    </PagePlaceholder>
  );
}
