(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     Mobile navigation drawer
     ------------------------------------------------------------------------ */
  const menuBtn = document.querySelector('.menu-toggle');
  const mobileDrawer = document.getElementById('mobile-menu');

  if (menuBtn && mobileDrawer) {
    const closeMenu = () => {
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.setAttribute('aria-label', 'Otwórz menu');
      mobileDrawer.hidden = true;
    };

    menuBtn.addEventListener('click', () => {
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      if (expanded) {
        closeMenu();
      } else {
        menuBtn.setAttribute('aria-expanded', 'true');
        menuBtn.setAttribute('aria-label', 'Zamknij menu');
        mobileDrawer.hidden = false;
      }
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1024 && !mobileDrawer.hidden) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileDrawer.hidden) {
        closeMenu();
        menuBtn.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Interactive Barber Price Switcher (Damian / Jesika vs Michał)
     ------------------------------------------------------------------------ */
  const BOOKSY_URL = 'https://booksy.com/pl-pl/333878_no-1-barber-studio_barber-shop_22850_grudziadz';

  const pricingData = {
    senior: {
      note: 'Aktualny widok: cennik standardowy u Damiana i Jesiki.',
      rows: [
        {
          name: 'Strzyżenie męskie',
          desc: 'Dobór fryzury, precyzyjne cięcie, konturowanie i stylizacja.',
          duration: '30 min',
          price: '70 zł',
          old: ''
        },
        {
          name: 'Strzyżenie brody',
          desc: 'Nadanie kształtu, trymowanie, precyzyjne linie konturu i pielęgnacja.',
          duration: '30 min',
          price: '70 zł',
          old: ''
        },
        {
          name: 'Combo (włosy + broda)',
          desc: 'Kompleksowe strzyżenie włosów oraz pełne opracowanie i stylizacja brody.',
          duration: '1 godz.',
          price: '130 zł',
          old: ''
        },
        {
          name: 'Strzyżenie Ojciec + Syn',
          desc: 'Wspólna wizyta dla taty i syna — przyjazna atmosfera i dopracowane cięcia.',
          duration: '1 godz.',
          price: '130 zł',
          old: ''
        },
        {
          name: 'Strzyżenie włosów lub brody + farba',
          desc: 'Strzyżenie połączone z naturalnym odsiwianiem lub koloryzacją.',
          duration: '45 min',
          price: '100 zł',
          old: ''
        },
        {
          name: 'Combo + farbowanie brody lub włosów',
          desc: 'Pełne combo wraz z koloryzacją wybranej strefy.',
          duration: '1 godz. 15 min',
          price: '160 zł',
          old: ''
        },
        {
          name: 'Combo + farbowanie brody i włosów',
          desc: 'Kompletny pakiet: włosy, broda oraz podwójne farbowanie.',
          duration: '1 godz. 15 min',
          price: '180 zł',
          old: ''
        }
      ]
    },
    michal: {
      note: 'Aktualny widok: cennik u Michała (niższa taryfa oraz ceny promocyjne z Booksy).',
      rows: [
        {
          name: 'Strzyżenie męskie',
          desc: 'Dobór fryzury, precyzyjne cięcie, konturowanie i stylizacja.',
          duration: '45 min',
          price: '49,50 zł',
          old: '50 zł'
        },
        {
          name: 'Strzyżenie brody',
          desc: 'Nadanie kształtu, trymowanie, precyzyjne linie konturu i pielęgnacja.',
          duration: '45 min',
          price: '49,50 zł',
          old: '50 zł'
        },
        {
          name: 'Combo (włosy + broda)',
          desc: 'Kompleksowe strzyżenie włosów oraz pełne opracowanie i stylizacja brody.',
          duration: '1 godz. 20 min',
          price: '99 zł',
          old: '100 zł'
        },
        {
          name: 'Strzyżenie Ojciec + Syn',
          desc: 'Wspólna wizyta dla taty i syna — przyjazna atmosfera i dopracowane cięcia.',
          duration: '1 godz. 25 min',
          price: '99 zł',
          old: '100 zł'
        },
        {
          name: 'Strzyżenie włosów lub brody + farba',
          desc: 'Strzyżenie połączone z naturalnym odsiwianiem lub koloryzacją.',
          duration: '1 godz.',
          price: '69,30 zł',
          old: '70 zł'
        },
        {
          name: 'Combo + farbowanie brody lub włosów',
          desc: 'Pełne combo wraz z koloryzacją wybranej strefy.',
          duration: '1 godz. 40 min',
          price: '128,70 zł',
          old: '130 zł'
        },
        {
          name: 'Combo + farbowanie brody i włosów',
          desc: 'Kompletny pakiet: włosy, broda oraz podwójne farbowanie.',
          duration: '1 godz. 35 min',
          price: '148,50 zł',
          old: '150 zł'
        }
      ]
    }
  };

  const switchBtns = Array.from(document.querySelectorAll('.switch-btn'));
  const priceTable = document.getElementById('price-table');
  const tierNote = document.getElementById('tier-note');

  function setTier(tierKey) {
    const data = pricingData[tierKey];
    if (!data || !priceTable) return;

    switchBtns.forEach((btn) => {
      const active = btn.dataset.tier === tierKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    if (tierNote) tierNote.textContent = data.note;

    priceTable.classList.add('is-updating');
    window.setTimeout(() => {
      priceTable.innerHTML = data.rows
        .map(
          (row) => `
            <div class="price-row">
              <div class="price-service">
                <h3>${row.name}</h3>
                <p>${row.desc}</p>
              </div>
              <div class="price-duration tabular">${row.duration}</div>
              <div class="price-amount tabular">
                <strong>${row.price}</strong>
                ${row.old ? `<span class="price-old">${row.old}</span>` : ''}
              </div>
              <div class="price-action">
                <a class="text-link" href="${BOOKSY_URL}" target="_blank" rel="noopener noreferrer">Umów na Booksy</a>
              </div>
            </div>
          `
        )
        .join('');
      priceTable.classList.remove('is-updating');
    }, 90);
  }

  switchBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setTier(btn.dataset.tier || 'senior');
    });
  });

  document.querySelectorAll('.js-select-tier').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTier = btn.dataset.jumpTier || 'senior';
      setTier(targetTier);
      const section = document.getElementById('cennik');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();
