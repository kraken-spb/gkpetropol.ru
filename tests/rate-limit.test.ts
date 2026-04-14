import { describe, expect, it } from "vitest";

import { applyRateLimit, clearRateLimitStore } from "../server/rate-limit";

describe("rate limit", () => {
  it("limits after threshold", () => {
    clearRateLimitStore();

    let limited = false;

    for (let index = 0; index < 50; index += 1) {
      const result = applyRateLimit("test-key");
      if (result.limited) {
        limited = true;
        break;
      }
    }

    expect(limited).toBe(true);
  });
});
