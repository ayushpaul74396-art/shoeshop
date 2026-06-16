/**
 * types/next-auth.d.ts — Extending NextAuth Types
 *
 * By default, NextAuth's `session.user` only includes: name, email, image.
 * We want to also include `id` and `role` so we can:
 *   - Know WHO is logged in (id)
 *   - Know if they're an ADMIN (role)
 *
 * This file tells TypeScript about those extra fields. Without it,
 * TypeScript would complain: "Property 'role' does not exist on type 'User'"
 *
 * This is called "module augmentation" — we're adding to an existing type
 * definition without modifying the original library.
 */

import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: string;
    } & DefaultSession["user"]; // keep the original name, email, image fields
  }

  interface User {
    role?: string;
    password?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    role?: string;
  }
}
