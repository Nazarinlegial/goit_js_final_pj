/**
 * Базова функціональність модальних вікон
 * Обробляє відкриття/закриття, клавіатуру та події фону
 */

import { attachOnce } from '../utils/dom.js';

// Відстежувати активні спливаючі для стекування
let activePopupIds = [];

/**
 * Обробити клавішу Escape для закриття верхнього спливаючого вікна
 */
function handleEscKey(e) {
  if (e.key === 'Escape' && activePopupIds.length > 0) {
    const lastPopupId = activePopupIds[activePopupIds.length - 1];
    closePopup(lastPopupId);
  }
}

/**
 * Відкрити спливаюче модальне вікно
 * @param {string} popupId - ID елемента модального вікна
 */
export function openPopup(popupId) {
  const modal = document.getElementById(popupId);
  if (!modal) return;

  modal.classList.remove('hidden');
  document.body.classList.add('modal-open');

  if (!activePopupIds.includes(popupId)) {
    activePopupIds.push(popupId);
  }

  // Add Esc listener if this is the first popup
  if (activePopupIds.length === 1) {
    document.addEventListener('keydown', handleEscKey);
  }

  // Setup backdrop click
  const backdrop = modal.querySelector('.modal-backdrop');
  if (backdrop) {
    attachOnce(backdrop, 'click', () => closePopup(popupId), `backdrop-${popupId}`);
  }
}

/**
 * Закрити спливаюче модальне вікно
 * @param {string} popupId - ID елемента модального вікна
 */
export function closePopup(popupId) {
  const modal = document.getElementById(popupId);
  if (!modal) return;

  modal.classList.add('hidden');
  activePopupIds = activePopupIds.filter(id => id !== popupId);

  if (activePopupIds.length === 0) {
    document.body.classList.remove('modal-open');
    document.removeEventListener('keydown', handleEscKey);
  }
}

/**
 * Перевірити, чи відкрито якесь спливаюче вікно
 */
export function hasOpenPopup() {
  return activePopupIds.length > 0;
}

/**
 * Отримати ID поточного активного спливаючого вікна
 */
export function getActivePopupId() {
  return activePopupIds[activePopupIds.length - 1] || null;
}
