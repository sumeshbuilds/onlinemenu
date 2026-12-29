/* ==========================================================================
   Noor Haveli — digital menu behaviour
   Menu data, filtering, search, scroll-spy dock, dish details & QR sharing
   ========================================================================== */

(() => {
  'use strict';

  /* ---------- Menu data ---------- */

  const COURSES = [
    {
      id: 'starters',
      tab: 'Starters',
      title: 'From the courtyard grill',
      note: 'Clay tandoor, charcoal smoke and chutneys ground fresh each morning.',
      marker: null,
      items: [
        {
          id: 'kesar-paneer-tikka',
          name: 'Kesar Paneer Tikka',
          desc: 'Hand-churned cottage cheese in a saffron, cashew and green-cardamom marinade, kissed by the clay tandoor. Served with mint chutney and pickled onion.',
          short: 'Saffron-marinated paneer, charred golden.',
          price: 420,
          veg: true,
          tags: ['pick'],
          image: 'assets/images/pick-paneer-tikka.jpg',
          imageAlt: 'Charred paneer tikka skewers with saffron glaze, mint chutney and salad in a black skillet.',
          imagePos: '56% 52%'
        },
        {
          id: 'dahi-ke-kebab',
          name: 'Dahi Ke Kebab',
          desc: 'Crisp hung-curd parcels with green chilli and ginger, served with mint chutney and pomegranate.',
          price: 340,
          veg: true,
          tags: []
        },
        {
          id: 'murgh-malai-tikka',
          name: 'Murgh Malai Tikka',
          desc: 'Amritsari chicken thigh marinated overnight in cream, cheddar, mace and white pepper, then charcoal-grilled until just tender.',
          short: 'Creamy, smoky chicken with mace.',
          price: 480,
          veg: false,
          tags: ['pick'],
          image: 'assets/images/pick-malai-tikka.jpg',
          imageAlt: 'Grilled chicken malai tikka skewers arranged on a blue ceramic plate with chutney and edible flowers.',
          imagePos: '50% 50%'
        },
        {
          id: 'bhatti-da-murgh',
          name: 'Bhatti Da Murgh',
          desc: 'Overnight yoghurt-and-chilli marinated chicken, smoked over charcoal and finished with chaat masala.',
          price: 520,
          veg: false,
          tags: ['spicy']
        }
      ]
    },
    {
      id: 'veg-mains',
      tab: 'Veg mains',
      title: 'Vegetarian mains',
      note: 'Slow-simmered gravies, tawa classics and heirloom Rajasthani recipes.',
      marker: 'veg',
      items: [
        {
          id: 'dal-noor-haveli',
          name: 'Dal Noor Haveli',
          desc: 'Whole black urad dal simmered for eight hours over a slow flame, finished with cultured white butter, smoked cream and ginger juliennes.',
          short: 'Black urad simmered overnight, white butter.',
          price: 380,
          veg: true,
          tags: ['pick'],
          image: 'assets/images/pick-dal.jpg',
          imageAlt: 'Creamy black dal in a brass pan with a gold handle on a dark table.',
          imagePos: '38% 50%'
        },
        {
          id: 'shahi-paneer-korma',
          name: 'Shahi Paneer Korma',
          desc: 'Cottage cheese in a silken cashew, melon-seed and saffron korma, finished with rose water.',
          price: 460,
          veg: true,
          tags: []
        },
        {
          id: 'bharwan-mirch-ka-salan',
          name: 'Bharwan Mirch Ka Salan',
          desc: 'Ghee-roasted banana chillies stuffed with spiced paneer, simmered in a peanut-sesame salan.',
          price: 420,
          veg: true,
          tags: ['spicy']
        },
        {
          id: 'ker-sangri',
          name: 'Ker Sangri',
          desc: 'Desert beans and capers from our village farm, cooked in a tangy yoghurt and red-chilli masala.',
          price: 440,
          veg: true,
          tags: []
        }
      ]
    },
    {
      id: 'nonveg-mains',
      tab: 'Non-veg',
      title: 'Non-vegetarian mains',
      note: 'Royal Mughlai gravies and fiery Rajput favourites, cooked to order.',
      marker: 'nonveg',
      items: [
        {
          id: 'laal-maas',
          name: 'Laal Maas',
          desc: 'Tender mutton on the bone in a fiery Mathania chilli gravy, finished with smoked ghee and garlic. Served with bajra roti.',
          short: 'Fiery Mathania chilli, slow-cooked mutton.',
          price: 680,
          veg: false,
          tags: ['pick', 'spicy'],
          image: 'assets/images/pick-laal-maas.jpg',
          imageAlt: 'Spicy mutton curry garnished with fresh herbs in a steel kadhai.',
          imagePos: '50% 50%'
        },
        {
          id: 'noor-haveli-butter-chicken',
          name: 'Noor Haveli Butter Chicken',
          desc: 'Tandoor-charred chicken folded into a 24-hour tomato and white-butter gravy, finished with cream.',
          price: 560,
          veg: false,
          tags: []
        },
        {
          id: 'safed-maas',
          name: 'Safed Maas',
          desc: 'A royal Jodhpur curry of mutton, cashew, yoghurt and cardamom — gentle, ivory and aromatic.',
          price: 640,
          veg: false,
          tags: []
        },
        {
          id: 'murgh-dum-biryani',
          name: 'Murgh Dum Biryani',
          desc: 'Long-grain basmati and chicken sealed with saffron dough, opened at the table with burani raita.',
          price: 540,
          veg: false,
          tags: []
        },
        {
          id: 'tandoori-jhinga',
          name: 'Tandoori Jhinga',
          desc: 'Jumbo prawns marinated in carom, Kashmiri chilli and lime, cooked in the clay tandoor with kokum butter.',
          price: 720,
          veg: false,
          tags: []
        }
      ]
    },
    {
      id: 'breads-rice',
      tab: 'Breads & rice',
      title: 'Breads & biryani',
      note: 'From the tandoor and the dum handi — best shared.',
      marker: null,
      items: [
        {
          id: 'kesari-lehsuni-naan',
          name: 'Kesari Lehsuni Naan',
          desc: 'Saffron, roasted garlic and coriander, pulled blistered from the tandoor.',
          price: 120,
          veg: true,
          tags: []
        },
        {
          id: 'bajra-ghee-roti',
          name: 'Bajra Ghee Roti',
          desc: 'Rajasthani millet flatbread, hand-rolled and brushed with cultured ghee.',
          price: 90,
          veg: true,
          tags: []
        },
        {
          id: 'subz-awadhi-biryani',
          name: 'Subz Awadhi Biryani',
          desc: 'Garden vegetables and long-grain basmati layered with kewra and saffron, sealed in dough.',
          price: 420,
          veg: true,
          tags: []
        },
        {
          id: 'pyaaz-mirch-pulao',
          name: 'Pyaaz Mirch Pulao',
          desc: 'Basmati tossed with caramelised onion, whole spices and a gentle green-chilli heat.',
          price: 260,
          veg: true,
          tags: ['spicy']
        }
      ]
    },
    {
      id: 'desserts-sips',
      tab: 'Desserts',
      title: 'Desserts & sips',
      note: 'A little sweetness to linger over.',
      marker: null,
      items: [
        {
          id: 'kesar-phirni',
          name: 'Kesar Phirni',
          desc: 'Slow-cooked saffron and cardamom rice pudding set in a brass bowl, crowned with toasted almonds, pistachio and rose petals.',
          short: 'Saffron rice pudding, rose petals, almond.',
          price: 300,
          veg: true,
          tags: ['pick'],
          image: 'assets/images/pick-phirni.jpg',
          imageAlt: 'Kesar phirni in a brass bowl with rose petals and almond slivers on golden silk.',
          imagePos: '50% 48%'
        },
        {
          id: 'gulab-jamun-cheesecake',
          name: 'Gulab Jamun Cheesecake',
          desc: 'Rose-cardamom cheesecake, warm gulab jamun, pistachio crumble and saffron rabri.',
          price: 340,
          veg: true,
          tags: []
        },
        {
          id: 'kesari-lassi',
          name: 'Kesari Lassi',
          desc: 'Thick Mathura curd whisked with saffron, cardamom and a crown of crushed pistachio.',
          price: 190,
          veg: true,
          tags: []
        },
        {
          id: 'kadak-masala-chai',
          name: 'Kadak Masala Chai',
          desc: 'Assam leaves brewed with ginger, green cardamom and lemongrass.',
          price: 120,
          veg: true,
          tags: []
        }
      ]
    }
  ];

  const PICKS_COURSE = {
    id: 'chefs-picks',
    tab: 'Chef’s picks',
    title: 'Chef’s picks',
    note: 'The five plates we’re known for. Tap any dish for its story.',
    kind: 'picks'
  };

  const TAG_COPY = {
    pick: { label: 'Chef’s pick', icon: 'i-sparkle' },
    spicy: { label: 'Spicy', icon: 'i-flame' }
  };

  const ALL_ITEMS = COURSES.flatMap((course) => course.items);
  const ITEM_MAP = new Map(ALL_ITEMS.map((item) => [item.id, item]));
  const TOTAL_DISHES = ALL_ITEMS.length;
  const TOTAL_PICKS = ALL_ITEMS.filter((item) => item.tags.includes('pick')).length;

  /* ---------- Small helpers ---------- */

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const normalize = (value) =>
    String(value)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

  const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (char) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[char]);

  const rupee = (amount) => `₹${amount}`;

  const plural = (count, singular, pluralWord = `${singular}s`) =>
    `${count} ${count === 1 ? singular : pluralWord}`;

  const dietMark = (isVeg, decorative = false) =>
    decorative
      ? `<span class="diet-mark diet-mark--${isVeg ? 'veg' : 'nonveg'}" aria-hidden="true"></span>`
      : `<span class="diet-mark diet-mark--${isVeg ? 'veg' : 'nonveg'}" role="img" aria-label="${
          isVeg ? 'Vegetarian' : 'Non-vegetarian'
        }"></span>`;

  const tagChip = (tag) => {
    const copy = TAG_COPY[tag];
    if (!copy) return '';
    return `<span class="tag tag--${tag}"><svg class="icon" aria-hidden="true"><use href="#${copy.icon}"/></svg>${copy.label}</span>`;
  };

  ALL_ITEMS.forEach((item) => {
    const tagWords = item.tags.map((tag) => (tag === 'pick' ? "chef's pick chef pick recommended" : 'spicy hot chilli')).join(' ');
    item._haystack = normalize([item.name, item.desc, item.short || '', tagWords].join(' '));
  });

  /* ---------- DOM references ---------- */

  const menuContent = document.getElementById('menuContent');
  const emptyState = document.getElementById('emptyState');
  const emptyText = document.getElementById('emptyText');
  const emptyReset = document.getElementById('emptyReset');
  const resultsSummary = document.getElementById('resultsSummary');
  const dockTabs = document.getElementById('dockTabs');
  const menuDock = document.getElementById('menuDock');
  const menuTitle = document.getElementById('menuTitle');
  const dietButtons = Array.from(document.querySelectorAll('.diet-btn'));
  const dishSearch = document.getElementById('dishSearch');
  const searchClear = document.getElementById('searchClear');

  const dishDialog = document.getElementById('dishDialog');
  const dishDialogImg = document.getElementById('dishDialogImg');
  const dishDialogTitle = document.getElementById('dishDialogTitle');
  const dishDialogDesc = document.getElementById('dishDialogDesc');
  const dishDialogMeta = document.getElementById('dishDialogMeta');
  const dishDialogTags = document.getElementById('dishDialogTags');
  const dishDialogPrice = document.getElementById('dishDialogPrice');

  const shareDialog = document.getElementById('shareDialog');
  const qrCode = document.getElementById('qrCode');
  const copyLinkBtn = document.getElementById('copyLinkBtn');
  const copyLinkLabel = document.getElementById('copyLinkLabel');
  const copyStatus = document.getElementById('copyStatus');

  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toastText');

  /* ---------- State ---------- */

  const state = {
    diet: 'all',
    query: '',
    active: PICKS_COURSE.id
  };

  let manualScrollUntil = 0;
  let scrollTicking = false;
  let lastDialogTrigger = null;
  let qrRendered = false;
  let copyResetTimer = 0;
  let toastTimer = 0;

  /* ---------- Filtering & view model ---------- */

  function matchesView(item, tokens) {
    if (state.diet === 'veg' && !item.veg) return false;
    if (state.diet === 'nonveg' && item.veg) return false;
    if (!tokens.length) return true;
    return tokens.every((token) => item._haystack.includes(token));
  }

  function computeView() {
    const query = state.query.trim();
    const tokens = normalize(query).split(/\s+/).filter(Boolean);

    const sections = [];
    const picks = ALL_ITEMS.filter((item) => item.tags.includes('pick')).filter((item) => matchesView(item, tokens));

    if (picks.length) {
      sections.push({
        kind: 'picks',
        course: PICKS_COURSE,
        items: picks,
        total: TOTAL_PICKS
      });
    }

    let totalMatched = 0;

    COURSES.forEach((course) => {
      const items = course.items.filter((item) => matchesView(item, tokens));
      totalMatched += items.length;
      if (items.length) {
        sections.push({
          kind: 'course',
          course,
          items,
          total: course.items.length
        });
      }
    });

    return { sections, totalMatched, query };
  }

  /* ---------- Templates ---------- */

  function countLabel(shown, total) {
    if (shown === total) return plural(total, 'dish', 'dishes');
    return `${shown} of ${total}`;
  }

  function ornamentMarkup() {
    return `
      <div class="section-ornament" aria-hidden="true">
        <span></span>
        <svg viewBox="0 0 88 20"><use href="#i-ornament"/></svg>
        <span></span>
      </div>`;
  }

  function renderTags(tags) {
    return tags.map(tagChip).join('');
  }

  function renderPick(item) {
    const position = item.imagePos || '50% 50%';

    return `
      <article class="pick">
        <button class="pick__btn" type="button" data-dish="${escapeHtml(item.id)}" aria-label="View details for ${escapeHtml(item.name)}, ${item.veg ? 'vegetarian' : 'non-vegetarian'}, ${rupee(item.price)}">
          <span class="pick__media">
            <img class="pick__img" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.imageAlt || item.name)}" style="object-position:${position}" loading="lazy" decoding="async">
            <span class="pick__badge">${dietMark(item.veg, true)}</span>
            <span class="pick__price">${rupee(item.price)}</span>
            <span class="pick__arrow" aria-hidden="true"><svg class="icon"><use href="#i-arrow-up-right"/></svg></span>
          </span>
          <span class="pick__info">
            <span class="pick__name">${escapeHtml(item.name)}</span>
            <span class="pick__note">${escapeHtml(item.short || item.desc)}</span>
          </span>
        </button>
      </article>`;
  }

  function renderPicksSection(items, total) {
    return `
      <section class="course course--picks" id="${PICKS_COURSE.id}" data-course="${PICKS_COURSE.id}" aria-labelledby="${PICKS_COURSE.id}-title">
        <header class="course__head">
          <div class="course__heading">
            <h3 class="course__title" id="${PICKS_COURSE.id}-title">${PICKS_COURSE.title}</h3>
            <p class="course__note">${PICKS_COURSE.note}</p>
          </div>
          <span class="course__count">${countLabel(items.length, total)}</span>
        </header>
        <div class="picks-rail">
          ${items.map(renderPick).join('')}
        </div>
      </section>`;
  }

  function renderDish(item) {
    const tags = item.tags.length
      ? `<div class="dish__tags">${renderTags(item.tags)}</div>`
      : '';

    return `
      <article class="dish">
        <div class="dish__line">
          ${dietMark(item.veg)}
          <h4 class="dish__name">${escapeHtml(item.name)}</h4>
          <span class="dish__dots" aria-hidden="true"></span>
          <span class="dish__price">${rupee(item.price)}</span>
        </div>
        <p class="dish__desc">${escapeHtml(item.desc)}</p>
        ${tags}
      </article>`;
  }

  function renderCourse(course, items, total) {
    const marker = course.marker ? dietMark(course.marker === 'veg', true) : '';

    return `
      <section class="course" id="${course.id}" data-course="${course.id}" aria-labelledby="${course.id}-title">
        <header class="course__head">
          <div class="course__heading">
            <h3 class="course__title" id="${course.id}-title">${marker}${escapeHtml(course.title)}</h3>
            <p class="course__note">${escapeHtml(course.note)}</p>
          </div>
          <span class="course__count">${countLabel(items.length, total)}</span>
        </header>
        <div class="dish-grid">
          ${items.map(renderDish).join('')}
        </div>
      </section>`;
  }

  function summaryText(total, query) {
    const dietWord = state.diet === 'veg' ? 'Veg' : state.diet === 'nonveg' ? 'Non-veg' : '';

    if (total === 0) return 'No dishes found';

    if (query) {
      const matchLabel = total === 1 ? 'match' : 'matches';
      return `${total} ${matchLabel} for “${query}”${dietWord ? ` · ${dietWord}` : ''}`;
    }

    if (state.diet === 'veg') return `${total} vegetarian ${total === 1 ? 'dish' : 'dishes'}`;
    if (state.diet === 'nonveg') return `${total} non-vegetarian ${total === 1 ? 'dish' : 'dishes'}`;
    return plural(total, 'dish', 'dishes');
  }

  function emptyMessage(query) {
    const scope =
      state.diet === 'veg'
        ? 'in the vegetarian selection'
        : state.diet === 'nonveg'
          ? 'in the non-vegetarian selection'
          : 'on today’s menu';

    if (query) {
      return `We couldn’t find “${query}” ${scope}. Try “paneer”, “biryani” or “dal”, or clear your search and filters.`;
    }

    return `There are no dishes ${scope}. Clear your filters to see the full menu.`;
  }

  /* ---------- Menu rendering ---------- */

  function renderMenu() {
    const view = computeView();

    if (!view.sections.length) {
      menuContent.innerHTML = '';
      menuContent.hidden = true;
      menuDock.hidden = true;
      emptyState.hidden = false;
      emptyText.textContent = emptyMessage(view.query);
      resultsSummary.textContent = summaryText(0, view.query);
      return;
    }

    emptyState.hidden = true;
    menuContent.hidden = false;
    menuDock.hidden = false;

    menuContent.innerHTML = view.sections
      .map((section, index) => {
        const divider = index > 0 ? ornamentMarkup() : '';
        return section.kind === 'picks'
          ? divider + renderPicksSection(section.items, section.total)
          : divider + renderCourse(section.course, section.items, section.total);
      })
      .join('');

    const visibleIds = view.sections.map((section) => section.course.id);
    const activeId = visibleIds.includes(state.active) ? state.active : visibleIds[0];
    state.active = activeId;

    dockTabs.innerHTML = view.sections
      .map((section) => {
        const course = section.course;
        const isActive = course.id === activeId;
        return `<button class="dock-tab${isActive ? ' is-active' : ''}" type="button" data-target="${course.id}" aria-controls="${course.id}"${isActive ? ' aria-current="location"' : ''}>${escapeHtml(course.tab)}</button>`;
      })
      .join('');

    resultsSummary.textContent = summaryText(view.totalMatched, view.query);

    requestAnimationFrame(() => {
      updateActiveFromScroll();
      const activeTab = dockTabs.querySelector('.dock-tab.is-active');
      if (activeTab && performance.now() > manualScrollUntil) centerActiveTab(activeTab, false);
    });
  }

  /* ---------- Dock navigation & scroll-spy ---------- */

  function setActiveTab(id, shouldCenter) {
    state.active = id;
    let activeTab = null;

    dockTabs.querySelectorAll('.dock-tab').forEach((tab) => {
      const isActive = tab.dataset.target === id;
      tab.classList.toggle('is-active', isActive);
      if (isActive) {
        tab.setAttribute('aria-current', 'location');
        activeTab = tab;
      } else {
        tab.removeAttribute('aria-current');
      }
    });

    if (activeTab && shouldCenter) centerActiveTab(activeTab, !reduceMotion.matches);
  }

  function centerActiveTab(tab, smooth) {
    if (dockTabs.scrollWidth <= dockTabs.clientWidth + 1) return;
    const wrapRect = dockTabs.getBoundingClientRect();
    const tabRect = tab.getBoundingClientRect();
    const target = dockTabs.scrollLeft + (tabRect.left - wrapRect.left) - (dockTabs.clientWidth - tabRect.width) / 2;
    const left = Math.max(0, Math.min(target, dockTabs.scrollWidth - dockTabs.clientWidth));

    if (smooth && typeof dockTabs.scrollTo === 'function') {
      dockTabs.scrollTo({ left, behavior: 'smooth' });
    } else {
      dockTabs.scrollLeft = left;
    }
  }

  function updateActiveFromScroll() {
    if (performance.now() < manualScrollUntil || menuDock.hidden) return;

    const sections = Array.from(menuContent.querySelectorAll('.course'));
    if (!sections.length) return;

    const threshold = menuDock.getBoundingClientRect().bottom + 46;
    let currentId = sections[0].id;

    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= threshold) currentId = section.id;
    });

    const atPageBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atPageBottom) currentId = sections[sections.length - 1].id;

    if (currentId !== state.active) setActiveTab(currentId, true);
  }

  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      updateActiveFromScroll();
      scrollTicking = false;
    });
  }

  dockTabs.addEventListener('click', (event) => {
    const tab = event.target.closest('.dock-tab');
    if (!tab) return;

    const targetId = tab.dataset.target;
    const target = document.getElementById(targetId);
    if (!target) return;

    setActiveTab(targetId, true);
    manualScrollUntil = performance.now() + 780;

    target.scrollIntoView({
      behavior: reduceMotion.matches ? 'auto' : 'smooth',
      block: 'start'
    });

    window.setTimeout(() => {
      manualScrollUntil = 0;
      updateActiveFromScroll();
    }, 820);
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  /* ---------- Filters & search ---------- */

  function setDiet(nextDiet) {
    state.diet = nextDiet;
    dietButtons.forEach((button) => {
      const isActive = button.dataset.diet === nextDiet;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });
    renderMenu();
  }

  dietButtons.forEach((button) => {
    button.addEventListener('click', () => setDiet(button.dataset.diet));
  });

  function applySearch(value) {
    state.query = value;
    searchClear.hidden = value.length === 0;
    renderMenu();
  }

  function clearSearch(returnFocus) {
    dishSearch.value = '';
    applySearch('');
    if (returnFocus) dishSearch.focus({ preventScroll: true });
  }

  dishSearch.addEventListener('input', () => applySearch(dishSearch.value));

  dishSearch.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && dishSearch.value) {
      event.preventDefault();
      clearSearch(true);
    }
  });

  searchClear.addEventListener('click', () => clearSearch(true));

  emptyReset.addEventListener('click', () => {
    dishSearch.value = '';
    searchClear.hidden = true;
    state.query = '';
    state.diet = 'all';

    dietButtons.forEach((button) => {
      const isActive = button.dataset.diet === 'all';
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    renderMenu();
    menuTitle.focus({ preventScroll: true });
  });

  /* ---------- Dialogs ---------- */

  function lockPage() {
    document.documentElement.classList.add('modal-open');
  }

  function openDialog(dialog, trigger) {
    if (!dialog || dialog.open) return;
    lastDialogTrigger = trigger || document.activeElement;

    if (dialog === shareDialog) {
      renderQr();
      resetCopyFeedback();
    }

    dialog.showModal();
    lockPage();
    onScroll();
  }

  function finishDialogClose() {
    if (!document.querySelector('dialog[open]')) {
      document.documentElement.classList.remove('modal-open');
    }
    if (lastDialogTrigger && document.contains(lastDialogTrigger)) {
      lastDialogTrigger.focus({ preventScroll: true });
    }
    lastDialogTrigger = null;
    onScroll();
  }

  [dishDialog, shareDialog].forEach((dialog) => {
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener('close', finishDialogClose);
  });

  function openDish(id, trigger) {
    const item = ITEM_MAP.get(id);
    if (!item) return;

    dishDialogImg.src = item.image;
    dishDialogImg.alt = item.imageAlt || item.name;
    dishDialogImg.style.objectPosition = item.imagePos || '50% 50%';
    dishDialogTitle.textContent = item.name;
    dishDialogDesc.textContent = item.desc;
    dishDialogPrice.textContent = rupee(item.price);

    const pickTag = item.tags.includes('pick') ? tagChip('pick') : '';
    const extraTags = item.tags.filter((tag) => tag !== 'pick').map(tagChip).join('');

    dishDialogMeta.innerHTML = `
      <span class="modal-diet">${dietMark(item.veg, true)}<span>${item.veg ? 'Vegetarian' : 'Non-vegetarian'}</span></span>
      ${pickTag}`;
    dishDialogTags.innerHTML = extraTags;

    openDialog(dishDialog, trigger);
  }

  menuContent.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-dish]');
    if (!trigger || !menuContent.contains(trigger)) return;
    openDish(trigger.dataset.dish, trigger);
  });

  document.addEventListener('click', (event) => {
    const opener = event.target.closest('[data-open-dialog]');
    if (opener) {
      openDialog(document.getElementById(opener.dataset.openDialog), opener);
      return;
    }

    const closer = event.target.closest('[data-close-dialog]');
    if (closer) {
      const dialog = closer.closest('dialog');
      if (dialog) dialog.close();
      return;
    }

    const callAction = event.target.closest('[data-action="call"]');
    if (callAction) {
      showToast('Demo action · +91 141 400 1978 would be dialled to reach the hotel.');
      return;
    }

    const social = event.target.closest('[data-social]');
    if (social) {
      const network = social.dataset.social;
      const handle = social.dataset.handle || '';
      const where = handle && (handle.startsWith('@') || handle.startsWith('/')) ? `${handle} on ${network}` : `${network} (${handle.toLowerCase()})`;
      showToast(`Demo link · ${where} opens here once the hotel connects its account.`);
    }
  });

  /* ---------- QR code & copy link ---------- */

  function menuUrl() {
    if (location.protocol === 'http:' || location.protocol === 'https:') {
      return location.origin + location.pathname;
    }
    return 'https://noorhaveli.example/menu';
  }

  function renderQr() {
    if (qrRendered) return;

    if (typeof window.qrcode !== 'function') {
      qrCode.innerHTML = '<p class="share-modal__fallback">QR code is unavailable right now.</p>';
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
          if (qr.isDark(row, col)) path += `M${col} ${row}h1v1h-1z`;
        }
      }

      qrCode.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${count} ${count}" shape-rendering="crispEdges" aria-hidden="true" focusable="false"><rect width="${count}" height="${count}" fill="#FFFDF8"/><path d="${path}" fill="#2A0A17"/></svg>`;
      qrRendered = true;
    } catch (error) {
      qrCode.innerHTML = '<p class="share-modal__fallback">QR code is unavailable right now.</p>';
    }
  }

  function resetCopyFeedback() {
    window.clearTimeout(copyResetTimer);
    copyLinkLabel.textContent = 'Copy menu link';
    copyLinkBtn.classList.remove('is-copied');
    copyStatus.textContent = '';
    copyStatus.classList.remove('is-error');
  }

  async function copyMenuLink() {
    const url = menuUrl();
    const isPlaceholder = !(location.protocol === 'http:' || location.protocol === 'https:');
    let copied = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(url);
        copied = true;
      } catch (error) {
        copied = false;
      }
    }

    if (!copied) {
      const helper = document.createElement('textarea');
      helper.value = url;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.top = '0';
      helper.style.left = '-9999px';
      document.body.appendChild(helper);
      helper.select();

      try {
        copied = document.execCommand('copy');
      } catch (error) {
        copied = false;
      }

      helper.remove();
    }

    window.clearTimeout(copyResetTimer);
    copyLinkBtn.classList.toggle('is-copied', copied);
    copyStatus.classList.toggle('is-error', !copied);

    if (copied) {
      copyLinkLabel.textContent = 'Link copied';
      copyStatus.textContent = isPlaceholder
        ? 'Demo link copied. Connect the live menu URL before sharing.'
        : 'Menu link copied — ready to send.';
    } else {
      copyLinkLabel.textContent = 'Copy menu link';
      copyStatus.textContent = 'Couldn’t copy automatically. Select the address bar and copy the link.';
    }

    copyResetTimer = window.setTimeout(() => {
      if (shareDialog.open) {
        copyLinkLabel.textContent = 'Copy menu link';
        copyLinkBtn.classList.remove('is-copied');
      }
    }, 3200);
  }

  copyLinkBtn.addEventListener('click', copyMenuLink);

  /* ---------- Toast ---------- */

  function showToast(message) {
    if (!toast || !toastText) return;
    toastText.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3600);
  }

  /* ---------- Init ---------- */

  renderMenu();
})();
