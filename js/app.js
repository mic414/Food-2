import { CATEGORIES, CULTURAL_ESSAYS, DISHES, REGIONS, SPICE_LEVELS } from './data.js';

const STORAGE_KEY = 'hansik_archive_saved_v1';

const state = {
  route: 'home',
  dishId: null,
  selectedCategory: 'all',
  selectedSpice: 'all',
  selectedFilterRegion: 'all',
  searchQuery: '',
  selectedRegionId: 'seoul',
  drawerRatingFilter: 'all',
  savedItems: loadSavedItems(),
  drawerOpen: false
};

const appView = document.getElementById('app-view');
const drawerEl = document.getElementById('tasting-drawer');
const drawerBackdrop = document.getElementById('drawer-backdrop');
const drawerBody = document.getElementById('drawer-body');
const savedCountBadge = document.getElementById('saved-count-badge');
const openDrawerBtn = document.getElementById('open-drawer-btn');
const closeDrawerBtn = document.getElementById('close-drawer-btn');
const footerOpenDrawerBtn = document.getElementById('footer-open-drawer');
const copyItineraryBtn = document.getElementById('copy-itinerary-btn');
const clearSavedBtn = document.getElementById('clear-saved-btn');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileNavPanel = document.getElementById('mobile-nav-panel');
const toastRegion = document.getElementById('toast-region');

let toastTimer = null;

function normalizeSavedItem(item) {
  if (!item || typeof item.id !== 'string') return null;
  const parsedRating = Number(item.rating);
  const rating = Number.isFinite(parsedRating) && parsedRating >= 1 && parsedRating <= 5
    ? Math.round(parsedRating)
    : 0;
  return {
    id: item.id,
    rating,
    note: typeof item.note === 'string' ? item.note : '',
    updatedAt: typeof item.updatedAt === 'string' ? item.updatedAt : ''
  };
}

function loadSavedItems() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map(normalizeSavedItem).filter(Boolean);
  } catch {
    return [];
  }
}

function persistSavedItems() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.savedItems));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
  updateSavedCountUI();
}

function isDishSaved(dishId) {
  return state.savedItems.some((item) => item.id === dishId);
}

function getSavedItem(dishId) {
  return state.savedItems.find((item) => item.id === dishId) || null;
}

function toggleSaveDish(dishId) {
  const dish = DISHES.find((d) => d.id === dishId);
  if (!dish) return;

  if (isDishSaved(dishId)) {
    state.savedItems = state.savedItems.filter((item) => item.id !== dishId);
    showToast(`已從清單移除「${dish.name}」`);
  } else {
    state.savedItems = [
      { id: dishId, rating: 0, note: '', updatedAt: new Date().toISOString() },
      ...state.savedItems
    ];
    showToast(`已加入「${dish.name}」至美食清單`);
  }

  persistSavedItems();
  updateSaveButtonsInDOM();
  if (state.route === 'dish' && state.dishId === dishId) {
    renderCurrentRoute();
  }
  if (state.drawerOpen) {
    renderDrawerContent();
  }
}

function updateSavedRating(dishId, nextRating) {
  const numeric = Number(nextRating);
  const sanitized = Number.isFinite(numeric) && numeric >= 1 && numeric <= 5 ? Math.round(numeric) : 0;

  state.savedItems = state.savedItems.map((item) => {
    if (item.id !== dishId) return item;
    const toggled = item.rating === sanitized ? 0 : sanitized;
    return {
      ...item,
      rating: toggled,
      updatedAt: new Date().toISOString()
    };
  });

  persistSavedItems();
  syncRatingWidgetsInDOM(dishId);
  updateDrawerSummaryStats();
  updateDrawerAnalyticsPanel();
}

function updateSavedNote(dishId, noteText) {
  state.savedItems = state.savedItems.map((item) =>
    item.id === dishId
      ? { ...item, note: noteText, updatedAt: new Date().toISOString() }
      : item
  );
  persistSavedItems();

  document.querySelectorAll(`[data-note-dish="${dishId}"]`).forEach((textarea) => {
    if (textarea.value !== noteText) {
      textarea.value = noteText;
    }
  });
}

function updateSavedCountUI() {
  if (savedCountBadge) {
    savedCountBadge.textContent = String(state.savedItems.length);
  }
}

function showToast(message) {
  if (!toastRegion) return;
  toastRegion.innerHTML = '';
  const el = document.createElement('div');
  el.className = 'toast-msg';
  el.textContent = message;
  toastRegion.appendChild(el);

  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toastRegion.innerHTML = '';
  }, 2400);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getSpiceLabel(spice) {
  if (spice === 0) return '不辣溫潤';
  if (spice <= 2) return `微辣 (${spice}/5)`;
  if (spice === 3) return `中辣 (${spice}/5)`;
  return `辛辣 (${spice}/5)`;
}

function renderMotifSvg(motif) {
  const icons = {
    noodles: `
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
        <path d="M6 19c0 6.5 5.4 11 12 11s12-4.5 12-11H6z" />
        <path d="M12 19c1-4 1-8 0-12M18 19c1-4 1-8 0-12M24 19c1-4 1-8 0-12" />
        <line x1="8" y1="9" x2="29" y2="7" />
      </svg>`,
    skillet: `
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
        <circle cx="16" cy="18" r="10" />
        <circle cx="16" cy="18" r="6" />
        <line x1="25" y1="22" x2="32" y2="26" />
      </svg>`,
    pot: `
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
        <path d="M7 15h22l-2 12a4 4 0 0 1-4 3H13a4 4 0 0 1-4-3L7 15z" />
        <path d="M5 17h2M29 17h2" />
        <path d="M14 10c0-2 1.5-2.5 1.5-4.5M19 10c0-2 1.5-2.5 1.5-4.5M23 10c0-2 1.5-2.5 1.5-4.5" />
      </svg>`,
    grill: `
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
        <rect x="6" y="10" width="24" height="16" rx="3" />
        <line x1="11" y1="10" x2="11" y2="26" />
        <line x1="16" y1="10" x2="16" y2="26" />
        <line x1="21" y1="10" x2="21" y2="26" />
        <line x1="25" y1="10" x2="25" y2="26" />
      </svg>`,
    bowl: `
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
        <path d="M6 17h24c0 6.8-5.4 11.5-12 11.5S6 23.8 6 17z" />
        <path d="M13 30h10" />
        <path d="M14 12c0-1.5 1-2.5 1-4M20 12c0-1.5 1-2.5 1-4" />
      </svg>`,
    crab: `
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
        <ellipse cx="18" cy="19" rx="8" ry="6" />
        <path d="M11 15c-3-2-4-5-2-7M25 15c3-2 4-5 2-7" />
        <path d="M10 19l-5 1M10 22l-4 4M26 19l5 1M26 22l4 4" />
      </svg>`
  };
  return icons[motif] || icons.bowl;
}

