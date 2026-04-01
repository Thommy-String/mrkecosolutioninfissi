// Reads the basePath from next.config.js at build time.
// In Next.js, process.env.__NEXT_ROUTER_BASEPATH is not reliably available,
// so we hardcode it here in one place for easy maintenance.

const BASE_PATH = '/mrkinfissi';

/**
 * Prefix a local asset path with the basePath.
 * External URLs (http/https) are returned unchanged.
 * @param {string} path
 * @returns {string}
 */
export function withBase(path) {
  if (!path) return path;
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  if (path.startsWith(BASE_PATH)) return path; // already prefixed
  return `${BASE_PATH}${path}`;
}

export default BASE_PATH;
