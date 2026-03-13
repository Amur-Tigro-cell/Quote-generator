/**
 * favorites.js
 * Manages saved/favorite quotes using localStorage.
 */

const Favorites = (() => {
  const KEY = 'quotidian_favorites';

  function load() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || [];
    } catch {
      return [];
    }
  }

  function save(list) {
    localStorage.setItem(KEY, JSON.stringify(list));
  }

  function add(quote) {
    const list = load();
    // Avoid duplicates by text
    if (list.some(q => q.text === quote.text)) return false;
    list.unshift({ ...quote, savedAt: Date.now() });
    save(list);
    return true;
  }

  function remove(text) {
    const list = load().filter(q => q.text !== text);
    save(list);
  }

  function isSaved(text) {
    return load().some(q => q.text === text);
  }

  function clear() {
    localStorage.removeItem(KEY);
  }

  return { load, add, remove, isSaved, clear };
})();
