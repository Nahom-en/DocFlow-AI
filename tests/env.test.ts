import { describe, expect, it } from "vitest";
import { parseEnv } from "@/env";

describe("parseEnv", () => {
  it("accepts a valid NODE_ENV", () => {
    expect(parseEnv({ NODE_ENV: "production" }).NODE_ENV).toBe("production");
  });

  it("defaults NODE_ENV to development when missing", () => {
    expect(parseEnv({}).NODE_ENV).toBe("development");
  });

  it("throws a readable error for an invalid NODE_ENV", () => {
    expect(() => parseEnv({ NODE_ENV: "banana" })).toThrow(/Invalid environment variables/);
  });
});
