import { z } from "zod";

// Rules from the PRD "Validation Rules" section.
export const emailSchema = z
  .string()
  .trim()
  .min(1, "Enter your email address")
  .max(255, "Email is too long")
  .email("Enter a valid email address");

export const passwordSchema = z
  .string()
  .min(8, "Use at least 8 characters")
  .max(72, "Use at most 72 characters")
  .regex(/[A-Za-z]/, "Include at least 1 letter")
  .regex(/[0-9]/, "Include at least 1 number");

export const fullNameSchema = z
  .string()
  .trim()
  .min(1, "Enter your name")
  .max(100, "Name is too long")
  .regex(/^[\p{L}\s'-]+$/u, "Use letters, spaces, hyphens and apostrophes only");

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Enter your password"),
});

export const registerSchema = z
  .object({
    fullName: fullNameSchema,
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((v) => v.password === v.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

export type FieldErrors<T extends string> = Partial<Record<T, string>>;

/** First message per field, for inline display next to each input. */
export function fieldErrors<T extends string>(error: z.ZodError): FieldErrors<T> {
  const out: Partial<Record<string, string>> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "");
    if (key && out[key] === undefined) out[key] = issue.message;
  }
  return out as FieldErrors<T>;
}
