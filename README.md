# DJS - Disable JavaScript Extension

A lightweight Chrome extension that disables JavaScript on the current tab with one click, then auto-reloads. Perfect for bypassing JavaScript-based paywalls.

![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-brightgreen)
![Manifest v3](https://img.shields.io/badge/Manifest-v3-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

- **One-click disable** - Click icon to disable JavaScript on current tab
- **Auto-reload** - Page automatically refreshes to apply changes
- **Visual feedback** - Red "OFF" badge shows when disabled
- **Per-tab scope** - Only affects current tab
- **One-time action** - Subsequent clicks do nothing
- **No data collection** - Completely local, no external calls

## 🚀 Installation

1. Clone/download this repository
2. Open `chrome://extensions/`
3. Enable **Developer mode** (top-right)
4. Click **Load unpacked** and select the folder containing this `manifest.json`
5. Done! Click the **DJS** icon to use

## 💡 How It Works

1. Click the DJS icon
2. JavaScript is blocked via Chrome's Declarative Net Request API
3. Page auto-reloads
4. Red "OFF" badge appears

## 🧪 Quick Test

1. Go to any website
2. Click DJS icon → page reloads with red badge
3. Open DevTools (F12) → Network tab → no scripts loaded
4. Click icon again → nothing happens (one-time disable)

## 🔍 How to Debug

**Check if working:**
- DevTools (F12) → Network tab → reload → no script requests
- Red "OFF" badge on icon

**Check logs:**
- DevTools → Console → look for background service worker messages

## ⚠️ Limitations

- Inline scripts may execute before rule applies (timing)
- Can't selectively block (blocks all or none)
- Some paywalls use server-side checks (can't bypass)
- Some sites need JavaScript to render (partial page)

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Icon missing | Go to `chrome://extensions/`, enable extension |
| Badge doesn't show | Try on regular website (not `chrome://`) |
| JS still loads | Some inline scripts execute before rule applies |
| Extension won't load | Check `manifest.json` exists, reload from extensions page |

## 📁 Project Structure

```
djs/
├── manifest.json          # Extension config
├── background.js          # Service worker (core logic)
├── popup.html             # Info popup
├── icons/                 # Toolbar icons (SVG)
├── README.md              # This file
└── LICENSE                # MIT License
```

## 📝 How to Modify

**Change badge color** - Edit `background.js` line ~55:
```javascript
chrome.action.setBadgeBackgroundColor({ color: "#FF0000" }); // Change color
```

**Change icon** - Replace files in `icons/` folder (16x16, 48x48, 128x128)

**Add keyboard shortcut** - Go to `chrome://extensions/` → Keyboard shortcuts

## 📄 License

MIT - Do what you want with it

## ✅ Tested On

- Medium.com
- Various news sites with paywalls
- Academic websites
- (Results depend on paywall implementation)

---

**Questions?** Check [Troubleshooting](#-troubleshooting) or open a GitHub issue.



## Features

✅ **One-click disable** - Click the extension icon to disable JavaScript on the current tab
✅ **Auto-reload** - Page automatically refreshes to apply changes
✅ **Visual feedback** - Red "OFF" badge appears when JavaScript is disabled
✅ **Per-tab scope** - Only affects the current tab; other tabs unaffected
✅ **Session-based** - State resets when you close the tab or browser
✅ **Lightweight** - Uses Chrome's native Declarative Net Request API (most efficient)
✅ **One-time disable** - Subsequent clicks do nothing (prevents accidental toggles)

## How It Works

1. **Click** the "DJS" extension icon in your Chrome toolbar
2. **JavaScript is blocked** on the current tab via declarativeNetRequest
3. **Page auto-reloads** with JavaScript disabled
4. **Red "OFF" badge** shows that JavaScript is disabled
5. **That's it!** Close the tab to reset the state

## Installation

### Development Mode
1. Clone or download this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable **Developer mode** (toggle in top-right)
4. Click **Load unpacked**
5. Select the folder containing this extension
6. The extension is now installed! 🎉

### Testing
1. Navigate to any website (try a site with a paywall like Medium, NYT, etc.)
2. Click the "DJS" extension icon in your toolbar
3. Page reloads with JavaScript disabled
4. The red "OFF" badge confirms it's working

## File Structure

```
djs/
├── manifest.json          # MV3 manifest with DNR permissions
├── background.js          # Service worker (core logic)
├── rules.json             # DNR rules to block scripts
├── popup.html             # Info popup
├── popup.js               # Popup logic
├── style.css              # Styling
├── icons/
│   ├── icon16.svg         # 16x16 icon
│   ├── icon48.svg         # 48x48 icon
│   └── icon128.svg        # 128x128 icon
└── README.md              # This file
```

## How It Blocks JavaScript

The extension uses **Chrome's Declarative Net Request (DNR) API** to block all `script` resource requests at the network level. This is:

- **More efficient** than intercepting at the code level
- **Privacy-preserving** (doesn't expose request content)
- **Faster** (compiled to native code)
- **Reliable** for preventing script execution

## Technical Details

### Manifest v3 (MV3)
This extension uses Chrome's modern **Manifest v3** standard, which is:
- Required for all new extensions (MV2 is deprecated)
- More secure and privacy-focused
- Better performance

### Permissions Used
- **`declarativeNetRequest`** - Allows blocking network requests (scripts)
- **`activeTab`** - Access to the currently active tab
- **`<all_urls>`** - Can work on any website (required for DNR)

### Session-Based Rules
- Uses `updateSessionRules()` which clears when browser closes
- Different from persistent rules (better for privacy)
- One rule per disabled tab to avoid conflicts

## Limitations

⚠️ **What Doesn't Work**
- Inline scripts (`<script>inline code</script>`) may execute before the rule is applied
- Service Workers/Web Workers are not blocked (different execution context)
- Already-executing JavaScript continues to run (page reload required)
- Cannot selectively allow certain scripts (all-or-nothing)

✅ **What Works Best**
- External script tags (`<script src="...">`)
- Script injections after page load
- Fetching resources that require JavaScript
- Most paywall implementations

## Usage Tips

### Best For
- Bypassing JavaScript-based paywalls (Medium, some news sites)
- Testing sites without JavaScript
- Preventing tracking scripts
- Avoiding ads loaded via JavaScript

### Might Not Work For
- Sites that use server-side rendering (scripts loaded before disable)
- Sites with inline scripts (timing issue)
- Sites that rely heavily on Service Workers

## Troubleshooting

### Extension doesn't appear in toolbar
1. Go to `chrome://extensions/`
2. Make sure **Developer mode** is ON
3. Look for "Disable JavaScript" in the list
4. If missing, reload the folder via **Load unpacked**

### Icon doesn't show "OFF" badge
1. Make sure you're on a valid website (not Chrome's internal pages)
2. Check Chrome DevTools console for errors (press F12)
3. Try reloading the extension from `chrome://extensions/`

### Page doesn't reload after clicking
1. Check if the extension has permission on this site
2. Try manually reloading the page (Ctrl+R or Cmd+R)
3. Some sites may have cached content; do a hard refresh (Ctrl+Shift+R)

### JavaScript isn't actually blocked
1. Some sites may use server-side rendering (not blocking JavaScript)
2. Inline scripts execute before the rule is applied
3. Try using the browser's DevTools to check Network tab for script requests

## Chrome DevTools Debugging

To see what's happening:
1. Right-click on page → **Inspect** (or F12)
2. Go to **Network** tab
3. Reload the page with extension enabled
4. Look for blocked (red X) `script` requests
5. You should see no scripts loading with the extension enabled

## Extension Permissions Explained

```json
{
  "permissions": ["declarativeNetRequest", "activeTab"],
  "host_permissions": ["<all_urls>"]
}
```

- **`declarativeNetRequest`** - Permission to create network rules
- **`activeTab`** - Access to current tab (required to update badge)
- **`<all_urls>`** - Can apply rules to any website

Chrome will show these permission requests when you install/update.

## Future Enhancements

Possible features to add:
- [ ] Whitelist/blacklist specific domains
- [ ] Persistent settings (per-domain rules)
- [ ] Keyboard shortcut to toggle
- [ ] Statistics (how many requests blocked)
- [ ] Custom rule builder UI
- [ ] Toggle to re-enable JavaScript (advanced users)

## License

This extension is provided as-is for personal use.

## Support

If you encounter issues:
1. Check the **Troubleshooting** section above
2. Review Chrome's `chrome://extensions/` page for errors
3. Check your Chrome version (must be recent for MV3 support)
4. Try the extension on a different website

---

**Happy browsing! 🚀**
