document.addEventListener('DOMContentLoaded', () => {
  // 1. Мобильное меню
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const opened = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(opened));
    });
  }

  // 2. Переключатель светлой/тёмной темы с сохранением выбора
  const themeButton = document.querySelector('.theme-toggle');
  const savedTheme = localStorage.getItem('zenit-theme');
  if (savedTheme === 'dark') document.body.classList.add('dark');
  if (themeButton) {
    themeButton.textContent = document.body.classList.contains('dark') ? '☀' : '☾';
    themeButton.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      const theme = document.body.classList.contains('dark') ? 'dark' : 'light';
      localStorage.setItem('zenit-theme', theme);
      themeButton.textContent = theme === 'dark' ? '☀' : '☾';
    });
  }

  // 3. Модальное окно карточек каталога
  const modal = document.getElementById('detailsModal');
  if (modal) {
    const title = document.getElementById('modalTitle');
    const description = document.getElementById('modalDescription');
    const close = modal.querySelector('.modal-close');
    document.querySelectorAll('.details-btn').forEach(button => {
      button.addEventListener('click', () => {
        title.textContent = button.dataset.title;
        description.textContent = button.dataset.description;
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
      });
    });
    const closeModal = () => { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); };
    close.addEventListener('click', closeModal);
    modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });
  }

  // 4. Поиск и фильтрация каталога
  const search = document.getElementById('catalogSearch');
  if (search) {
    const cards = [...document.querySelectorAll('.product-card')];
    const count = document.getElementById('catalogCount');
    search.addEventListener('input', () => {
      const query = search.value.trim().toLocaleLowerCase('ru');
      let visible = 0;
      cards.forEach(card => {
        const match = card.dataset.name.includes(query) || card.textContent.toLocaleLowerCase('ru').includes(query);
        card.hidden = !match;
        if (match) visible++;
      });
      count.textContent = `Найдено позиций: ${visible}`;
    });
  }

  // 5. Слайдер галереи
  const slides = [...document.querySelectorAll('.slide')];
  const dots = [...document.querySelectorAll('.dot')];
  if (slides.length) {
    let current = 0;
    const show = index => {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle('active', i === current));
      dots.forEach((dot, i) => dot.classList.toggle('active', i === current));
    };
    document.querySelector('.slider .prev').addEventListener('click', () => show(current - 1));
    document.querySelector('.slider .next').addEventListener('click', () => show(current + 1));
    dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));
  }

  // 6. Валидация формы обратной связи
  const form = document.getElementById('contactForm');
  if (form) {
    const errors = document.getElementById('formErrors');
    const message = document.getElementById('formMessage');
    form.addEventListener('submit', event => {
      event.preventDefault();
      errors.innerHTML = '';
      message.textContent = '';
      const invalid = [...form.querySelectorAll(':invalid')];
      if (invalid.length) {
        invalid.forEach(field => {
          const label = field.closest('label');
          const name = label ? label.childNodes[0].textContent.trim().replace('*','') : (field.name || 'Поле');
          const item = document.createElement('li');
          item.textContent = `${name}: проверьте заполнение поля.`;
          errors.appendChild(item);
        });
        message.textContent = 'Пожалуйста, исправьте ошибки в форме.';
        message.className = 'form-message error';
        invalid[0].focus();
      } else {
        message.textContent = 'Спасибо! Форма заполнена корректно (демо-режим, данные не отправлены).';
        message.className = 'form-message success';
        form.reset();
        const rangeValue = document.getElementById('rangeValue');
        if (rangeValue) rangeValue.textContent = '7';
      }
    });
    form.addEventListener('reset', () => {
      setTimeout(() => {
        errors.innerHTML = '';
        message.textContent = '';
        message.className = 'form-message';
      }, 0);
    });
  }

  // 7. Отображение значения ползунка оценки
  const range = document.getElementById('ratingRange');
  const output = document.getElementById('rangeValue');
  if (range && output) range.addEventListener('input', () => output.textContent = range.value);
});