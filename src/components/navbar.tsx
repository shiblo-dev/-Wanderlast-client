"use client";

import { LogOut, Menu, User, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/", active: true },
  { label: "All Destinations", href: "/all-destination", active: false },
  { label: "Add Destinations", href: "/add-destination", active: false },
  { label: "My Bookings", href: "/my-booking", active: false },
];

const guestAccountLinks = [
  { label: "Login", href: "/login" },
  { label: "Sign Up", href: "/signUp" },
];

type SessionUser = { name: string; image?: string | null };

function UserAvatar({ user }: { user: SessionUser }) {
  const initials = user.name
    ?.split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <Avatar size="sm" className="size-6">
      {user.image && (
        <AvatarImage src={user.image} alt={user.name ?? "Profile"} />
      )}
      <AvatarFallback>
        {initials ? initials : <User className="size-3.5" strokeWidth={2} />}
      </AvatarFallback>
    </Avatar>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const handleSignOut = async () => {
    await authClient.signOut();
    setOpen(false);
    router.push("/");
    router.refresh();
  };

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
          {isPending ? (
            <li aria-hidden="true">
              <span className="block size-8 animate-pulse rounded-full bg-neutral-200" />
            </li>
          ) : user ? (
            <>
              <li>
                <Link
                  href="#profile"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0098b8]"
                >
                  <UserAvatar user={user} />
                  Profile
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-[#0098b8]"
                >
                  <LogOut className="size-4" strokeWidth={2} />
                  Logout
                </button>
              </li>
            </>
          ) : (
            guestAccountLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0098b8]"
                >
                  {link.label}
                </Link>
              </li>
            ))
          )}
        </ul>
        <span className="md:hidden" />
      </nav>

      {open && (
        <div className="border-t border-neutral-200 bg-white px-4 py-3 md:hidden">
          <ul className="flex flex-col gap-1 text-sm font-semibold text-neutral-900">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-1.5 rounded px-2 py-2 hover:bg-neutral-100",
                    link.active && "text-[#0098b8]",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            {!isPending &&
              (user ? (
                <>
                  <li>
                    <Link
                      href="#profile"
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-1.5 rounded px-2 py-2 hover:bg-neutral-100"
                    >
                      <UserAvatar user={user} />
                      Profile
                    </Link>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="flex w-full cursor-pointer items-center gap-1.5 rounded px-2 py-2 text-left hover:bg-neutral-100"
                    >
                      <LogOut className="size-4" strokeWidth={2} />
                      Logout
                    </button>
                  </li>
                </>
              ) : (
                guestAccountLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-1.5 rounded px-2 py-2 hover:bg-neutral-100"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))
              ))}
          </ul>
        </div>
      )}
    </header>
  );
}
