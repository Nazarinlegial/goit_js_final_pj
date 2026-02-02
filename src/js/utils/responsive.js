/**
 * Адаптивні точки переходу та утиліти
 */

export const BREAKPOINTS = {
  mobile: 767,
  tablet: 1439,
  desktop: 1440,
};

/**
 * Перевірити, чи поточний viewport мобільний
 */
export function isMobile() {
  return window.innerWidth <= BREAKPOINTS.mobile;
}

/**
 * Перевірити, чи поточний viewport планшетний
 */
export function isTablet() {
  return window.innerWidth > BREAKPOINTS.mobile && window.innerWidth < BREAKPOINTS.desktop;
}

/**
 * Перевірити, чи поточний viewport настільний
 */
export function isDesktop() {
  return window.innerWidth >= BREAKPOINTS.desktop;
}

/**
 * Get items limit for categories grid
 */
export function getCategoriesLimit() {
  return isMobile() ? 9 : 12;
}

/**
 * Отримати ліміт елементів для сітки вправ
 */
export function getExercisesLimit() {
  return isMobile() ? 8 : 10;
}

/**
 * Отримати кількість елементів на сторінці для обраного
 */
export function getFavoritesPerPage() {
  if (isDesktop()) return Infinity;
  if (isTablet()) return 10;
  return 8;
}

/**
 * Перевірити, чи слід використовувати пагінацію для обраного
 */
export function shouldPaginateFavorites() {
  return !isDesktop();
}

/**
e * Створити debounce-обробник зміни розміру
 * @param {Function} callback
 * @param {number} delay
 * @returns {Function} функція очищення
 */
export function onResize(callback, delay = 300) {
  let timeoutId;

  const handler = () => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(callback, delay);
  };

  window.addEventListener('resize', handler);

  return () => {
    clearTimeout(timeoutId);
    window.removeEventListener('resize', handler);
  };
}
