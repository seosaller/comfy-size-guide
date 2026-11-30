import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Session, User } from "@supabase/supabase-js";

export function useAuth() {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    let revision = 0;
    let resolvedUserId: string | null | undefined;
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const resolveSession = (s: Session | null) => {
      setSession(s);
      setUser(s?.user ?? null);
      const nextUserId = s?.user.id ?? null;
      // Supabase can emit SIGNED_IN on tab focus and TOKEN_REFRESHED periodically.
      // Keep the guarded editor mounted for the same identity, including while its
      // first role lookup is in flight. A different identity still resets access.
      if (resolvedUserId !== undefined && resolvedUserId === nextUserId) return;
      resolvedUserId = nextUserId;
      const ticket = ++revision;
      setIsAdmin(false);
      setAuthError(null);
      setLoading(true);
      if (!s?.user) {
        setLoading(false);
        return;
      }
      // Run outside the auth callback to avoid blocking Supabase auth operations.
      const timer = setTimeout(async () => {
        timers.delete(timer);
        if (!active || ticket !== revision) return;
        try {
          const { data, error } = await supabase.from("user_roles")
            .select("role").eq("user_id", s.user.id).eq("role", "admin").maybeSingle();
          if (!active || ticket !== revision) return;
          if (error) throw error;
          setIsAdmin(Boolean(data));
        } catch {
          if (!active || ticket !== revision) return;
          setAuthError("We could not check your admin access. Please retry.");
        } finally {
          if (active && ticket === revision) setLoading(false);
        }
      }, 0);
      timers.add(timer);
    };

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, s) => {
      if (active) resolveSession(s);
    });
    supabase.auth.getSession().then(({ data, error }) => {
      // A newer auth event takes precedence over the initial session lookup.
      if (!active || revision !== 0) return;
      if (error) {
        setAuthError("We could not restore your session. Please retry.");
        setLoading(false);
      } else resolveSession(data.session);
    }).catch(() => {
      if (!active || revision !== 0) return;
      setAuthError("We could not restore your session. Please retry.");
      setLoading(false);
    });

    return () => {
      active = false;
      revision++;
      timers.forEach(clearTimeout);
      subscription.unsubscribe();
    };
  }, []);

  return { session, user, isAdmin, loading, authError };
}
