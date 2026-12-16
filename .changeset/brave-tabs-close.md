---
'accessmonitor-extension': minor
---

Restrict the side panel to websites and clean up manifest permissions

- Removed the unused `tabs` permission and the invalid `content_security_policy` from the manifest.
- The extension only works on http/https pages: the icon is disabled on `chrome://`, `file://`, other internal pages and the Chrome Web Store.
- Clicking the icon while the side panel is open now closes it.
- The exported report is now named `export_<domain>_<dd-mm-yyyy>.json`.
