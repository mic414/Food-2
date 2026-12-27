import { CATEGORIES, CULTURAL_ESSAYS, DISHES, REGIONS, SPICE_LEVELS } from './data.js';
import { KoreanAmbientAudio, getTrackForDish } from './audio.js';
import { DISH_DETAILS } from './dish_details.js';
import { getGoogleTranslateUrl, getHtmlLang, loadSavedLang, saveLang, t } from './i18n.js';
import {
  QUIZ_QUESTIONS,
  clearSavedQuizResult,
  computeQuizResults,
  loadSavedQuizResult,
  saveQuizResult
} from './quiz.js';

const STORAGE_KEY = 'hansik_archive_saved_v1';
const initialQuiz = loadSavedQuizResult();

const state = {
  lang: loadSavedLang(),
  route: 'home',
  dishId: null,
  selectedCategory: 'all',
  selectedSpice: 'all',
  selectedFilterRegion: 'all',
  searchQuery: '',
  selectedRegionId: 'seoul',
  drawerRatingFilter: 'all',
  savedItems: loadSavedItems(),
  drawerOpen: false,
  speakingMode: null,
  quizAnswers: initialQuiz ? { ...initialQuiz.answers } : {},
  quizStep: initialQuiz ? QUIZ_QUESTIONS.length : 0,
  quizFromStorage: Boolean(initialQuiz)
};

function tr(key, vars = {}) {
  return t(state.lang, key, vars);
}

function getLocalized(obj, fallback = '') {
  if (!obj) return fallback;
  if (typeof obj === 'string') return obj;
  return obj[state.lang] || obj['zh-TW'] || obj.en || fallback;
}

function getDishDetail(dishId) {
  return DISH_DETAILS[dishId] || null;
}

function getDishDisplayName(dish) {
  const detail = getDishDetail(dish.id);
  if (detail && detail.names) {
    return getLocalized(detail.names, dish.name);
  }
  return dish.name;
}

function getDishExplanation(dish) {
  const detail = getDishDetail(dish.id);
  if (detail && detail.explanations) {
    return getLocalized(detail.explanations, dish.summary);
  }
  return dish.summary;
}

function getCategoryLabel(catId) {
  return tr(`cat_${catId}`);
}

const ambientAudio = new KoreanAmbientAudio();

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
const bgmToggleBtn = document.getElementById('bgm-toggle-btn');
const bgmStatusLabel = document.getElementById('bgm-status-label');
const bgmTrackName = document.getElementById('bgm-track-name');
const bgmTrackMood = document.getElementById('bgm-track-mood');
const bgmIconPlay = document.getElementById('bgm-icon-play');
const bgmIconPause = document.getElementById('bgm-icon-pause');
const bgmVolumeSlider = document.getElementById('bgm-volume-slider');
const langSelectEl = document.getElementById('lang-select');
const googleTranslateLink = document.getElementById('google-translate-link');

let toastTimer = null;

