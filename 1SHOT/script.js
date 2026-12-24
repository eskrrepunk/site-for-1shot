document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('header');
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');

  if (header) {
    window.addEventListener('scroll', () => {
      header.style.background = window.scrollY > 50 ? 'rgba(9,9,11,0.95)' : 'rgba(9,9,11,0.85)';
    }, { passive: true });
  }

  const toggleMenu = (forceState) => {
    if (!nav || !burger) return;
    const isOpen = typeof forceState === 'boolean' ? forceState : !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', isOpen);
    burger.classList.toggle('is-open', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
  };

  burger?.addEventListener('click', () => toggleMenu());

  nav?.addEventListener('click', (e) => {
    if (e.target.closest('a')) toggleMenu(false);
  });

  document.addEventListener('click', (e) => {
    const toggleBtn = e.target.closest('[data-toggle]');
    if (!toggleBtn) return;

    const specs = toggleBtn.nextElementSibling;
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    
    toggleBtn.setAttribute('aria-expanded', String(!isExpanded));
    if (specs) specs.hidden = isExpanded;
  });

  const PRICES = {
    weekday: [
      {
        name: 'Основной зал',
        desc: '30 ПК · RTX 4060',
        rows: [
          { label: '08:00–16:00', hour: 139, three: 369, threeOld: 417, five: 579, fiveOld: 695 },
          { label: '16:00–08:00', hour: 199, three: 529, threeOld: 597, five: 829, fiveOld: 995 },
        ],
        night: { price: 899, old: 1990, label: 'Вся ночь · 22:00–08:00' }
      },
      {
        name: 'VIP зал',
        desc: '10 ПК · RTX 4070',
        rows: [
          { label: '08:00–16:00', hour: 229, three: 599, threeOld: 687, five: 949, fiveOld: 1095 },
          { label: '16:00–08:00', hour: 269, three: 719, threeOld: 807, five: 1099, fiveOld: 1345 },
        ],
        night: { price: 1099, old: 2690, label: 'Вся ночь · 22:00–08:00' }
      },
      {
        name: 'TV зона',
        desc: 'PS5 · 65" 4K',
        rows: [
          { label: '08:00–16:00', hour: 279, three: 739, threeOld: 837, five: 1159, fiveOld: 1395 },
          { label: '16:00–08:00', hour: 319, three: 839, threeOld: 957, five: 1319, fiveOld: 1595 },
        ],
        night: { price: 1219, old: 3190, label: 'Вся ночь · 22:00–08:00' }
      }
    ],
    weekend: [
      {
        name: 'Основной зал',
        desc: '30 ПК · RTX 4060',
        rows: [
          { label: '08:00–16:00', hour: 199, three: 529, threeOld: 597, five: 829, fiveOld: 995 },
          { label: '16:00–08:00', hour: 219, three: 569, threeOld: 657, five: 909, fiveOld: 1095 },
        ],
        night: { price: 999, old: 2190, label: 'Вся ночь · 22:00–08:00' }
      },
      {
        name: 'VIP зал',
        desc: '10 ПК · RTX 4070',
        rows: [
          { label: '08:00–16:00', hour: 269, three: 719, threeOld: 807, five: 1099, fiveOld: 1345 },
          { label: '16:00–08:00', hour: 299, three: 799, threeOld: 897, five: 1239, fiveOld: 1495 },
        ],
        night: { price: 1239, old: 2990, label: 'Вся ночь · 22:00–08:00' }
      },
      {
        name: 'TV зона',
        desc: 'PS5 · 65" 4K',
        rows: [
          { label: '08:00–16:00', hour: 319, three: 839, threeOld: 957, five: 1319, fiveOld: 1595 },
          { label: '16:00–08:00', hour: 399, three: 959, threeOld: 1197, five: 1659, fiveOld: 1995 },
        ],
        night: { price: 1559, old: 3990, label: 'Вся ночь · 22:00–08:00' }
      }
    ]
  };

  const priceGrid = document.getElementById('priceGrid');
  const periodTabs = document.querySelectorAll('[data-period]');

  const createRowHTML = (label, price, oldPrice = null) => `
    <div class="price-row">
      <span class="price-row__label">${label}</span>
      <div class="price-row__values">
        ${oldPrice ? `<span class="price-row__old">${oldPrice} ₽</span>` : ''}
        <span class="price-row__new">${price} ₽</span>
      </div>
    </div>
  `;

  function renderPrices(period = 'weekday') {
    const zones = PRICES[period];
    if (!priceGrid || !zones) return;

    priceGrid.innerHTML = zones.map(zone => {
      const rowsHTML = zone.rows.map(r => 
        createRowHTML(r.label, r.hour) +
        createRowHTML('3 часа', r.three, r.threeOld) +
        createRowHTML('5 часов', r.five, r.fiveOld)
      ).join('');

      return `
        <div class="price-card">
          <div class="price-card__name">${zone.name}</div>
          <div class="price-card__desc">${zone.desc}</div>
          <div class="price-card__rows">${rowsHTML}</div>
          <div class="price-card__night">
            <div class="price-card__night-label">${zone.night.label}</div>
            <span class="price-card__night-price">${zone.night.price} ₽</span>
            <span class="price-card__night-old">${zone.night.old} ₽</span>
          </div>
        </div>
      `;
    }).join('');
  }

  periodTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      periodTabs.forEach(t => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      renderPrices(tab.dataset.period);
    });
  });

  renderPrices('weekday');

  const modal = document.getElementById('bookingModal');
  const bookingForm = document.getElementById('bookingForm');
  const bookingSuccess = document.getElementById('bookingSuccess');
  const bookingError = document.getElementById('bookingError');
  const dateInput = document.getElementById('date');

  if (dateInput) {
    const today = new Date();
    const offset = today.getTimezoneOffset() * 60000;
    dateInput.min = new Date(today - offset).toISOString().split('T')[0];
  }

  function openModal(zone) {
    if (!modal) return;
    const zoneSelect = document.getElementById('zone');
    if (zone && zoneSelect) zoneSelect.value = zone;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => document.getElementById('name')?.focus());
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    
    if (bookingForm) bookingForm.hidden = false;
    if (bookingSuccess) bookingSuccess.hidden = true;
    if (bookingError) bookingError.hidden = true;
  }

  document.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-open-booking]');
    if (openBtn) {
      openModal(openBtn.dataset.zone);
      return;
    }

    if (e.target.closest('[data-close-modal]') || e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
  });

  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(bookingForm);
    const name = String(formData.get('name') || '').trim();
    const phone = String(formData.get('phone') || '').trim();

    if (!name || !phone) {
      if (bookingError) bookingError.hidden = false;
      return;
    }

    if (bookingError) bookingError.hidden = true;
    bookingForm.hidden = true;
    if (bookingSuccess) bookingSuccess.hidden = false;
    bookingForm.reset();
  });
});
