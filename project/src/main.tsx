import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import './index.css';
import CountdownBadge from './components/Countdownbadge';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename='/courseLMS/adspage/course2'>
    {/* <BrowserRouter> */}
      <App />
      <CountdownBadge targetDate={new Date('2025-12-31T23:59:59')} />
    </BrowserRouter>
  </StrictMode>
);
