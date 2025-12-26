// DOM Elements
const siteInput = document.getElementById('siteInput');
const addBtn = document.getElementById('addBtn');
const sitesList = document.getElementById('sitesList');
const emptyState = document.getElementById('emptyState');
const timerBtns = document.querySelectorAll('.timer-btn');
const customDuration = document.getElementById('customDuration');
const customTimerBtn = document.getElementById('customTimerBtn');
const timerInactive = document.getElementById('timerInactive');
const timerActive = document.getElementById('timerActive');
const countdown = document.getElementById('countdown');
const endTimerBtn = document.getElementById('endTimerBtn');

let countdownInterval = null;

// Initialize popup
async function init() {
  const status = await getStatus();
  renderSites(status.blockedSites || []);
  updateTimerUI(status);
}

// Get status from background
function getStatus() {
  return new Promise((resolve) => {
    chrome.runtime.sendMessage({ action: 'getStatus' }, resolve);
  });
}

// Render blocked sites list
function renderSites(sites) {
  sitesList.innerHTML = '';

  if (sites.length === 0) {
    emptyState.style.display = 'block';
    sitesList.style.display = 'none';
  } else {
    emptyState.style.display = 'none';
    sitesList.style.display = 'flex';

    sites.forEach((site) => {
      const item = document.createElement('div');
      item.className = 'site-item';

      const span = document.createElement('span');
      span.textContent = site;

      const btn = document.createElement('button');
      btn.textContent = 'Remove';
      btn.onclick = () => removeSite(site);

      item.appendChild(span);
      item.appendChild(btn);
      sitesList.appendChild(item);
    });
  }
}

// Validate domain format
function isValidDomain(domain) {
  // Basic domain validation
  const pattern = /^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i;
  return pattern.test(domain);
}

// Add site to blocked list
async function addSite() {
  const site = siteInput.value.trim().toLowerCase();

  if (!site) {
    alert('Please enter a website');
    return;
  }

  // Remove http/https and www
  const cleanSite = site
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .split('/')[0];

  if (!isValidDomain(cleanSite)) {
    alert('Please enter a valid domain (e.g., example.com)');
    return;
  }

  const response = await new Promise((resolve) => {
    chrome.runtime.sendMessage(
      { action: 'addSite', site: cleanSite },
      resolve
    );
  });

  if (response.success) {
    siteInput.value = '';
    renderSites(response.blockedSites);
  } else {
    alert(response.error || 'Failed to add site');
  }
}

// Remove site from blocked list
async function removeSite(site) {
  const response = await new Promise((resolve) => {
    chrome.runtime.sendMessage(
      { action: 'removeSite', site },
      resolve
    );
  });

  if (response.success) {
    renderSites(response.blockedSites);
  }
}

// Start timer
async function startTimer(duration) {
  const response = await new Promise((resolve) => {
    chrome.runtime.sendMessage(
      { action: 'startTimer', duration },
      resolve
    );
  });

  if (response.success) {
    updateTimerUI({ timerActive: true, timerEndTime: response.endTime });
  }
}

// End timer
async function endTimer() {
  const response = await new Promise((resolve) => {
    chrome.runtime.sendMessage({ action: 'endTimer' }, resolve);
  });

  if (response.success) {
    updateTimerUI({ timerActive: false, timerEndTime: null });
  }
}

// Update timer UI
function updateTimerUI(status) {
  if (status.timerActive && status.timerEndTime) {
    timerInactive.style.display = 'none';
    timerActive.style.display = 'block';
    startCountdown(status.timerEndTime);
  } else {
    timerInactive.style.display = 'block';
    timerActive.style.display = 'none';
    if (countdownInterval) {
      clearInterval(countdownInterval);
      countdownInterval = null;
    }
  }
}

// Start countdown display
function startCountdown(endTime) {
  if (countdownInterval) {
    clearInterval(countdownInterval);
  }

  function updateDisplay() {
    const remaining = endTime - Date.now();

    if (remaining <= 0) {
      clearInterval(countdownInterval);
      updateTimerUI({ timerActive: false, timerEndTime: null });
      return;
    }

    const minutes = Math.floor(remaining / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    countdown.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }

  updateDisplay();
  countdownInterval = setInterval(updateDisplay, 1000);
}

// Event Listeners
addBtn.addEventListener('click', addSite);

siteInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addSite();
  }
});

timerBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const duration = parseInt(btn.dataset.duration);
    startTimer(duration);
  });
});

customTimerBtn.addEventListener('click', () => {
  const duration = parseInt(customDuration.value);
  if (duration && duration > 0) {
    startTimer(duration);
    customDuration.value = '';
  } else {
    alert('Please enter a valid duration');
  }
});

endTimerBtn.addEventListener('click', endTimer);

// Initialize on load
init();
