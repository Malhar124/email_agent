// background.js (service worker)
// Currently minimal — can handle messaging and future background tasks.

chrome.runtime.onInstalled.addListener(() => {
  console.log('AI Email Reply Agent installed');
});

// Example: listen for messages from content script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message?.type === 'LOG') {
    console.log('From content:', message.payload);
    sendResponse({ ok: true });
  }
});