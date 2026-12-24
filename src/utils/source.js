const KEY = 'fw-source';
const UTM = ['utm_source', 'utm_medium', 'utm_campaign'];
const bare = (host) => host.replace(/^www\./, '');

/** On the first page of a visit, notes what brought the visitor: ad labels (utm_*) and the referring site. */
export function rememberSource() {
  try {
    if (sessionStorage.getItem(KEY) !== null) return;
    const params = new URLSearchParams(window.location.search);
    const utm = UTM.map((key) => params.get(key)).filter(Boolean).join(' / ');
    const from = document.referrer ? bare(new URL(document.referrer).hostname) : '';
    const external = from && from !== bare(window.location.hostname) ? from : '';
    sessionStorage.setItem(KEY, [utm, external].filter(Boolean).join(', ').slice(0, 200));
  } catch {
    /* storage unavailable: the request goes without a source */
  }
}

/** Sent with the contact form; empty for a direct visit. */
export function getSource() {
  try {
    return sessionStorage.getItem(KEY) ?? '';
  } catch {
    return '';
  }
}
