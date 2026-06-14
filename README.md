# Tab Indexer

A Chrome extension that adds sequential index numbers to tab titles — `(1)`, `(2)`, `(3)` — and keeps them updated as you open, close, or reorder tabs.

## Install for development

1. Open `chrome://extensions`
2. Enable **Developer mode**
3. Click **Load unpacked** and select this repository folder
4. Open several tabs on regular websites and confirm titles show index numbers

## Build a release zip

```bash
chmod +x scripts/package.sh
./scripts/package.sh
```

This creates `tab-indexer-v1.0.0.zip` with only the files required for the Chrome Web Store.

## Privacy policy

https://enigama.github.io/tab-indexer/privacy-policy.html

To host the policy, enable GitHub Pages for this repo: **Settings → Pages → Source: Deploy from branch `main`, folder `/docs`**.

## Chrome Web Store

Listing URL: _(add after publication)_

Store listing copy and permission justifications: see [`store/listing.md`](store/listing.md).

### Submit checklist

1. Push changes to GitHub and enable GitHub Pages (see above)
2. Run `./scripts/package.sh` and upload the zip in the [Developer Dashboard](https://chrome.google.com/webstore/devconsole)
3. Fill in the store listing using `store/listing.md`
4. Set the privacy policy URL to the GitHub Pages link above
5. Capture at least one screenshot (1280×800) showing numbered tab titles
6. Test by loading the extracted zip contents as an unpacked extension before submitting

## License

See repository for license information.
