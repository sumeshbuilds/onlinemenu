/* ==========================================================================
   Adda — Biryani se Coffee Tak, Sambalpur
   Menu data, search & filters, open status, share sheet, lightbox
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. MENU DATA
     Transcribed from the printed in-store menu card (101 dishes, 14 sections).
     The last section (Summer Special) is taken from Adda's Zomato online menu.
     Prices are in rupees. `diet` on an item overrides the section default.
     ------------------------------------------------------------------------ */
  function d(id, name, price, opts) {
    const o = opts || {};
    return { id, name, price, diet: o.diet || null, small: o.small || '', meta: o.meta || '' };
  }

  const MENU = [
    {
      id: 'snacks',
      name: 'Snacks',
      short: 'Snacks',
      diet: 'veg',
      items: [
        d('paneer-crispi-corn', 'Paneer Crispi Corn', 160),
        d('corn-fry', 'Corn Fry', 140),
        d('corn-chilly', 'Corn Chilly', 150),
        d('finger-chips', 'Finger Chips', 100),
        d('paneer-pakoda', 'Paneer Pakoda', 170)
      ]
    },
    {
      id: 'chinese-veg',
      name: 'Chinese Delight Veg',
      short: 'Chinese Veg',
      diet: 'veg',
      items: [
        d('paneer-chilly', 'Paneer Chilly', 170),
        d('mushroom-chilly', 'Mushroom Chilly', 190),
        d('paneer-manchurian', 'Paneer Manchurian', 170),
        d('paneer-65', 'Paneer 65', 170, { small: '8 pc' }),
        d('mushroom-65', 'Mushroom 65', 190),
        d('mushroom-manchurian', 'Mushroom Manchurian', 170),
        d('veg-manchurian', 'Veg Manchurian', 90),
        d('veg-chowmin', 'Veg Chowmin', 80),
        d('hakka-chowmin', 'Hakka Chowmin', 150),
        d('baby-corn-chilly', 'Baby Corn Chilly', 140)
      ]
    },
    {
      id: 'soups',
      name: 'Soup Corner',
      short: 'Soups',
      diet: 'mixed',
      items: [
        d('veg-hot-sour-soup', 'Veg Hot Sour Soup', 70, { diet: 'veg' }),
        d('manchow-soup', 'Manchow Soup', 80, { diet: 'veg' }),
        d('mushroom-soup', 'Mushroom Soup', 90, { diet: 'veg' }),
        d('chicken-soup', 'Chicken Soup', 90, { diet: 'nonveg' }),
        d('lemon-coriander-soup', 'Lemon Coriander Soup', 90, { diet: 'veg' })
      ]
    },
    {
      id: 'roti',
      name: 'Roti & Paratha',
      short: 'Roti & Paratha',
      diet: 'veg',
      items: [
        d('tawa-roti', 'Tawa Roti', 10),
        d('butter-roti', 'Butter Roti', 20),
        d('tandoori-roti', 'Tandoori Roti', 15),
        d('tandoori-butter-roti', 'Tandoori Butter Roti', 25),
        d('aloo-paratha', 'Aloo Paratha', 50),
        d('plain-paratha', 'Plain Paratha', 30),
        d('naan', 'Naan', 30),
        d('butter-naan', 'Butter Naan', 40),
        d('lachha-paratha', 'Lachha Paratha', 70),
        d('garlic-naan', 'Garlic Naan', 70)
      ]
    },
    {
      id: 'dal',
      name: 'Dal',
      short: 'Dal',
      diet: 'mixed',
      items: [
        d('dal-fry', 'Dal Fry', 80, { diet: 'veg' }),
        d('dal-butter-fry', 'Dal Butter Fry', 100, { diet: 'veg' }),
        d('dal-tadka', 'Dal Tadka', 120, { diet: 'veg' }),
        d('egg-tadka', 'Egg Tadka', 130, { diet: 'nonveg' })
      ]
    },
    {
      id: 'rice',
      name: 'Steamed Rice',
      short: 'Rice',
      diet: 'veg',
      items: [
        d('plain-rice', 'Plain Rice', 70),
        d('jeera-rice', 'Jeera Rice', 99),
        d('veg-pulao', 'Veg Pulao', 140),
        d('veg-hyderabadi-biryani', 'Veg Hyderabadi Biryani', 140),
        d('paneer-biryani', 'Paneer Biryani', 170),
        d('veg-biryani', 'Veg Biryani', 120)
      ]
    },
    {
      id: 'saath',
      name: 'Saath Saath',
      short: 'Saath Saath',
      diet: 'veg',
      items: [
        d('green-salad', 'Green Salad', 50),
        d('onion-salad', 'Onion Salad', 20),
        d('cucumber-salad', 'Cucumber Salad', 30),
        d('papad-fry', 'Papad Fry', 20),
        d('papad-dry', 'Papad Dry', 20),
        d('masala-papad', 'Masala Papad', 40, { small: 'Fry / Dry' }),
        d('onion-raita', 'Onion Raita', 50),
        d('cucumber-raita', 'Cucumber Raita', 50),
        d('mix-raita', 'Mix Raita', 60),
        d('curd', 'Curd', 50)
      ]
    },
    {
      id: 'veg-delights',
      name: 'Veg Delights',
      short: 'Veg Delights',
      diet: 'veg',
      items: [
        d('veg-butter-masala', 'Veg Butter Masala', 140),
        d('veg-latpat', 'Veg Latpat', 150),
        d('mix-veg', 'Mix Veg', 120),
        d('mushroom-masala', 'Mushroom Masala', 150),
        d('mushroom-butter-masala', 'Mushroom Butter Masala', 180),
        d('mushroom-65-veg-delights', 'Mushroom 65', 190),
        d('mushroom-kadhai', 'Mushroom Kadhai', 210),
        d('paneer-masala', 'Paneer Masala', 140),
        d('paneer-butter-masala', 'Paneer Butter Masala', 170),
        d('paneer-kadhai', 'Paneer Kadhai', 210),
        d('paneer-do-piaza', 'Paneer Do Piaza', 190),
        d('paneer-latpat', 'Paneer Latpat', 190),
        d('paneer-punjabi', 'Paneer Punjabi', 200)
      ]
    },
    {
      id: 'chinese',
      name: 'Chinese Delights',
      short: 'Chinese',
      diet: 'mixed',
      items: [
        d('chicken-chowmin', 'Chicken Chowmin', 130, { diet: 'nonveg' }),
        d('egg-chowmin', 'Egg Chowmin', 100, { diet: 'nonveg' }),
        d('chicken-fried-rice', 'Chicken Fried Rice', 150, { diet: 'nonveg' }),
        d('egg-fried-rice', 'Egg Fried Rice', 130, { diet: 'nonveg' }),
        d('veg-fried-rice', 'Veg Fried Rice', 120, { diet: 'veg' }),
        d('chicken-schezwan-fried-rice', 'Chicken Schezwan Fried Rice', 170, { diet: 'nonveg' }),
        d('veg-schezwan-fried-rice', 'Veg Schezwan Fried Rice', 150, { diet: 'veg' })
      ]
    },
    {
      id: 'biryani',
      name: 'Biryani',
      short: 'Biryani',
      diet: 'nonveg',
      items: [
        d('chicken-biryani', 'Chicken Biryani', 170, { small: 'Hyderabadi' }),
        d('fried-chicken-biryani', 'Fried Chicken Biryani', 170),
        d('mini-biryani', 'Mini Biryani', 120),
        d('mughlai-biryani-with-egg', 'Mughlai Biryani', 200, { small: 'with egg' }),
        d('egg-biryani', 'Egg Biryani', 130),
        d('leg-piece-biryani', 'Leg Piece Biryani', 230),
        d('chicken-biryani-150', 'Chicken Biryani', 150)
      ]
    },
    {
      id: 'tandoor',
      name: 'Tandoor',
      short: 'Tandoor',
      diet: 'mixed',
      items: [
        d('chicken-tikka', 'Chicken Tikka', 220, { diet: 'nonveg', small: '6 pcs' }),
        d('chicken-kabab', 'Chicken Kabab', 240, { diet: 'nonveg', small: '8 pcs' }),
        d('chicken-malai-tikka', 'Chicken Malai Tikka', 260, { diet: 'nonveg', small: '6 pcs' }),
        d('tangdi-kabab', 'Tangdi Kabab', 250, { diet: 'nonveg', small: '2 pcs' }),
        d('tandoori-chicken', 'Tandoori Chicken', 300, { diet: 'nonveg', small: '2 pcs' }),
        d('paneer-tikka', 'Paneer Tikka', 199, { diet: 'veg', small: '6 pcs' })
      ]
    },
    {
      id: 'nonveg-starters',
      name: 'Non-Veg Starters',
      short: 'Non-Veg Starters',
      diet: 'nonveg',
      items: [
        d('chilly-chicken-bl', 'Chilly Chicken', 170, { small: '8 pc', meta: 'B/L portion' }),
        d('chilly-chicken-b', 'Chilly Chicken', 150, { small: '8 pc', meta: 'B portion' }),
        d('chicken-lollipop', 'Chicken Lollipop', 190, { small: '6 pc' }),
        d('chicken-pakoda-bl', 'Chicken Pakoda', 170, { small: '8 pc', meta: 'B/L portion' }),
        d('chicken-pakoda-b', 'Chicken Pakoda', 150, { small: '8 pc', meta: 'B portion' }),
        d('chicken-65', 'Chicken 65', 170),
        d('chicken-manchurian-b', 'Chicken Manchurian', 150, { meta: 'B portion' }),
        d('chicken-manchurian-bl', 'Chicken Manchurian', 170, { meta: 'B/L portion' })
      ]
    },
    {
      id: 'nonveg-curries',
      name: 'Non-Veg Curries',
      short: 'Curries',
      diet: 'nonveg',
      items: [
        d('egg-curry', 'Egg Curry', 100),
        d('egg-omelette', 'Egg Omelette', 70),
        d('egg-bhurji', 'Egg Bhurji', 100),
        d('chicken-curry', 'Chicken Curry', 140, { small: '3 pc' }),
        d('chicken-latpat', 'Chicken Latpat', 160, { small: '3 pc' }),
        d('chicken-kasa', 'Chicken Kasa', 140, { small: '3 pc' }),
        d('chicken-kadhai', 'Chicken Kadhai', 200, { small: '4 pc' }),
        d('chicken-punjabi', 'Chicken Punjabi', 200, { small: '4 pc' })
      ]
    },
    {
      id: 'privilege',
      name: 'Special Privilege',
      short: 'Special Privilege',
      diet: 'nonveg',
      items: [
        d('rice-chicken-curry', 'Rice + Chicken Curry', 160),
        d('rice-egg-curry', 'Rice + Egg Curry', 140)
      ]
    },
    {
      id: 'summer',
      name: 'Summer Special',
      short: 'Summer Special',
      diet: 'veg',
      online: true,
      tag: 'Zomato online menu',
      items: [
        d('cold-coffee-with-ice-cream', 'Cold Coffee with Ice-Cream', 109),
        d('cold-coffee', 'Cold Coffee', 89),
        d('lassi', 'Lassi', 109)
      ]
    }
  ];

  const DIET_LABEL = { veg: 'vegetarian', nonveg: 'non-veg' };

  /* ------------------------------------------------------------------------
     2. HELPERS
     ------------------------------------------------------------------------ */
  function normalize(text) {
    return String(text)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/chillies|chilli|chili/g, 'chilly')
      .replace(/biriyani/g, 'biryani')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  // Prepare search haystacks once.
  let PRINTED_COUNT = 0;
  let ONLINE_COUNT = 0;
  let PRINTED_SECTIONS = 0;
  MENU.forEach(function (cat) {
    if (cat.online) {
      ONLINE_COUNT += cat.items.length;
    } else {
      PRINTED_SECTIONS += 1;
      PRINTED_COUNT += cat.items.length;
    }
    cat.items.forEach(function (item) {
      item.diet = item.diet || cat.diet;
      item.catId = cat.id;
      item._hay = ' ' + normalize([item.name, item.small, item.meta, cat.name, cat.short || ''].join(' ')) + ' ';
    });
  });
  const TOTAL_COUNT = PRINTED_COUNT + ONLINE_COUNT;

  /* ------------------------------------------------------------------------
     3. DOM REFERENCES
     ------------------------------------------------------------------------ */
  const $ = function (sel, root) { return (root || document).querySelector(sel); };
  const $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  const menuList = $('#menuList');
  const menuEmpty = $('#menuEmpty');
  const menuEmptyText = $('#menuEmptyText');
  const menuStatus = $('#menuStatus');
  const searchInput = $('#menuSearch');
  const searchClear = $('#searchClear');
  const chipsEl = $('#chips');
  const toolbar = $('#toolbar');
  const segButtons = $$('.seg__btn');
  const emptyReset = $('#emptyReset');
  const toastEl = $('#toast');

  const state = { query: '', diet: 'all' };

  /* ------------------------------------------------------------------------
     4. OPEN / CLOSED STATUS (India Standard Time)
     Hours: every day, 10:00–16:00 and 18:00–22:00 IST.
     ------------------------------------------------------------------------ */
  const HOURS = { lunchStart: 10 * 60, lunchEnd: 16 * 60, dinnerStart: 18 * 60, dinnerEnd: 22 * 60 };

  function istMinutes() {
    try {
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23'
      }).formatToParts(new Date());
      let h = 0;
      let m = 0;
      parts.forEach(function (p) {
        if (p.type === 'hour') h = Number(p.value) % 24;
        if (p.type === 'minute') m = Number(p.value);
      });
      return h * 60 + m;
    } catch (error) {
      const now = new Date();
      return now.getHours() * 60 + now.getMinutes();
    }
  }

  function openStateFor(minutes) {
    if (minutes >= HOURS.lunchStart && minutes < HOURS.lunchEnd) {
      return { open: true, text: 'Open now · lunch till 4 pm' };
    }
    if (minutes >= HOURS.dinnerStart && minutes < HOURS.dinnerEnd) {
      return { open: true, text: 'Open now · dinner till 10 pm' };
    }
    if (minutes < HOURS.lunchStart) {
      return { open: false, text: 'Closed · opens at 10 am' };
    }
    if (minutes < HOURS.dinnerStart) {
      return { open: false, text: 'Closed · opens at 6 pm for dinner' };
    }
    return { open: false, text: 'Closed · opens at 10 am tomorrow' };
  }

  function updateOpenStatus() {
    const info = openStateFor(istMinutes());
    $$('[data-status-pill]').forEach(function (pill) {
      pill.classList.toggle('is-open', info.open);
      pill.classList.toggle('is-closed', !info.open);
      pill.setAttribute('title', (info.open ? 'Open right now' : 'Closed right now') + ' — hours shown in Indian Standard Time (IST)');
    });
    $$('[data-open-status]').forEach(function (el) {
      el.textContent = info.text;
    });
  }

  /* ------------------------------------------------------------------------
     5. MENU RENDERING, SEARCH & FILTERS
     ------------------------------------------------------------------------ */
  let spyLockUntil = 0;
  let renderedSections = [];

  function matchesQuery(item, tokens) {
    if (!tokens.length) return true;
    for (let i = 0; i < tokens.length; i += 1) {
      if (item._hay.indexOf(tokens[i]) === -1) return false;
    }
    return true;
  }

  function dishHtml(item) {
    const small = item.small ? ' <small>' + escapeHtml(item.small) + '</small>' : '';
    const meta = item.meta ? '<p class="dish__meta">' + escapeHtml(item.meta) + '</p>' : '';
    const label = item.diet === 'veg' ? 'Vegetarian' : 'Non-vegetarian';
    return (
      '<li class="dish" id="dish-' + item.id + '" data-diet="' + item.diet + '">' +
        '<svg class="diet diet--' + item.diet + '" role="img" aria-label="' + label + '"><use href="#i-' + item.diet + '"></use></svg>' +
        '<div class="dish__main">' +
          '<div class="dish__line">' +
            '<h4 class="dish__name">' + escapeHtml(item.name) + small + '</h4>' +
            '<span class="dish__leader" aria-hidden="true"></span>' +
            '<span class="dish__price">₹' + item.price + '</span>' +
          '</div>' +
          meta +
        '</div>' +
      '</li>'
    );
  }

  function buildChips() {
    chipsEl.innerHTML = MENU.map(function (cat) {
      return '<button class="chip" type="button" data-cat="' + cat.id + '">' +
        escapeHtml(cat.short || cat.name) + (cat.online ? ' <small>online</small>' : '') +
        '</button>';
    }).join('');
  }

  function statusMessage(total, online, query, diet, sectionCount) {
    if (query) {
      const dietNote = diet !== 'all' ? ' · ' + DIET_LABEL[diet] + ' only' : '';
      const onlineNote = online > 0 ? ' (including ' + online + ' online summer special' + (online === 1 ? '' : 's') + ')' : '';
      return '<strong>' + total + '</strong> ' + (total === 1 ? 'match' : 'matches') + ' for “' + escapeHtml(query) + '”' + dietNote + onlineNote + '.';
    }
    if (diet !== 'all') {
      const onlineNote = online > 0 ? ', including ' + online + ' online summer special' + (online === 1 ? '' : 's') : '';
      return 'Showing <strong>' + total + '</strong> ' + DIET_LABEL[diet] + ' ' + (total === 1 ? 'dish' : 'dishes') + onlineNote + '.';
    }
    if (sectionCount === 0) {
      return 'No dishes to show.';
    }
    return 'Showing <strong>' + (total - online) + '</strong> in-store dishes across ' + PRINTED_SECTIONS + ' sections, plus ' + online + ' online summer specials.';
  }

  function setActiveChip(catId, shouldScrollChip) {
    $$('.chip', chipsEl).forEach(function (chip) {
      const active = chip.dataset.cat === catId && !chip.hidden;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-current', active ? 'true' : 'false');
      if (active && shouldScrollChip) {
        const chipBox = chip.getBoundingClientRect();
        const rowBox = chipsEl.getBoundingClientRect();
        const target = chipsEl.scrollLeft + (chipBox.left - rowBox.left) - (rowBox.width - chipBox.width) / 2;
        chipsEl.scrollTo({ left: Math.max(0, target), behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      }
    });
  }

  function render() {
    const query = state.query.trim();
    const tokens = normalize(query).split(/\s+/).filter(Boolean);
    const diet = state.diet;
    const visibleCatIds = [];
    let total = 0;
    let online = 0;
    let html = '';
    let firstVisibleSectionId = '';

    MENU.forEach(function (cat) {
      const items = cat.items.filter(function (item) {
        return (diet === 'all' || item.diet === diet) && matchesQuery(item, tokens);
      });
      const chip = $('.chip[data-cat="' + cat.id + '"]', chipsEl);
      if (chip) chip.hidden = items.length === 0;
      if (!items.length) return;

      visibleCatIds.push(cat.id);
      total += items.length;
      if (cat.online) online += items.length;
      if (!firstVisibleSectionId) firstVisibleSectionId = cat.id;

      html +=
        '<article class="menu-cat" id="cat-' + cat.id + '" data-cat="' + cat.id + '">' +
          '<div class="menu-cat__head">' +
            '<h3 class="menu-cat__title">' + escapeHtml(cat.name) + '</h3>' +
            '<span class="menu-cat__count">' + items.length + ' ' + (items.length === 1 ? 'dish' : 'dishes') + '</span>' +
            (cat.tag ? '<span class="menu-cat__tag">' + escapeHtml(cat.tag) + '</span>' : '') +
          '</div>' +
          '<ul class="menu-cat__grid">' + items.map(dishHtml).join('') + '</ul>' +
        '</article>';
    });

    renderedSections = visibleCatIds;
    menuStatus.innerHTML = statusMessage(total, online, query, diet, visibleCatIds.length);

    if (!renderedSections.length) {
      menuList.innerHTML = '';
      menuList.hidden = true;
      menuEmpty.hidden = false;
      if (query) {
        menuEmptyText.textContent = 'No dish matches “' + query + '”' + (diet !== 'all' ? ' in the ' + DIET_LABEL[diet] + ' list' : '') + '. Try a shorter word, or show the full menu.';
      } else {
        menuEmptyText.textContent = 'Try a different filter, or show the full menu.';
      }
      return;
    }

    menuEmpty.hidden = true;
    menuList.hidden = false;
    menuList.innerHTML = html;
    setActiveChip(firstVisibleSectionId, false);
  }

  let searchTimer = 0;
  function onSearchInput() {
    window.clearTimeout(searchTimer);
    searchTimer = window.setTimeout(function () {
      state.query = searchInput.value;
      searchClear.hidden = !state.query;
      render();
    }, 90);
  }

  function resetFilters(options) {
    const opts = options || {};
    window.clearTimeout(searchTimer);
    state.query = '';
    state.diet = 'all';
    searchInput.value = '';
    searchClear.hidden = true;
    segButtons.forEach(function (btn) {
      const active = btn.dataset.diet === 'all';
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    render();
    if (opts.focusSearch) searchInput.focus();
  }

  function scrollToCategory(catId) {
    const section = document.getElementById('cat-' + catId);
    if (!section) return;
    spyLockUntil = performance.now() + 900;
    setActiveChip(catId, false);
    section.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  }

  function gotoDish(dishId) {
    if (state.query || state.diet !== 'all') {
      resetFilters();
    }
    const dish = document.getElementById('dish-' + dishId);
    if (!dish) return;
    spyLockUntil = performance.now() + 1000;
    dish.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    dish.classList.remove('is-flash');
    // Restart the highlight animation reliably.
    void dish.offsetWidth;
    dish.classList.add('is-flash');
    window.setTimeout(function () { dish.classList.remove('is-flash'); }, 3200);
  }

  /* Scroll-spy: highlight the section currently under the toolbar */
  let spyTicking = false;
  function runSpy() {
    spyTicking = false;
    if (!renderedSections.length) return;
    if (performance.now() < spyLockUntil) return;

    const cardBox = toolbar.getBoundingClientRect();
    // Only run while the menu card is on screen.
    const cardBottom = cardBox.bottom + 40;
    if (cardBottom < 0 || cardBox.top > window.innerHeight) return;

    const sticky = window.getComputedStyle(toolbar).position === 'sticky';
    const threshold = sticky ? Math.max(cardBox.bottom, 0) + 96 : 150;
    let currentId = renderedSections[0];

    for (let i = 0; i < renderedSections.length; i += 1) {
      const section = document.getElementById('cat-' + renderedSections[i]);
      if (!section) continue;
      if (section.getBoundingClientRect().top <= threshold) {
        currentId = renderedSections[i];
      } else {
        break;
      }
    }

    // If we've reached the notes at the bottom, keep the last section active.
    setActiveChip(currentId, true);
  }

  function onScroll() {
    if (spyTicking) return;
    spyTicking = true;
    window.requestAnimationFrame(runSpy);
  }

  /* Keep --toolbar-h in sync so anchors land below the sticky toolbar */
  function updateToolbarHeight() {
    const sticky = window.getComputedStyle(toolbar).position === 'sticky';
    const h = sticky ? toolbar.offsetHeight : 0;
    document.documentElement.style.setProperty('--toolbar-h', h + 'px');
  }

  /* ------------------------------------------------------------------------
     6. SHARE SHEET, QR CODE, LIGHTBOX, TOAST
     ------------------------------------------------------------------------ */
  const shareDialog = $('#shareDialog');
  const qrCode = $('#qrCode');
  const copyLinkBtn = $('#copyLinkBtn');
  const copyLinkLabel = $('#copyLinkLabel');
  const copyStatus = $('#copyStatus');
  const waShare = $('#waShare');
  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightboxImg');
  const lightboxCap = $('#lightboxCap');

  let qrRendered = false;
  let copyResetTimer = 0;
  let toastTimer = 0;

  function menuUrl() {
    if (location.protocol === 'http:' || location.protocol === 'https:') {
      return location.origin + location.pathname;
    }
    return location.href.split('#')[0];
  }

  function renderQr() {
    if (qrRendered) return;
    if (typeof window.qrcode !== 'function') {
      qrCode.innerHTML = '<p>QR code is unavailable right now — copy the link below instead.</p>';
      return;
    }
    try {
      const qr = window.qrcode(0, 'M');
      qr.addData(menuUrl());
      qr.make();

      const count = qr.getModuleCount();
      let path = '';
      for (let row = 0; row < count; row += 1) {
        for (let col = 0; col < count; col += 1) {
          if (qr.isDark(row, col)) path += 'M' + col + ' ' + row + 'h1v1h-1z';
        }
      }
      qrCode.innerHTML =
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + count + ' ' + count + '" shape-rendering="crispEdges" aria-hidden="true" focusable="false">' +
        '<rect width="' + count + '" height="' + count + '" fill="#FFFFFF"></rect>' +
        '<path d="' + path + '" fill="#0E1B3F"></path></svg>';
      qrRendered = true;
    } catch (error) {
      qrCode.innerHTML = '<p>QR code is unavailable right now — copy the link below instead.</p>';
    }
  }

  function resetCopyFeedback() {
    window.clearTimeout(copyResetTimer);
    copyLinkLabel.textContent = 'Copy menu link';
    copyStatus.textContent = '';
  }

  function openShareDialog() {
    renderQr();
    resetCopyFeedback();
    const url = menuUrl();
    waShare.href = 'https://wa.me/?text=' + encodeURIComponent("Adda — Biryani se Coffee Tak, Sambalpur. Here's the menu: " + url);
    if (typeof shareDialog.showModal === 'function') {
      if (!shareDialog.open) shareDialog.showModal();
    } else {
      shareDialog.setAttribute('open', '');
    }
  }

  function fallbackCopy(text) {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (error) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  function copyMenuLink() {
    const url = menuUrl();
    const done = function (ok) {
      if (ok) {
        copyLinkLabel.textContent = 'Copied!';
        copyStatus.textContent = 'Menu link copied — paste it in WhatsApp or SMS.';
        showToast('Menu link copied');
        window.clearTimeout(copyResetTimer);
        copyResetTimer = window.setTimeout(resetCopyFeedback, 2800);
      } else {
        copyStatus.textContent = 'Could not copy automatically — use the WhatsApp button or copy the address bar link.';
      }
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(url).then(function () { done(true); }, function () { done(fallbackCopy(url)); });
    } else {
      done(fallbackCopy(url));
    }
  }

  function showToast(message) {
    window.clearTimeout(toastTimer);
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, 2600);
  }

  function openLightbox(shot) {
    const img = shot.querySelector('img');
    lightboxImg.src = shot.dataset.full || (img ? img.getAttribute('src') : '');
    lightboxImg.alt = img ? img.alt : '';
    lightboxCap.textContent = shot.dataset.caption || '';
    if (typeof lightbox.showModal === 'function') {
      if (!lightbox.open) lightbox.showModal();
    } else {
      lightbox.setAttribute('open', '');
    }
  }

  function closeDialog(dialog) {
    if (!dialog) return;
    if (typeof dialog.close === 'function') {
      if (dialog.open) dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
  }

  /* ------------------------------------------------------------------------
     7. EVENT WIRING
     ------------------------------------------------------------------------ */
  function init() {
    buildChips();
    render();
    updateOpenStatus();
    window.setInterval(updateOpenStatus, 60000);
    updateToolbarHeight();

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(function () { updateToolbarHeight(); });
      ro.observe(toolbar);
    }
    window.addEventListener('resize', function () {
      updateToolbarHeight();
      onScroll();
    }, { passive: true });

    /* Search */
    searchInput.addEventListener('input', onSearchInput);
    searchInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && searchInput.value) {
        event.preventDefault();
        resetFilters({ focusSearch: true });
      }
    });
    searchClear.addEventListener('click', function () {
      resetFilters({ focusSearch: true });
    });

    /* Diet filter */
    segButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const diet = btn.dataset.diet || 'all';
        if (state.diet === diet) return;
        state.diet = diet;
        segButtons.forEach(function (b) {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        render();
      });
    });

    /* Empty state reset */
    emptyReset.addEventListener('click', function () {
      resetFilters({ focusSearch: true });
    });

    /* Category chips */
    chipsEl.addEventListener('click', function (event) {
      const chip = event.target.closest('.chip');
      if (!chip || chip.hidden) return;
      scrollToCategory(chip.dataset.cat);
    });

    /* Favourite cards → jump to dish */
    $$('[data-goto]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        gotoDish(btn.dataset.goto);
      });
    });

    window.addEventListener('scroll', onScroll, { passive: true });

    /* Share + lightbox openers */
    $$('[data-open-share]').forEach(function (btn) {
      btn.addEventListener('click', openShareDialog);
    });
    $$('.shot').forEach(function (shot) {
      shot.addEventListener('click', function () { openLightbox(shot); });
    });

    /* Dialog close buttons + backdrop click */
    $$('[data-close-dialog]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        closeDialog(btn.closest('dialog'));
      });
    });
    [shareDialog, lightbox].forEach(function (dialog) {
      if (!dialog) return;
      dialog.addEventListener('click', function (event) {
        if (event.target === dialog) closeDialog(dialog);
      });
    });

    copyLinkBtn.addEventListener('click', copyMenuLink);

    /* Deep link to a dish: index.html#dish-chicken-biryani */
    if (location.hash && location.hash.indexOf('#dish-') === 0) {
      const id = location.hash.slice(6);
      window.setTimeout(function () { gotoDish(id); }, 120);
    }
  }

  init();
})();
