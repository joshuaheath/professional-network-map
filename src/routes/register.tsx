import { useState, type FormEvent } from "react";
import { createFileRoute, Link, redirect, useNavigate } from "@tanstack/react-router";
import { MailCheck } from "lucide-react";

import { AuthShell, FieldError } from "@/components/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { fieldErrors, registerSchema, type FieldErrors } from "@/lib/validation/auth";

export const Route = createFileRoute("/register")({
  // The session lives in the browser, so this page decides where to go there.
  ssr: false,
  beforeLoad: async () => {
    const { data } = await supabase.auth.getSession();
    if (data.session) throw redirect({ to: "/dashboard" });
  },
  head: () => ({
    meta: [
      { title: "Sign up — Professional Networking Map" },
      { name: "description", content: "Create your account and start mapping your professional network." },
      { property: "og:title", content: "Sign up — Professional Networking Map" },
      {
        property: "og:description",
        content: "Create your account and start mapping your professional network.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: RegisterPage,
});

type Field = "fullName" | "email" | "password" | "confirmPassword";

function RegisterPage() {
  const navigate = useNavigate();
  const [values, setValues] = useState<Record<Field, string>>({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<FieldErrors<Field>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);

  const set = (field: Field) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setValues((prev) => ({ ...prev, [field]: e.target.value }));

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    const parsed = registerSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(fieldErrors<Field>(parsed.error));
      return;
    }
    setErrors({});
    setSaving(true);
    const { data, error } = await supabase.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: {
        emailRedirectTo: window.location.origin,
        data: { full_name: parsed.data.fullName },
      },
    });
    setSaving(false);
    if (error) {
      setFormError(
        error.code === "user_already_exists"
          ? "An account with this email already exists. Try logging in instead."
          : error.code === "weak_password"
            ? "That password is too common or has appeared in a data leak. Please choose a different one."
            : "We couldn't create your account. Please try again in a moment.",
      );
      return;
    }
    if (data.session) {
      void navigate({ to: "/dashboard" });
      return;
    }
    // No session yet: the account exists but the email still needs confirming.
    setSentTo(parsed.data.email);
  }

  const footer = (
    <>
      Already have an account?{" "}
      <Link to="/login" className="font-semibold text-primary underline-offset-4 hover:underline">
        Log in
      </Link>
    </>
  );

  if (sentTo) {
    return (
      <AuthShell title="Check your email" subtitle="One more step before your map opens." footer={footer}>
        <div className="flex gap-3 rounded-xl bg-accent/60 p-4 text-sm text-accent-foreground">
          <MailCheck className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <p className="min-w-0">
            We sent a confirmation link to <strong className="break-all">{sentTo}</strong>. Open it,
            then log in.
          </p>
        </div>
      </AuthShell>
    );
  }

  const fields: Array<{ name: Field; label: string; type: string; autoComplete: string; hint?: string }> = [
    { name: "fullName", label: "Full name", type: "text", autoComplete: "name" },
    { name: "email", label: "Email", type: "email", autoComplete: "email" },
    {
      name: "password",
      label: "Password",
      type: "password",
      autoComplete: "new-password",
      hint: "At least 8 characters, with a letter and a number.",
    },
    { name: "confirmPassword", label: "Confirm password", type: "password", autoComplete: "new-password" },
  ];

  return (
    <AuthShell
      title="Create your account"
      subtitle="Start mapping your professional network."
      footer={footer}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {fields.map((f) => (
          <div key={f.name}>
            <Label htmlFor={f.name}>{f.label}</Label>
            <Input
              id={f.name}
              type={f.type}
              autoComplete={f.autoComplete}
              value={values[f.name]}
              onChange={set(f.name)}
              aria-invalid={Boolean(errors[f.name])}
              aria-describedby={errors[f.name] ? `${f.name}-error` : undefined}
              className="mt-1.5 bg-card"
            />
            {f.hint && !errors[f.name] ? (
              <p className="mt-1.5 text-xs text-muted-foreground">{f.hint}</p>
            ) : null}
            <FieldError id={`${f.name}-error`} message={errors[f.name]} />
          </div>
        ))}
        {formError ? (
          <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {formError}
          </p>
        ) : null}
        <Button type="submit" disabled={saving} className="w-full rounded-full">
          {saving ? "Creating account…" : "Sign up"}
        </Button>
      </form>
    </AuthShell>
  );
}
