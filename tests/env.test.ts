import { describe, expect, it } from "vitest";
import { parseEnv } from "@/env.schema";

const validEnv = {
  NODE_ENV: "test",
  DATABASE_URL: "postgresql://user:secret@localhost:5432/appdb",
};

describe("parseEnv", () => {
  it("accepts a valid environment", () => {
    const env = parseEnv(validEnv);
    expect(env.NODE_ENV).toBe("test");
    expect(env.DATABASE_URL).toBe(validEnv.DATABASE_URL);
  });

  it("defaults NODE_ENV to development when missing", () => {
    expect(parseEnv({ DATABASE_URL: validEnv.DATABASE_URL }).NODE_ENV).toBe("development");
  });

  it("throws a readable error for an invalid NODE_ENV", () => {
    expect(() => parseEnv({ ...validEnv, NODE_ENV: "banana" })).toThrow(
      /Invalid environment variables/,
    );
  });

  it("throws when DATABASE_URL is missing", () => {
    expect(() => parseEnv({ NODE_ENV: "test" })).toThrow(/DATABASE_URL/);
  });

  it("rejects a DATABASE_URL that is not a postgres URL", () => {
    expect(() => parseEnv({ ...validEnv, DATABASE_URL: "https://example.com" })).toThrow(
      /DATABASE_URL/,
    );
  });

  it("never includes the secret value in the error message", () => {
    const secret = "https://super-secret-value";
    try {
      parseEnv({ ...validEnv, DATABASE_URL: secret });
    } catch (error) {
      expect(String(error)).not.toContain(secret);
    }
  });
});
