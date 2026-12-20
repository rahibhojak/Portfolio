import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RetailPulsePage } from './RetailPulsePage';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RetailPulsePage />
  </StrictMode>,
);
