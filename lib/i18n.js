import locales from '../locales/en.json';

/**
 * Resolve a dot-separated translation key from locales/en.json.
 * Falls back to defaultValue or the key itself if missing.
 */
export function t(key, defaultValue = '') {
  const keys = key.split('.');
  let current = locales;
  for (const k of keys) {
    if (current && current[k] !== undefined) {
      current = current[k];
    } else {
      return defaultValue || key;
    }
  }
  return current;
}

export { locales };
