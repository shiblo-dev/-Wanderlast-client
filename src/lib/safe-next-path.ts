/**
 * Validate a user-supplied `next` / callback path before redirecting to it.
 *
 * Only same-site absolute paths are allowed, so a crafted link such as
 * `/login?next=https://evil.example` or `?next=//evil.example` cannot turn
 * the post-login redirect into an open redirect. Auth pages are rejected
 * too, otherwise a successful login could bounce straight back to the
 * login page (or loop through the login-required page).
 */
const AUTH_PATHS = ["/login", "/signUp", "/login-required"];

export function getSafeNextPath(value: string | string[] | undefined): string {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) return "/";

  const trimmed = raw.trim();
  // Must be a single-slash absolute path on this site.
  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) return "/";

  const pathname = trimmed.split(/[?#]/)[0] ?? "/";
  if (AUTH_PATHS.includes(pathname)) return "/";

  return trimmed;
}

/** Build `/login?next=…` (or `/signUp?next=…`) links, omitting `next` for home. */
export function withNextPath(basePath: string, nextPath?: string): string {
  if (!nextPath || nextPath === "/") return basePath;
  return `${basePath}?next=${encodeURIComponent(nextPath)}`;
}
