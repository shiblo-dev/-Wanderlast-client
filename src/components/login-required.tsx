import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck2,
  Check,
  LockKeyhole,
  MapPin,
  PlusCircle,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { withNextPath } from "@/lib/safe-next-path";
import { cn } from "@/lib/utils";

const loginPerks = [
  { icon: CalendarCheck2, label: "Book trips and manage your bookings" },
  { icon: PlusCircle, label: "Add new travel destinations" },
  { icon: ShieldCheck, label: "Your account keeps everything secure" },
];

/** Human-readable label for the page the user was trying to open. */
function intendedPageLabel(nextPath: string): string | null {
  const pathname = nextPath.split(/[?#]/)[0] ?? nextPath;
  if (pathname === "/" || pathname === "") return null;
  if (pathname === "/add-destination") return "Add Destination";
  if (pathname === "/my-booking") return "My Bookings";
  if (pathname.startsWith("/all-destination/")) return "Destination Details";
  if (pathname === "/all-destination") return "All Destinations";
  return pathname.replace(/^\//, "").replace(/-/g, " ");
}

type LoginRequiredProps = {
  /** Sanitized path the user originally wanted (already passed through `getSafeNextPath`). */
  nextPath?: string;
};

/**
 * Shown when a logged-out user opens a members-only page.
 * Tells them to log in first, then sends them back to `nextPath` afterwards.
 */
export default function LoginRequired({ nextPath = "/" }: LoginRequiredProps) {
  const intendedPage = intendedPageLabel(nextPath);
  const loginHref = withNextPath("/login", nextPath);
  const signUpHref = withNextPath("/signUp", nextPath);

  return (
    <section className="relative overflow-hidden">
      {/* Soft travel-photo backdrop, kept subtle so the card stays readable. */}
      <div aria-hidden="true" className="absolute inset-0">
        <Image
          src="/Banner.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/85 to-background" />
      </div>

      <div className="relative mx-auto w-full max-w-md px-4 py-14 sm:px-6 sm:py-20">
        <Card className="shadow-lg shadow-[#0098b8]/5 ring-[#0098b8]/15">
          <CardHeader className="items-center text-center">
            <span className="mb-2 inline-flex size-14 items-center justify-center rounded-full bg-[#0098b8]/10 text-[#0098b8]">
              <LockKeyhole aria-hidden="true" className="size-6" />
            </span>
            <Badge
              variant="secondary"
              className="bg-[#0098b8]/10 font-semibold tracking-wider text-[#0098b8] uppercase"
            >
              Members only
            </Badge>
            <CardTitle className="font-serif text-3xl font-medium tracking-tight text-balance text-foreground">
              Login first to access this page
            </CardTitle>
            <CardDescription className="max-w-sm text-sm leading-relaxed">
              You&apos;re not logged in yet. Please log in with your account —
              we&apos;ll take you straight back here once you&apos;re done.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {intendedPage && (
              <p className="flex items-center justify-center gap-1.5 rounded-full border border-dashed border-[#0098b8]/40 bg-[#0098b8]/5 px-3 py-1.5 text-xs font-medium text-neutral-700">
                <MapPin
                  aria-hidden="true"
                  className="size-3.5 shrink-0 text-[#0098b8]"
                />
                <span>
                  You were heading to{" "}
                  <span className="font-semibold text-neutral-900 capitalize">
                    {intendedPage}
                  </span>
                </span>
              </p>
            )}

            <ul className="space-y-2.5 text-sm text-neutral-600">
              {loginPerks.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2.5">
                  <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-[#0098b8]/10 text-[#0098b8]">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  {label}
                  <Check
                    aria-hidden="true"
                    className="ml-auto size-4 shrink-0 text-[#0098b8]"
                  />
                </li>
              ))}
            </ul>

            <div className="space-y-3">
              <Link
                href={loginHref}
                className={cn(
                  buttonVariants(),
                  "h-11 w-full rounded-md bg-[#0098b8] text-white hover:bg-[#00829d]",
                )}
              >
                <LockKeyhole data-icon="inline-start" />
                Login to continue
                <ArrowRight data-icon="inline-end" />
              </Link>
              <Link
                href={signUpHref}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "h-11 w-full rounded-md",
                )}
              >
                Create a new account
              </Link>
              <p className="pt-1 text-center text-xs text-muted-foreground">
                New to Wanderlast? Signing up takes less than a minute — no card
                required.
              </p>
            </div>

            <div className="flex items-center justify-between border-t pt-4 text-[13px] font-medium">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-neutral-600 transition-colors hover:text-[#0098b8]"
              >
                <ArrowLeft aria-hidden="true" className="size-3.5" />
                Back to Home
              </Link>
              <Link
                href="/all-destination"
                className="text-[#0098b8] transition-colors hover:text-[#00829d] hover:underline"
              >
                Browse destinations
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
