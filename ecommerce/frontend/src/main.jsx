import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#1A1A1A',
            color: '#D4AF37',
            border: '1px solid rgba(212,175,55,0.3)',
            borderRadius: '2px',
            fontFamily: "'Cinzel', serif",
            fontSize: '11px',
            letterSpacing: '0.05em',
            fontWeight: '500',
            padding: '12px 16px',
          },
          success: { iconTheme: { primary: '#D4AF37', secondary: '#0D0D0D' } },
          error:   {
            iconTheme: { primary: '#f87171', secondary: '#0D0D0D' },
            style: { color: '#f87171', borderColor: 'rgba(239,68,68,0.3)' }
          }
        }}
      />
    </BrowserRouter>
  </React.StrictMode>
);
