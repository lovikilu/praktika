// Массив рецептов
const cards = [
  {
    id: 1,
    image: '../img/svg/lykovya_kolca.svg',
    date: '25 мин',
    category: 'Перекус',
    title: 'Луковые кольца',
    desc: 'Хрустящие луковые кольца.',
    steps: [
      'Нарежьте лук.',
      'Приготовьте кляр.',
      'Обжарьте.',
      'Подавайте с соусом.'
    ]
  },
  {
    id: 2,
    image: '../img/svg/nagetsa.svg',
    date: '30 мин',
    category: 'Перекус',
    title: 'Нагетсы',
    desc: 'Куриные нагетсы.',
    steps: [
      'Нарежьте филе.',
      'Обваляйте в сухарях.',
      'Обжарьте.',
      'Подавайте с соусом.'
    ]
  },
  {
    id: 3,
    image: '../img/svg/mini_pizza.svg',
    date: '25 мин',
    category: 'Завтрак',
    title: 'Мини-пиццы',
    desc: 'Мини-пиццы на тесте',
    steps: [
      'Раскатайте тесто.',
      'Добавьте начинку.',
      'Запекайте 15 минут.',
      'Посыпьте зеленью.'
    ]
  },
  {
    id: 4,
    image: '../img/svg/pankeyk.svg',
    date: '25 мин',
    category: 'Завтрак',
    title: 'Панкейки',
    desc: 'Пышные панкейки.',
    steps: [
      'Смешайте ингредиенты.',
      'Жарьте на сковороде.',
      'Переворачивайте.',
      'Подавайте с ягодами.'
    ]
  },
  {
    id: 5,
    image: '../img/svg/cezar.svg',
    date: '20 мин',
    category: 'Ужин',
    title: 'Салат Цезарь',
    desc: 'Классический Цезарь.',
    steps: [
      'Обжарьте курицу.',
      'Нарвите салат.',
      'Смешайте с соусом.',
      'Добавьте сухарики.'
    ]
  },
  {
    id: 6,
    image: '../img/svg/avokado_tost.svg',
    date: '15 мин',
    category: 'Завтрак',
    title: 'Авокадо-тост',
    desc: 'Хрустящий тост с авокадо и яйцом пашот.',
    steps: [
      'Подсушите хлеб в тостере.',
      'Разомните авокадо с солью и лимонным соком.',
      'Сварите яйцо пашот.',
      'Соберите тост и посыпьте перцем.'
    ]
  },
  {
    id: 7,
    image: '../img/svg/burger.svg',
    date: '30 мин',
    category: 'Ужин',
    title: 'Бургер',
    desc: 'Сочный бургер',
    steps: [
      'Сформируйте котлету.',
      'Обжарьте.',
      'Соберите бургер.',
      'Добавьте соус.'
    ]
  },
];

// DOM-элементы
const listEl = document.getElementById('cardsList');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

const modal = document.getElementById('recipeModal');
const modalOverlay = modal.querySelector('.modal__overlay');
const modalClose = modal.querySelector('.modal__close');
const modalImg = modal.querySelector('.modal__img');
const modalDate = modal.querySelector('.modal__date');
const modalCategory = modal.querySelector('.modal__category');
const modalTitle = modal.querySelector('.modal__title');
const modalDesc = modal.querySelector('.modal__desc');
const modalSteps = document.getElementById('modalSteps');

// 1. Рендер карточек
function renderCards() {
  listEl.innerHTML = '';

  cards.forEach(card => {
    const li = document.createElement('li');
    li.className = 'cards__card';

    li.innerHTML = `
      <img class="cards__card_img" src="${card.image}" alt="${card.title}">
      <div class="cards__card_meta">
        <span class="cards__card_meta_date">${card.date}</span>
        <span> | ${card.category}</span>
      </div>
      <h3 class="cards__card_title">${card.title}</h3>
      <p class="cards__card_desc">${card.desc}</p>
    `;

    li.addEventListener('click', () => openModal(card));
    listEl.appendChild(li);
  });
}

// 2. Открытие модального окна
function openModal(card) {
  modalImg.src = card.image;
  modalImg.alt = card.title;
  modalDate.textContent = card.date;
  modalCategory.textContent = card.category;
  modalTitle.textContent = card.title;
  modalDesc.textContent = card.desc;

  modalSteps.innerHTML = '';
  card.steps.forEach(step => {
    const li = document.createElement('li');
    li.textContent = step;
    modalSteps.appendChild(li);
  });

  modal.classList.add('is-open');
  document.body.style.overflow = 'hidden';
}

// 3. Закрытие модального окна
function closeModal() {
  modal.classList.remove('is-open');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modal.classList.contains('is-open')) {
    closeModal();
  }
});

// 4. Прокрутка ровно по 4 карточки
function scrollByPage(direction) {
  const firstCard = listEl.querySelector('.cards__card');
  if (!firstCard) return;

  const cardWidth = firstCard.offsetWidth;
  const gap = parseFloat(getComputedStyle(listEl).gap) || 22;

  // Ширина ОДНОЙ карточки + отступ
  const scrollAmount = cardWidth + gap;

  listEl.scrollBy({
    left: direction * scrollAmount,
    behavior: 'smooth'
  });
}

nextBtn.addEventListener('click', () => scrollByPage(1));
prevBtn.addEventListener('click', () => scrollByPage(-1));

// Запуск
renderCards();