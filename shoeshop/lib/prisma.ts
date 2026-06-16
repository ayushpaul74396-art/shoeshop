/**
 * lib/prisma.ts — The Database Connection
 *
 * This file creates ONE shared connection to the database and reuses it
 * across the entire app. Without this, Next.js would open a new database
 * connection every time a page loads — which would quickly exhaust the
 * connection limit and crash your app.
 *
 * The `globalThis` trick prevents hot-reload in development from creating
 * multiple connections every time you save a file.
 */

import { PrismaClient } from "@prisma/client";

// Attach prisma to the global object so it survives hot reloads in dev
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"] // show SQL queries in terminal during dev
        : ["error"], // only show errors in production
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
