import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Google Maps Platform quota & auth failure interception (GHP defense)
const origError = console.error;
console.error = (...args: unknown[]) => {
  origError.apply(console, args);
  const str = args.map((a) => String(a)).join(' ');
  if (str.includes('OverQuotaMapError') || str.includes('QuotaExceededError')) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
};
(window as any).gm_authFailure = () => {
  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
