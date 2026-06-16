/**
 * app/page.tsx — The Homepage (Route: /)
 *
 * In Next.js App Router, every file named `page.tsx` becomes a webpage.
 * This file is at the root, so it maps to the "/" URL (your homepage).
 *
 * For Phase 1, we're keeping it simple: just display the store name
 * centered on screen. In Phase 3, this will be replaced with a full
 * hero carousel, product rails, and category sections.
 *
 * This is a SERVER COMPONENT by default — it runs on the server,
 * not in the browser. That means it loads faster and is better for SEO.
 * We'll add "use client" in Phase 3 for interactive carousel components.
 */

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-white">
      {/* 
        Store Name Display
        - flex + items-center + justify-center = perfectly centered
        - The pink color is our brand accent (#ff3f6c) — same as Myntra's
        - font-bold + tracking-tight = strong, modern wordmark feel
      */}
      <div className="text-center space-y-4">
        {/* Logo / Store Name */}
        <h1
          className="text-6xl font-bold tracking-tight"
          style={{ color: "#ff3f6c" }}
        >
          SoleStore
        </h1>

        {/* Tagline */}
        <p className="text-xl text-gray-500 font-light">
          Premium Footwear · Free Delivery · Best Prices
        </p>

        {/* Small status badge — helpful during development */}
        <div className="mt-8 inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-600">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          Phase 1 Complete — Foundation Ready
        </div>
      </div>
    </main>
  );
}
