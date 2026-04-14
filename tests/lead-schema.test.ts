import { describe, expect, it } from "vitest";

import { leadSchema } from "../features/leads/validation";

describe("leadSchema", () => {
  it("accepts valid payload", () => {
    const parsed = leadSchema.safeParse({
      name: "Иван",
      phone: "+7 (900) 123-45-67",
      email: "test@example.com",
      route: "СПб -> Москва",
      cargoType: "Оборудование",
      consentGiven: true,
      honeypot: ""
    });

    expect(parsed.success).toBe(true);
  });

  it("rejects missing consent", () => {
    const parsed = leadSchema.safeParse({
      name: "Иван",
      phone: "+7 (900) 123-45-67",
      route: "СПб -> Москва",
      cargoType: "Оборудование",
      consentGiven: false
    });

    expect(parsed.success).toBe(false);
  });
});
