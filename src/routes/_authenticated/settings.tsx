import { createFileRoute } from "@tanstack/react-router";
import { Settings } from "lucide-react";

import { PagePlaceholder } from "@/components/page-placeholder";

export const Route = createFileRoute("/_authenticated/settings")({
  head: () => ({
    meta: [
      { title: "Settings — Professional Networking Map" },
      { name: "description", content: "Privacy, map defaults and your data." },
      { property: "og:title", content: "Settings — Professional Networking Map" },
      { property: "og:description", content: "Privacy, map defaults and your data." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <PagePlaceholder
      icon={Settings}
      title="Settings"
      description="Control your privacy, map defaults and data. Your network is private unless you choose to share it."
      planned={[
        "Profile visibility and network sharing (off by default)",
        "Default map depth: 1 or 2 levels",
        "Download all your contacts as a file",
        "Delete your account and everything you own",
      ]}
    />
  );
}
