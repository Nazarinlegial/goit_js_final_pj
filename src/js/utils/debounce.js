/**
 * Утиліта debounce (відкладене виконання)
 * Затримує виконання функції на вказаний час після останнього виклику
 * Корисно для оптимізації обробників подій, таких як пошук, прокрутка, зміна розміру вікна
 */

/**
 * Створити debounced версію функції
 * @param {Function} func - Функція, яку потрібно затримати
 * @param {number} delay - Затримка в мілісекундах (за замовчуванням 600)
 * @returns {Function} - Debounced функція
 * 
 * @example
 * const debouncedSearch = debounce(() => {
 *   console.log('Виконуємо пошук...');
 * }, 600);
 * 
 * input.addEventListener('input', debouncedSearch);
 */
export function debounce(func, delay = 600) {
  let timerId = null;

  return function (...args) {
    // Очистити попередній таймер, якщо він існує
    if (timerId) {
      clearTimeout(timerId);
    }

    // Встановити новий таймер
    timerId = setTimeout(() => {
      func.apply(this, args);
      timerId = null;
    }, delay);
  };
}
