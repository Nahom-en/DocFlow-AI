import { describe, expect, it } from "vitest";
import { hasPermission, isRole, permissions, roles } from "@/server/auth/permissions";

describe("hasPermission", () => {
  it("lets an uploader upload but not review or manage users", () => {
    expect(hasPermission("uploader", "document:upload")).toBe(true);
    expect(hasPermission("uploader", "document:review")).toBe(false);
    expect(hasPermission("uploader", "user:manage")).toBe(false);
  });

  it("lets a reviewer review but not upload or manage users", () => {
    expect(hasPermission("reviewer", "document:review")).toBe(true);
    expect(hasPermission("reviewer", "document:upload")).toBe(false);
    expect(hasPermission("reviewer", "user:manage")).toBe(false);
  });

  it("lets an admin do everything", () => {
    for (const permission of permissions) {
      expect(hasPermission("admin", permission)).toBe(true);
    }
  });

  it("denies everything for missing or unknown roles", () => {
    for (const role of [undefined, null, "", "superuser", "ADMIN", 42, {}]) {
      for (const permission of permissions) {
        expect(hasPermission(role, permission)).toBe(false);
      }
    }
  });
});

describe("isRole", () => {
  it("accepts exactly the known roles", () => {
    for (const role of roles) {
      expect(isRole(role)).toBe(true);
    }
    expect(isRole("admin ")).toBe(false);
  });
});
