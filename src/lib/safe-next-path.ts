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
