/**
 * lib/utils.ts — Shared Helper Functions
 *
 * Small utility functions used across the entire app.
 * Putting them here avoids repeating the same logic in every file.
 */

import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * cn() — Combine CSS class names intelligently
 *
 * This is the standard utility for merging Tailwind classes.
 * It solves two problems:
 *   1. Conditional classes: cn("base", isActive && "text-pink-500")
 *   2. Conflicting Tailwind classes: cn("p-4", "p-2") → "p-2" (last wins)
 *
 * Example:
 *   cn("rounded px-4", variant === "primary" ? "bg-pink-500" : "bg-gray-200")
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * formatPrice() — Format a number as Indian Rupees
 *
 * Example: formatPrice(1999) → "₹1,999"
 * Example: formatPrice(12999.50) → "₹12,999.50"
 */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

/**
 * calculateDiscountedPrice() — Get the selling price after discount
 *
 * Example: calculateDiscountedPrice(2999, 20) → 2399.2
 */
export function calculateDiscountedPrice(
  basePrice: number,
  discountPercent: number
): number {
  return basePrice * (1 - discountPercent / 100);
}

/**
 * slugify() — Convert a string to a URL-friendly slug
 *
 * Example: slugify("Men's Running Shoes") → "mens-running-shoes"
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, "") // remove special characters
    .replace(/\s+/g, "-") // replace spaces with hyphens
    .replace(/-+/g, "-"); // collapse multiple hyphens
}

/**
 * truncate() — Shorten a string and add "..." if it's too long
 *
 * Example: truncate("Nike Air Max 270 Running Shoes", 20) → "Nike Air Max 270 Run..."
 */
export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength) + "...";
}

/**
 * generateSKU() — Create a unique stock keeping unit code
 *
 * Example: generateSKU("Nike Air Max", "Blue", "UK8") → "NIKEAIRMAX-BLUE-UK8-X3K2"
 */
export function generateSKU(
  productTitle: string,
  color: string,
  size: string
): string {
  const base = productTitle
    .replace(/[^a-zA-Z0-9]/g, "")
    .toUpperCase()
    .slice(0, 10);
  const randomSuffix = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${base}-${color.toUpperCase()}-${size.replace(" ", "")}-${randomSuffix}`;
}
