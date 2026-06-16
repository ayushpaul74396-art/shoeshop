/**
 * app/api/auth/[...nextauth]/route.ts — The Auth API Endpoints
 *
 * This single file handles ALL authentication routes automatically:
 *   GET  /api/auth/signin        → show the sign-in page
 *   POST /api/auth/signin        → process login
 *   GET  /api/auth/signout       → sign out
 *   GET  /api/auth/session       → return current session data
 *   GET  /api/auth/callback/*    → handle OAuth callbacks from Google
 *
 * The `handlers` object from our auth config exports GET and POST functions
 * that Next.js maps to the above routes automatically.
 */

export { handlers as GET, handlers as POST } from "@/lib/auth";
