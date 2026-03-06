/**
 * localStorage utility helpers.
 *
 * These are thin wrappers around the native LocalStorage API that
 * provide safe JSON serialisation/deserialisation and unified error
 * handling. Prefer the `useLocalStorage` hook inside React components;
 * use these utilities in plain JS modules (e.g. service layers, tests).
 */

/**
 * Retrieve and deserialise a value from localStorage.
 *
 * @template T
 * @param {string} key
 * @param {T} [fallback=null] - Returned when the key is absent or parsing fails.
 * @returns {T}
 */
export function getItem(key, fallback = null) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw !== null ? JSON.parse(raw) : fallback;
  } catch (error) {
    console.warn(`localStorage.getItem: failed for key "${key}"`, error);
    return fallback;
  }
}

/**
 * Serialise and store a value in localStorage.
 *
 * @param {string} key
 * @param {unknown} value
 * @returns {boolean} `true` on success, `false` on failure.
 */
export function setItem(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn(`localStorage.setItem: failed for key "${key}"`, error);
    return false;
  }
}

/**
 * Remove a key from localStorage.
 *
 * @param {string} key
 * @returns {boolean} `true` on success, `false` on failure.
 */
export function removeItem(key) {
  try {
    window.localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.warn(`localStorage.removeItem: failed for key "${key}"`, error);
    return false;
  }
}

/**
 * Clear all keys from localStorage.
 *
 * @returns {boolean} `true` on success, `false` on failure.
 */
export function clear() {
  try {
    window.localStorage.clear();
    return true;
  } catch (error) {
    console.warn('localStorage.clear: failed', error);
    return false;
  }
}

/**
 * Check whether localStorage is available in the current environment.
 *
 * @returns {boolean}
 */
export function isAvailable() {
  try {
    const testKey = '__ls_test__';
    window.localStorage.setItem(testKey, '1');
    window.localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}
