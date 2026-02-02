/**
 * Сервіс "Мотивація дня"
 * Отримує та кешує щоденні цитати
 */

import { getQuote } from '../api/exercises.js';
import { renderQuote } from '../templates/renderer.js';

const STORAGE_KEY = 'motivation-of-the-day';

/**
 * Отримати сьогоднішню дату у форматі YYYY-MM-DD
 */
function getTodayDate() {
  return new Date().toISOString().split('T')[0];
}

/**
 * Отримати кешовану мотивацію з localStorage
 * @returns {Object|null}
 */
function getCachedMotivation() {
  try {
    const cached = localStorage.getItem(STORAGE_KEY);
    if (!cached) return null;

    const { quote, author, date } = JSON.parse(cached);

    if (date === getTodayDate()) {
      return { quote, author };
    }

    localStorage.removeItem(STORAGE_KEY);
    return null;
  } catch (error) {
    console.error('Error reading cached motivation:', error);
    return null;
  }
}

/**
 * Зберегти мотивацію в localStorage
 * @param {string} quote
 * @param {string} author
 */
function cacheMotivation(quote, author) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      quote,
      author,
      date: getTodayDate(),
    }));
  } catch (error) {
    console.error('Error caching motivation:', error);
  }
}

/**
 * Ініціалізувати "Мотивацію дня"
 * Спочатку перевіряє кеш, інакше отримує з API
 */
export async function initMotivation() {
  try {
    let motivationData = getCachedMotivation();

    if (!motivationData) {
      motivationData = await getQuote();
      cacheMotivation(motivationData.quote, motivationData.author);
    }

    renderQuote(motivationData);
  } catch (err) {
    console.error('Failed to initialize motivation:', err);
  }
}
