import { describe, expect, it } from "vitest";
import { decideAccess } from "@/server/auth/permissions";

describe("decideAccess", () => {
  it("treats a missing session as unauthenticated", () => {
    expect(decideAccess(null, "document:upload")).toBe("unauthenticated");
    expect(decideAccess(undefined, "document:review")).toBe("unauthenticated");
  });

  it("allows a user whose role holds the permission", () => {
    expect(decideAccess({ role: "uploader" }, "document:upload")).toBe("allowed");
  });

  it("forbids a signed-in user whose role lacks the permission", () => {
    expect(decideAccess({ role: "uploader" }, "document:review")).toBe("forbidden");
  });

  it("forbids a signed-in user with a missing or unknown role", () => {
    expect(decideAccess({}, "document:upload")).toBe("forbidden");
    expect(decideAccess({ role: "superuser" }, "document:upload")).toBe("forbidden");
  });
});
