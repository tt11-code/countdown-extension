chrome.runtime.onInstalled.addListener(() => {
  // Left over from the removed inspiration feature.
  chrome.storage.local.remove(['exaApiKey', 'countdownResearch']);
});

// Content scripts cannot open extension pages themselves.
chrome.runtime.onMessage.addListener((message) => {
  if (message && message.type === 'openSettings') chrome.tabs.create({ url: 'popup.html' });
});
