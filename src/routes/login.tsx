import { useState, type FormEvent } from "react";
import { createFileRoute, Link, redirect, useNavigate } from "@tanstack/react-router";

import { AuthShell, FieldError } from "@/components/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { fieldErrors, loginSchema, type FieldErrors } from "@/lib/validation/auth";

export const Route = createFileRoute("/login")({
  // The session lives in the browser, so this page decides where to go there.
  ssr: false,
  beforeLoad: async () => {
    const { data } = await supabase.auth.getSession();
    if (data.session) throw redirect({ to: "/dashboard" });
  },
  head: () => ({
    meta: [
      { title: "Log in — Professional Networking Map" },
      { name: "description", content: "Log in to see your professional network map." },
      { property: "og:title", content: "Log in — Professional Networking Map" },
      { property: "og:description", content: "Log in to see your professional network map." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LoginPage,
});

type Field = "email" | "password";

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<FieldErrors<Field>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setErrors(fieldErrors<Field>(parsed.error));
      return;
    }
    setErrors({});
    setSaving(true);
    const { error } = await supabase.auth.signInWithPassword(parsed.data);
    if (error) {
      setSaving(false);
      setFormError(
        error.code === "email_not_confirmed"
          ? "Please confirm your email first — check your inbox for the link we sent."
          : error.code === "invalid_credentials"
            ? "That email and password don't match. Please try again."
            : "We couldn't log you in. Please try again in a moment.",
      );
      return;
    }
    void navigate({ to: "/dashboard" });
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to open your network map."
      footer={
        <>
          New here?{" "}
          <Link to="/register" className="font-semibold text-primary underline-offset-4 hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className="mt-1.5 bg-card"
          />
          <FieldError id="email-error" message={errors.email} />
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? "password-error" : undefined}
            className="mt-1.5 bg-card"
          />
          <FieldError id="password-error" message={errors.password} />
        </div>
        {formError ? (
          <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {formError}
          </p>
        ) : null}
        <Button type="submit" disabled={saving} className="w-full rounded-full">
          {saving ? "Logging in…" : "Log in"}
        </Button>
      </form>
    </AuthShell>
  );
}
