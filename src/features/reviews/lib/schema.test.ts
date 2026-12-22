import { describe, expect, it } from "vitest";

import { hideSchema, replySchema } from "@/features/reviews/lib/schema.ts";

describe("replySchema", () => {
  it("rejects an empty reply", () => {
    expect(replySchema().safeParse({ text: "" }).success).toBe(false);
    expect(replySchema().safeParse({ text: "   " }).success).toBe(false);
  });

  it("rejects 2001 characters", () => {
    expect(replySchema().safeParse({ text: "a".repeat(2001) }).success).toBe(
      false,
    );
  });

  it("accepts 2000 characters", () => {
    expect(replySchema().safeParse({ text: "a".repeat(2000) }).success).toBe(
      true,
    );
  });
});

describe("hideSchema", () => {
  it("rejects an empty reason", () => {
    expect(hideSchema().safeParse({ reason: "" }).success).toBe(false);
  });

  it("rejects 1001 characters and accepts 1000", () => {
    expect(hideSchema().safeParse({ reason: "a".repeat(1001) }).success).toBe(
      false,
    );
    expect(hideSchema().safeParse({ reason: "a".repeat(1000) }).success).toBe(
      true,
    );
  });
});
