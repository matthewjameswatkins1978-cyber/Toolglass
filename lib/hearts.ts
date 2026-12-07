/** Set only on an explicitly enabled build. No production endpoint by default. */
export function heartsOrigin(): string | undefined {
  const raw = process.env.TOOLGLASS_HEARTS_ORIGIN;
  if (!raw) return;
  try {
    const url = new URL(raw);
    if (url.protocol === 'https:' && !url.username && !url.password &&
        url.pathname === '/' && !url.search && !url.hash) return url.origin;
  } catch {
    // Fail closed on a misconfigured service URL.
  }
}
