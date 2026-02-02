/**
 * Запускати завдання після події завантаження, потім під час простою, якщо це можливо.
 * Допомагає перемістити некритичні запити з критичного ланцюжка запитів.
 */
export function runAfterLoad(task, { timeout = 2000 } = {}) {
  const start = () => {
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(() => task(), { timeout });
    } else {
      setTimeout(task, 1);
    }
  };

  if (document.readyState === 'complete') {
    start();
  } else {
    window.addEventListener('load', start, { once: true });
  }
}
