// Port name: accessmonitor-panel:<tabId>
export const PANEL_PORT_PREFIX = 'accessmonitor-panel:';

export function panelPortName(tabId: number): string {
  return `${PANEL_PORT_PREFIX}${tabId}`;
}

export function tabIdFromPortName(name: string): number | undefined {
  if (!name.startsWith(PANEL_PORT_PREFIX)) return undefined;
  const raw = name.slice(PANEL_PORT_PREFIX.length);
  return /^\d+$/.test(raw) ? Number(raw) : undefined;
}
