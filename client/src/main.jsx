import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { Store } from './lib/store.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import './theme.css';
import './styles.css';
import './lib/theme.js';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Store>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </Store>
  </BrowserRouter>
);
