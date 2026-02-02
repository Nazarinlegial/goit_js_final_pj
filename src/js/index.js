/**
 * Головна точка входу
 * Автоматично визначає сторінку та ініціалізує відповідний контролер
 */

import './components/nav.js';
import { initYear } from './services/year.js';

// Визначити сторінку та ініціалізувати
document.addEventListener('DOMContentLoaded', async () => {
  initYear();
  const isFavoritesPage = document.querySelector('.favorites-page');
  const isHomePage = document.querySelector('.main-content');

  if (isFavoritesPage) {
    const { initFavoritesPage } = await import('./pages/favorites.js');
    initFavoritesPage();
  } else if (isHomePage) {
    const { initHomePage } = await import('./pages/home.js');
    initHomePage();
  }
});
