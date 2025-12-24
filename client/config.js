// Runtime configuration for the static client (Cloudflare Pages friendly).
// You can override the API base URL by appending `?api=<https://your-render-service>` to the page URL.
// If `api` is not provided:
// - On localhost, it defaults to http://localhost:3000
// - Otherwise it uses same-origin (empty string), i.e. requests like `/flights?...`
(function () {
  const params = new URLSearchParams(window.location.search);
  const apiFromQuery = params.get('api');

  let apiBase = apiFromQuery || '';

  const isLocalhost =
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1';

  if (!apiBase && isLocalhost) {
    apiBase = 'http://localhost:3000';
  }

  window.MEET_ME_THERE = window.MEET_ME_THERE || {};
  window.MEET_ME_THERE.API_BASE = apiBase;
})();