function renderDishImageMarkup(dish, eager = false) {
  if (!dish.image) {
    return `
      <div class="image-fallback" role="img" aria-label="${escapeHtml(dish.name)} 飲食圖記">
        ${renderMotifSvg(dish.motif)}
        <span class="image-fallback-hangul">${escapeHtml(dish.hangul)}</span>
        <span>${escapeHtml(dish.name)}</span>
      </div>`;
  }

  return `
    <img
      src="${escapeHtml(dish.image)}"
      alt="${escapeHtml(dish.imageAlt || dish.name)}"
      referrerpolicy="no-referrer"
      loading="${eager ? 'eager' : 'lazy'}"
      data-fallback-name="${escapeHtml(dish.name)}"
      data-fallback-hangul="${escapeHtml(dish.hangul)}"
    />`;
}

function renderSaveButton(dishId) {
  const saved = isDishSaved(dishId);
  return `
    <button
      type="button"
      class="save-toggle-btn ${saved ? 'is-saved' : ''}"
      data-save-dish="${escapeHtml(dishId)}"
      aria-pressed="${saved ? 'true' : 'false'}"
    >
      <span>${saved ? '已收藏' : '加入清單'}</span>
    </button>`;
}

function renderDishCard(dish) {
  return `
    <article class="dish-card">
      <div class="dish-card-media" data-open-dish="${escapeHtml(dish.id)}">
        ${renderDishImageMarkup(dish)}
      </div>
      <div class="dish-card-body">
        <div class="meta-line">
          <span>${escapeHtml(dish.categoryLabel)}</span>
          <span aria-hidden="true">·</span>
          <span>${escapeHtml(dish.regionName)}</span>
          <span aria-hidden="true">·</span>
          <span>${escapeHtml(getSpiceLabel(dish.spice))}</span>
        </div>
        <div class="dish-card-title-row">
          <h3 class="dish-card-title">
            <a href="#/dish/${escapeHtml(dish.id)}">${escapeHtml(dish.name)}</a>
          </h3>
          <span class="dish-hangul">${escapeHtml(dish.hangul)}</span>
        </div>
        <p class="dish-card-summary">${escapeHtml(dish.summary)}</p>
        <div class="dish-card-footer">
          <a href="#/dish/${escapeHtml(dish.id)}" class="card-detail-link">閱讀詳情 &rarr;</a>
          ${renderSaveButton(dish.id)}
        </div>
      </div>
    </article>`;
}

function renderHomeView() {
  const featuredIds = new Set([
    'bibimbap',
    'samgyeopsal',
    'kimchi-jjigae',
    'tteokbokki',
    'yangnyeom-chicken',
    'samgyetang'
  ]);
  const featuredDishes = DISHES.filter((d) => featuredIds.has(d.id));
  const regionalDishes = DISHES.filter((d) => !featuredIds.has(d.id));

  return `
    <div class="view-fade-in">
      <section class="hero-section">
        <div class="container hero-grid">
          <div class="hero-copy">
            <div>
              <p class="editorial-kicker">朝鮮半島飲食文化誌 · 卷一</p>
              <h1 class="hero-title">跨越朝鮮半島的百年發酵與炭火之味</h1>
              <p class="hero-lead">
                從全州石鍋升起的白霧、首爾巷弄炭盤上的焦脆五花，到醬缸台裡歷經四季熟成的紅亮辣醬——收錄十一道代表性韓食的風土脈絡、餐桌禮儀與地方版圖。
              </p>
              <div class="hero-actions">
                <a href="#/dishes" class="btn-primary">探索美食圖鑑</a>
                <a href="#/regions" class="btn-secondary">瀏覽地區風味地圖</a>
              </div>
            </div>

            <div class="hero-meta-strip">
              <div>
                <span class="meta-stat-label">收錄料理</span>
                <span class="meta-stat-value">${DISHES.length} 道</span>
              </div>
              <div>
                <span class="meta-stat-label">地理區域</span>
                <span class="meta-stat-value">${REGIONS.length} 大產區</span>
              </div>
              <div>
                <span class="meta-stat-label">文化隨筆</span>
                <span class="meta-stat-value">${CULTURAL_ESSAYS.length} 篇</span>
              </div>
            </div>
          </div>

          <div class="hero-media">
            <figure class="figure-frame" style="margin: 0;">
              <img
                class="figure-img"
                src="./images/hero/hansik-banquet.jpg"
                alt="韓國傳統韓定食桌席，擺滿銅碗小菜、泡菜、炭烤排骨、石鍋飯與熱湯"
                referrerpolicy="no-referrer"
                loading="eager"
                data-fallback-name="傳統韓定食"
                data-fallback-hangul="한정식"
              />
            </figure>
            <p class="figure-caption">圖 01 — 韓國傳統韓定食（한정식）桌席，以主食石鍋飯為軸，周圍環繞時令涼菜、泡菜與燉湯。</p>
          </div>
        </div>
      </section>

      <section class="section-block">
        <div class="container">
          <div class="section-head">
            <div>
              <h2 class="section-title">精選代表料理</h2>
              <p class="section-subtitle">六道最能代表韓國炭火、發酵與滋補日常的經典席面</p>
            </div>
            <a href="#/dishes" class="section-link">查看全部 ${DISHES.length} 道料理 &rarr;</a>
          </div>

          <div class="dish-grid">
            ${featuredDishes.map(renderDishCard).join('')}
          </div>
        </div>
      </section>

      <section class="section-block">
        <div class="container">
          <div class="section-head">
            <div>
              <h2 class="section-title">地方風味名錄</h2>
              <p class="section-subtitle">深入平壤、春川、釜山、全羅與濟州的地方餐桌，發掘觀光大街之外的在地靈魂</p>
            </div>
            <a href="#/regions" class="section-link">進入互動風味地圖 &rarr;</a>
          </div>

          <div class="archive-ledger">
            ${regionalDishes
              .map(
                (dish) => `
              <article class="archive-row">
                <a href="#/dish/${escapeHtml(dish.id)}" class="archive-thumb" aria-label="查看 ${escapeHtml(dish.name)} 詳情">
                  ${renderDishImageMarkup(dish)}
                </a>
                <div>
                  <div class="meta-line">
                    <span>${escapeHtml(dish.regionName)}</span>
                    <span aria-hidden="true">·</span>
                    <span>${escapeHtml(dish.categoryLabel)}</span>
                    <span aria-hidden="true">·</span>
                    <span>${escapeHtml(getSpiceLabel(dish.spice))}</span>
                  </div>
                  <h3 class="archive-title">
                    <a href="#/dish/${escapeHtml(dish.id)}">${escapeHtml(dish.name)} <span class="dish-hangul">${escapeHtml(dish.hangul)}</span></a>
                  </h3>
                </div>
                <p class="archive-desc">${escapeHtml(dish.summary)}</p>
                <div class="archive-actions">
                  <a href="#/dish/${escapeHtml(dish.id)}" class="btn-secondary">詳情</a>
                  ${renderSaveButton(dish.id)}
                </div>
              </article>`
              )
              .join('')}
          </div>
        </div>
      </section>
    </div>`;
}

