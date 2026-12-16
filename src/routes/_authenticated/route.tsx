import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

import { AppNavbar } from "@/components/app-navbar";
import { supabase } from "@/integrations/supabase/client";

// Every page in this folder needs a signed-in user. The session lives in the browser,
// so the check runs there (ssr: false) before any child page renders.
export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const { data } = await supabase.auth.getUser();
    if (!data.user) throw redirect({ to: "/login" });
    return { user: data.user };
  },
  component: AuthenticatedLayout,
});

function AuthenticatedLayout() {
  const { user } = Route.useRouteContext();
  const metaName: unknown = user.user_metadata["full_name"];

  return (
    <div className="flex min-h-screen flex-col">
      <AppNavbar name={typeof metaName === "string" ? metaName : ""} email={user.email ?? ""} />
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
