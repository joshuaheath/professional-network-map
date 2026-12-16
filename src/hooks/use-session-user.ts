import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

/** For public pages only: shows whether someone is signed in, after the page has loaded. */
export function useSessionUser(): User | null {
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    let active = true;
    void supabase.auth.getSession().then(({ data }) => {
      if (active) setUser(data.session?.user ?? null);
    });
    return () => {
      active = false;
    };
  }, []);
  return user;
}
