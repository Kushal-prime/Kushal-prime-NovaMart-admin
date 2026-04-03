import './styles.css';

import { store } from './store.js';
import { Router } from './router.js';

import { Sidebar } from './views/Sidebar.js';
import { Dashboard } from './views/Dashboard.js';

document.addEventListener('DOMContentLoaded', () => {
  const sidebar = new Sidebar('sidebar-root');
  sidebar.render();

  const routes = {
    '/': Dashboard
  };

  const router = new Router(routes, 'app-root');
  
  if (window.lucide) {
    window.lucide.createIcons();
  }
});

window.addEventListener('appRerendered', () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }
});
