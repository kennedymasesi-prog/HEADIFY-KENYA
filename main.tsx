import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { initSystemCleaner } from './lib/systemCleaner';
import { initScrollFix } from './lib/scrollFix';

// ✅ ADD ONLY THESE 3 LINES — boot security before anything renders
import { initErrorMonitor, initAutoBackup, initDevtoolsGuard } from './lib/security';
initErrorMonitor();
initAutoBackup();
initDevtoolsGuard();

initSystemCleaner();
initScrollFix();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
