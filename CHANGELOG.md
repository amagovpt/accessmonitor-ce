# accessmonitor-extension

## 2.1.0

### Minor Changes

- ce13e09: Restrict the side panel to websites and clean up manifest permissions
  - Removed the unused `tabs` permission and the invalid `content_security_policy` from the manifest.
  - The extension only works on http/https pages: the icon is disabled on `chrome://`, `file://`, other internal pages and the Chrome Web Store.
  - Clicking the icon while the side panel is open now closes it.
  - The exported report is now named `export_<domain>_<dd-mm-yyyy>.json`.

## 2.0.0

### Major Changes

- 1e6a3cd: refactor!: centralize scoring/metadata in rulesets, enforce strict typing in core, and migrate to TS/React

## 1.0.5

### Patch Changes

- c9c9f3e: chore(dev-deps): add prettier and format codebase

## 1.0.4

### Patch Changes

- 1ea06f1: Update of tests mapping.

## 1.0.3

### Patch Changes

- 9035b59: chore: add testing infrastructure and rule-set logic
  - Integrated new dependencies to support automated testing.
  - Implemented core rule-set logic for processing test information.