function matchesSearchAndNonCategoryFilters(dish) {
  if (state.selectedSpice === 'mild' && dish.spice > 1) return false;
  if (state.selectedSpice === 'medium' && (dish.spice < 2 || dish.spice > 3)) return false;
  if (state.selectedSpice === 'hot' && dish.spice < 4) return false;
  if (state.selectedFilterRegion !== 'all' && dish.regionId !== state.selectedFilterRegion) {
    return false;
  }

  const rawQuery = state.searchQuery.trim().toLowerCase();
  if (rawQuery) {
    const terms = rawQuery.split(/\s+/).filter(Boolean);
    const haystack = [
      dish.name,
      dish.hangul,
      dish.romanization,
      dish.categoryLabel,
      dish.regionName,
      dish.summary,
      dish.essay,
      ...dish.ingredients,
      ...dish.pairings
    ]
      .join(' ')
      .toLowerCase();
    return terms.every((term) => haystack.includes(term));
  }
  return true;
}

function getFilteredDishes() {
  return DISHES.filter((dish) => {
    if (state.selectedCategory !== 'all' && dish.category !== state.selectedCategory) {
      return false;
    }
    return matchesSearchAndNonCategoryFilters(dish);
  });
}

function getCategoryCounts() {
  const baseMatched = DISHES.filter(matchesSearchAndNonCategoryFilters);
  const counts = { all: baseMatched.length };
  CATEGORIES.forEach((cat) => {
    if (cat.id !== 'all') {
      counts[cat.id] = baseMatched.filter((d) => d.category === cat.id).length;
    }
  });
  return counts;
}

function hasActiveDishFilters() {
  return (
    state.selectedCategory !== 'all' ||
    state.selectedSpice !== 'all' ||
    state.selectedFilterRegion !== 'all' ||
    state.searchQuery.trim() !== ''
  );
}

function renderResultsSummaryMarkup(filteredCount) {
  const trimmedQuery = state.searchQuery.trim();
  const queryNote = trimmedQuery ? `（關鍵字：「${escapeHtml(trimmedQuery)}」）` : '';
  return `
    <span>符合條件：共 ${filteredCount} 道料理${queryNote}</span>
    ${
      hasActiveDishFilters()
        ? '<button type="button" id="reset-filters-btn" class="btn-ghost">重設全部篩選</button>'
        : ''
    }`;
}

function renderDishesResultsMarkup(filtered) {
  if (filtered.length === 0) {
    return `
      <div class="empty-state">
        <p class="hero-lead" style="margin: 0 auto 1.25rem;">沒有找到符合目前搜尋或篩選條件的韓國料理。</p>
        <button type="button" id="empty-reset-btn" class="btn-secondary">顯示全部料理</button>
      </div>`;
  }
  return `<div class="dish-grid">${filtered.map(renderDishCard).join('')}</div>`;
}

function renderDishesView() {
  const filtered = getFilteredDishes();
  const counts = getCategoryCounts();
  const hasQuery = state.searchQuery.length > 0;

  return `
    <div class="view-fade-in">
      <section class="page-banner">
        <div class="container">
          <p class="editorial-kicker">完整索引目錄</p>
          <h1 class="page-title">韓國美食圖鑑</h1>
          <p class="page-lead">輸入中文菜名、韓文、食材或產區即時搜尋，並搭配分類與辣度篩選快速鎖定理想料理。</p>
        </div>
      </section>

      <section class="container">
        <div class="filter-toolbar">
          <div class="filter-row">
            <div class="segmented-tabs" role="tablist" aria-label="料理分類篩選">
              ${CATEGORIES.map(
                (cat) => `
                <button
                  type="button"
                  role="tab"
                  class="tab-btn ${state.selectedCategory === cat.id ? 'is-active' : ''}"
                  aria-selected="${state.selectedCategory === cat.id ? 'true' : 'false'}"
                  data-filter-category="${escapeHtml(cat.id)}"
                >
                  <span>${escapeHtml(cat.label)}</span>
                  <span class="tab-count" data-category-count="${escapeHtml(cat.id)}">${counts[cat.id] ?? 0}</span>
                </button>`
              ).join('')}
            </div>

            <div class="search-controls">
              <div class="search-input-wrap">
                <svg class="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <circle cx="11" cy="11" r="7"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                <input
                  type="search"
                  id="dish-search-input"
                  class="search-input"
                  placeholder="搜尋菜名、韓文、食材或產區..."
                  value="${escapeHtml(state.searchQuery)}"
                  aria-label="即時搜尋韓國料理"
                  autocomplete="off"
                />
                <button
                  type="button"
                  id="clear-search-btn"
                  class="search-clear-btn"
                  aria-label="清除搜尋關鍵字"
                  ${hasQuery ? '' : 'hidden'}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>

              <select id="region-filter-select" class="select-control" aria-label="依產區篩選">
                <option value="all" ${state.selectedFilterRegion === 'all' ? 'selected' : ''}>全部產區</option>
                ${REGIONS.map(
                  (reg) => `
                  <option value="${escapeHtml(reg.id)}" ${state.selectedFilterRegion === reg.id ? 'selected' : ''}>
                    ${escapeHtml(reg.name)}
                  </option>`
                ).join('')}
              </select>

              <select id="spice-filter-select" class="select-control" aria-label="依辣度篩選">
                ${SPICE_LEVELS.map(
                  (lvl) => `
                  <option value="${escapeHtml(lvl.id)}" ${state.selectedSpice === lvl.id ? 'selected' : ''}>
                    ${escapeHtml(lvl.label)}
                  </option>`
                ).join('')}
              </select>
            </div>
          </div>

          <div id="dishes-results-summary" class="results-summary">
            ${renderResultsSummaryMarkup(filtered.length)}
          </div>
        </div>

        <div id="dishes-results-container">
          ${renderDishesResultsMarkup(filtered)}
        </div>
      </section>
    </div>`;
}

