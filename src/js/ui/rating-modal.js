/**
 * Функціональність модального вікна рейтингу
 * Спільне для головної та сторінки обраного
 */

import { $ } from '../utils/dom.js';
import { notify } from './toast.js';
import { closePopup, openPopup } from './modal.js';
import { updateRating } from '../api/exercises.js';

// ID поточної вправи для рейтингу
let currentExerciseId = null;

// Посилання на відправку форми для очищення
let formSubmitHandler = null;

/**
 * Отримати поточне значення рейтингу
 */
export function getCurrentRating() {
  const checkedRadio = document.querySelector('#rating-stars .rating-radio:checked');
  return checkedRadio ? parseFloat(checkedRadio.value) : 0;
}

/**
 * Скинути форму рейтингу
 */
function resetRatingForm() {
  const ratingForm = $('rating-form');
  const ratingValue = $('rating-display-value');

  if (ratingForm) ratingForm.reset();
  if (ratingValue) ratingValue.textContent = '0.0';
}

/**
 * Ініціалізувати взаємодію зі зірками рейтингу (одноразово)
 */
function initRatingStars() {
  const starsContainer = $('rating-stars');
  const ratingValue = $('rating-display-value');

  if (!starsContainer) return;
  if (starsContainer.dataset.listenerRating === 'true') return;
  starsContainer.dataset.listenerRating = 'true';

  starsContainer.addEventListener('change', e => {
    if (e.target.classList.contains('rating-radio')) {
      const rating = parseFloat(e.target.value);
      if (ratingValue) {
        ratingValue.textContent = rating.toFixed(1);
      }
    }
  });
}

/**
 * Очистити слухачі модального вікна рейтингу
 */
function cleanupRatingModal() {
  const ratingForm = $('rating-form');
  if (ratingForm && formSubmitHandler) {
    ratingForm.removeEventListener('submit', formSubmitHandler);
    formSubmitHandler = null;
  }
  currentExerciseId = null;
}

/**
 * Показати спливаюче вікно рейтингу
 */
export function showRatingPopup() {
  closePopup('workout-modal');
  openPopup('rating-modal');
  resetRatingForm();
  initRatingStars();
}

/**
 * Приховати спливаюче вікно рейтингу
 */
export function hideRatingPopup() {
  cleanupRatingModal();
  closePopup('rating-modal');
  resetRatingForm();
}

/**
 * Налаштувати модальне вікно рейтингу для конкретної вправи
 * @param {string} exerciseId
 */
export function setupRatingModal(exerciseId) {
  // Очистити попередні слухачі
  cleanupRatingModal();

  currentExerciseId = exerciseId;

  // Кнопка закриття
  const closeBtn = $('rating-popup-close-btn');
  if (closeBtn) {
    closeBtn.onclick = () => {
      hideRatingPopup();
    };
  }

  const ratingForm = $('rating-form');
  if (ratingForm) {
    formSubmitHandler = async e => {
      e.preventDefault();

      // Нативна валідація
      if (!ratingForm.checkValidity()) {
        ratingForm.reportValidity();
        return;
      }

      const rating = getCurrentRating();
      const emailInput = $('rating-email');
      const reviewInput = $('rating-review');
      const email = emailInput?.value.trim();
      const review = reviewInput?.value.trim() || '';

      try {
        await updateRating(currentExerciseId, rating, email, review);
        notify.success('Рейтинг успішно відправлено!');
        hideRatingPopup();
      } catch (err) {
        console.error('Не вдалося відправити рейтинг:', err);
      }
    };

    ratingForm.addEventListener('submit', formSubmitHandler);
  }
}
