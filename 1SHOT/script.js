// ============ 1SHOT — Лендинг ============

// --- Header scroll effect ---
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.style.background = window.scrollY > 50
    ? 'rgba(9,9,11,0.95)'
    : 'rgba(9,9,11,0.85)';
}, { passive: true });

// --- Mobile nav ---
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  burger.classList.toggle('is-open', open);
  burger.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    nav.classList.remove('is-open');
    burger.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  }
});

// --- Zone specs toggle ---
document.querySelectorAll('[data-toggle]').forEach(btn => {
  btn.addEventListener('click', () => {
    const specs = btn.nextElementSibling;
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', !open);
    specs.hidden = open;
  });
});

// ============ PRICES ============
const PRICES = {
  weekday: {
    zones: [
      {
        name: 'Основной зал', desc: '30 ПК · RTX 4060',
        rows: [
          { label: '08:00–16:00', hour: 139, three: 369, threeOld: 417, five: 579, fiveOld: 695 },
          { label: '16:00–08:00', hour: 199, three: 529, threeOld: 597, five: 829, fiveOld: 995 },
        ],
        night: { price: 899, old: 1990, label: 'Вся ночь · 22:00–08:00' }
      },
      {
        name: 'VIP зал', desc: '10 ПК · RTX 4070',
        rows: [
          { label: '08:00–16:00', hour: 229, three: 599, threeOld: 687, five: 949, fiveOld: 1095 },
          { label: '16:00–08:00', hour: 269, three: 719, threeOld: 807, five: 1099, fiveOld: 1345 },
        ],
        night: { price: 1099, old: 2690, label: 'Вся ночь · 22:00–08:00' }
      },
      {
        name: 'TV зона', desc: 'PS5 · 65" 4K',
        rows: [
          { label: '08:00–16:00', hour: 279, three: 739, threeOld: 837, five: 1159, fiveOld: 1395 },
          { label: '16:00–08:00', hour: 319, three: 839, threeOld: 957, five: 1319, fiveOld: 1595 },
        ],
        night: { price: 1219, old: 3190, label: 'Вся ночь · 22:00–08:00' }
      }
    ]
  },
  weekend: {
    zones: [
      {
        name: 'Основной зал', desc: '30 ПК · RTX 4060',
        rows: [
          { label: '08:00–16:00', hour: 199, three: 529, threeOld: 597, five: 829, fiveOld: 995 },
          { label: '16:00–08:00', hour: 219, three: 569, threeOld: 657, five: 909, fiveOld: 1095 },
        ],
        night: { price: 999, old: 2190, label: 'Вся ночь · 22:00–08:00' }
      },
      {
        name: 'VIP зал', desc: '10 ПК · RTX 4070',
        rows: [
          { label: '08:00–16:00', hour: 269, three: 719, threeOld: 807, five: 1099, fiveOld: 1345 },
          { label: '16:00–08:00', hour: 299, three: 799, threeOld: 897, five: 1239, fiveOld: 1495 },
        ],
        night: { price: 1239, old: 2990, label: 'Вся ночь · 22:00–08:00' }
      },
      {
        name: 'TV зона', desc: 'PS5 · 65" 4K',
        rows: [
          { label: '08:00–16:00', hour: 319, three: 839, threeOld: 957, five: 1319, fiveOld: 1595 },
          { label: '16:00–08:00', hour: 399, three: 959, threeOld: 1197, five: 1659, fiveOld: 1995 },
        ],
        night: { price: 1559, old: 3990, label: 'Вся ночь · 22:00–08:00' }
      }
    ]
  }
};

function renderPrices(period) {
  const data = PRICES[period];
  const grid = document.getElementById('priceGrid');
  grid.innerHTML = data.zones.map(zone => `
    <div class="price-card">
      <div class="price-card__name">${zone.name}</div>
      <div class="price-card__desc">${zone.desc}</div>
      <div class="price-card__rows">
        ${zone.rows.map(row => `
          <div class="price-row">
            <span class="price-row__label">${row.label}</span>
            <div class="price-row__values">
              <span class="price-row__new">${row.hour} ₽</span>
            </div>
          </div>
          <div class="price-row">
            <span class="price-row__label">3 часа</span>
            <div class="price-row__values">
              <span class="price-row__old">${row.threeOld} ₽</span>
              <span class="price-row__new">${row.three} ₽</span>
            </div>
          </div>
          <div class="price-row">
            <span class="price-row__label">5 часов</span>
            <div class="price-row__values">
              <span class="price-row__old">${row.fiveOld} ₽</span>
              <span class="price-row__new">${row.five} ₽</span>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="price-card__night">
        <div class="price-card__night-label">${zone.night.label}</div>
        <span class="price-card__night-price">${zone.night.price} ₽</span>
        <span class="price-card__night-old">${zone.night.old} ₽</span>
      </div>
    </div>
  `).join('');
}

// --- Period switch ---
document.querySelectorAll('[data-period]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-period]').forEach(b => {
      b.classList.remove('is-active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('is-active');
    btn.setAttribute('aria-selected', 'true');
    renderPrices(btn.dataset.period);
  });
});

// Initial render
renderPrices('weekday');

// ============ BOOKING MODAL ============
const modal = document.getElementById('bookingModal');
const bookingForm = document.getElementById('bookingForm');
const bookingSuccess = document.getElementById('bookingSuccess');
const bookingError = document.getElementById('bookingError');

function openModal(zone) {
  if (zone) document.getElementById('zone').value = zone;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  setTimeout(() => document.getElementById('name').focus(), 100);
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = '';
  bookingForm.hidden = false;
  bookingSuccess.hidden = true;
  bookingError.hidden = true;
}

document.querySelectorAll('[data-open-booking]').forEach(btn => {
  btn.addEventListener('click', () => openModal(btn.dataset.zone));
});
document.querySelectorAll('[data-close-modal]').forEach(btn => {
  btn.addEventListener('click', closeModal);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) closeModal();
});

// Set min date to today
const dateInput = document.getElementById('date');
dateInput.min = new Date().toISOString().split('T')[0];

// Form submit
bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  if (!name || !phone) {
    bookingError.hidden = false;
    return;
  }
  bookingError.hidden = true;
  bookingForm.hidden = true;
  bookingSuccess.hidden = false;
});
