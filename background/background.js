// Background service worker for Focus Guardian

// Initialize storage on installation
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    console.log('Focus Guardian installed');
    chrome.storage.local.set({
      blockedSites: [],
      timerActive: false,
      timerEndTime: null,
      timerDuration: 15
    });
  }
});

// Check if a URL is blocked
function isBlocked(url, blockedSites, timerActive) {
  if (timerActive) return false;
  if (!url || blockedSites.length === 0) return false;

  try {
    const urlObj = new URL(url);
    const hostname = urlObj.hostname;

    // Check exact match and subdomain match
    return blockedSites.some(site => {
      return hostname === site || hostname.endsWith('.' + site);
    });
  } catch (error) {
    return false;
  }
}

// Monitor tab updates and block if necessary
chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  // Only check when URL changes
  if (changeInfo.url) {
    const data = await chrome.storage.local.get(['blockedSites', 'timerActive']);
    const { blockedSites = [], timerActive = false } = data;

    if (isBlocked(changeInfo.url, blockedSites, timerActive)) {
      const blockedPageUrl = chrome.runtime.getURL('blocked/blocked.html') +
        '?url=' + encodeURIComponent(changeInfo.url);
      chrome.tabs.update(tabId, { url: blockedPageUrl });
    }
  }
});

// Handle messages from popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'addSite') {
    chrome.storage.local.get(['blockedSites'], (result) => {
      const blockedSites = result.blockedSites || [];
      if (!blockedSites.includes(message.site)) {
        blockedSites.push(message.site);
        chrome.storage.local.set({ blockedSites }, () => {
          sendResponse({ success: true, blockedSites });
        });
      } else {
        sendResponse({ success: false, error: 'Site already blocked' });
      }
    });
    return true; // Keep channel open for async response
  }

  if (message.action === 'removeSite') {
    chrome.storage.local.get(['blockedSites'], (result) => {
      const blockedSites = result.blockedSites || [];
      const filtered = blockedSites.filter(site => site !== message.site);
      chrome.storage.local.set({ blockedSites: filtered }, () => {
        sendResponse({ success: true, blockedSites: filtered });
      });
    });
    return true;
  }

  if (message.action === 'startTimer') {
    const duration = message.duration || 15;
    const endTime = Date.now() + (duration * 60 * 1000);

    chrome.storage.local.set({
      timerActive: true,
      timerEndTime: endTime,
      timerDuration: duration
    }, () => {
      // Set alarm to check timer expiration
      chrome.alarms.create('timerCheck', { periodInMinutes: 1 });
      sendResponse({ success: true, endTime });
    });
    return true;
  }

  if (message.action === 'endTimer') {
    chrome.storage.local.set({
      timerActive: false,
      timerEndTime: null
    }, () => {
      chrome.alarms.clear('timerCheck');
      sendResponse({ success: true });
    });
    return true;
  }

  if (message.action === 'getStatus') {
    chrome.storage.local.get(
      ['blockedSites', 'timerActive', 'timerEndTime', 'timerDuration'],
      (result) => {
        sendResponse(result);
      }
    );
    return true;
  }
});

// Check timer expiration
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'timerCheck') {
    chrome.storage.local.get(['timerEndTime', 'timerActive'], (result) => {
      if (result.timerActive && result.timerEndTime) {
        if (Date.now() >= result.timerEndTime) {
          // Timer expired, re-enable blocking
          chrome.storage.local.set({
            timerActive: false,
            timerEndTime: null
          });
          chrome.alarms.clear('timerCheck');
          console.log('Timer expired, blocking re-enabled');
        }
      }
    });
  }
});
