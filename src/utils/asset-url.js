/**
 * Resolves the application's base mount path automatically across root domains
 * (Nginx, Hostinger, Vercel Static, Vite Dev/Preview) and subpath mounts (e.g. GitHub Pages).
 */
export function getAppBasePath() {
  const configuredBase = import.meta.env?.BASE_URL;
  // Standalone preview builds (hash routing, relative base) resolve assets relative to index.html
  if (configuredBase === './' && import.meta.env?.VITE_HASH_ROUTER) {
    return './';
  }
  if (configuredBase && configuredBase !== './') {
    return configuredBase.endsWith('/') ? configuredBase : `${configuredBase}/`;
  }

  if (import.meta.env.SSR || import.meta.env.DEV || typeof window === 'undefined') {
    return '/';
  }

  return '/';
}

/**
 * Resolves a public asset path (e.g. '/images/hero.webp') against the active mount base.
 * Leaves external http(s), data, blob, tel, and mailto URLs untouched.
 */
export function assetUrl(path) {
  if (!path) return path;
  if (/^(https?:|data:|blob:|mailto:|tel:)/i.test(path)) {
    return path;
  }

  const base = getAppBasePath();
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanRelative = String(path).replace(/^\/+/, '');
  return `${normalizedBase}${cleanRelative}`;
}

/**
 * Strips the deployment base prefix (if hosted in a subdirectory) from a browser pathname.
 */
export function stripAppBase(rawPathname = '/') {
  const base = getAppBasePath();
  const pathname = String(rawPathname || '/');

  if (base !== '/' && pathname.startsWith(base)) {
    const remainder = pathname.slice(base.length - 1);
    return remainder || '/';
  }

  const baseWithoutTrailing = base.length > 1 ? base.replace(/\/+$/, '') : '';
  if (baseWithoutTrailing && pathname === baseWithoutTrailing) {
    return '/';
  }

  return pathname;
}

/**
 * Prepends the deployment base prefix to an internal route (e.g. '/about' -> '/Artifino/about').
 */
export function withAppBase(appPath = '/') {
  const base = getAppBasePath();
  if (base === '/') return appPath;
  const normalizedBase = base.replace(/\/+$/, '');
  if (appPath === '/') return `${normalizedBase}/`;
  return `${normalizedBase}${appPath.startsWith('/') ? appPath : `/${appPath}`}`;
}
