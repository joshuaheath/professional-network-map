import { createFileRoute, Link } from "@tanstack/react-router";
import { UserRoundPen } from "lucide-react";

import { PagePlaceholder } from "@/components/page-placeholder";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/contacts/$id/edit")({
  head: () => ({
    meta: [
      { title: "Edit contact — Professional Networking Map" },
      { name: "description", content: "Update a contact in your network." },
      { property: "og:title", content: "Edit contact — Professional Networking Map" },
      { property: "og:description", content: "Update a contact in your network." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: EditContactPage,
});

function EditContactPage() {
  const { id } = Route.useParams();

  return (
    <PagePlaceholder
      icon={UserRoundPen}
      title="Edit contact"
      description="The form for updating a contact's details and skills."
      planned={[
        "The same fields as Add contact, filled in",
        "Change skills and primary cluster",
        "Inline checks on every field",
        "Changes show on the map straight away",
      ]}
    >
      <Button asChild variant="outline" className="rounded-full">
        <Link to="/contacts/$id" params={{ id }}>
          Back to profile
        </Link>
      </Button>
    </PagePlaceholder>
  );
}
