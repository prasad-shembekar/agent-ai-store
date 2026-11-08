import { describe, expect, it } from "vitest";
import { loginSchema, registerSchema } from "./identity.schemas.js";

describe("identity request schemas", () => {
  it("normalizes email addresses", () => {
    expect(
      registerSchema.parse({
        email: " PERSON@EXAMPLE.COM ",
        displayName: "Person",
        password: "StrongPassword123",
      }).email,
    ).toBe("person@example.com");
  });
  it("requires a strong password on registration", () => {
    expect(
      registerSchema.safeParse({
        email: "person@example.com",
        displayName: "Person",
        password: "weak",
      }).success,
    ).toBe(false);
  });
  it("rejects unexpected fields", () => {
    expect(
      loginSchema.safeParse({
        email: "person@example.com",
        password: "password",
        isAdmin: true,
      }).success,
    ).toBe(false);
  });
});