function applyStaticTranslations() {
  document.documentElement.lang = getHtmlLang(state.lang);
  document.title = tr('siteTitle');
  if (langSelectEl && langSelectEl.value !== state.lang) {
    langSelectEl.value = state.lang;
  }
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) {
      el.textContent = tr(key);
    }
  });
  if (googleTranslateLink) {
    googleTranslateLink.href = getGoogleTranslateUrl();
  }
  if (bgmStatusLabel) {
    bgmStatusLabel.textContent = ambientAudio.isPlaying ? tr('bgmPause') : tr('bgmPlay');
  }
}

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
    showToast(tr('removedToast', { name: getDishDisplayName(dish) }));
  } else {
    state.savedItems = [
      { id: dishId, rating: 0, note: '', updatedAt: new Date().toISOString() },
      ...state.savedItems
    ];
    showToast(tr('addedToast', { name: getDishDisplayName(dish) }));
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
  if (spice === 0) return tr('spiceBadgeMild');
  if (spice <= 2) return tr('spiceBadgeLight', { n: spice });
  if (spice === 3) return tr('spiceBadgeMed', { n: spice });
  return tr('spiceBadgeHot', { n: spice });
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
      <span>${saved ? escapeHtml(tr('saveDone')) : escapeHtml(tr('saveAdd'))}</span>
    </button>`;
}

function renderDishCard(dish) {
  const displayName = getDishDisplayName(dish);
  const summaryText = getDishExplanation(dish);
  return `
    <article class="dish-card">
      <div class="dish-card-media" data-open-dish="${escapeHtml(dish.id)}">
        ${renderDishImageMarkup(dish)}
      </div>
      <div class="dish-card-body">
        <div class="meta-line">
          <span>${escapeHtml(getCategoryLabel(dish.category))}</span>
          <span aria-hidden="true">·</span>
          <span>${escapeHtml(dish.regionName)}</span>
          <span aria-hidden="true">·</span>
          <span>${escapeHtml(getSpiceLabel(dish.spice))}</span>
        </div>
        <div class="dish-card-title-row">
          <h3 class="dish-card-title">
            <a href="#/dish/${escapeHtml(dish.id)}">${escapeHtml(displayName)}</a>
          </h3>
          <span class="dish-hangul">${escapeHtml(dish.hangul)}</span>
        </div>
        <p class="dish-card-summary">${escapeHtml(summaryText)}</p>
        <div class="dish-card-footer">
          <a href="#/dish/${escapeHtml(dish.id)}" class="card-detail-link">${escapeHtml(tr('readDetails'))}</a>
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
              <p class="editorial-kicker">${escapeHtml(tr('heroKicker'))}</p>
              <h1 class="hero-title">${escapeHtml(tr('heroTitle'))}</h1>
              <p class="hero-lead">${escapeHtml(tr('heroLead', { count: DISHES.length }))}</p>
              <div class="hero-actions">
                <a href="#/dishes" class="btn-primary">${escapeHtml(tr('exploreDishes'))}</a>
                <a href="#/regions" class="btn-secondary">${escapeHtml(tr('exploreRegions'))}</a>
              </div>
            </div>

            <div class="hero-meta-strip">
              <div>
                <span class="meta-stat-label">${escapeHtml(tr('statDishes'))}</span>
                <span class="meta-stat-value">${DISHES.length} ${escapeHtml(tr('statDishesUnit'))}</span>
              </div>
              <div>
                <span class="meta-stat-label">${escapeHtml(tr('statRegions'))}</span>
                <span class="meta-stat-value">${REGIONS.length} ${escapeHtml(tr('statRegionsUnit'))}</span>
              </div>
              <div>
                <span class="meta-stat-label">${escapeHtml(tr('statEssays'))}</span>
                <span class="meta-stat-value">${CULTURAL_ESSAYS.length} ${escapeHtml(tr('statEssaysUnit'))}</span>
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
            <p class="figure-caption">${escapeHtml(tr('heroCaption'))}</p>
          </div>
        </div>
      </section>

      <section class="section-block">
        <div class="container">
          <div class="section-head">
            <div>
              <h2 class="section-title">${escapeHtml(tr('featuredTitle'))}</h2>
              <p class="section-subtitle">${escapeHtml(tr('featuredSubtitle'))}</p>
            </div>
            <a href="#/dishes" class="section-link">${escapeHtml(tr('viewAllDishes', { count: DISHES.length }))}</a>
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
              <h2 class="section-title">${escapeHtml(tr('regionalTitle'))}</h2>
              <p class="section-subtitle">${escapeHtml(tr('regionalSubtitle'))}</p>
            </div>
            <a href="#/dishes" class="section-link">${escapeHtml(tr('filterByCategory'))}</a>
          </div>

          <div class="archive-ledger">
            ${regionalDishes
              .map(
                (dish) => `
              <article class="archive-row">
                <a href="#/dish/${escapeHtml(dish.id)}" class="archive-thumb" aria-label="${escapeHtml(getDishDisplayName(dish))}">
                  ${renderDishImageMarkup(dish)}
                </a>
                <div>
                  <div class="meta-line">
                    <span>${escapeHtml(dish.regionName)}</span>
                    <span aria-hidden="true">·</span>
                    <span>${escapeHtml(getCategoryLabel(dish.category))}</span>
                    <span aria-hidden="true">·</span>
                    <span>${escapeHtml(getSpiceLabel(dish.spice))}</span>
                  </div>
                  <h3 class="archive-title">
                    <a href="#/dish/${escapeHtml(dish.id)}">${escapeHtml(getDishDisplayName(dish))} <span class="dish-hangul">${escapeHtml(dish.hangul)}</span></a>
                  </h3>
                </div>
                <p class="archive-desc">${escapeHtml(getDishExplanation(dish))}</p>
                <div class="archive-actions">
                  <a href="#/dish/${escapeHtml(dish.id)}" class="btn-secondary">${escapeHtml(tr('detailsShort'))}</a>
                  ${renderSaveButton(dish.id)}
                </div>
              </article>`
              )
              .join('')}
          </div>
        </div>
      </section>

      <section class="section-block">
        <div class="container">
          <div class="quiz-invite-banner">
            <div class="quiz-invite-copy">
              <p class="editorial-kicker">${escapeHtml(tr('quizBannerKicker'))}</p>
              <h2 class="quiz-invite-title">${escapeHtml(tr('quizBannerTitle'))}</h2>
              <p class="quiz-invite-desc">${escapeHtml(tr('quizBannerDesc'))}</p>
            </div>
            <a href="#/quiz" class="btn-primary">${escapeHtml(tr('quizBannerCta'))}</a>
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
    const detail = getDishDetail(dish.id);
    const haystack = [
      dish.name,
      dish.hangul,
      dish.romanization,
      dish.categoryLabel,
      dish.regionName,
      dish.summary,
      dish.essay,
      ...dish.ingredients,
      ...dish.pairings,
      detail && detail.names ? Object.values(detail.names).join(' ') : '',
      detail && detail.explanations ? Object.values(detail.explanations).join(' ') : '',
      detail && detail.restaurant ? `${detail.restaurant.name} ${detail.restaurant.localName}` : ''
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
  const queryNote = trimmedQuery ? tr('keywordNote', { query: escapeHtml(trimmedQuery) }) : '';
  return `
    <span>${escapeHtml(tr('matchedPrefix', { count: filteredCount }))}${queryNote}</span>
    ${
      hasActiveDishFilters()
        ? `<button type="button" id="reset-filters-btn" class="btn-ghost">${escapeHtml(tr('resetFilters'))}</button>`
        : ''
    }`;
}

function renderDishesResultsMarkup(filtered) {
  if (filtered.length === 0) {
    return `
      <div class="empty-state">
        <p class="hero-lead" style="margin: 0 auto 1.25rem;">${escapeHtml(tr('emptyDishes'))}</p>
        <button type="button" id="empty-reset-btn" class="btn-secondary">${escapeHtml(tr('showAllDishes'))}</button>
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
          <p class="editorial-kicker">${escapeHtml(tr('dishesKicker'))}</p>
          <h1 class="page-title">${escapeHtml(tr('dishesTitle'))}</h1>
          <p class="page-lead">${escapeHtml(tr('dishesLead'))}</p>
        </div>
      </section>

      <section class="container">
        <div class="filter-toolbar">
          <div class="filter-row">
            <div class="segmented-tabs" role="tablist" aria-label="${escapeHtml(tr('dishesTitle'))}">
              ${CATEGORIES.map(
                (cat) => `
                <button
                  type="button"
                  role="tab"
                  class="tab-btn ${state.selectedCategory === cat.id ? 'is-active' : ''}"
                  aria-selected="${state.selectedCategory === cat.id ? 'true' : 'false'}"
                  data-filter-category="${escapeHtml(cat.id)}"
                >
                  <span>${escapeHtml(getCategoryLabel(cat.id))}</span>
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
                  placeholder="${escapeHtml(tr('searchPlaceholder'))}"
                  value="${escapeHtml(state.searchQuery)}"
                  aria-label="${escapeHtml(tr('searchPlaceholder'))}"
                  autocomplete="off"
                />
                <button
                  type="button"
                  id="clear-search-btn"
                  class="search-clear-btn"
                  aria-label="${escapeHtml(tr('clearSearch'))}"
                  ${hasQuery ? '' : 'hidden'}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>

              <select id="region-filter-select" class="select-control" aria-label="${escapeHtml(tr('allRegions'))}">
                <option value="all" ${state.selectedFilterRegion === 'all' ? 'selected' : ''}>${escapeHtml(tr('allRegions'))}</option>
                ${REGIONS.map(
                  (reg) => `
                  <option value="${escapeHtml(reg.id)}" ${state.selectedFilterRegion === reg.id ? 'selected' : ''}>
                    ${escapeHtml(reg.name)}
                  </option>`
                ).join('')}
              </select>

              <select id="spice-filter-select" class="select-control" aria-label="${escapeHtml(tr('spice_all'))}">
                ${SPICE_LEVELS.map(
                  (lvl) => `
                  <option value="${escapeHtml(lvl.id)}" ${state.selectedSpice === lvl.id ? 'selected' : ''}>
                    ${escapeHtml(tr(`spice_${lvl.id}`))}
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
          <p class="editorial-kicker">${escapeHtml(tr('regionsKicker'))}</p>
          <h1 class="page-title">${escapeHtml(tr('regionsTitle'))}</h1>
          <p class="page-lead">${escapeHtml(tr('regionsLead'))}</p>
        </div>
      </section>

      <section class="container">
        <div class="region-layout">
          <div class="korea-map-panel">
            <p class="editorial-kicker" style="margin-bottom: 0.5rem;">${escapeHtml(tr('interactiveMap'))}</p>
            <div class="map-svg-wrap">
              <svg viewBox="0 0 300 410" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(tr('regionsTitle'))}">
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

            <div class="region-selector-list" role="tablist" aria-label="${escapeHtml(tr('regionsTitle'))}">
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
                <p class="dossier-label">${escapeHtml(tr('climateLabel'))}</p>
                <p class="dossier-value">${escapeHtml(activeRegion.climate)}</p>
              </div>
              <div>
                <p class="dossier-label">${escapeHtml(tr('ingredientsLabel'))}</p>
                <p class="dossier-value">${escapeHtml(activeRegion.signatureIngredients)}</p>
              </div>
              <div style="grid-column: 1 / -1;">
                <p class="dossier-label">${escapeHtml(tr('etiquetteLabel'))}</p>
                <p class="dossier-value">${escapeHtml(activeRegion.etiquette)}</p>
              </div>
            </div>

            <div style="margin-top: 2rem; padding-top: 1.5rem; border-top: 1px solid var(--border-hairline);">
              <p class="dossier-label">${escapeHtml(tr('regionDishesTitle', { count: regionDishes.length }))}</p>
              <div class="region-dishes-list">
                ${regionDishes
                  .map(
                    (dish) => `
                  <a href="#/dish/${escapeHtml(dish.id)}" class="mini-dish-link">
                    <span class="meta-line">${escapeHtml(getCategoryLabel(dish.category))} · ${escapeHtml(getSpiceLabel(dish.spice))}</span>
                    <strong style="font-family: var(--font-serif); font-size: 1.05rem;">${escapeHtml(getDishDisplayName(dish))}</strong>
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
          <p class="editorial-kicker">${escapeHtml(tr('notesKicker'))}</p>
          <h1 class="page-title">${escapeHtml(tr('notesTitle'))}</h1>
          <p class="page-lead">${escapeHtml(tr('notesLead'))}</p>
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
          <h1 class="page-title" style="margin-bottom: 0.75rem;">${escapeHtml(tr('notFoundTitle'))}</h1>
          <p class="page-lead" style="margin: 0 auto 1.5rem;">${escapeHtml(tr('notFoundLead'))}</p>
          <a href="#/dishes" class="btn-primary">${escapeHtml(tr('backToDishes'))}</a>
        </div>
      </div>`;
  }

  const detail = getDishDetail(dish.id);
  const displayName = getDishDisplayName(dish);
  const related = DISHES.filter((d) => d.id !== dish.id && (d.regionId === dish.regionId || d.category === dish.category)).slice(0, 3);
  const track = getTrackForDish(dish.id);
  const mapUrl = detail && detail.restaurant
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(detail.restaurant.mapQuery || detail.restaurant.addressKo)}`
    : '#';

  const langCards = detail && detail.explanations
    ? [
        { code: 'zh-TW', label: '中文 · Traditional Chinese', name: detail.names?.['zh-TW'] || dish.name, text: detail.explanations['zh-TW'] },
        { code: 'en', label: 'EN · English', name: detail.names?.en || dish.romanization, text: detail.explanations.en },
        { code: 'ko', label: 'KO · 한국어', name: detail.names?.ko || dish.hangul, text: detail.explanations.ko }
      ].concat(
        state.lang === 'ja' && detail.explanations.ja
          ? [{ code: 'ja', label: 'JA · 日本語', name: detail.names?.ja || displayName, text: detail.explanations.ja }]
          : []
      )
    : [];

  return `
    <div class="view-fade-in">
      <div class="container">
        <nav class="detail-breadcrumb" aria-label="Breadcrumb">
          <a href="#/">${escapeHtml(tr('navHome'))}</a>
          <span aria-hidden="true"> / </span>
          <a href="#/dishes">${escapeHtml(tr('navDishes'))}</a>
          <span aria-hidden="true"> / </span>
          <span>${escapeHtml(displayName)}</span>
        </nav>

        <section class="detail-hero-grid">
          <div>
            <div class="detail-media-box">
              ${renderDishImageMarkup(dish, true)}
            </div>
            <p class="figure-caption">${escapeHtml(tr('priceRef'))}：${escapeHtml(dish.priceRange)} · ${escapeHtml(tr('originRef'))}：${escapeHtml(dish.regionName)}</p>
          </div>

          <div>
            <div class="meta-line">
              <span>${escapeHtml(getCategoryLabel(dish.category))}</span>
              <span aria-hidden="true">·</span>
              <span>${escapeHtml(dish.regionName)}</span>
              <span aria-hidden="true">·</span>
              <span>${escapeHtml(dish.hangul)}</span>
            </div>
            <h1 class="detail-title">${escapeHtml(displayName)}</h1>
            <p class="detail-romanization">${escapeHtml(dish.romanization)}</p>

            <div id="speech-panel" class="speech-panel" aria-label="Audio & Speech Controls">
              <div class="speech-actions">
                <button
                  type="button"
                  class="speech-btn ${ambientAudio.isPlaying && ambientAudio.currentTrackId === dish.id ? 'is-speaking' : ''}"
                  data-play-dish-music="${escapeHtml(dish.id)}"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                    <path d="M9 18V5l12-2v13"></path>
                    <circle cx="6" cy="18" r="3"></circle>
                    <circle cx="18" cy="16" r="3"></circle>
                  </svg>
                  <span>${ambientAudio.isPlaying && ambientAudio.currentTrackId === dish.id ? escapeHtml(tr('pauseDishMusic')) : escapeHtml(tr('playDishMusic'))}</span>
                </button>

                <button
                  type="button"
                  class="speech-btn ${ambientAudio.isPlaying && ambientAudio.currentTrackId === 'home' ? 'is-speaking' : ''}"
                  data-play-home-music="true"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                    <path d="M3 10.5L12 3l9 7.5"></path>
                    <path d="M5 9.5V20h14V9.5"></path>
                  </svg>
                  <span>${ambientAudio.isPlaying && ambientAudio.currentTrackId === 'home' ? escapeHtml(tr('playingHomeMusic')) : escapeHtml(tr('playHomeMusic'))}</span>
                </button>

                <button
                  type="button"
                  class="speech-btn ${state.speakingMode === 'ko' ? 'is-speaking' : ''}"
                  data-speak-dish="${escapeHtml(dish.id)}"
                  data-speak-mode="ko"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                  </svg>
                  <span>${state.speakingMode === 'ko' ? escapeHtml(tr('listeningKo')) : escapeHtml(tr('listenKo'))}</span>
                </button>

                <button
                  type="button"
                  class="speech-btn ${state.speakingMode === 'en' ? 'is-speaking' : ''}"
                  data-speak-dish="${escapeHtml(dish.id)}"
                  data-speak-mode="en"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
                  </svg>
                  <span>${state.speakingMode === 'en' ? escapeHtml(tr('listeningEn')) : escapeHtml(tr('listenEn'))}</span>
                </button>

                <button
                  type="button"
                  class="speech-btn ${state.speakingMode === 'zh' ? 'is-speaking' : ''}"
                  data-speak-dish="${escapeHtml(dish.id)}"
                  data-speak-mode="zh"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
                    <line x1="12" y1="19" x2="12" y2="23"></line>
                  </svg>
                  <span>${state.speakingMode === 'zh' ? escapeHtml(tr('listeningZh')) : escapeHtml(tr('listenZh'))}</span>
                </button>

                <button
                  type="button"
                  id="stop-speech-btn"
                  class="btn-ghost"
                  ${state.speakingMode ? '' : 'hidden'}
                >
                  ${escapeHtml(tr('stopSpeech'))}
                </button>
              </div>
              <p id="speech-status-text" class="speech-status-text">
                ${
                  state.speakingMode === 'ko'
                    ? escapeHtml(tr('speechKoStatus', { text: dish.hangul }))
                    : state.speakingMode === 'en'
                      ? escapeHtml(tr('speechEnStatus'))
                      : state.speakingMode === 'zh'
                        ? escapeHtml(tr('speechZhStatus'))
                        : `${escapeHtml(tr('trackPrefix'))}：${escapeHtml(track.title)}（${escapeHtml(track.mood)}）`
                }
              </p>
            </div>

            <p class="detail-essay">${escapeHtml(state.lang === 'zh-TW' ? dish.essay : getDishExplanation(dish))}</p>

            <div class="flavor-meters" aria-label="Flavor Profile">
              ${renderMeterRow(tr('meterSpice'), dish.spice)}
              ${renderMeterRow(tr('meterUmami'), dish.umami)}
              ${renderMeterRow(tr('meterRichness'), dish.richness)}
            </div>

            <div class="hero-actions" style="margin-top: 1.5rem;">
              ${renderSaveButton(dish.id)}
              <a href="#/regions" class="btn-secondary">${escapeHtml(tr('exploreRegionLink', { region: dish.regionName }))}</a>
            </div>

            ${
              (() => {
                const savedEntry = getSavedItem(dish.id);
                if (!savedEntry) return '';
                return `
                  <div class="detail-personal-journal">
                    <div class="journal-head">
                      <span class="journal-title">${escapeHtml(tr('journalTitle'))}</span>
                      <span class="journal-saved-hint">${escapeHtml(tr('journalSavedHint'))}</span>
                    </div>
                    ${renderStarRatingControl(dish.id, savedEntry.rating, displayName)}
                    <label class="saved-field-label" for="detail-note-${escapeHtml(dish.id)}">${escapeHtml(tr('noteLabel'))}</label>
                    <textarea
                      id="detail-note-${escapeHtml(dish.id)}"
                      class="saved-note-input"
                      rows="3"
                      placeholder="${escapeHtml(tr('notePlaceholder'))}"
                      data-note-dish="${escapeHtml(dish.id)}"
                    >${escapeHtml(savedEntry.note || '')}</textarea>
                  </div>`;
              })()
            }
          </div>
        </section>

        ${
          langCards.length > 0
            ? `
          <section class="detail-section-block" aria-labelledby="multilang-heading">
            <div class="detail-section-head">
              <p class="editorial-kicker">${escapeHtml(tr('multiLangKicker'))}</p>
              <h2 id="multilang-heading" class="detail-section-title">${escapeHtml(tr('multiLangTitle'))}</h2>
            </div>
            <div class="multilang-grid">
              ${langCards
                .map(
                  (card) => `
                <article class="multilang-card ${card.code === state.lang ? 'is-current-lang' : ''}">
                  <div class="multilang-card-head">
                    <span class="multilang-code">${escapeHtml(card.label)}</span>
                  </div>
                  <h3 class="multilang-name">${escapeHtml(card.name)}</h3>
                  <p class="multilang-text">${escapeHtml(card.text)}</p>
                </article>`
                )
                .join('')}
            </div>
          </section>`
            : ''
        }

        ${
          detail && detail.originStory
            ? `
          <section class="detail-section-block" aria-labelledby="origin-heading">
            <div class="detail-section-head">
              <p class="editorial-kicker">${escapeHtml(tr('originKicker'))}</p>
              <h2 id="origin-heading" class="detail-section-title">${escapeHtml(tr('originTitle'))}</h2>
            </div>
            <div class="origin-story-card">
              <p class="origin-story-text">${escapeHtml(getLocalized(detail.originStory))}</p>
            </div>
          </section>`
            : ''
        }

        ${
          detail && detail.cookingMethod
            ? `
          <section class="detail-section-block" aria-labelledby="cooking-heading">
            <div class="detail-section-head">
              <p class="editorial-kicker">${escapeHtml(tr('cookingKicker'))}</p>
              <h2 id="cooking-heading" class="detail-section-title">${escapeHtml(tr('cookingTitle'))}</h2>
            </div>
            <div class="cooking-meta-strip">
              <div class="cooking-meta-item">
                <span class="cooking-meta-label">${escapeHtml(tr('cookingTime'))}</span>
                <span class="cooking-meta-value">${escapeHtml(getLocalized(detail.cookingMethod.time))}</span>
              </div>
              <div class="cooking-meta-item">
                <span class="cooking-meta-label">${escapeHtml(tr('cookingDifficulty'))}</span>
                <span class="cooking-meta-value">${escapeHtml(getLocalized(detail.cookingMethod.difficulty))}</span>
              </div>
              <div class="cooking-meta-item">
                <span class="cooking-meta-label">${escapeHtml(tr('cookingTechnique'))}</span>
                <span class="cooking-meta-value">${escapeHtml(getLocalized(detail.cookingMethod.technique))}</span>
              </div>
            </div>
            <ol class="cooking-steps-list">
              ${detail.cookingMethod.steps
                .map(
                  (step, idx) => `
                <li class="cooking-step-card">
                  <span class="step-index-num">${String(idx + 1).padStart(2, '0')}</span>
                  <p class="step-text">${escapeHtml(getLocalized(step))}</p>
                </li>`
                )
                .join('')}
            </ol>
          </section>`
            : ''
        }

        <section class="detail-specs-grid">
          <div class="spec-card">
            <h2>${escapeHtml(tr('coreIngredients'))}</h2>
            <ul class="spec-list">
              ${dish.ingredients.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
            </ul>
          </div>

          <div class="spec-card">
            <h2>${escapeHtml(tr('diningEtiquette'))}</h2>
            <ul class="spec-list">
              ${dish.etiquette.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
            </ul>
          </div>

          <div class="spec-card">
            <h2>${escapeHtml(tr('pairingsTitle'))}</h2>
            <ul class="spec-list">
              ${dish.pairings.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
            </ul>
          </div>
        </section>

        ${
          detail && detail.audience
            ? `
          <section class="detail-section-block" aria-labelledby="audience-heading">
            <div class="detail-section-head">
              <p class="editorial-kicker">${escapeHtml(tr('audienceKicker'))}</p>
              <h2 id="audience-heading" class="detail-section-title">${escapeHtml(tr('audienceTitle'))}</h2>
            </div>
            <div class="audience-grid">
              <article class="audience-card">
                <h3>${escapeHtml(tr('suitableTitle'))}</h3>
                <ul class="audience-list">
                  ${detail.audience.suitableFor.map((item) => `<li>${escapeHtml(getLocalized(item))}</li>`).join('')}
                </ul>
              </article>
              <article class="audience-card is-caution">
                <h3>${escapeHtml(tr('challengesTitle'))}</h3>
                <ul class="audience-list">
                  ${detail.audience.challenges.map((item) => `<li>${escapeHtml(getLocalized(item))}</li>`).join('')}
                </ul>
              </article>
            </div>
          </section>`
            : ''
        }

        ${
          detail && detail.restaurant
            ? `
          <section class="detail-section-block" aria-labelledby="restaurant-heading">
            <div class="detail-section-head">
              <p class="editorial-kicker">${escapeHtml(tr('restaurantKicker'))}</p>
              <h2 id="restaurant-heading" class="detail-section-title">${escapeHtml(tr('restaurantTitle'))}</h2>
            </div>
            <article class="restaurant-card">
              <div class="restaurant-header">
                <div>
                  <span class="meta-line">${escapeHtml(detail.restaurant.city)}</span>
                  <h3 class="restaurant-name">${escapeHtml(detail.restaurant.name)}</h3>
                  <span class="restaurant-local">${escapeHtml(detail.restaurant.localName)}</span>
                </div>
                <a href="${escapeHtml(mapUrl)}" target="_blank" rel="noopener noreferrer" class="btn-secondary">
                  ${escapeHtml(tr('openGoogleMaps'))}
                </a>
              </div>
              <div class="restaurant-meta-grid">
                <div>
                  <span class="restaurant-meta-label">${escapeHtml(tr('restAddress'))}</span>
                  <p class="restaurant-meta-value">${escapeHtml(detail.restaurant.address)}</p>
                </div>
                <div>
                  <span class="restaurant-meta-label">${escapeHtml(tr('restAddressKo'))}</span>
                  <p class="restaurant-meta-value restaurant-ko-addr">${escapeHtml(detail.restaurant.addressKo)}</p>
                </div>
                <div>
                  <span class="restaurant-meta-label">${escapeHtml(tr('restHours'))}</span>
                  <p class="restaurant-meta-value">${escapeHtml(detail.restaurant.hours)}</p>
                </div>
                <div>
                  <span class="restaurant-meta-label">${escapeHtml(tr('restTip'))}</span>
                  <p class="restaurant-meta-value">${escapeHtml(detail.restaurant.tip)}</p>
                </div>
              </div>
            </article>
          </section>`
            : ''
        }

        ${
          detail && detail.video
            ? `
          <section class="detail-section-block" aria-labelledby="video-heading">
            <div class="detail-section-head">
              <p class="editorial-kicker">${escapeHtml(tr('videoKicker'))}</p>
              <h2 id="video-heading" class="detail-section-title">${escapeHtml(tr('videoTitle'))}</h2>
            </div>
            <article class="video-card">
              <div class="video-media-wrap" id="video-embed-container">
                <img
                  src="https://i.ytimg.com/vi/${escapeHtml(detail.video.videoId)}/hqdefault.jpg"
                  alt="${escapeHtml(detail.video.title)}"
                  class="video-thumb-img"
                  loading="lazy"
                  referrerpolicy="no-referrer"
                />
                <button
                  type="button"
                  class="video-play-overlay"
                  data-load-youtube="${escapeHtml(detail.video.videoId)}"
                  data-video-title="${escapeHtml(detail.video.title)}"
                >
                  <span class="video-play-circle" aria-hidden="true">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="8 5 20 12 8 19 8 5"></polygon>
                    </svg>
                  </span>
                  <span>${escapeHtml(tr('videoLoadEmbed'))}</span>
                </button>
              </div>
              <div class="video-info">
                <h3 class="video-title">${escapeHtml(detail.video.title)}</h3>
                <p class="video-attribution">
                  <strong>${escapeHtml(tr('videoSourceLabel'))}：</strong>${escapeHtml(detail.video.channel)}（YouTube）<br />
                  <strong>${escapeHtml(tr('videoNoteLabel'))}：</strong>${escapeHtml(detail.video.sourceNote)}
                </p>
                <div class="video-actions">
                  <a
                    href="${escapeHtml(detail.video.url)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn-primary"
                  >
                    ${escapeHtml(tr('videoWatchYoutube'))}
                  </a>
                </div>
                <p class="video-privacy-note">${escapeHtml(tr('videoPrivacyNote'))}</p>
              </div>
            </article>
          </section>`
            : ''
        }

        ${
          related.length > 0
            ? `
          <section class="section-block">
            <div class="section-head">
              <div>
                <h2 class="section-title">${escapeHtml(tr('relatedTitle'))}</h2>
                <p class="section-subtitle">${escapeHtml(tr('relatedSubtitle'))}</p>
              </div>
              <a href="#/dishes" class="section-link">${escapeHtml(tr('browseFullArchive'))}</a>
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
    return `${tr('drawerTotalLabel', { count: total })} · ${tr('unrated')}`;
  }
  const avg = (rated.reduce((sum, item) => sum + item.rating, 0) / rated.length).toFixed(1);
  return `${tr('drawerTotalLabel', { count: total })} · ${tr('drawerRatedSummary', { count: rated.length })} · ${tr('drawerAvgSummary', { avg })}`;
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
      label: ratingValue === 0 ? tr('drawerUnratedBadge') : `${ratingValue} ★`,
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
      <h3 class="analytics-title">${escapeHtml(tr('drawerStatsTitle'))}</h3>
      <span class="analytics-avg">${stats.avg ? escapeHtml(tr('drawerAvgSummary', { avg: stats.avg })) : escapeHtml(tr('drawerNoRating'))}</span>
    </div>

    <div class="analytics-overview">
      <div class="donut-wrap" role="img" aria-label="${stats.ratedPct}%">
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
          <span>${escapeHtml(tr('drawerRatedLabel'))}</span>
          <strong class="kpi-num">${stats.ratedCount} (${stats.ratedPct}%)</strong>
        </div>
        <div class="analytics-kpi-row">
          <span class="kpi-dot kpi-dot-unrated" aria-hidden="true"></span>
          <span>${escapeHtml(tr('drawerUnratedLabel'))}</span>
          <strong class="kpi-num">${stats.unratedCount} (${stats.total > 0 ? 100 - stats.ratedPct : 0}%)</strong>
        </div>
      </div>
    </div>

    <div class="rating-chart-bars" role="group" aria-label="${escapeHtml(tr('drawerStatsTitle'))}">
      ${stats.breakdown
        .map((row) => {
          const isSelected = String(state.drawerRatingFilter) === String(row.rating);
          return `
            <button
              type="button"
              class="chart-bar-row ${isSelected ? 'is-active' : ''}"
              data-drawer-rating-filter="${row.rating}"
              aria-pressed="${isSelected ? 'true' : 'false'}"
            >
              <span class="chart-bar-label">${escapeHtml(row.label)}</span>
              <span class="chart-bar-track" aria-hidden="true">
                <span
                  class="chart-bar-fill ${row.rating === 0 ? 'is-unrated' : ''}"
                  style="width: ${row.pct}%;"
                ></span>
              </span>
              <span class="chart-bar-meta">${row.count} · ${row.pct}%</span>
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
      labelSpan.textContent = saved ? tr('saveDone') : tr('saveAdd');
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
  } else if (clean === '/quiz') {
    state.route = 'quiz';
    state.dishId = null;
  } else {
    state.route = 'home';
    state.dishId = null;
  }
}

function stopSpeechNarration() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  state.speakingMode = null;
  ambientAudio.setDucked(false);
  updateSpeechPanelUI();
}

function updateSpeechPanelUI(dish = null) {
  const activeDish = dish || (state.dishId ? DISHES.find((d) => d.id === state.dishId) : null);
  const statusEl = document.getElementById('speech-status-text');
  const stopBtn = document.getElementById('stop-speech-btn');

  document.querySelectorAll('[data-speak-mode]').forEach((btn) => {
    const mode = btn.getAttribute('data-speak-mode');
    const active = state.speakingMode === mode;
    btn.classList.toggle('is-speaking', active);
    const span = btn.querySelector('span');
    if (span) {
      if (mode === 'ko') {
        span.textContent = active ? tr('listeningKo') : tr('listenKo');
      } else if (mode === 'en') {
        span.textContent = active ? tr('listeningEn') : tr('listenEn');
      } else {
        span.textContent = active ? tr('listeningZh') : tr('listenZh');
      }
    }
  });

  if (stopBtn) {
    stopBtn.hidden = !state.speakingMode;
  }

  if (statusEl) {
    if (state.speakingMode === 'ko' && activeDish) {
      statusEl.textContent = tr('speechKoStatus', { text: activeDish.hangul });
    } else if (state.speakingMode === 'en') {
      statusEl.textContent = tr('speechEnStatus');
    } else if (state.speakingMode === 'zh') {
      statusEl.textContent = tr('speechZhStatus');
    } else if (activeDish) {
      const track = getTrackForDish(activeDish.id);
      statusEl.textContent = `${tr('trackPrefix')}：${track.title}（${track.mood}）`;
    }
  }
}

function syncDetailMusicButtonsUI() {
  const dishBtn = document.querySelector('[data-play-dish-music]');
  if (dishBtn) {
    const dishId = dishBtn.getAttribute('data-play-dish-music');
    const isActive = ambientAudio.isPlaying && ambientAudio.currentTrackId === dishId;
    dishBtn.classList.toggle('is-speaking', isActive);
    const span = dishBtn.querySelector('span');
    if (span) {
      span.textContent = isActive ? tr('pauseDishMusic') : tr('playDishMusic');
    }
  }

  const homeBtn = document.querySelector('[data-play-home-music]');
  if (homeBtn) {
    const isHomeActive = ambientAudio.isPlaying && ambientAudio.currentTrackId === 'home';
    homeBtn.classList.toggle('is-speaking', isHomeActive);
    const span = homeBtn.querySelector('span');
    if (span) {
      span.textContent = isHomeActive ? tr('playingHomeMusic') : tr('playHomeMusic');
    }
  }
}

function pickVoiceForLang(langPrefix) {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;
  return (
    voices.find((v) => v.lang.toLowerCase() === langPrefix.toLowerCase()) ||
    voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix.slice(0, 2).toLowerCase())) ||
    null
  );
}

function speakDish(dishId, mode) {
  if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
    showToast('Web Speech API is not supported in this browser.');
    return;
  }

  const dish = DISHES.find((d) => d.id === dishId);
  if (!dish) return;
  const detail = getDishDetail(dishId);

  if (state.speakingMode === mode) {
    stopSpeechNarration();
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance();
  if (mode === 'ko') {
    utterance.text = detail && detail.explanations?.ko ? `${dish.hangul}. ${detail.explanations.ko}` : dish.hangul;
    utterance.lang = 'ko-KR';
    utterance.rate = 0.9;
    const koVoice = pickVoiceForLang('ko-KR');
    if (koVoice) utterance.voice = koVoice;
  } else if (mode === 'en') {
    utterance.text = detail && detail.explanations?.en
      ? `${detail.names?.en || dish.romanization}. ${detail.explanations.en}`
      : `${dish.romanization}. ${dish.summary}`;
    utterance.lang = 'en-US';
    utterance.rate = 0.96;
    const enVoice = pickVoiceForLang('en-US') || pickVoiceForLang('en');
    if (enVoice) utterance.voice = enVoice;
  } else {
    utterance.text = `${dish.name}。產區為${dish.regionName}。${dish.summary} ${dish.essay}`;
    utterance.lang = 'zh-TW';
    utterance.rate = 0.98;
    const zhVoice = pickVoiceForLang('zh-TW') || pickVoiceForLang('zh-HK') || pickVoiceForLang('zh');
    if (zhVoice) utterance.voice = zhVoice;
  }

  state.speakingMode = mode;
  ambientAudio.setDucked(true);
  updateSpeechPanelUI(dish);

  utterance.onend = () => {
    if (state.speakingMode === mode) {
      state.speakingMode = null;
      ambientAudio.setDucked(false);
      updateSpeechPanelUI(dish);
    }
  };

  utterance.onerror = () => {
    state.speakingMode = null;
    ambientAudio.setDucked(false);
    updateSpeechPanelUI(dish);
  };

  window.speechSynthesis.speak(utterance);
}

function renderQuizView() {
  const total = QUIZ_QUESTIONS.length;
  const isFinished = state.quizStep >= total;

  if (!isFinished) {
    const q = QUIZ_QUESTIONS[state.quizStep];
    const currentAnswer = state.quizAnswers[q.id] || null;
    const progressPct = Math.round(((state.quizStep + 1) / total) * 100);

    return `
      <div class="view-fade-in">
        <section class="page-banner">
          <div class="container">
            <p class="editorial-kicker">${escapeHtml(tr('quizKicker'))}</p>
            <h1 class="page-title">${escapeHtml(tr('quizTitle'))}</h1>
            <p class="page-lead">${escapeHtml(tr('quizLead'))}</p>
          </div>
        </section>

        <section class="container">
          <div class="quiz-shell">
            <div class="quiz-progress-head">
              <span class="quiz-step-counter">${escapeHtml(tr('quizStepLabel', { n: state.quizStep + 1, total }))}</span>
              <span class="quiz-step-pct">${progressPct}%</span>
            </div>
            <div class="quiz-progress-track" aria-hidden="true">
              <div class="quiz-progress-fill" style="width: ${progressPct}%;"></div>
            </div>

            <div class="quiz-card">
              <h2 class="quiz-question-title">${escapeHtml(getLocalized(q.prompt))}</h2>
              <div class="quiz-options-grid" role="group" aria-label="${escapeHtml(getLocalized(q.prompt))}">
                ${q.options
                  .map(
                    (opt, idx) => `
                  <button
                    type="button"
                    class="quiz-option-btn ${currentAnswer === opt.id ? 'is-selected' : ''}"
                    data-quiz-option="${escapeHtml(opt.id)}"
                    data-quiz-qid="${escapeHtml(q.id)}"
                    aria-pressed="${currentAnswer === opt.id ? 'true' : 'false'}"
                  >
                    <span class="quiz-option-index">${String.fromCharCode(65 + idx)}</span>
                    <span class="quiz-option-label">${escapeHtml(getLocalized(opt.label))}</span>
                  </button>`
                  )
                  .join('')}
              </div>

              <div class="quiz-nav-bar">
                <button
                  type="button"
                  id="quiz-prev-btn"
                  class="btn-secondary"
                  ${state.quizStep === 0 ? 'disabled' : ''}
                >
                  ${escapeHtml(tr('quizPrevBtn'))}
                </button>
                <button type="button" id="quiz-restart-btn" class="btn-ghost">
                  ${escapeHtml(tr('quizRestartBtn'))}
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>`;
  }

  const result = computeQuizResults(state.quizAnswers, DISHES);
  const top = result.top3[0];
  const runners = result.top3.slice(1);
  const topName = getDishDisplayName(top.dish);
  const topDesc = getDishExplanation(top.dish);
  const topTrack = getTrackForDish(top.dish.id);

  return `
    <div class="view-fade-in">
      <section class="page-banner">
        <div class="container">
          <p class="editorial-kicker">${escapeHtml(tr('quizResultKicker'))}</p>
          <h1 class="page-title">${escapeHtml(getLocalized(result.persona.title))}</h1>
          <p class="page-lead">${escapeHtml(getLocalized(result.persona.desc))}</p>
        </div>
      </section>

      <section class="container">
        <div class="quiz-shell is-result">
          ${
            state.quizFromStorage
              ? `<p class="quiz-saved-hint">${escapeHtml(tr('quizPreviousHint'))}</p>`
              : ''
          }

          <article class="quiz-top-card">
            <div class="quiz-top-media">
              ${renderDishImageMarkup(top.dish, true)}
            </div>
            <div class="quiz-top-body">
              <div class="meta-line">
                <span>${escapeHtml(tr('quizTopPick'))}</span>
                <span aria-hidden="true">·</span>
                <span class="quiz-match-score">${escapeHtml(tr('quizMatchLabel'))} ${top.matchPct}%</span>
              </div>
              <h2 class="quiz-top-title">${escapeHtml(topName)}</h2>
              <p class="quiz-top-hangul">${escapeHtml(top.dish.hangul)} · ${escapeHtml(top.dish.regionName)}</p>
              <p class="quiz-top-desc">${escapeHtml(topDesc)}</p>
              <p class="quiz-why-note">${escapeHtml(tr('quizWhyMatch'))}</p>
              <p class="quiz-track-note">${escapeHtml(tr('trackPrefix'))}：${escapeHtml(topTrack.title)}</p>
              <div class="quiz-result-actions">
                <a href="#/dish/${escapeHtml(top.dish.id)}" class="btn-primary">${escapeHtml(tr('quizViewGuide'))}</a>
                ${renderSaveButton(top.dish.id)}
                <button
                  type="button"
                  class="btn-secondary"
                  data-play-dish-music="${escapeHtml(top.dish.id)}"
                >
                  <span>${ambientAudio.isPlaying && ambientAudio.currentTrackId === top.dish.id ? escapeHtml(tr('pauseDishMusic')) : escapeHtml(tr('quizPlayMusic'))}</span>
                </button>
              </div>
            </div>
          </article>

          <div class="quiz-runners-section">
            <h3 class="quiz-runners-heading">${escapeHtml(tr('quizRunnerUps'))}</h3>
            <div class="quiz-runners-grid">
              ${runners
                .map(
                  (entry, idx) => `
                <article class="quiz-runner-card">
                  <a href="#/dish/${escapeHtml(entry.dish.id)}" class="quiz-runner-thumb" aria-label="${escapeHtml(getDishDisplayName(entry.dish))}">
                    ${renderDishImageMarkup(entry.dish)}
                  </a>
                  <div class="quiz-runner-body">
                    <div class="meta-line">
                      <span>#${idx + 2}</span>
                      <span aria-hidden="true">·</span>
                      <span>${escapeHtml(tr('quizMatchLabel'))} ${entry.matchPct}%</span>
                      <span aria-hidden="true">·</span>
                      <span>${escapeHtml(getCategoryLabel(entry.dish.category))}</span>
                    </div>
                    <h4 class="quiz-runner-title">
                      <a href="#/dish/${escapeHtml(entry.dish.id)}">${escapeHtml(getDishDisplayName(entry.dish))}</a>
                    </h4>
                    <span class="dish-hangul">${escapeHtml(entry.dish.hangul)}</span>
                    <div class="quiz-runner-actions">
                      <a href="#/dish/${escapeHtml(entry.dish.id)}" class="card-detail-link">${escapeHtml(tr('readDetails'))}</a>
                      ${renderSaveButton(entry.dish.id)}
                    </div>
                  </div>
                </article>`
                )
                .join('')}
            </div>
          </div>

          <div class="quiz-bottom-bar">
            <button type="button" id="quiz-copy-btn" class="btn-secondary">${escapeHtml(tr('quizCopyResult'))}</button>
            <button type="button" id="quiz-restart-btn" class="btn-ghost">${escapeHtml(tr('quizRetakeBtn'))}</button>
          </div>
        </div>
      </section>
    </div>`;
}

function renderCurrentRoute({ autoPlayAudio = false } = {}) {
  stopSpeechNarration();
  parseHashRoute();
  syncNavActiveState();

  let targetTrackId = 'home';
  if (state.route === 'dish' && state.dishId) {
    targetTrackId = state.dishId;
  } else if (state.route === 'quiz' && state.quizStep >= QUIZ_QUESTIONS.length) {
    const res = computeQuizResults(state.quizAnswers, DISHES);
    if (res.top3[0]?.dish?.id) targetTrackId = res.top3[0].dish.id;
  }
  ambientAudio.setTrack(targetTrackId, { autoPlay: autoPlayAudio });

  let html = '';
  if (state.route === 'dishes') {
    html = renderDishesView();
  } else if (state.route === 'regions') {
    html = renderRegionsView();
  } else if (state.route === 'notes') {
    html = renderNotesView();
  } else if (state.route === 'quiz') {
    html = renderQuizView();
  } else if (state.route === 'dish') {
    html = renderDishDetailView(state.dishId);
  } else {
    html = renderHomeView();
  }

  appView.innerHTML = html;
  attachBrokenImageFallbacks();
  wireViewInteractions();
  syncDetailMusicButtonsUI();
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
    ambientAudio.setTrack(id, { autoPlay: true });
    window.location.hash = `#/dish/${encodeURIComponent(id)}`;
    return;
  }

  const dishLink = e.target.closest('a[href^="#/dish/"]');
  if (dishLink) {
    const href = dishLink.getAttribute('href') || '';
    const targetId = decodeURIComponent(href.replace(/^#\/dish\//, ''));
    if (targetId) {
      ambientAudio.setTrack(targetId, { autoPlay: true });
    }
    return;
  }

  const dishMusicBtn = e.target.closest('[data-play-dish-music]');
  if (dishMusicBtn) {
    const targetId = dishMusicBtn.getAttribute('data-play-dish-music');
    if (ambientAudio.isPlaying && ambientAudio.currentTrackId === targetId) {
      ambientAudio.pause({ byUser: true });
    } else {
      ambientAudio.setTrack(targetId, { autoPlay: false });
      ambientAudio.play().catch(() => {
        showToast('您的瀏覽器無法啟動 Web Audio 背景音樂');
      });
    }
    syncDetailMusicButtonsUI();
    return;
  }

  const homeMusicBtn = e.target.closest('[data-play-home-music]');
  if (homeMusicBtn) {
    if (ambientAudio.isPlaying && ambientAudio.currentTrackId === 'home') {
      ambientAudio.pause({ byUser: true });
    } else {
      ambientAudio.setTrack('home', { autoPlay: false });
      ambientAudio.play().catch(() => {
        showToast('您的瀏覽器無法啟動 Web Audio 背景音樂');
      });
    }
    syncDetailMusicButtonsUI();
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
    return;
  }

  const speakBtn = e.target.closest('[data-speak-dish]');
  if (speakBtn) {
    speakDish(
      speakBtn.getAttribute('data-speak-dish'),
      speakBtn.getAttribute('data-speak-mode')
    );
    return;
  }

  const youtubeTrigger = e.target.closest('[data-load-youtube]');
  if (youtubeTrigger) {
    const videoId = youtubeTrigger.getAttribute('data-load-youtube');
    const title = youtubeTrigger.getAttribute('data-video-title') || 'Korean food video';
    const wrap = document.getElementById('video-embed-container');
    if (wrap && videoId) {
      ambientAudio.pause({ byUser: true });
      const iframe = document.createElement('iframe');
      iframe.className = 'video-embed-frame';
      iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
      iframe.title = title;
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      wrap.innerHTML = '';
      wrap.appendChild(iframe);
    }
    return;
  }

  const quizOptBtn = e.target.closest('[data-quiz-option]');
  if (quizOptBtn) {
    const qid = quizOptBtn.getAttribute('data-quiz-qid');
    const optId = quizOptBtn.getAttribute('data-quiz-option');
    if (qid && optId) {
      state.quizAnswers[qid] = optId;
      state.quizFromStorage = false;
      state.quizStep += 1;
      if (state.quizStep >= QUIZ_QUESTIONS.length) {
        saveQuizResult(state.quizAnswers);
        const res = computeQuizResults(state.quizAnswers, DISHES);
        const topId = res.top3[0]?.dish?.id;
        if (topId) {
          ambientAudio.setTrack(topId, { autoPlay: true });
        }
      }
      renderCurrentRoute({ autoPlayAudio: ambientAudio.isPlaying });
    }
    return;
  }

  if (e.target.closest('#quiz-prev-btn')) {
    if (state.quizStep > 0) {
      state.quizStep -= 1;
      renderCurrentRoute({ autoPlayAudio: ambientAudio.isPlaying });
    }
    return;
  }

  if (e.target.closest('#quiz-restart-btn')) {
    state.quizAnswers = {};
    state.quizStep = 0;
    state.quizFromStorage = false;
    clearSavedQuizResult();
    ambientAudio.setTrack('home', { autoPlay: ambientAudio.isPlaying });
    renderCurrentRoute({ autoPlayAudio: ambientAudio.isPlaying });
    return;
  }

  if (e.target.closest('#quiz-copy-btn')) {
    const res = computeQuizResults(state.quizAnswers, DISHES);
    const lines = res.top3.map(
      (entry, i) => `${i + 1}. ${getDishDisplayName(entry.dish)} (${entry.dish.hangul}) — ${entry.matchPct}%`
    );
    const text = `【${tr('quizTitle')} — ${tr('brand')}】\n${getLocalized(resultPersonaTitle(res))}\n${getLocalized(res.persona.desc)}\n\n${lines.join('\n')}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(tr('quizCopiedToast')),
        () => showToast(tr('copyFailToast'))
      );
    } else {
      showToast(tr('copyFailToast'));
    }
    return;
  }

  if (e.target.closest('#stop-speech-btn')) {
    stopSpeechNarration();
  }
});

function resultPersonaTitle(res) {
  return res && res.persona ? res.persona.title : '';
}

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

function syncBgmControlsUI(isPlaying, track = ambientAudio.currentTrack) {
  if (!bgmToggleBtn) return;
  bgmToggleBtn.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
  bgmToggleBtn.classList.toggle('is-playing', isPlaying);
  if (bgmStatusLabel) {
    bgmStatusLabel.textContent = isPlaying ? tr('bgmPause') : tr('bgmPlay');
  }
  if (bgmTrackName && track) {
    bgmTrackName.textContent = track.title;
  }
  if (bgmTrackMood && track) {
    bgmTrackMood.textContent = track.mood;
  }
  if (bgmIconPlay && bgmIconPause) {
    bgmIconPlay.hidden = isPlaying;
    bgmIconPause.hidden = !isPlaying;
  }
  syncDetailMusicButtonsUI();
}

ambientAudio.onStateChange = syncBgmControlsUI;

if (bgmVolumeSlider) {
  bgmVolumeSlider.value = String(ambientAudio.volume);
  bgmVolumeSlider.addEventListener('input', (e) => {
    ambientAudio.setVolume(e.target.value);
  });
}

if (bgmToggleBtn) {
  bgmToggleBtn.addEventListener('click', async () => {
    try {
      await ambientAudio.toggle();
    } catch {
      showToast('您的瀏覽器無法啟動 Web Audio 背景音樂');
    }
  });
}

// Start home music gracefully when the user explicitly clicks a home/nav link
document.querySelectorAll('.site-header a, .site-footer a').forEach((link) => {
  link.addEventListener('click', () => {
    const href = link.getAttribute('href') || '';
    if (href.startsWith('#/dish/')) {
      const targetId = decodeURIComponent(href.replace(/^#\/dish\//, ''));
      ambientAudio.setTrack(targetId, { autoPlay: true });
    } else if (href === '#/' || href === '#/dishes' || href === '#/regions' || href === '#/notes' || href === '#/quiz') {
      ambientAudio.setTrack('home', { autoPlay: true });
    }
  });
});

// Start drawer dish music immediately when clicked from saved list
drawerBody.addEventListener('click', (e) => {
  const dishAnchor = e.target.closest('a[href^="#/dish/"]');
  if (dishAnchor) {
    const href = dishAnchor.getAttribute('href') || '';
    const targetId = decodeURIComponent(href.replace(/^#\/dish\//, ''));
    if (targetId) {
      ambientAudio.setTrack(targetId, { autoPlay: true });
    }
  }
});

window.addEventListener('hashchange', () => {
  renderCurrentRoute({ autoPlayAudio: ambientAudio.isPlaying });
});

if (langSelectEl) {
  langSelectEl.addEventListener('change', (e) => {
    const nextLang = e.target.value;
    state.lang = nextLang;
    saveLang(nextLang);
    applyStaticTranslations();
    renderCurrentRoute({ autoPlayAudio: false });
    if (state.drawerOpen) {
      renderDrawerContent();
    }
  });
}

// Initial boot
applyStaticTranslations();
syncBgmControlsUI(false, ambientAudio.currentTrack);
updateSavedCountUI();
renderCurrentRoute({ autoPlayAudio: false });
