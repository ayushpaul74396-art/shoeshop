/**
 * middleware.ts — Route Protection
 *
 * This file runs on EVERY request before it reaches your page.
 * Think of it as a security guard at the door.
 *
 * It handles two things:
 *   1. Protects /admin routes — only ADMIN users can access them
 *   2. Protects /account routes — only logged-in users can access them
 *
 * If an unauthenticated user tries to visit /account/orders, they get
 * redirected to the login page automatically.
 *
 * HOW IT WORKS:
 *   Browser requests /admin/products
 *   → Middleware runs first
 *   → Checks the session token in the cookie
 *   → If no valid session → redirect to /auth/login
 *   → If session exists but role !== ADMIN → redirect to /
 *   → If ADMIN → allow through to the page
 */

import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const { nextUrl, auth: session } = req;
  const isLoggedIn = !!session?.user;
  const isAdmin = session?.user?.role === "ADMIN";

  // Routes that require the user to be logged in
  const isAccountRoute = nextUrl.pathname.startsWith("/account");
  const isCheckoutRoute = nextUrl.pathname.startsWith("/checkout");

  // Routes that require the user to be an admin
  const isAdminRoute = nextUrl.pathname.startsWith("/admin");

  // Redirect to login if trying to access protected routes without logging in
  if ((isAccountRoute || isCheckoutRoute) && !isLoggedIn) {
    const loginUrl = new URL("/auth/login", nextUrl.origin);
    loginUrl.searchParams.set("callbackUrl", nextUrl.pathname); // remember where they were going
    return NextResponse.redirect(loginUrl);
  }

  // Redirect to homepage if a non-admin tries to access the admin panel
  if (isAdminRoute && !isAdmin) {
    return NextResponse.redirect(new URL("/", nextUrl.origin));
  }

  return NextResponse.next();
});

// Tell Next.js which routes to run this middleware on.
// We skip static files and images to keep things fast.
export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
