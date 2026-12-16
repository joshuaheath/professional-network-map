import { describe, expect, it } from "vitest";

import { passwordSchema, registerSchema } from "@/lib/validation/auth";

describe("password rule: at least 8 characters with 1 letter and 1 number", () => {
  it("accepts a password that meets the rule", () => {
    expect(passwordSchema.safeParse("network42").success).toBe(true);
  });

  it("rejects fewer than 8 characters", () => {
    expect(passwordSchema.safeParse("abc1234").success).toBe(false);
  });

  it("rejects a password with no number", () => {
    expect(passwordSchema.safeParse("onlyletters").success).toBe(false);
  });

  it("rejects a password with no letter", () => {
    expect(passwordSchema.safeParse("1234567890").success).toBe(false);
  });
});

describe("registration form", () => {
  const valid = {
    fullName: "Anne-Marie O'Neil",
    email: "anne@example.com",
    password: "network42",
    confirmPassword: "network42",
  };

  it("accepts valid details", () => {
    expect(registerSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects an invalid email", () => {
    expect(registerSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });

  it("rejects passwords that do not match", () => {
    expect(registerSchema.safeParse({ ...valid, confirmPassword: "network43" }).success).toBe(false);
  });
});
