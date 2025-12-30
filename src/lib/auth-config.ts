// lib/auth-config.ts
import { Auth0Client } from "@auth0/nextjs-auth0/server";

export const auth0 = new Auth0Client({
  // These will be picked up from your .env.local automatically
  // if they follow the AUTH0_ prefix convention.
});
