/**
 * Компонент навігації
 * Обробка бургер-меню та активних посилань
 */

import { $ } from '../utils/dom.js';

/**
 * Відкрити мобільне меню
 */
function openMobileMenu() {
  const mobileMenu = $('mobile-menu');
  const burgerBtn = $('burger-btn');

  if (mobileMenu) {
    mobileMenu.showModal();
    document.body.style.overflow = 'hidden';
  }

  if (burgerBtn) {
    burgerBtn.setAttribute('aria-expanded', 'true');
  }
}

/**
 * Закрити мобільне меню
 */
function closeMobileMenu() {
  const mobileMenu = $('mobile-menu');

  if (mobileMenu) {
    mobileMenu.close();
  }
}

/**
 * Налаштувати функціональність бургер-меню
 */
function setupBurgerMenu() {
  const burgerBtn = $('burger-btn');
  const mobileMenu = $('mobile-menu');
  const mobileCloseBtn = $('mobile-close-btn');

  if (!burgerBtn || !mobileMenu || !mobileCloseBtn) return;

  burgerBtn.addEventListener('click', openMobileMenu);
  mobileCloseBtn.addEventListener('click', closeMobileMenu);

  // Закрити при натисканні на фон
  mobileMenu.addEventListener('click', e => {
    if (e.target === mobileMenu) {
      closeMobileMenu();
    }
  });

  // Закрити при натисканні на посилання навігації
  const mobileNavLinks = mobileMenu.querySelectorAll('.mobile-nav-link');
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Нативне діалогове вікно автоматично обробляє клавішу Escape
  mobileMenu.addEventListener('close', () => {
    burgerBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
}

/**
 * Встановити активне посилання навігації на основі поточної сторінки
 */
function setActiveNavLink() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    const isActive =
      currentPath.endsWith(href.replace('./', '/')) ||
      (currentPath.endsWith('/') && href.includes('index.html')) ||
      (currentPath.endsWith('/index.html') && href.includes('index.html')) ||
      (currentPath.includes('favorites') && href.includes('favorites'));

    if (isActive) {
      link.setAttribute('aria-current', 'page');
      link.classList.add('active');
    } else {
      link.removeAttribute('aria-current');
      link.classList.remove('active');
    }
  });
}

/**
 * Ініціалізувати навігацію
 */
export function initNav() {
  setupBurgerMenu();
  setActiveNavLink();
}

// Автоматична ініціалізація при завантаженні DOM
document.addEventListener('DOMContentLoaded', initNav);
