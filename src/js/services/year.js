/**
 * Сервіс для оновлення року в футері
 * Автоматично встановлює поточний рік у копірайті
 */

/**
 * Ініціалізувати оновлення року в футері
 * Знаходить елемент з класом .footer-copyright та замінює рік на поточний
 */
export function initYear() {
  console.log('initYear called');
  try {
    const footerCopyright = document.querySelector('.footer-copyright');
    console.log('footerCopyright element:', footerCopyright);
    
    if (!footerCopyright) {
      console.warn('Footer copyright element not found');
      return;
    }

    const currentYear = new Date().getFullYear();
    console.log('Current year:', currentYear);
    footerCopyright.textContent = `©${currentYear}`;
    console.log('Year updated successfully');
  } catch (error) {
    console.error('Error updating footer year:', error);
  }
}
