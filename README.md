# Focus Guardian

A Chrome browser extension that helps you stay focused by blocking distracting websites. Temporarily unblock all sites with a built-in timer when you need a break.

## Features

- **Block Distracting Sites**: Add any website to your blocklist with one click
- **Smart Domain Blocking**: Blocks exact domains and all subdomains
- **Temporary Unblock Timer**: Unblock all sites for 15 min, 30 min, 1 hour, or a custom duration
- **Live Countdown**: See exactly how much time remains on your unblock timer
- **Clean Interface**: Simple, intuitive design with purple gradient theme

## Installation Instructions

### Method 1: Install from ZIP file (Recommended for Users)

1. **Download the extension**
   - Download `focus-guardian-v1.0.0.zip` from your distribution source

2. **Extract the ZIP file**
   - Right-click the ZIP file and select "Extract All" (Windows) or double-click (Mac)
   - Remember the location where you extracted the files

3. **Open Chrome Extensions page**
   - Open Google Chrome
   - Navigate to `chrome://extensions` in your address bar
   - Or click the three dots menu → Extensions → Manage Extensions

4. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top-right corner

5. **Load the extension**
   - Click the "Load unpacked" button
   - Navigate to the folder where you extracted the ZIP file
   - Select the folder and click "Select" or "Open"

6. **Verify installation**
   - You should see "Focus Guardian" appear in your extensions list
   - The extension icon will appear in your Chrome toolbar

### Method 2: Install from Source (For Developers)

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions`
3. Enable "Developer mode" (toggle in top-right corner)
4. Click "Load unpacked"
5. Select the project root directory
6. The extension will appear with the name "Focus Guardian"

## How to Use

### Blocking Websites

1. Click the Focus Guardian icon in your Chrome toolbar
2. In the "Blocked Sites" section, enter a domain (e.g., `facebook.com`, `twitter.com`)
3. Click "Add"
4. The site will now redirect to a block page when you try to visit it

**Note**: Blocking `example.com` will also block all subdomains like `www.example.com` and `blog.example.com`

### Removing Blocked Sites

1. Click the Focus Guardian icon
2. Find the site in your blocked sites list
3. Click the "Remove" button next to it

### Using the Timer (Temporary Unblock)

When you need a break or need to access blocked sites temporarily:

1. Click the Focus Guardian icon
2. In the "Temporary Unblock" section, choose a duration:
   - Click "15 min", "30 min", or "1 hour" for quick presets
   - Or enter a custom duration in minutes and click "Start"
3. All blocked sites will be accessible while the timer is active
4. A countdown will show you how much time remains
5. When the timer expires, blocking automatically resumes
6. You can also click "End Timer" to manually re-enable blocking

## Troubleshooting

**Extension not blocking sites:**
- Make sure the timer is not active (check the popup)
- Verify the domain is spelled correctly in your blocked sites list
- Try reloading the Chrome extensions page (`chrome://extensions`)

**Changes not appearing:**
- For popup changes: Close and reopen the popup
- For blocked page changes: Reload any blocked page
- For background script or manifest changes: Click the reload icon on the extension card at `chrome://extensions`

**Extension disappeared:**
- Extensions may be hidden in the toolbar. Click the puzzle piece icon in Chrome's toolbar to pin Focus Guardian

## Privacy

Focus Guardian stores all data locally on your device using Chrome's storage API. No data is sent to external servers. Your blocked sites list and timer settings are private and never leave your browser.

## Technical Details

- **Manifest Version**: V3 (latest Chrome extension standard)
- **Permissions**:
  - `storage`: Persist your blocklist and timer settings
  - `tabs`: Monitor navigation to block sites
  - `alarms`: Handle timer expiration
- **Browser Support**: Google Chrome (and Chromium-based browsers like Edge, Brave)

## Updates

When you update the extension:
1. Download the new ZIP file
2. Extract it to the same location (or a new location)
3. Go to `chrome://extensions`
4. Click the reload icon on the Focus Guardian card
5. Your settings and blocked sites will be preserved

## License

MIT

## Support

If you encounter issues or have questions, please check the Troubleshooting section above or review the extension settings.

---

**Version**: 1.0.0
**Last Updated**: December 2025
