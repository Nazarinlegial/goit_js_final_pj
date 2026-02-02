/**
 * Утилітні функції DOM
 */

/**
 * Перетворити рядок у camelCase для ключів dataset
 * @param {string} str
 * @returns {string}
 */
function toCamelCase(str) {
  return str.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
}

/**
 * Прикріпити слухач подій лише один раз (запобігає дублюванню)
 * @param {HTMLElement} element
 * @param {string} event
 * @param {Function} handler
 * @param {string} key - унікальний ключ для цього слухача
 */
export function attachOnce(element, event, handler, key = event) {
  if (!element) return false;

  const dataKey = toCamelCase(`listener-${key}`);
  if (element.dataset[dataKey] === 'true') return false;

  element.dataset[dataKey] = 'true';
  element.addEventListener(event, handler);
  return true;
}

/**
 * Отримати елемент за ID з типізацією
 * @param {string} id
 * @returns {HTMLElement|null}
 */
export function $(id) {
  return document.getElementById(id);
}

/**
 * Скорочення для querySelector
 * @param {string} selector
 * @param {HTMLElement} parent
 * @returns {HTMLElement|null}
 */
export function $$(selector, parent = document) {
  return parent.querySelector(selector);
}

/**
 * Скорочення для querySelectorAll
 * @param {string} selector
 * @param {HTMLElement} parent
 * @returns {NodeListOf<HTMLElement>}
 */
export function $$$(selector, parent = document) {
  return parent.querySelectorAll(selector);
}

/**
 * Плавно прокрутити елемент у область видимості
 * @param {string} targetId
 * @param {string} fallbackSelector
 */
export function scrollToElement(targetId, fallbackSelector) {
  const target = $(targetId) || $$(fallbackSelector);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}
