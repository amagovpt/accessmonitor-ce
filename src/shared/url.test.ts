import { describe, expect, it } from 'vitest';

import { isWebsiteUrl } from './url';

describe('isWebsiteUrl', () => {
  it.each([
    'https://www.gov.pt',
    'http://example.com/a?b=1',
    'https://localhost:3000',
  ])('aceita %s', (url) => expect(isWebsiteUrl(url)).toBe(true));

  it.each([
    undefined,
    null,
    '',
    'chrome://extensions',
    'chrome://newtab/',
    'chrome-extension://abc/sidepanel.html',
    'edge://settings',
    'about:blank',
    'file:///home/user/page.html',
    'https://chromewebstore.google.com/detail/xyz',
    'https://chrome.google.com/webstore/detail/xyz',
    'data:text/html,<p>x</p>',
    'view-source:https://example.com',
    'not a url',
  ])('rejeita %s', (url) => expect(isWebsiteUrl(url)).toBe(false));
});
