import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const container = document.getElementById('root')!;
const hasPrerenderedContent =
  container.firstElementChild !== null &&
  !container.innerHTML.includes('<!--app-html-->');

if (hasPrerenderedContent) {
  hydrateRoot(container, <App />);
} else {
  createRoot(container).render(<App />);
}
