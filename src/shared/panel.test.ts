import { describe, expect, it } from 'vitest';

import { panelPortName, tabIdFromPortName } from './panel';

describe('panel port name', () => {
  it('codifica e descodifica o tabId', () => {
    expect(tabIdFromPortName(panelPortName(42))).toBe(42);
  });

  it.each([
    'outra-coisa',
    'accessmonitor-panel:',
    'accessmonitor-panel:abc',
    'accessmonitor-panel:1.5',
    'sidepanel:42',
  ])('ignora %s', (name) => expect(tabIdFromPortName(name)).toBeUndefined());
});
