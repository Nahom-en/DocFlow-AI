import { describe, expect, it } from "vitest";
import { parseEnv } from "@/env.schema";

const validEnv = {
  NODE_ENV: "test",
  DATABASE_URL: "postgresql://user:secret@localhost:5432/appdb",
  BETTER_AUTH_SECRET: "x".repeat(32),
  BETTER_AUTH_URL: "http://localhost:3000",
};

describe("parseEnv", () => {
  it("accepts a valid environment", () => {
    const env = parseEnv(validEnv);
    expect(env.NODE_ENV).toBe("test");
    expect(env.DATABASE_URL).toBe(validEnv.DATABASE_URL);
    expect(env.BETTER_AUTH_URL).toBe(validEnv.BETTER_AUTH_URL);
  });

  it("defaults NODE_ENV to development when missing", () => {
    expect(parseEnv({ ...validEnv, NODE_ENV: undefined }).NODE_ENV).toBe("development");
  });

  it("throws a readable error for an invalid NODE_ENV", () => {
    expect(() => parseEnv({ ...validEnv, NODE_ENV: "banana" })).toThrow(
      /Invalid environment variables/,
    );
  });

  it("throws when DATABASE_URL is missing", () => {
    expect(() => parseEnv({ ...validEnv, DATABASE_URL: undefined })).toThrow(/DATABASE_URL/);
  });

  it("rejects a DATABASE_URL that is not a postgres URL", () => {
    expect(() => parseEnv({ ...validEnv, DATABASE_URL: "https://example.com" })).toThrow(
      /DATABASE_URL/,
    );
  });

  it("throws when BETTER_AUTH_SECRET is missing", () => {
    expect(() => parseEnv({ ...validEnv, BETTER_AUTH_SECRET: undefined })).toThrow(
      /BETTER_AUTH_SECRET/,
    );
  });

  it("rejects a BETTER_AUTH_SECRET shorter than 32 characters", () => {
    expect(() => parseEnv({ ...validEnv, BETTER_AUTH_SECRET: "x".repeat(31) })).toThrow(
      /BETTER_AUTH_SECRET/,
    );
  });

  it("rejects a BETTER_AUTH_URL that is not a URL", () => {
    expect(() => parseEnv({ ...validEnv, BETTER_AUTH_URL: "not-a-url" })).toThrow(
      /BETTER_AUTH_URL/,
    );
  });

  it("never includes secret values in the error message", () => {
    const badDbUrl = "https://super-secret-value";
    const badSecret = "tooshortsecret123";
    try {
      parseEnv({ ...validEnv, DATABASE_URL: badDbUrl, BETTER_AUTH_SECRET: badSecret });
    } catch (error) {
      expect(String(error)).not.toContain(badDbUrl);
      expect(String(error)).not.toContain(badSecret);
    }
  });
});
