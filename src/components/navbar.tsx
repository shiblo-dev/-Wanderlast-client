"use client";

import { Menu, User, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/", active: true },
  { label: "Add Destinations", href: "/add-destination", active: false },
  { label: "My Bookings", href: "#bookings", active: false },
  { label: "All Destinations", href: "/all-destination", active: false },
];

const accountLinks = [
  { label: "Profile", href: "#profile", icon: true },
  { label: "Login", href: "#login", icon: false },
  { label: "Sign Up", href: "#signup", icon: false },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white">
      <nav className="grid h-14 grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6 lg:px-8">
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="mr-3 inline-flex size-9 items-center justify-center text-neutral-800 md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
          <ul className="hidden items-center gap-6 text-[13px] font-semibold text-neutral-900 md:flex lg:gap-8">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  aria-current={link.active ? "page" : undefined}
                  className={cn(
                    "transition-colors hover:text-[#0098b8]",
                    link.active &&
                      "text-[#0098b8] underline decoration-2 underline-offset-[6px]",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <Link
          href="/"
          className="justify-self-center text-lg font-bold tracking-tight text-[#0098b8]"
        >
          Wanderlast
        </Link>

        <ul className="hidden items-center justify-self-end gap-6 text-[13px] font-semibold text-neutral-900 md:flex lg:gap-8">
          {accountLinks.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0098b8]"
              >
                {link.icon && <User className="size-4" strokeWidth={2} />}
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <span className="md:hidden" />
      </nav>

      {open && (
        <div className="border-t border-neutral-200 bg-white px-4 py-3 md:hidden">
          <ul className="flex flex-col gap-1 text-sm font-semibold text-neutral-900">
            {[...navLinks, ...accountLinks].map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-1.5 rounded px-2 py-2 hover:bg-neutral-100",
                    "active" in link && link.active && "text-[#0098b8]",
                  )}
                >
                  {"icon" in link && link.icon && (
                    <User className="size-4" strokeWidth={2} />
                  )}
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
