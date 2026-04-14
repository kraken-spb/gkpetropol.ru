import { describe, expect, it } from "vitest";

import { hashPassword, verifyPassword } from "../server/auth/password";

describe("password hashing", () => {
  it("verifies hashed password", () => {
    const hash = hashPassword("StrongPass123");

    expect(verifyPassword("StrongPass123", hash)).toBe(true);
    expect(verifyPassword("WrongPass", hash)).toBe(false);
  });
});
