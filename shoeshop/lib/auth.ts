/**
 * lib/auth.ts — Authentication Configuration
 *
 * NextAuth handles the entire login/logout flow for us. We just need to
 * tell it:
 *   1. Which login methods to support (Google OAuth + email/password)
 *   2. Where to store sessions (our PostgreSQL database via Prisma)
 *   3. What extra info to attach to the session (like the user's role)
 *
 * HOW LOGIN WORKS:
 *   User clicks "Sign in with Google"
 *   → Google verifies them
 *   → NextAuth creates/updates a User row in our DB
 *   → NextAuth creates a Session row linked to that User
 *   → A session cookie is set in the browser
 *   → On every request, NextAuth reads the cookie and tells us who's logged in
 */

import { PrismaAdapter } from "@auth/prisma-adapter";
import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { z } from "zod";

// Validation schema for email/password login
const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const { handlers, signIn, signOut, auth } = NextAuth({
  // Use our Prisma database to store users, accounts, and sessions
  adapter: PrismaAdapter(prisma),

  providers: [
    // ── Google OAuth ─────────────────────────────────────────────────────
    // Users can sign in with their Google account.
    // You need GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in your .env file.
    // Get them from: https://console.cloud.google.com/
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),

    // ── Email + Password ─────────────────────────────────────────────────
    // Traditional login with email and password.
    // We hash passwords using bcrypt before storing — NEVER store plain text!
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // 1. Validate the input shape
        const parsed = credentialsSchema.safeParse(credentials);
        if (!parsed.success) return null;

        // 2. Look up the user in the database
        const user = await prisma.user.findUnique({
          where: { email: parsed.data.email },
        });
        if (!user || !user.password) return null;

        // 3. Compare the entered password against the stored hash
        const passwordMatch = await bcrypt.compare(
          parsed.data.password,
          user.password
        );
        if (!passwordMatch) return null;

        // 4. Return the user — NextAuth will create a session for them
        return user;
      },
    }),
  ],

  // ── Callbacks ──────────────────────────────────────────────────────────
  // Callbacks let us customize what data gets added to sessions and tokens.
  callbacks: {
    // Attach the user's database ID and role to their session token
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role;
      }
      return token;
    },

    // Make the ID and role available in the session object on the frontend
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
      }
      return session;
    },
  },

  // ── Custom Pages ───────────────────────────────────────────────────────
  // Tell NextAuth to use our own styled login page instead of the default one
  pages: {
    signIn: "/auth/login",
    error: "/auth/error",
  },

  // JWT strategy works better with Credentials provider
  session: { strategy: "jwt" },
});
