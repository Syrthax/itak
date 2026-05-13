// Node.js 25 ships a native localStorage that requires --localstorage-file (SQLite).
// Without a valid path, the object exists but getItem/setItem are not functions.
// Next.js 15 dev overlay calls localStorage.getItem directly, crashing SSR.
// This polyfill replaces the broken native with a working in-memory Map.
if (
  typeof globalThis.localStorage === "undefined" ||
  typeof globalThis.localStorage.getItem !== "function"
) {
  const store = new Map();
  globalThis.localStorage = {
    getItem(key) { return store.has(String(key)) ? store.get(String(key)) : null; },
    setItem(key, value) { store.set(String(key), String(value)); },
    removeItem(key) { store.delete(String(key)); },
    clear() { store.clear(); },
    get length() { return store.size; },
    key(n) { return [...store.keys()][n] ?? null; },
  };
}
