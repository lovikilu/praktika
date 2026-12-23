export function initFeedback() {
  const form = document.getElementById('feedbackForm');
  const toast = document.getElementById('toast');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Проверка встроенной валидацией
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Показываем сообщение
    showToast();

    // Очищаем форму
    form.reset();

    // Можно отправить данные куда нужно (например, fetch):
    // const formData = new FormData(form);
    // fetch('/api/feedback', { method: 'POST', body: formData });
  });

  function showToast() {
    if (!toast) return;

    toast.classList.add('is-visible');

    // Скрываем через 3 секунды
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3000);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initFeedback);
} else {
  initFeedback();
}