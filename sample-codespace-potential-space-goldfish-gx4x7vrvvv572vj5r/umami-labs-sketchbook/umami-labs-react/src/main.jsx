import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/global.css';
import './styles/components.css';
import './styles/pages.css';
import App from './App';
import { loadContent } from './content/store';

const root = createRoot(document.getElementById('root'));
loadContent().finally(() => {
  root.render(
    <StrictMode>
      <App />
    </StrictMode>
  );
});
