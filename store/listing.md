# Chrome Web Store Listing Copy

Use this content when creating the Tab Indexer listing in the [Developer Dashboard](https://chrome.google.com/webstore/devconsole).

## Store listing

| Field | Content |
|-------|---------|
| **Name** | Tab Indexer |
| **Short description** | Adds index numbers to tab titles and keeps them updated. |
| **Category** | Productivity |
| **Language** | English |

### Detailed description

Tab Indexer helps you identify tabs at a glance by adding sequential numbers to each tab's title.

When you open multiple tabs, each page title is prefixed with its position — `(1)`, `(2)`, `(3)`, and so on. Numbers update automatically when you open, close, move, or reorder tabs across windows.

**Features:**
- Automatic indexing for all regular web pages
- Updates in real time as your tab layout changes
- Works across multiple browser windows
- No configuration required

Tab Indexer has a single purpose: numbering tab titles. It does not modify page content, collect data, or connect to external servers.

## Privacy practices

| Field | Content |
|-------|---------|
| **Privacy policy URL** | https://enigama.github.io/tab-indexer/privacy-policy.html |
| **Single purpose** | Adds sequential index numbers to browser tab titles |

### Permission justifications

| Permission | Justification |
|------------|---------------|
| `tabs` | Query tab order per window to compute each tab's index number |
| `scripting` | Inject a small function to prepend `(N)` to each page's `document.title` |
| `<all_urls>` | Apply title indexing to all regular web pages the user has open |

### Data usage

- **Collects user data:** No
- **Uses or transfers user data:** No
- **Remote code:** No

## Screenshots

Capture at least one screenshot at **1280×800** showing numbered tab titles in the Chrome tab bar.

Suggested setup: open 4–5 tabs on different websites so `(1)` through `(5)` are visible in the tab strip.

## Icon

Use `icon128.png` from the repository root for the store listing icon.

## Release package

Build with:

```bash
./scripts/package.sh
```

Upload the resulting `tab-indexer-v1.0.0.zip` to the Developer Dashboard.
