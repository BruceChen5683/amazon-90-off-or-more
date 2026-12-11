// Observe only explicit selling marks; never collect form values or page text.
export function installShipsiteFunnel(track) {
  if (window.__offerFunnelInstalled) return;
  window.__offerFunnelInstalled = true;
  const props = el => ({where: el.dataset.shipsitePaywall || el.dataset.shipsiteCta || '', offer: el.dataset.offer || ''});
  document.addEventListener('click', event => {
    const el = event.target.closest?.('[data-shipsite-cta]');
    if (el) track('cta_click', props(el));
  }, true);
  const seen = new WeakSet();
  const watcher = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting && !seen.has(entry.target)) {
      seen.add(entry.target); watcher.unobserve(entry.target); track('paywall_shown', props(entry.target));
    }
  });
  const scan = () => document.querySelectorAll('[data-shipsite-paywall]').forEach(el => { if (!seen.has(el)) watcher.observe(el); });
  scan(); new MutationObserver(scan).observe(document.body, {childList:true, subtree:true});
}