function renderRegionsView() {
  const activeRegion = REGIONS.find((r) => r.id === state.selectedRegionId) || REGIONS[0];
  const regionDishes = DISHES.filter((d) => activeRegion.dishIds.includes(d.id));

  return `
    <div class="view-fade-in">
      <section class="page-banner">
        <div class="container">
          <p class="editorial-kicker">地理風土與物產</p>
          <h1 class="page-title">韓國五大地區風味地圖</h1>
          <p class="page-lead">朝鮮半島東西多山、三面環海的地形，孕育出北淡南鮮、東山海西平原的鮮明區域料理差異。點選地圖或左側產區切換風土誌。</p>
        </div>
      </section>

      <section class="container">
        <div class="region-layout">
          <div class="korea-map-panel">
            <p class="editorial-kicker" style="margin-bottom: 0.5rem;">互動產區圖</p>
            <div class="map-svg-wrap">
              <svg viewBox="0 0 300 410" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="韓國五大美食產區互動地圖">
                <!-- 首爾・京畿道 -->
                <path
                  class="map-region-shape ${activeRegion.id === 'seoul' ? 'is-active' : ''}"
                  data-select-region="seoul"
                  d="M72 48 L156 42 L162 126 L112 146 L68 118 Z"
                />
                <text x="116" y="96" class="map-label ${activeRegion.id === 'seoul' ? 'is-active' : ''}">首爾・京畿</text>

                <!-- 江原道・春川 -->
                <path
                  class="map-region-shape ${activeRegion.id === 'chuncheon' ? 'is-active' : ''}"
                  data-select-region="chuncheon"
                  d="M156 42 L226 56 L254 148 L162 126 Z"
                />
                <text x="204" y="102" class="map-label ${activeRegion.id === 'chuncheon' ? 'is-active' : ''}">江原・春川</text>

                <!-- 全羅道・全州 -->
                <path
                  class="map-region-shape ${activeRegion.id === 'jeonju' ? 'is-active' : ''}"
                  data-select-region="jeonju"
                  d="M68 156 L146 154 L144 276 L76 296 L52 240 Z"
                />
                <text x="102" y="226" class="map-label ${activeRegion.id === 'jeonju' ? 'is-active' : ''}">全羅・全州</text>

                <!-- 慶尚道・釜山 -->
                <path
                  class="map-region-shape ${activeRegion.id === 'busan' ? 'is-active' : ''}"
                  data-select-region="busan"
                  d="M146 154 L254 148 L244 274 L172 288 L144 276 Z"
                />
                <text x="200" y="222" class="map-label ${activeRegion.id === 'busan' ? 'is-active' : ''}">慶尚・釜山</text>

                <!-- 濟州島 -->
                <ellipse
                  class="map-region-shape ${activeRegion.id === 'jeju' ? 'is-active' : ''}"
                  data-select-region="jeju"
                  cx="104"
                  cy="362"
                  rx="44"
                  ry="20"
                />
                <text x="104" y="366" class="map-label ${activeRegion.id === 'jeju' ? 'is-active' : ''}">濟州島</text>
              </svg>
            </div>

            <div class="region-selector-list" role="tablist" aria-label="產區選擇列表">
              ${REGIONS.map(
                (region) => `
                <button
                  type="button"
                  role="tab"
                  aria-selected="${region.id === activeRegion.id ? 'true' : 'false'}"
                  class="region-tab-btn ${region.id === activeRegion.id ? 'is-active' : ''}"
                  data-select-region="${escapeHtml(region.id)}"
                >
                  <span>${escapeHtml(region.name)}</span>
                  <span class="dish-hangul">${escapeHtml(region.hangul)}</span>
                </button>`
              ).join('')}
            </div>
          </div>

          <div class="region-dossier">
            <div class="meta-line">
              <span>${escapeHtml(activeRegion.name)}</span>
              <span aria-hidden="true">·</span>
              <span>${escapeHtml(activeRegion.hangul)}</span>
            </div>
            <h2 class="section-title" style="margin-top: 0.5rem;">${escapeHtml(activeRegion.title)}</h2>
            <p class="detail-essay" style="margin-top: 1rem;">${escapeHtml(activeRegion.description)}</p>

            <div class="dossier-grid">
              <div>
                <p class="dossier-label">風土與地理特徵</p>
                <p class="dossier-value">${escapeHtml(activeRegion.climate)}</p>
              </div>
              <div>
                <p class="dossier-label">核心物產與調味</p>
                <p class="dossier-value">${escapeHtml(activeRegion.signatureIngredients)}</p>
              </div>
              <div style="grid-column: 1 / -1;">
                <p class="dossier-label">在地餐桌禮俗</p>
                <p class="dossier-value">${escapeHtml(activeRegion.etiquette)}</p>
              </div>
            </div>

            <div style="margin-top: 2rem; padding-top: 1.5rem; border-top: 1px solid var(--border-hairline);">
              <p class="dossier-label">本區代表料理（${regionDishes.length} 道）</p>
              <div class="region-dishes-list">
                ${regionDishes
                  .map(
                    (dish) => `
                  <a href="#/dish/${escapeHtml(dish.id)}" class="mini-dish-link">
                    <span class="meta-line">${escapeHtml(dish.categoryLabel)} · ${escapeHtml(getSpiceLabel(dish.spice))}</span>
                    <strong style="font-family: var(--font-serif); font-size: 1.05rem;">${escapeHtml(dish.name)}</strong>
                    <span class="dish-hangul">${escapeHtml(dish.hangul)}</span>
                  </a>`
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>`;
}

function renderNotesView() {
  return `
    <div class="view-fade-in">
      <section class="page-banner">
        <div class="container">
          <p class="editorial-kicker">飲食人類學與餐桌習俗</p>
          <h1 class="page-title">韓國飲食文化隨筆</h1>
          <p class="page-lead">認識料理背後的醬缸發酵工藝、對稱擺盤精神，以及酒與雨天的默契搭配。</p>
        </div>
      </section>

      <section class="container">
        <div class="notes-grid">
          ${CULTURAL_ESSAYS.map(
            (essay) => `
            <article class="essay-card">
              <p class="editorial-kicker" style="margin-bottom: 0.25rem;">${escapeHtml(essay.kicker)}</p>
              <h2>${escapeHtml(essay.title)}</h2>
              <p>${escapeHtml(essay.body)}</p>
            </article>`
          ).join('')}
        </div>
      </section>
    </div>`;
}

function renderMeterRow(label, value) {
  const pct = Math.max(0, Math.min(5, value)) * 20;
  return `
    <div class="meter-row">
      <span>${escapeHtml(label)}</span>
      <div class="meter-track" aria-hidden="true">
        <div class="meter-fill" style="width: ${pct}%;"></div>
      </div>
      <span class="meter-value">${value} / 5</span>
    </div>`;
}

