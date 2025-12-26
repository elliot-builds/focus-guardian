// Display the blocked URL
const params = new URLSearchParams(window.location.search);
const blockedUrl = params.get('url') || 'Unknown site';
document.getElementById('blockedUrl').textContent = blockedUrl;

// Handle button click to open extension
document.getElementById('openExtension').addEventListener('click', () => {
  // Note: Opening the extension popup programmatically is not possible in MV3
  // This button serves as a reminder to click the extension icon
  alert('Click the Focus Guardian icon in your browser toolbar to temporarily unblock sites.');
});
