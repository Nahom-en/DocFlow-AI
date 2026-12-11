import { createAuthClient } from "better-auth/react";

// Same-origin app, so no baseURL is needed: requests go to /api/auth/*.
export const authClient = createAuthClient();