function renderDishDetailView(dishId) {
  const dish = DISHES.find((d) => d.id === dishId);
  if (!dish) {
    return `
      <div class="container view-fade-in" style="padding: 4rem 1.5rem;">
        <div class="empty-state">
          <h1 class="page-title" style="margin-bottom: 0.75rem;">找不到指定料理</h1>
          <p class="page-lead" style="margin: 0 auto 1.5rem;">該筆韓國美食紀錄可能不存在或網址有誤。</p>
          <a href="#/dishes" class="btn-primary">返回美食圖鑑</a>
        </div>
      </div>`;
  }

  const related = DISHES.filter((d) => d.id !== dish.id && (d.regionId === dish.regionId || d.category === dish.category)).slice(0, 3);

  return `
    <div class="view-fade-in">
      <div class="container">
        <nav class="detail-breadcrumb" aria-label="麵包屑導覽">
          <a href="#/">總覽</a>
          <span aria-hidden="true"> / </span>
          <a href="#/dishes">美食圖鑑</a>
          <span aria-hidden="true"> / </span>
          <span>${escapeHtml(dish.name)}</span>
        </nav>

        <section class="detail-hero-grid">
          <div>
            <div class="detail-media-box">
              ${renderDishImageMarkup(dish, true)}
            </div>
            <p class="figure-caption">參考餐價：${escapeHtml(dish.priceRange)} · 產地：${escapeHtml(dish.regionName)}</p>
          </div>

          <div>
            <div class="meta-line">
              <span>${escapeHtml(dish.categoryLabel)}</span>
              <span aria-hidden="true">·</span>
              <span>${escapeHtml(dish.regionName)}</span>
              <span aria-hidden="true">·</span>
              <span>${escapeHtml(dish.hangul)}</span>
            </div>
            <h1 class="detail-title">${escapeHtml(dish.name)}</h1>
            <p class="detail-romanization">${escapeHtml(dish.romanization)}</p>

            <p class="detail-essay">${escapeHtml(dish.essay)}</p>

            <div class="flavor-meters" aria-label="風味指標">
              ${renderMeterRow('辛辣指數', dish.spice)}
              ${renderMeterRow('發酵鮮味', dish.umami)}
              ${renderMeterRow('油脂濃郁', dish.richness)}
            </div>

            <div class="hero-actions" style="margin-top: 1.5rem;">
              ${renderSaveButton(dish.id)}
              <a href="#/regions" class="btn-secondary">探索「${escapeHtml(dish.regionName)}」風土</a>
            </div>

            ${
              (() => {
                const savedEntry = getSavedItem(dish.id);
                if (!savedEntry) return '';
                return `
                  <div class="detail-personal-journal">
                    <div class="journal-head">
                      <span class="journal-title">我的品嚐紀錄</span>
                      <span class="journal-saved-hint">已自動儲存至本機</span>
                    </div>
                    ${renderStarRatingControl(dish.id, savedEntry.rating, dish.name)}
                    <label class="saved-field-label" for="detail-note-${escapeHtml(dish.id)}">品嚐心得筆記</label>
                    <textarea
                      id="detail-note-${escapeHtml(dish.id)}"
                      class="saved-note-input"
                      rows="3"
                      placeholder="記錄實際品嚐口感、造訪店家或推薦點法..."
                      data-note-dish="${escapeHtml(dish.id)}"
                    >${escapeHtml(savedEntry.note || '')}</textarea>
                  </div>`;
              })()
            }
          </div>
        </section>

        <section class="detail-specs-grid">
          <div class="spec-card">
            <h2>核心食材構成</h2>
            <ul class="spec-list">
              ${dish.ingredients.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
            </ul>
          </div>

          <div class="spec-card">
            <h2>道地品嘗禮儀</h2>
            <ul class="spec-list">
              ${dish.etiquette.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
            </ul>
          </div>

          <div class="spec-card">
            <h2>推薦佐餐與飲品</h2>
            <ul class="spec-list">
              ${dish.pairings.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
            </ul>
          </div>
        </section>

        ${
          related.length > 0
            ? `
          <section class="section-block">
            <div class="section-head">
              <div>
                <h2 class="section-title">延伸品嘗推薦</h2>
                <p class="section-subtitle">同產區或相近風味脈絡的韓國料理</p>
              </div>
              <a href="#/dishes" class="section-link">瀏覽完整圖鑑 &rarr;</a>
            </div>
            <div class="dish-grid">
              ${related.map(renderDishCard).join('')}
            </div>
          </section>`
            : ''
        }
      </div>
    </div>`;
}

function renderStarSvg(filled) {
  return filled
    ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
         <polygon points="12 2.5 15.09 8.76 22 9.77 17 14.64 18.18 21.52 12 18.27 5.82 21.52 7 14.64 2 9.77 8.91 8.76 12 2.5" />
       </svg>`
    : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
         <polygon points="12 2.5 15.09 8.76 22 9.77 17 14.64 18.18 21.52 12 18.27 5.82 21.52 7 14.64 2 9.77 8.91 8.76 12 2.5" />
       </svg>`;
}

function renderStarRatingControl(dishId, currentRating, dishName) {
  const ratingText = currentRating > 0 ? `${currentRating} / 5 星` : '尚未評分';
  return `
    <div class="rating-row" data-rating-widget="${escapeHtml(dishId)}">
      <span class="rating-label">自訂評分</span>
      <div class="star-group" role="radiogroup" aria-label="${escapeHtml(dishName)} 評分（1 至 5 星）">
        ${[1, 2, 3, 4, 5]
          .map((star) => {
            const isFilled = star <= currentRating;
            return `
              <button
                type="button"
                role="radio"
                aria-checked="${currentRating === star ? 'true' : 'false'}"
                class="star-btn ${isFilled ? 'is-filled' : ''}"
                data-rate-dish="${escapeHtml(dishId)}"
                data-rate-value="${star}"
                aria-label="給予 ${star} 星評分"
                title="${star} 星"
              >
                ${renderStarSvg(isFilled)}
              </button>`;
          })
          .join('')}
      </div>
      <span class="rating-value-text" data-rating-text="${escapeHtml(dishId)}">${ratingText}</span>
    </div>`;
}

function getDrawerStatsText() {
  const total = state.savedItems.length;
  const rated = state.savedItems.filter((item) => item.rating > 0);
  if (rated.length === 0) {
    return `共收藏 ${total} 道料理 · 尚未評分`;
  }
  const avg = (rated.reduce((sum, item) => sum + item.rating, 0) / rated.length).toFixed(1);
  return `共收藏 ${total} 道 · 已評分 ${rated.length} 道 · 平均 ${avg} 星`;
}

function updateDrawerSummaryStats() {
  const statsEl = document.getElementById('drawer-stats-bar');
  if (statsEl) {
    statsEl.textContent = getDrawerStatsText();
  }
}

