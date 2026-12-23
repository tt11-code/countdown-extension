// The override must be a bundled page, so it forwards to Google, where google-homepage.js adds the countdowns.
// Not location.replace: that moves the cursor into the page and wipes what is being typed in the address bar.
const cameBack = performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
if (cameBack && history.length > 1) {
  // This page stays in the tab's history, so Back from Google lands here. Forwarding anew would erase the Forward pages.
  history.forward();
} else {
  // By id, because the default is the active tab, which may be another one by now.
  chrome.tabs.getCurrent((tab) => chrome.tabs.update(tab.id, { url: 'https://www.google.com/' }));
}
// Chrome may restore this page from memory without rerunning the script.
window.addEventListener('pageshow', (event) => { if (event.persisted) history.forward(); });
