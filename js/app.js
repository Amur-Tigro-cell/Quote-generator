/**
 * app.js
 * Main application controller.
 * Wires together QuoteAPI, Favorites, and the DOM.
 */

const app = (() => {

  let currentQuote   = { text: '', author: '', source: '' };
  let currentCategory = 'inspire';

  // ── DOM refs ────────────────────────────────────────────────
  const quoteText    = document.getElementById('quoteText');
  const quoteAuthor  = document.getElementById('quoteAuthor');
  const quoteCat     = document.getElementById('quoteCategory');
  const newBtn       = document.getElementById('newQuoteBtn');
  const favIcon      = document.getElementById('favIcon');
  const statusMsg    = document.getElementById('statusMsg');
  const favSection   = document.getElementById('favoritesSection');
  const favList      = document.getElementById('favoritesList');
  const toastEl      = document.getElementById('toast');

  // ── Toast helper ────────────────────────────────────────────
  let _toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(_toastTimer);
    _toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  // ── Status bar ──────────────────────────────────────────────
  function setStatus(msg) { statusMsg.textContent = msg; }

  // ── Render quote ────────────────────────────────────────────
  function renderQuote(quote) {
    currentQuote = quote;
    quoteText.classList.add('loading');

    setTimeout(() => {
      quoteText.textContent  = quote.text;
      quoteAuthor.textContent = `— ${quote.author}`;
      quoteCat.textContent   = currentCategory;
      quoteText.classList.remove('loading');
      updateFavIcon();
      if (quote.source === 'fallback') {
        setStatus('Showing offline quote — API unavailable');
      } else {
        setStatus('');
      }
    }, 200);
  }

  // ── Fetch new quote ─────────────────────────────────────────
  async function fetchQuote() {
    newBtn.classList.add('spinning');
    setStatus('Fetching quote…');

    const quote = await QuoteAPI.getQuote(currentCategory);
    renderQuote(quote);

    newBtn.classList.remove('spinning');
  }

  // ── Copy to clipboard ───────────────────────────────────────
  function copyQuote() {
    if (!currentQuote.text) return;
    const text = `"${currentQuote.text}" — ${currentQuote.author}`;
    navigator.clipboard.writeText(text)
      .then(() => showToast('Copied to clipboard'))
      .catch(() => showToast('Copy failed'));
  }

  // ── Favorites ────────────────────────────────────────────────
  function updateFavIcon() {
    const saved = Favorites.isSaved(currentQuote.text);
    favIcon.textContent = saved ? '♥' : '♡';
  }

  function toggleFavorite() {
    if (!currentQuote.text) return;
    if (Favorites.isSaved(currentQuote.text)) {
      Favorites.remove(currentQuote.text);
      showToast('Removed from saved');
    } else {
      Favorites.add({ ...currentQuote, category: currentCategory });
      showToast('Quote saved!');
    }
    updateFavIcon();
    renderFavorites();
  }

  function renderFavorites() {
    const list = Favorites.load();
    if (!list.length) {
      favSection.style.display = 'none';
      return;
    }
    favSection.style.display = 'block';
    favList.innerHTML = list.map(q => `
      <div class="fav-item">
        <p class="fav-quote">"${escHtml(q.text)}"</p>
        <span class="fav-author">— ${escHtml(q.author)}</span>
        <button class="fav-remove" title="Remove" onclick="app.removeFavorite('${encodeURIComponent(q.text)}')">✕</button>
      </div>
    `).join('');
  }

  function removeFavorite(encodedText) {
    Favorites.remove(decodeURIComponent(encodedText));
    updateFavIcon();
    renderFavorites();
  }

  function clearFavorites() {
    if (!confirm('Clear all saved quotes?')) return;
    Favorites.clear();
    renderFavorites();
    updateFavIcon();
    showToast('All saved quotes cleared');
  }

  // ── Category select ─────────────────────────────────────────
  function setCategory(chipEl) {
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    chipEl.classList.add('active');
    currentCategory = chipEl.dataset.cat;
    fetchQuote();
  }

  // ── Utils ────────────────────────────────────────────────────
  function escHtml(str) {
    return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  // ── Init ─────────────────────────────────────────────────────
  function init() {
    fetchQuote();
    renderFavorites();
  }

  document.addEventListener('DOMContentLoaded', init);

  return { fetchQuote, copyQuote, toggleFavorite, removeFavorite, clearFavorites, setCategory };

})();
