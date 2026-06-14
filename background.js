function updateTitle(index) {
    const original = document.title.replace(/^\(\d+\)\s*/, "");
    document.title = `(${index}) ${original}`;
}

function updateTabsInWindow(windowId) {
    chrome.tabs.query({ windowId }, (tabs) => {
        tabs.forEach((tab, index) => {
            if (!/^chrome/.test(tab.url) && !tab.url.startsWith("chrome-extension")) {
                chrome.scripting.executeScript({
                    target: { tabId: tab.id },
                    func: updateTitle,
                    args: [index + 1],
                });
            }
        });
    });
}

function updateAllWindows() {
    chrome.windows.getAll({ populate: false }, (windows) => {
        windows.forEach((win) => {
            updateTabsInWindow(win.id);
        });
    });
}

// Events that may change window/tab state
chrome.tabs.onCreated.addListener(updateAllWindows);
chrome.tabs.onRemoved.addListener(updateAllWindows);
chrome.tabs.onMoved.addListener(updateAllWindows);
chrome.tabs.onUpdated.addListener((_tabId, changeInfo) => {
    if (changeInfo.status === "complete") {
        updateAllWindows();
    }
});
chrome.windows.onCreated.addListener(updateAllWindows);
chrome.windows.onRemoved.addListener(updateAllWindows);
chrome.tabs.onDetached.addListener(updateAllWindows);
chrome.tabs.onAttached.addListener(updateAllWindows);

// Run on startup or install
chrome.runtime.onStartup.addListener(updateAllWindows);
chrome.runtime.onInstalled.addListener(updateAllWindows);
