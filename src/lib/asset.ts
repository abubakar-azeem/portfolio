/**
 * Turns a path inside `public/` (e.g. "images/profile.webp") into a URL that
 * works no matter where the site is deployed (root domain or a sub-folder).
 */
export function asset(path: string): string {
  if (/^(https?:)?\/\//.test(path)) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}