function computeDrawerAnalytics() {
  const total = state.savedItems.length;
  const ratedItems = state.savedItems.filter((item) => item.rating > 0);
  const ratedCount = ratedItems.length;
  const unratedCount = total - ratedCount;
  const ratedPct = total > 0 ? Math.round((ratedCount / total) * 100) : 0;
  const avg =
    ratedCount > 0
      ? (ratedItems.reduce((sum, item) => sum + item.rating, 0) / ratedCount).toFixed(1)
      : null;

  const breakdown = [5, 4, 3, 2, 1, 0].map((ratingValue) => {
    const count = state.savedItems.filter((item) => item.rating === ratingValue).length;
    const pct = total > 0 ? Math.round((count / total) * 100) : 0;
    return {
      rating: ratingValue,
      label: ratingValue === 0 ? '未評' : `${ratingValue} 星`,
      count,
      pct
    };
  });

  return { total, ratedCount, unratedCount, ratedPct, avg, breakdown };
}

function renderDrawerAnalyticsInner() {
  const stats = computeDrawerAnalytics();
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (stats.ratedPct / 100) * circumference;

  return `
    <div class="analytics-header">
      <h3 class="analytics-title">品嚐進度與星級統計</h3>
      <span class="analytics-avg">${stats.avg ? `平均 ${stats.avg} ★` : '尚無評分'}</span>
    </div>

    <div class="analytics-overview">
      <div class="donut-wrap" role="img" aria-label="已品嚐評分比例 ${stats.ratedPct}%（${stats.ratedCount} / ${stats.total} 道）">
        <svg class="donut-svg" viewBox="0 0 72 72" width="72" height="72" aria-hidden="true">
          <circle class="donut-track" cx="36" cy="36" r="${radius}" />
          <circle
            class="donut-progress"
            cx="36"
            cy="36"
            r="${radius}"
            stroke-dasharray="${circumference.toFixed(2)}"
            stroke-dashoffset="${dashOffset.toFixed(2)}"
          />
        </svg>
        <span class="donut-center-label">${stats.ratedPct}%</span>
      </div>

      <div class="analytics-kpis">
        <div class="analytics-kpi-row">
          <span class="kpi-dot kpi-dot-rated" aria-hidden="true"></span>
          <span>已品嚐評分</span>
          <strong class="kpi-num">${stats.ratedCount} 道（${stats.ratedPct}%）</strong>
        </div>
        <div class="analytics-kpi-row">
          <span class="kpi-dot kpi-dot-unrated" aria-hidden="true"></span>
          <span>待品嚐料理</span>
          <strong class="kpi-num">${stats.unratedCount} 道（${stats.total > 0 ? 100 - stats.ratedPct : 0}%）</strong>
        </div>
      </div>
    </div>

    <div class="rating-chart-bars" role="group" aria-label="各星級料理數量與比例分佈">
      ${stats.breakdown
        .map((row) => {
          const isSelected = String(state.drawerRatingFilter) === String(row.rating);
          return `
            <button
              type="button"
              class="chart-bar-row ${isSelected ? 'is-active' : ''}"
              data-drawer-rating-filter="${row.rating}"
              aria-pressed="${isSelected ? 'true' : 'false'}"
              title="篩選「${row.label}」料理"
            >
              <span class="chart-bar-label">${escapeHtml(row.label)}</span>
              <span class="chart-bar-track" aria-hidden="true">
                <span
                  class="chart-bar-fill ${row.rating === 0 ? 'is-unrated' : ''}"
                  style="width: ${row.pct}%;"
                ></span>
              </span>
              <span class="chart-bar-meta">${row.count} 道 · ${row.pct}%</span>
            </button>`;
        })
        .join('')}
    </div>
    ${
      state.drawerRatingFilter !== 'all'
        ? `<div class="chart-filter-notice">
             <span>目前僅顯示「${state.drawerRatingFilter === '0' ? '尚未評分' : `${escapeHtml(state.drawerRatingFilter)} 星`}」料理</span>
             <button type="button" class="chart-reset-link" data-drawer-rating-filter="all">顯示全部</button>
           </div>`
        : ''
    }`;
}

function updateDrawerAnalyticsPanel() {
  const panel = document.getElementById('drawer-analytics-panel');
  if (panel) {
    panel.innerHTML = renderDrawerAnalyticsInner();
  }
}

function getFilteredDrawerItems() {
  if (state.drawerRatingFilter === 'all') {
    return state.savedItems;
  }
  const target = Number(state.drawerRatingFilter);
  return state.savedItems.filter((item) => item.rating === target);
}

function renderDrawerSavedListMarkup() {
  const visibleItems = getFilteredDrawerItems();
  if (visibleItems.length === 0) {
    return `
      <div class="empty-state" style="padding: 1.75rem 1rem;">
        <p style="margin: 0 0 0.75rem; font-size: 0.9rem; color: var(--text-secondary);">此星級分類目前沒有收藏的料理。</p>
        <button type="button" class="btn-secondary" data-drawer-rating-filter="all">顯示全部收藏</button>
      </div>`;
  }

  return visibleItems
    .map((saved) => {
      const dish = DISHES.find((d) => d.id === saved.id);
      if (!dish) return '';
      return `
        <div class="saved-item">
          <div class="saved-item-top">
            <div class="saved-item-lead">
              <a href="#/dish/${escapeHtml(dish.id)}" class="saved-item-thumb" data-drawer-nav aria-label="查看 ${escapeHtml(dish.name)} 詳情">
                ${renderDishImageMarkup(dish)}
              </a>
              <div>
                <div class="meta-line">
                  <span>${escapeHtml(dish.regionName)}</span>
                  <span aria-hidden="true">·</span>
                  <span>${escapeHtml(dish.priceRange)}</span>
                </div>
                <h3 class="saved-item-title">
                  <a href="#/dish/${escapeHtml(dish.id)}" data-drawer-nav>${escapeHtml(dish.name)}（${escapeHtml(dish.hangul)}）</a>
                </h3>
              </div>
            </div>
            <button
              type="button"
              class="btn-ghost"
              data-remove-saved="${escapeHtml(dish.id)}"
              aria-label="從清單移除 ${escapeHtml(dish.name)}"
            >
              移除
            </button>
          </div>

          ${renderStarRatingControl(dish.id, saved.rating, dish.name)}

          <label class="saved-field-label" for="drawer-note-${escapeHtml(dish.id)}">品嚐心得筆記</label>
          <textarea
            id="drawer-note-${escapeHtml(dish.id)}"
            class="saved-note-input"
            rows="2"
            placeholder="記錄實際品嚐口感、推薦店家或旅遊備註..."
            data-note-dish="${escapeHtml(dish.id)}"
            aria-label="${escapeHtml(dish.name)} 品嚐心得筆記"
          >${escapeHtml(saved.note || '')}</textarea>
        </div>`;
    })
    .join('');
}

