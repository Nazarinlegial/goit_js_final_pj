/**
 * Сховище даних обраного (localStorage)
 * Чистий рівень даних - без логіки інтерфейсу
 */

const STORAGE_KEY = 'favoriteWorkouts';

/**
 * Отримати все обране з localStorage
 * @returns {Array}
 */
export function getFavorites() {
  try {
    const favorites = localStorage.getItem(STORAGE_KEY);
    return favorites ? JSON.parse(favorites) : [];
  } catch (err) {
    console.error('Failed to get favorites:', err);
    return [];
  }
}

/**
 * Зберегти обране в localStorage
 * @param {Array} favorites
 */
function saveFavorites(favorites) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}

/**
 * Додати вправу до обраного
 * @param {Object} workout
 * @returns {boolean} success
 */
export function addFavorite(workout) {
  try {
    const favorites = getFavorites();

    if (favorites.some(fav => fav._id === workout._id)) {
      return false;
    }

    favorites.push(workout);
    saveFavorites(favorites);
    return true;
  } catch (err) {
    console.error('Failed to add favorite:', err);
    return false;
  }
}

/**
 * Видалити вправу з обраного
 * @param {string} workoutId
 * @returns {boolean} success
 */
export function removeFavorite(workoutId) {
  try {
    const favorites = getFavorites();
    const filtered = favorites.filter(fav => fav._id !== workoutId);
    saveFavorites(filtered);
    return true;
  } catch (err) {
    console.error('Failed to remove favorite:', err);
    return false;
  }
}

/**
 * Перевірити, чи є вправа в обраному
 * @param {string} workoutId
 * @returns {boolean}
 */
export function isFavorite(workoutId) {
  return getFavorites().some(fav => fav._id === workoutId);
}

/**
 * Перемкнути статус обраного
 * @param {Object} workout
 * @returns {boolean} новий статус обраного
 */
export function toggleFavorite(workout) {
  if (isFavorite(workout._id)) {
    removeFavorite(workout._id);
    return false;
  }
  addFavorite(workout);
  return true;
}
