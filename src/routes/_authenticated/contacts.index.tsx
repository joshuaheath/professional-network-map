import { createFileRoute, Link } from "@tanstack/react-router";
import { Contact } from "lucide-react";

import { PagePlaceholder } from "@/components/page-placeholder";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/contacts/")({
  validateSearch: (s: Record<string, unknown>): { q?: string } => {
    const q = s["q"];
    return typeof q === "string" && q.trim() ? { q: q.trim().slice(0, 100) } : {};
  },
  head: () => ({
    meta: [
      { title: "Contacts — Professional Networking Map" },
      { name: "description", content: "Search, add and manage the people in your network." },
      { property: "og:title", content: "Contacts — Professional Networking Map" },
      { property: "og:description", content: "Search, add and manage the people in your network." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ContactsPage,
});

function ContactsPage() {
  const { q } = Route.useSearch();

  return (
    <PagePlaceholder
      icon={Contact}
      title="Contacts"
      description={
        q
          ? `Results for “${q}” will be listed here once contacts are available.`
          : "A searchable, sortable list of everyone in your network."
      }
      planned={[
        "Table with search, sorting and 50 rows per page",
        "Add, edit and delete contacts",
        "Import a LinkedIn CSV or load a demo network",
        "The same filters as the map",
      ]}
    >
      <Button asChild className="rounded-full">
        <Link to="/contacts/new">Add contact</Link>
      </Button>
      <Button asChild variant="outline" className="rounded-full">
        <Link to="/import">Import CSV</Link>
      </Button>
    </PagePlaceholder>
  );
}
