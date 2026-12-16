import { createFileRoute, Link } from "@tanstack/react-router";
import { FileUp } from "lucide-react";

import { PagePlaceholder } from "@/components/page-placeholder";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/import")({
  head: () => ({
    meta: [
      { title: "Import connections — Professional Networking Map" },
      { name: "description", content: "Bring in your LinkedIn connections from a CSV file." },
      { property: "og:title", content: "Import connections — Professional Networking Map" },
      { property: "og:description", content: "Bring in your LinkedIn connections from a CSV file." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ImportPage,
});

function ImportPage() {
  return (
    <PagePlaceholder
      icon={FileUp}
      title="Import connections"
      description="A three-step wizard for bringing in your LinkedIn Connections export."
      planned={[
        "Upload the CSV file from LinkedIn",
        "Preview rows and match columns",
        "Duplicates flagged, cluster suggested per person",
        "Confirm and see what was imported or skipped",
      ]}
    >
      <Button asChild variant="outline" className="rounded-full">
        <Link to="/contacts">Back to contacts</Link>
      </Button>
    </PagePlaceholder>
  );
}
