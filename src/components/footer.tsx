"use client";

import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "#destinations" },
  { label: "My Bookings", href: "#bookings" },
  { label: "My Profile", href: "#profile" },
];

const supportLinks = [
  { label: "Help Center", href: "#help-center" },
  { label: "Terms of Service", href: "#terms-of-service" },
  { label: "Privacy Policy", href: "#privacy-policy" },
];

function XIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4V8h4v1a6 6 0 0 1 2-1z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="bg-neutral-950 text-white">
      <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <p className="font-serif text-6xl font-bold tracking-tight sm:text-7xl">
          Wanderlast
        </p>
        <p className="mt-3 text-sm text-neutral-400">
          Your gateway to extraordinary travel experiences around the world.
        </p>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <h3 className="font-serif text-sm font-medium tracking-wide">
              NEWSLETTER
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-neutral-400">
              Subscribe for exclusive travel deals and inspiration.
            </p>
            {subscribed ? (
              <p className="mt-4 inline-flex items-center gap-2 text-sm text-emerald-400">
                <Check className="size-4" />
                You&apos;re subscribed. Welcome aboard!
              </p>
            ) : (
              <form
                className="mt-4 flex max-w-xs bg-neutral-800"
                onSubmit={(event) => {
                  event.preventDefault();
                  setSubscribed(true);
                }}
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  required
                  placeholder="Enter email"
                  className="w-full min-w-0 bg-transparent px-3 py-2.5 text-sm text-white outline-none placeholder:text-neutral-500"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="inline-flex shrink-0 items-center justify-center px-3 text-neutral-300 transition-colors hover:bg-neutral-700 hover:text-white"
                >
                  <ArrowUpRight className="size-4" />
                </button>
              </form>
            )}
          </div>

          <nav aria-label="Quick links">
            <h3 className="font-serif text-sm font-medium tracking-wide">
              QUICK LINKS
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-neutral-400">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Support">
            <h3 className="font-serif text-sm font-medium tracking-wide">
              SUPPORT
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-neutral-400">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-serif text-sm font-medium tracking-wide">
              CONTACT US
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-neutral-400">
              <li>
                <a
                  href="tel:+17869011622"
                  className="transition-colors hover:text-white"
                >
                  786 901 1622
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@wanderland.com"
                  className="transition-colors hover:text-white"
                >
                  info@wanderland.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex items-center justify-between border-t border-white/10 py-6">
          <p className="text-xs text-neutral-500">
            © 2025 Wanderlust. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-neutral-300">
            <a
              href="https://x.com"
              aria-label="Wanderlast on X"
              className="transition-colors hover:text-white"
            >
              <XIcon className="size-4" />
            </a>
            <a
              href="https://www.linkedin.com"
              aria-label="Wanderlast on LinkedIn"
              className="transition-colors hover:text-white"
            >
              <LinkedInIcon className="size-4" />
            </a>
            <a
              href="https://www.instagram.com"
              aria-label="Wanderlast on Instagram"
              className="transition-colors hover:text-white"
            >
              <InstagramIcon className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
