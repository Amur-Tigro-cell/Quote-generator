/**
 * api.js
 * Handles all external API communication.
 * Primary: ZenQuotes API (https://zenquotes.io)
 * Fallback: Curated offline quotes if API is unavailable.
 */

const QuoteAPI = (() => {

  // ZenQuotes API — free, no key required
  // Direct calls are blocked by CORS in browser, so we use a public CORS proxy
  const PROXY = 'https://api.allorigins.win/get?url=';
  const BASE   = 'https://zenquotes.io/api';

  const ENDPOINTS = {
    random:   `${BASE}/random`,
    inspire:  `${BASE}/quotes/inspire`,
    life:     `${BASE}/quotes/life`,
    wisdom:   `${BASE}/quotes/wisdom`,
    success:  `${BASE}/quotes/success`,
    love:     `${BASE}/quotes/love`,
    happiness:`${BASE}/quotes/happiness`,
  };

  // Offline fallback pool (shown when API is unreachable)
  const FALLBACK = [
    { q: "The only way to do great work is to love what you do.", a: "Steve Jobs" },
    { q: "In the middle of every difficulty lies opportunity.", a: "Albert Einstein" },
    { q: "It does not matter how slowly you go as long as you do not stop.", a: "Confucius" },
    { q: "Life is what happens when you're busy making other plans.", a: "John Lennon" },
    { q: "The future belongs to those who believe in the beauty of their dreams.", a: "Eleanor Roosevelt" },
    { q: "It is during our darkest moments that we must focus to see the light.", a: "Aristotle" },
    { q: "Spread love everywhere you go. Let no one ever come to you without leaving happier.", a: "Mother Teresa" },
    { q: "When you reach the end of your rope, tie a knot in it and hang on.", a: "Franklin D. Roosevelt" },
    { q: "Always remember that you are absolutely unique. Just like everyone else.", a: "Margaret Mead" },
    { q: "Don't judge each day by the harvest you reap but by the seeds that you plant.", a: "Robert Louis Stevenson" },
    { q: "The best time to plant a tree was 20 years ago. The second best time is now.", a: "Chinese Proverb" },
    { q: "An unexamined life is not worth living.", a: "Socrates" },
    { q: "Spread your wings and let the fairy in you fly.", a: "Anthony T. Hincks" },
    { q: "We know what we are, but know not what we may be.", a: "William Shakespeare" },
    { q: "To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.", a: "Ralph Waldo Emerson" },
    { q: "Two roads diverged in a wood, and I took the one less traveled by.", a: "Robert Frost" },
    { q: "You only live once, but if you do it right, once is enough.", a: "Mae West" },
    { q: "In three words I can sum up everything I've learned about life: it goes on.", a: "Robert Frost" },
    { q: "If you want to live a happy life, tie it to a goal, not to people or things.", a: "Albert Einstein" },
    { q: "Never let the fear of striking out keep you from playing the game.", a: "Babe Ruth" },
  ];

  let _fallbackIndex = Math.floor(Math.random() * FALLBACK.length);

  async function fetchFromAPI(category = 'inspire') {
    const endpoint = ENDPOINTS[category] || ENDPOINTS.inspire;
    const proxyURL = `${PROXY}${encodeURIComponent(endpoint)}`;

    const res = await fetch(proxyURL, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const outer = await res.json();
    const data = JSON.parse(outer.contents);

    if (!Array.isArray(data) || !data.length) throw new Error('Empty response');

    // Pick a random quote from the array returned
    const item = data[Math.floor(Math.random() * data.length)];
    return {
      text:   item.q || item.quote || 'No quote found.',
      author: item.a || item.author || 'Unknown',
      source: 'api',
    };
  }

  function getFallback() {
    const item = FALLBACK[_fallbackIndex % FALLBACK.length];
    _fallbackIndex++;
    return { text: item.q, author: item.a, source: 'fallback' };
  }

  async function getQuote(category = 'inspire') {
    try {
      const quote = await fetchFromAPI(category);
      return quote;
    } catch (err) {
      console.warn('[QuoteAPI] Falling back to offline quotes:', err.message);
      return getFallback();
    }
  }

  return { getQuote };
})();
