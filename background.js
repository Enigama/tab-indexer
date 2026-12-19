function updateTitle(index) {
    const original = document.title.replace(/^\(\d+\)\s*/, "");
    document.title = `(${index}) ${original}`;
}

function isScriptableUrl(url) {
    return (
        !!url &&
        !/^chrome/.test(url) &&
        !url.startsWith("chrome-extension") &&
        !url.startsWith("https://chromewebstore.google.com") &&
        !url.startsWith("https://chrome.google.com/webstore")
    );
}

function updateTabsInWindow(windowId) {
    chrome.tabs.query({ windowId }, (tabs) => {
        tabs.forEach((tab, index) => {
            if (isScriptableUrl(tab.url)) {
                chrome.scripting
                    .executeScript({
                        target: { tabId: tab.id },
                        func: updateTitle,
                        args: [index + 1],
                    })
                    .catch(() => {
                        // Some pages (e.g. the extensions gallery) can't be scripted; ignore.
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
