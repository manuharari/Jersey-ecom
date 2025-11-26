import React from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { StoreProvider } from './store';

const root = createRoot(document.getElementById('root') as HTMLElement);
root.render(
  <React.StrictMode>
    <StoreProvider>
      <MemoryRouter>
        <App />
      </MemoryRouter>
    </StoreProvider>
  </React.StrictMode>
);