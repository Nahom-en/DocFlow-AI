import { describe, expect, it } from "vitest";
import { parseRoleArgs } from "@/server/auth/role-args";

describe("parseRoleArgs", () => {
  it("accepts an email and a known role", () => {
    expect(parseRoleArgs(["dev@docflow.test", "admin"])).toEqual({
      email: "dev@docflow.test",
      role: "admin",
    });
  });

  it("lowercases the email", () => {
    expect(parseRoleArgs(["Dev@DocFlow.test", "reviewer"]).email).toBe("dev@docflow.test");
  });

  it("rejects missing arguments", () => {
    expect(() => parseRoleArgs(["dev@docflow.test"])).toThrow(/Usage/);
    expect(() => parseRoleArgs([])).toThrow(/Usage/);
  });

  it("rejects extra arguments", () => {
    expect(() => parseRoleArgs(["dev@docflow.test", "admin", "extra"])).toThrow(/Usage/);
  });

  it("rejects an unknown role", () => {
    expect(() => parseRoleArgs(["dev@docflow.test", "superuser"])).toThrow(/role/);
  });

  it("rejects an invalid email", () => {
    expect(() => parseRoleArgs(["not-an-email", "admin"])).toThrow(/email/);
  });
});