function syncRatingWidgetsInDOM(dishId) {
  const saved = getSavedItem(dishId);
  const rating = saved ? saved.rating : 0;
  const ratingText = rating > 0 ? `${rating} / 5 星` : '尚未評分';

  document.querySelectorAll(`[data-rating-widget="${dishId}"]`).forEach((widget) => {
    widget.querySelectorAll('[data-rate-dish]').forEach((btn) => {
      const value = Number(btn.getAttribute('data-rate-value'));
      const filled = value <= rating;
      btn.classList.toggle('is-filled', filled);
      btn.setAttribute('aria-checked', rating === value ? 'true' : 'false');
      btn.innerHTML = renderStarSvg(filled);
    });
    const textEl = widget.querySelector('[data-rating-text]');
    if (textEl) {
      textEl.textContent = ratingText;
    }
  });
}

function renderDrawerContent() {
  if (!drawerBody) return;

  if (state.savedItems.length === 0) {
    state.drawerRatingFilter = 'all';
    drawerBody.innerHTML = `
      <div class="empty-state" style="padding: 2.5rem 1.25rem;">
        <p style="margin: 0 0 0.75rem; font-weight: 500;">目前尚未收藏任何料理</p>
        <p style="margin: 0 0 1.25rem; font-size: 0.875rem; color: var(--text-secondary);">
          瀏覽美食圖鑑並點擊「加入清單」，即可建立您的韓國旅遊必吃行程與品嚐筆記。
        </p>
        <a href="#/dishes" id="drawer-browse-link" class="btn-primary">前往探索美食</a>
      </div>`;
    return;
  }

  drawerBody.innerHTML = `
    <div id="drawer-stats-bar" class="drawer-stats-bar">${escapeHtml(getDrawerStatsText())}</div>
    <section id="drawer-analytics-panel" class="drawer-analytics-panel" aria-label="個人評分資料視覺化統計">
      ${renderDrawerAnalyticsInner()}
    </section>
    <div id="drawer-saved-list">
      ${renderDrawerSavedListMarkup()}
    </div>`;
}

function openDrawer() {
  state.drawerOpen = true;
  renderDrawerContent();
  drawerBackdrop.hidden = false;
  drawerEl.hidden = false;
  openDrawerBtn.setAttribute('aria-expanded', 'true');
  closeDrawerBtn.focus();
}

function closeDrawer() {
  state.drawerOpen = false;
  drawerBackdrop.hidden = true;
  drawerEl.hidden = true;
  openDrawerBtn.setAttribute('aria-expanded', 'false');
}

function updateSaveButtonsInDOM() {
  const buttons = document.querySelectorAll('[data-save-dish]');
  buttons.forEach((btn) => {
    const id = btn.getAttribute('data-save-dish');
    const saved = isDishSaved(id);
    btn.classList.toggle('is-saved', saved);
    btn.setAttribute('aria-pressed', saved ? 'true' : 'false');
    const labelSpan = btn.querySelector('span');
    if (labelSpan) {
      labelSpan.textContent = saved ? '已收藏' : '加入清單';
    }
  });
}

function attachBrokenImageFallbacks() {
  const imgs = appView.querySelectorAll('img[data-fallback-name]');
  imgs.forEach((img) => {
    img.addEventListener('error', () => {
      const name = img.getAttribute('data-fallback-name') || '韓國美食';
      const hangul = img.getAttribute('data-fallback-hangul') || '한식';
      const fallback = document.createElement('div');
      fallback.className = 'image-fallback';
      fallback.innerHTML = `
        <span class="image-fallback-hangul">${escapeHtml(hangul)}</span>
        <span>${escapeHtml(name)}</span>`;
      img.replaceWith(fallback);
    });
  });
}

function syncNavActiveState() {
  const currentNav = state.route === 'dish' ? 'dishes' : state.route;
  document.querySelectorAll('[data-nav]').forEach((el) => {
    const isActive = el.getAttribute('data-nav') === currentNav;
    el.classList.toggle('is-active', isActive);
    if (isActive) {
      el.setAttribute('aria-current', 'page');
    } else {
      el.removeAttribute('aria-current');
    }
  });
}

function parseHashRoute() {
  const raw = window.location.hash || '#/';
  const clean = raw.replace(/^#/, '');
  if (clean.startsWith('/dish/')) {
    state.route = 'dish';
    state.dishId = decodeURIComponent(clean.slice('/dish/'.length));
  } else if (clean === '/dishes') {
    state.route = 'dishes';
    state.dishId = null;
  } else if (clean === '/regions') {
    state.route = 'regions';
    state.dishId = null;
  } else if (clean === '/notes') {
    state.route = 'notes';
    state.dishId = null;
  } else {
    state.route = 'home';
    state.dishId = null;
  }
}

function renderCurrentRoute() {
  parseHashRoute();
  syncNavActiveState();

  let html = '';
  if (state.route === 'dishes') {
    html = renderDishesView();
  } else if (state.route === 'regions') {
    html = renderRegionsView();
  } else if (state.route === 'notes') {
    html = renderNotesView();
  } else if (state.route === 'dish') {
    html = renderDishDetailView(state.dishId);
  } else {
    html = renderHomeView();
  }

  appView.innerHTML = html;
  attachBrokenImageFallbacks();
  wireViewInteractions();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function wireViewInteractions() {
  const searchInput = document.getElementById('dish-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      updateDishesViewState();
    });

    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && state.searchQuery) {
        e.preventDefault();
        state.searchQuery = '';
        searchInput.value = '';
        updateDishesViewState();
      }
    });
  }

  const clearSearchBtn = document.getElementById('clear-search-btn');
  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      state.searchQuery = '';
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
      }
      updateDishesViewState();
    });
  }

  const regionSelect = document.getElementById('region-filter-select');
  if (regionSelect) {
    regionSelect.addEventListener('change', (e) => {
      state.selectedFilterRegion = e.target.value;
      updateDishesViewState();
    });
  }

  const spiceSelect = document.getElementById('spice-filter-select');
  if (spiceSelect) {
    spiceSelect.addEventListener('change', (e) => {
      state.selectedSpice = e.target.value;
      updateDishesViewState();
    });
  }
}

