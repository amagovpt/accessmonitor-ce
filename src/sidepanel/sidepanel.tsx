import React from 'react';
import ReactDOM from 'react-dom/client';

import { Provider } from 'react-redux';

import App from './App';
import store from './store/store';
import { panelPortName } from '../shared/panel';

// Lets the background know the panel is open. Reconnects if the service worker restarts.
async function connectToBackground(): Promise<void> {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (tab?.id === undefined) return;
  const name = panelPortName(tab.id);
  const connect = () => {
    chrome.runtime.connect({ name }).onDisconnect.addListener(connect);
  };
  connect();
}

connectToBackground().catch((error: unknown) => console.error(error));

const container = document.getElementById('root');
if (!container) {
  throw new Error('Root element not found');
}

const root = ReactDOM.createRoot(container);
root.render(
  <Provider store={store}>
    <React.StrictMode>
      <App />
    </React.StrictMode>
  </Provider>,
);
