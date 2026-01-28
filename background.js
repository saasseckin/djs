/**
 * Background Service Worker for Disable JavaScript Extension
 * 
 * Functionality:
 * - Listens for icon clicks
 * - Disables JavaScript on the current tab via DNR session rules
 * - Shows red "OFF" badge when disabled
 * - Auto-reloads the page
 * - One-time disable only (subsequent clicks do nothing)
 * - Cleans up state when tab closes
 */

// Track which tabs have JS disabled
const disabledTabs = new Set();

/**
 * Handle extension icon click
 * - Disable JS only once per tab
 * - Do nothing on subsequent clicks
 */
chrome.action.onClicked.addListener(async (tab) => {
  // If already disabled on this tab, do nothing
  if (disabledTabs.has(tab.id)) {
    console.log(`JS already disabled on tab ${tab.id}, ignoring click`);
    return;
  }

  console.log(`Disabling JavaScript on tab ${tab.id}...`);

  // Mark this tab as having JS disabled
  disabledTabs.add(tab.id);

  try {
    // Add a session rule to block all script requests for this tab
    // Using tabIds filter to limit to current tab
    const ruleId = 1000 + tab.id; // Generate unique rule ID per tab
    
    await chrome.declarativeNetRequest.updateSessionRules({
      addRules: [
        {
          id: ruleId,
          priority: 1,
          action: { type: "block" },
          condition: {
            resourceTypes: ["script"],
            urlFilter: "*",
            tabIds: [tab.id] // Apply only to this tab
          }
        }
      ]
    });

    // Set red "OFF" badge
    await chrome.action.setBadgeText({ 
      text: "OFF", 
      tabId: tab.id 
    });
    
    await chrome.action.setBadgeBackgroundColor({ 
      color: "#FF0000", // Red
      tabId: tab.id 
    });

    // Reload the tab to apply the changes
    await chrome.tabs.reload(tab.id);

    console.log(`JavaScript disabled successfully on tab ${tab.id}`);
  } catch (error) {
    console.error(`Error disabling JavaScript on tab ${tab.id}:`, error);
    // Remove from disabled set if there was an error
    disabledTabs.delete(tab.id);
  }
});

/**
 * Clean up state when a tab is closed
 */
chrome.tabs.onRemoved.addListener((tabId) => {
  if (disabledTabs.has(tabId)) {
    console.log(`Cleaning up tab ${tabId} from disabled set`);
    disabledTabs.delete(tabId);

    // Optionally: Remove the session rule for this tab
    try {
      const ruleId = 1000 + tabId;
      chrome.declarativeNetRequest.updateSessionRules({
        removeRuleIds: [ruleId]
      });
    } catch (error) {
      console.error(`Error cleaning up rule for tab ${tabId}:`, error);
    }
  }
});

/**
 * Optional: Initialize extension on install/update
 */
chrome.runtime.onInstalled.addListener(() => {
  console.log("Disable JavaScript extension installed/updated");
});