function updateDishesViewState() {
  const container = document.getElementById('dishes-results-container');
  const summaryEl = document.getElementById('dishes-results-summary');
  const clearSearchBtn = document.getElementById('clear-search-btn');
  const searchInput = document.getElementById('dish-search-input');
  const regionSelect = document.getElementById('region-filter-select');
  const spiceSelect = document.getElementById('spice-filter-select');
  if (!container) return;

  const filtered = getFilteredDishes();
  const counts = getCategoryCounts();

  document.querySelectorAll('[data-filter-category]').forEach((tabBtn) => {
    const catId = tabBtn.getAttribute('data-filter-category');
    const isActive = state.selectedCategory === catId;
    tabBtn.classList.toggle('is-active', isActive);
    tabBtn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    const countSpan = tabBtn.querySelector('[data-category-count]');
    if (countSpan) {
      countSpan.textContent = String(counts[catId] ?? 0);
    }
  });

  if (searchInput && searchInput.value !== state.searchQuery) {
    searchInput.value = state.searchQuery;
  }
  if (clearSearchBtn) {
    clearSearchBtn.hidden = state.searchQuery.length === 0;
  }
  if (regionSelect && regionSelect.value !== state.selectedFilterRegion) {
    regionSelect.value = state.selectedFilterRegion;
  }
  if (spiceSelect && spiceSelect.value !== state.selectedSpice) {
    spiceSelect.value = state.selectedSpice;
  }

  if (summaryEl) {
    summaryEl.innerHTML = renderResultsSummaryMarkup(filtered.length);
  }

  container.innerHTML = renderDishesResultsMarkup(filtered);
  attachBrokenImageFallbacks();
}

// Delegated click handlers inside main SPA container
appView.addEventListener('click', (e) => {
  const saveBtn = e.target.closest('[data-save-dish]');
  if (saveBtn) {
    e.stopPropagation();
    toggleSaveDish(saveBtn.getAttribute('data-save-dish'));
    return;
  }

  const cardMedia = e.target.closest('[data-open-dish]');
  if (cardMedia) {
    const id = cardMedia.getAttribute('data-open-dish');
    window.location.hash = `#/dish/${encodeURIComponent(id)}`;
    return;
  }

  const catBtn = e.target.closest('[data-filter-category]');
  if (catBtn) {
    state.selectedCategory = catBtn.getAttribute('data-filter-category');
    updateDishesViewState();
    return;
  }

  const resetBtn = e.target.closest('#reset-filters-btn, #empty-reset-btn');
  if (resetBtn) {
    state.selectedCategory = 'all';
    state.selectedSpice = 'all';
    state.selectedFilterRegion = 'all';
    state.searchQuery = '';
    updateDishesViewState();
    return;
  }

  const regionTrigger = e.target.closest('[data-select-region]');
  if (regionTrigger) {
    state.selectedRegionId = regionTrigger.getAttribute('data-select-region');
    renderCurrentRoute();
    return;
  }

  const detailStarBtn = e.target.closest('[data-rate-dish]');
  if (detailStarBtn) {
    updateSavedRating(
      detailStarBtn.getAttribute('data-rate-dish'),
      detailStarBtn.getAttribute('data-rate-value')
    );
  }
});

appView.addEventListener('input', (e) => {
  const noteInput = e.target.closest('[data-note-dish]');
  if (noteInput) {
    updateSavedNote(noteInput.getAttribute('data-note-dish'), noteInput.value);
  }
});

// Drawer interactions
drawerBody.addEventListener('click', (e) => {
  const filterBtn = e.target.closest('[data-drawer-rating-filter]');
  if (filterBtn) {
    const nextFilter = filterBtn.getAttribute('data-drawer-rating-filter');
    state.drawerRatingFilter = state.drawerRatingFilter === nextFilter ? 'all' : nextFilter;
    updateDrawerAnalyticsPanel();
    const listContainer = document.getElementById('drawer-saved-list');
    if (listContainer) {
      listContainer.innerHTML = renderDrawerSavedListMarkup();
    }
    return;
  }

  const starBtn = e.target.closest('[data-rate-dish]');
  if (starBtn) {
    updateSavedRating(
      starBtn.getAttribute('data-rate-dish'),
      starBtn.getAttribute('data-rate-value')
    );
    if (state.drawerRatingFilter !== 'all') {
      const listContainer = document.getElementById('drawer-saved-list');
      if (listContainer) {
        listContainer.innerHTML = renderDrawerSavedListMarkup();
      }
    }
    return;
  }

  const removeBtn = e.target.closest('[data-remove-saved]');
  if (removeBtn) {
    toggleSaveDish(removeBtn.getAttribute('data-remove-saved'));
    return;
  }

  if (e.target.closest('#drawer-browse-link') || e.target.closest('[data-drawer-nav]')) {
    closeDrawer();
  }
});

drawerBody.addEventListener('input', (e) => {
  const noteInput = e.target.closest('[data-note-dish]');
  if (noteInput) {
    updateSavedNote(noteInput.getAttribute('data-note-dish'), noteInput.value);
  }
});

openDrawerBtn.addEventListener('click', openDrawer);
footerOpenDrawerBtn.addEventListener('click', openDrawer);
closeDrawerBtn.addEventListener('click', closeDrawer);
drawerBackdrop.addEventListener('click', closeDrawer);

clearSavedBtn.addEventListener('click', () => {
  if (state.savedItems.length === 0) return;
  state.savedItems = [];
  persistSavedItems();
  updateSaveButtonsInDOM();
  if (state.route === 'dish') {
    renderCurrentRoute();
  }
  renderDrawerContent();
  showToast('已清空美食清單');
});

copyItineraryBtn.addEventListener('click', async () => {
  if (state.savedItems.length === 0) {
    showToast('清單目前是空的');
    return;
  }

  const lines = state.savedItems
    .map((saved, index) => {
      const dish = DISHES.find((d) => d.id === saved.id);
      if (!dish) return '';
      const stars = saved.rating > 0
        ? `${'★'.repeat(saved.rating)}${'☆'.repeat(5 - saved.rating)} (${saved.rating}/5 星)`
        : '尚未評分';
      const noteLine = saved.note.trim() ? `\n   品嚐心得：${saved.note.trim()}` : '';
      return `${index + 1}. ${dish.name}（${dish.hangul}）— ${dish.regionName}｜${dish.priceRange}\n   個人評分：${stars}${noteLine}`;
    })
    .filter(Boolean);

  const text = `【我的韓國美食清單 — 韓味誌】\n\n${lines.join('\n\n')}`;

  try {
    await navigator.clipboard.writeText(text);
    showToast('已複製含評分與心得的美食清單');
  } catch {
    showToast('您的瀏覽器環境無法自動複製，請手動選取文字');
  }
});

mobileMenuBtn.addEventListener('click', () => {
  const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
  mobileMenuBtn.setAttribute('aria-expanded', String(!isExpanded));
  mobileNavPanel.hidden = isExpanded;
});

mobileNavPanel.addEventListener('click', (e) => {
  if (e.target.closest('a')) {
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    mobileNavPanel.hidden = true;
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.drawerOpen) {
    closeDrawer();
  }
});

window.addEventListener('hashchange', renderCurrentRoute);

// Initial boot
updateSavedCountUI();
renderCurrentRoute();
