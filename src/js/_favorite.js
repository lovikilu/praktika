const FAV_KEY = 'bowery_favorites_v2';
let favorites = [];

try {
  const stored = localStorage.getItem(FAV_KEY);
  favorites = stored ? JSON.parse(stored) : [];
  if (!Array.isArray(favorites)) favorites = [];
} catch (e) {
  favorites = [];
}

export function saveFavorites() {
  try {
    localStorage.setItem(FAV_KEY, JSON.stringify(favorites));
  } catch (e) {}
}

export function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(x => x !== id);
  } else {
    favorites.push(id);
  }
  saveFavorites();
}

export function isFavorite(id) {
  return favorites.includes(id);
}

window.isFavorite = isFavorite;

export function findRecipe(id) {
  if (Array.isArray(window.__menuCards)) {
    const found = window.__menuCards.find(c => c.id === id);
    if (found) return found;
  }
  if (Array.isArray(window.__popularCards)) {
    const found = window.__popularCards.find(c => c.id === id);
    if (found) return found;
  }
  return null;
}

// Делегирование клика по сердечку (capture)
document.addEventListener('click', (e) => {
  const favBtn = e.target.closest('.menu-cards__card_fav');
  if (!favBtn) return;

  e.preventDefault();
  e.stopPropagation();

  const id = Number(favBtn.dataset.id);
  if (!id) return;

  toggleFavorite(id);

  const isFav = favorites.includes(id);
  favBtn.classList.toggle('is-active', isFav);

  const img = favBtn.querySelector('img');
  if (img) {
    img.src = isFav
      ? '../img/svg/heart_fav.svg'
      : '../img/svg/heart.svg';
  }

  if (typeof window.renderFavList === 'function') {
    window.renderFavList();
  }
}, true);

export function initFavorites() {
  const favOpenBtn = document.getElementById('favOpenBtn');
  const favPopover = document.getElementById('favPopover');
  const favList = document.getElementById('favList');

  if (!favOpenBtn || !favPopover || !favList) return;

  function renderFavList() {
    favList.innerHTML = '';

    if (favorites.length === 0) {
      favList.innerHTML = '<p class="fav-popover__empty">Пока нет избранных рецептов</p>';
      return;
    }

    favorites.forEach(id => {
      const card = findRecipe(id);
      if (!card) return;

      const item = document.createElement('div');
      item.className = 'fav-popover__item';
      item.innerHTML = `
        <img src="${card.image}" alt="${card.title}">
        <div class="fav-popover__item-info">
          <h4>${card.title}</h4>
          <span>${card.time || card.date || ''} · ${card.category || ''}</span>
        </div>
        <button type="button" class="fav-popover__item-remove" aria-label="Удалить">&times;</button>
      `;

      item.addEventListener('click', () => {
        const modalEl = document.getElementById('menuModal') || document.getElementById('popularModal');
        if (modalEl) {
          window.dispatchEvent(new CustomEvent('open-recipe', {
            detail: { card, modalId: modalEl.id }
          }));
        }
        closeFavPopover();
      });

      item.querySelector('.fav-popover__item-remove').addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFavorite(id);
        renderFavList();
        if (typeof window.renderMenu === 'function') window.renderMenu();
        if (typeof window.renderPopular === 'function') window.renderPopular();
      });

      favList.appendChild(item);
    });
  }

  window.renderFavList = renderFavList;

  function openFavPopover() {
    renderFavList();
    favPopover.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeFavPopover() {
    favPopover.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  favOpenBtn.addEventListener('click', openFavPopover);
  favPopover.querySelector('.fav-popover__overlay').addEventListener('click', closeFavPopover);
  favPopover.querySelector('.fav-popover__close').addEventListener('click', closeFavPopover);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && favPopover.classList.contains('is-open')) {
      closeFavPopover();
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initFavorites);
} else {
  initFavorites();
}