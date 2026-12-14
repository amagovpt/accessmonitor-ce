import { tabIdFromPortName } from './shared/panel';
import { isWebsiteUrl } from './shared/url';

const PANEL_PATH = './sidepanel/sidepanel.html';

// Tabs with the panel open. The panel keeps a port open while it is visible.
const openPanels = new Set<number>();

chrome.runtime.onConnect.addListener((port) => {
  const tabId = tabIdFromPortName(port.name);
  if (tabId === undefined) return;
  openPanels.add(tabId);
  port.onDisconnect.addListener(() => openPanels.delete(tabId));
});

// Disabling the panel closes it
function closePanel(tabId: number): Promise<void> {
  openPanels.delete(tabId);
  return chrome.sidePanel.setOptions({ tabId, enabled: false });
}

// Icon only enabled on websites
async function syncTab(tabId: number, url: string | undefined): Promise<void> {
  try {
    if (isWebsiteUrl(url)) {
      await chrome.action.enable(tabId);
    } else {
      await chrome.action.disable(tabId);
      await closePanel(tabId);
    }
  } catch {
    // Tab already closed
  }
}

async function syncAllTabs(): Promise<void> {
  const tabs = await chrome.tabs.query({});
  await Promise.all(
    tabs.map((tab) =>
      tab.id === undefined ? undefined : syncTab(tab.id, tab.url),
    ),
  );
}

async function setup(): Promise<void> {
  // Open the panel ourselves in onClicked, so the URL gets checked
  await chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: false });
  await chrome.sidePanel.setOptions({ enabled: false });
  await syncAllTabs();
}

chrome.runtime.onInstalled.addListener(() => {
  setup().catch((error: unknown) => console.error(error));
});

chrome.runtime.onStartup.addListener(() => {
  setup().catch((error: unknown) => console.error(error));
});

chrome.tabs.onRemoved.addListener((tabId) => openPanels.delete(tabId));

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'loading' || changeInfo.url !== undefined) {
    void syncTab(tabId, tab.url);
  }
});

chrome.tabs.onActivated.addListener(({ tabId }) => {
  chrome.tabs
    .get(tabId)
    .then((tab) => syncTab(tabId, tab.url))
    .catch(() => undefined);
});

chrome.action.onClicked.addListener((tab) => {
  if (tab.id === undefined) {
    console.error('Tab ID not found.');
    return;
  }
  if (!isWebsiteUrl(tab.url)) {
    void syncTab(tab.id, tab.url);
    return;
  }
  if (openPanels.has(tab.id)) {
    closePanel(tab.id).catch((error: unknown) => console.error(error));
    return;
  }
  // No await: open() has to run during the click
  void chrome.sidePanel.setOptions({
    tabId: tab.id,
    path: PANEL_PATH,
    enabled: true,
  });
  chrome.sidePanel
    .open({ tabId: tab.id })
    .catch((error: unknown) => console.error(error));
});
