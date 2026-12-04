/**
 * JELAJAH NUSANTARA — Interactive Parallax & Editorial Experience Engine
 * - 60fps Lerp Scroll Parallax (Multi-plane Hero, Staggered Cards, Giant JELAJAH)
 * - Real-Time Search, Category Filtering & Pagination (Pages 1 & 2)
 * - Destination Detail Modal, Wishlist / Saved Itinerary & Trip Planner
 */

'use strict';

/* ==========================================================================
   1. CURATED DESTINATION DATASET (Pages 1 & 2)
   ========================================================================== */
const DESTINATIONS = [
  {
    id: 'bali',
    name: 'Bali',
    region: 'Bali',
    category: 'Pantai & budaya',
    shortDesc: 'Pura di tepi danau, sawah berundak, dan pantai untuk menikmati senja.',
    fullDesc:
      'Dari ketenangan Pura Ulun Danu Beratan di dataran tinggi Bedugul hingga terasering hijau Ubud dan tebing kapur Uluwatu, Bali memadukan spiritualitas Hindu-Bali yang hidup dengan lanskap pesisir yang memukau.',
    season: 'April – Oktober',
    duration: '4 – 6 Hari',
    highlight: 'Pura Ulun Danu, Ubud, Uluwatu',
    image: 'assets/img/bali.png',
    page: 1
  },
  {
    id: 'raja-ampat',
    name: 'Raja Ampat',
    region: 'Papua Barat Daya',
    category: 'Pantai & laut',
    shortDesc: 'Gugusan pulau karst dan laut jernih yang menyimpan kehidupan bawah air.',
    fullDesc:
      'Gugusan pulau karst Wayag dan Piaynemo menjulang di atas laguna biru kehijauan. Raja Ampat merupakan pusat keanekaragaman hayati terumbu karang terkaya di dunia bagi penyelam maupun penikmat panorama bahari.',
    season: 'Oktober – April',
    duration: '5 – 7 Hari',
    highlight: 'Piaynemo, Wayag, Misool',
    image: 'assets/img/raja-ampat.png',
    page: 1
  },
  {
    id: 'bromo',
    name: 'Bromo',
    region: 'Jawa Timur',
    category: 'Pegunungan',
    shortDesc: 'Sambut pagi di antara kabut, lautan pasir, dan siluet gunung berapi.',
    fullDesc:
      'Menyaksikan semburat fajar keemasan dari puncak Penanjakan dengan latar kaldera Tengger, Gunung Batok, dan kepulan asap Semeru di kejauhan adalah pengalaman ikonik pegunungan Jawa Timur.',
    season: 'Mei – September',
    duration: '2 – 3 Hari',
    highlight: 'Sunrise Penanjakan, Lautan Pasir',
    image: 'assets/img/bromo.png',
    page: 1
  },
  {
    id: 'labuan-bajo',
    name: 'Labuan Bajo',
    region: 'Nusa Tenggara Timur',
    category: 'Pantai & laut',
    shortDesc: 'Susuri pulau-pulau, teluk yang tenang, dan bentang alam Taman Nasional Komodo.',
    fullDesc:
      'Berlayar menggunakan kapal Pinisi tradisional melintasi Pulau Padar, Pantai Merah Muda, dan habitat purba komodo di Pulau Rinca sambil menikmati senja keemasan di perairan Flores.',
    season: 'April – November',
    duration: '3 – 5 Hari',
    highlight: 'Pulau Padar, Pink Beach, Komodo',
    image: 'assets/img/labuan-bajo.png',
    page: 1
  },
  {
    id: 'borobudur',
    name: 'Borobudur',
    region: 'Jawa Tengah',
    category: 'Budaya & sejarah',
    shortDesc: 'Kenali cerita di balik relief batu dan stupa di tengah lanskap hijau.',
    fullDesc:
      'Mahakarya arsitektur Buddha abad ke-8 yang dikelilingi lembah Kedu dan jajaran pegunungan Menoreh. Ribuan panel relief batu mengisahkan filosofi kehidupan dan peradaban masa lampau Nusantara.',
    season: 'Mei – Oktober',
    duration: '2 – 3 Hari',
    highlight: 'Candi Borobudur, Bukit Menoreh',
    image: 'assets/img/borobudur.png',
    page: 1
  },
  {
    id: 'danau-toba',
    name: 'Danau Toba',
    region: 'Sumatera Utara',
    category: 'Danau',
    shortDesc: 'Perbukitan hijau, danau vulkanik, dan hangatnya budaya Batak.',
    fullDesc:
      'Danau kaldera vulkanik terbesar di dunia dengan Pulau Samosir di tengahnya. Nikmati udara sejuk perbukitan, musik gondang tradisional, dan arsitektur rumah adat Bolon yang sarat makna.',
    season: 'Mei – September',
    duration: '3 – 4 Hari',
    highlight: 'Pulau Samosir, Bukit Holbung',
    image: 'assets/img/danau-toba.png',
    page: 1
  },
  /* Page 2 Curated Destinations */
  {
    id: 'kawah-ijen',
    name: 'Kawah Ijen',
    region: 'Jawa Timur',
    category: 'Pegunungan',
    shortDesc: 'Danau kawah asam berwarna toska dan fenomena api biru di ujung timur Jawa.',
    fullDesc:
      'Mendaki di bawah taburan bintang menuju bibir kaldera Ijen untuk menyaksikan fenomena langka blue fire dan danau kawah pirus yang dikelilingi dinding tebing vulkanik.',
    season: 'April – Oktober',
    duration: '2 – 3 Hari',
    highlight: 'Blue Fire, Danau Kawah Toska',
    image: 'https://images.unsplash.com/photo-1505993597083-3bd19fb75e57?auto=format&fit=crop&w=1000&q=85',
    page: 2
  },
  {
    id: 'tana-toraja',
    name: 'Tana Toraja',
    region: 'Sulawesi Selatan',
    category: 'Budaya & sejarah',
    shortDesc: 'Rumah adat Tongkonan, tebing batu purba, dan tradisi leluhur di dataran tinggi.',
    fullDesc:
      'Tersembunyi di pegunungan Sulawesi Selatan, Tana Toraja menjaga warisan budaya megalitikum, pemakaman tebing Londa, dan barisan atap melengkung Tongkonan di tengah sawah berkabut.',
    season: 'Juni – September',
    duration: '3 – 5 Hari',
    highlight: 'Kete Kesu, Londa, Batutumonga',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=85',
    page: 2
  },
  {
    id: 'belitung',
    name: 'Belitung',
    region: 'Bangka Belitung',
    category: 'Pantai & laut',
    shortDesc: 'Batu granit raksasa di tepi pantai pasir putih dan air laut sebening kaca.',
    fullDesc:
      'Jelajahi gugusan pulau kecil seperti Pulau Lengkuas dengan mercusuar bersejarahnya serta formasi batu granit raksasa yang membingkai Pantai Tanjung Tinggi.',
    season: 'Maret – Oktober',
    duration: '3 – 4 Hari',
    highlight: 'Tanjung Tinggi, Pulau Lengkuas',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=85',
    page: 2
  },
  {
    id: 'danau-kelimutu',
    name: 'Danau Kelimutu',
    region: 'Nusa Tenggara Timur',
    category: 'Danau',
    shortDesc: 'Tiga danau kawah vulkanik dengan warna air yang berubah secara alami.',
    fullDesc:
      'Berada di puncak Gunung Kelimutu, Flores, ketiga danau kawah ini memancarkan gradasi warna biru, hijau, hingga kecokelatan yang diselimuti kabut pagi pegunungan.',
    season: 'Mei – Oktober',
    duration: '2 – 3 Hari',
    highlight: 'Tiga Kawah Kelimutu, Desa Moni',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85',
    page: 2
  },
  {
    id: 'wakatobi',
    name: 'Wakatobi',
    region: 'Sulawesi Tenggara',
    category: 'Pantai & laut',
    shortDesc: 'Taman nasional laut dengan terumbu karang pristine dan budaya maritim Bajo.',
    fullDesc:
      'Singkatan dari Wangi-Wangi, Kaledupa, Tomia, dan Binongko, kepulauan ini menawarkan dinding karang vertikal yang menakjubkan serta kearifan suku laut Bajo.',
    season: 'April – November',
    duration: '4 – 6 Hari',
    highlight: 'Pulau Tomia, Hoga, Kampung Bajo',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=85',
    page: 2
  },
  {
    id: 'gunung-rinjani',
    name: 'Gunung Rinjani',
    region: 'Nusa Tenggara Barat',
    category: 'Pegunungan',
    shortDesc: 'Puncak vulkanik megah di Pulau Lombok dengan Danau Segara Anak di kalderanya.',
    fullDesc:
      'Jalur pendakian Sembalun dan Senaru membawa penjelajah melewati padang sabana luas menuju bibir kawah dengan panorama Danau Segara Anak yang memukau.',
    season: 'April – November',
    duration: '3 – 4 Hari',
    highlight: 'Plawangan Sembalun, Segara Anak',
    image: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1000&q=85',
    page: 2
  }
];

/* ==========================================================================
   2. APPLICATION STATE
   ========================================================================== */
const state = {
  category: 'all',
  searchQuery: '',
  currentPage: 1,
  itemsPerPage: 6,
  savedIds: JSON.parse(localStorage.getItem('jn_saved_destinations') || '[]'),
  activeModalId: null
};

/* ==========================================================================
   3. 60FPS LERP PARALLAX ENGINE
   ========================================================================== */
class ParallaxController {
  constructor() {
    this.elements = Array.from(document.querySelectorAll('[data-parallax-speed]'));
    this.progressBar = document.getElementById('scrollProgressBar');
    this.header = document.getElementById('siteHeader');
    this.currentScroll = window.scrollY;
    this.targetScroll = window.scrollY;
    this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.isMobile = window.innerWidth <= 980;

    this.init();
  }

  init() {
    window.addEventListener(
      'scroll',
      () => {
        this.targetScroll = window.scrollY;
        this.updateHeaderAndProgress();
      },
      { passive: true }
    );

    window.addEventListener(
      'resize',
      () => {
        this.isMobile = window.innerWidth <= 980;
      },
      { passive: true }
    );

    this.updateHeaderAndProgress();

    if (!this.prefersReducedMotion) {
      this.animate();
    }
  }

  updateHeaderAndProgress() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;

    if (this.progressBar) {
      this.progressBar.style.width = `${progress}%`;
    }

    if (this.header) {
      this.header.classList.toggle('scrolled', window.scrollY > 24);
    }
  }

  animate() {
    // Smooth linear interpolation (lerp) for silky inertia
    this.currentScroll += (this.targetScroll - this.currentScroll) * 0.1;

    const viewportCenter = window.innerHeight / 2;

    for (let i = 0; i < this.elements.length; i++) {
      const el = this.elements[i];

      // Disable vertical card stagger offsets on stacked mobile layout
      if (this.isMobile && el.classList.contains('staggered-card')) {
        el.style.transform = '';
        continue;
      }

      const rect = el.getBoundingClientRect();
      // Only compute elements near or inside the viewport
      if (rect.bottom < -350 || rect.top > window.innerHeight + 350) {
        continue;
      }

      const speedY = parseFloat(el.dataset.parallaxSpeed || '0');
      const speedX = parseFloat(el.dataset.parallaxX || '0');
      const scaleFactor = parseFloat(el.dataset.parallaxScale || '0');

      const elementCenter = rect.top + rect.height / 2;
      const distanceFromCenter = elementCenter - viewportCenter;

      const translateY = distanceFromCenter * speedY * -0.45;
      const translateX = distanceFromCenter * speedX * -0.35;

      let transformValue = `translate3d(${translateX.toFixed(2)}px, ${translateY.toFixed(2)}px, 0)`;

      if (scaleFactor > 0) {
        const scrollRatio = Math.min(1, Math.max(0, this.currentScroll / (window.innerHeight * 1.1)));
        const scale = 1 + scrollRatio * scaleFactor;
        transformValue += ` scale(${scale.toFixed(4)})`;
      }

      el.style.transform = transformValue;
    }

    requestAnimationFrame(() => this.animate());
  }
}

/* ==========================================================================
   4. SCROLL REVEAL & NAVIGATION SCROLL-SPY
   ========================================================================== */
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal-up');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
}

function initNavigationScrollSpy() {
  const sections = document.querySelectorAll('[data-section]');
  const navLinks = document.querySelectorAll('[data-nav]');
  const mobileDrawer = document.getElementById('mobileNavDrawer');
  const mobileToggle = document.getElementById('mobileMenuToggle');

  const setActiveNav = (sectionId) => {
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.nav === sectionId);
    });
  };

  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveNav(entry.target.dataset.section);
        }
      });
    },
    { rootMargin: '-35% 0px -50% 0px' }
  );

  sections.forEach((sec) => spyObserver.observe(sec));

  // Mobile Menu Drawer Toggle
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileDrawer.querySelectorAll('a, button').forEach((item) => {
      item.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

/* ==========================================================================
   5. CATALOG RENDERING, FILTERING, SEARCH & PAGINATION
   ========================================================================== */
function getFilteredDestinations() {
  const query = state.searchQuery.trim().toLowerCase();

  return DESTINATIONS.filter((dest) => {
    const matchesCategory = state.category === 'all' || dest.category === state.category;
    const matchesQuery =
      !query ||
      dest.name.toLowerCase().includes(query) ||
      dest.region.toLowerCase().includes(query) ||
      dest.category.toLowerCase().includes(query) ||
      dest.shortDesc.toLowerCase().includes(query);

    return matchesCategory && matchesQuery;
  });
}

function renderCatalog() {
  const grid = document.getElementById('catalogCardsGrid');
  const emptyState = document.getElementById('catalogEmptyState');
  const paginationWrap = document.getElementById('paginationControls');
  const metaText = document.getElementById('catalogMetaText');

  if (!grid) return;

  const filtered = getFilteredDestinations();
  const totalPages = Math.max(1, Math.ceil(filtered.length / state.itemsPerPage));

  if (state.currentPage > totalPages) {
    state.currentPage = 1;
  }

  // Update metadata label
  if (state.searchQuery || state.category !== 'all') {
    metaText.textContent = `Menampilkan ${filtered.length} destinasi pilihan`;
  } else {
    metaText.textContent = 'Pilihan dari barat hingga timur';
  }

  if (filtered.length === 0) {
    grid.innerHTML = '';
    grid.hidden = true;
    emptyState.hidden = false;
    paginationWrap.hidden = true;
    return;
  }

  grid.hidden = false;
  emptyState.hidden = true;

  const startIdx = (state.currentPage - 1) * state.itemsPerPage;
  const pageItems = filtered.slice(startIdx, startIdx + state.itemsPerPage);

  grid.innerHTML = pageItems
    .map((dest) => {
      const isSaved = state.savedIds.includes(dest.id);
      return `
        <article class="dest-card" data-id="${dest.id}">
          <div class="dest-card-media">
            <span class="dest-tag">${dest.category}</span>
            <button
              type="button"
              class="dest-card-bookmark ${isSaved ? 'saved' : ''}"
              data-bookmark-id="${dest.id}"
              aria-label="${isSaved ? 'Hapus dari tersimpan' : 'Simpan destinasi'} ${dest.name}"
              title="${isSaved ? 'Tersimpan di Rencana' : 'Simpan ke Rencana'}"
            >
              <svg viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
              </svg>
            </button>
            <img
              src="${dest.image}"
              alt="${dest.name}, ${dest.region}"
              loading="lazy"
              onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22800%22 height=%22500%22><rect width=%22100%25%22 height=%22100%25%22 fill=%22%231A3C30%22/><text x=%2250%25%22 y=%2250%25%22 fill=%22%23F8F5EE%22 font-family=%22Georgia%22 font-size=%2228%22 text-anchor=%22middle%22>${dest.name}</text></svg>'"
            />
          </div>
          <div class="dest-card-body">
            <h4 class="dest-card-title">${dest.name}</h4>
            <p class="dest-card-region">${dest.region}</p>
            <p class="dest-card-desc">${dest.shortDesc}</p>
            <button type="button" class="dest-card-action" data-detail-id="${dest.id}">
              <span>Lihat Detail</span>
              <svg viewBox="0 0 22 14" fill="none">
                <path d="M1 7H20M20 7L14.5 1.5M20 7L14.5 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
          </div>
        </article>
      `;
    })
    .join('');

  // Render Pagination Buttons
  if (totalPages <= 1) {
    paginationWrap.hidden = true;
  } else {
    paginationWrap.hidden = false;
    paginationWrap.innerHTML = Array.from({ length: totalPages }, (_, idx) => {
      const pageNum = idx + 1;
      const isActive = pageNum === state.currentPage;
      return `
        <button
          type="button"
          class="page-btn ${isActive ? 'active' : ''}"
          data-page="${pageNum}"
          ${isActive ? 'aria-current="page"' : ''}
        >
          ${pageNum}
        </button>
      `;
    }).join('');
  }
}

/* ==========================================================================
   6. SEARCH & FILTER EVENT WIRING
   ========================================================================== */
function initSearchAndFilters() {
  const quickForm = document.getElementById('quickSearchForm');
  const quickInput = document.getElementById('quickSearchInput');
  const catalogForm = document.getElementById('catalogSearchForm');
  const catalogInput = document.getElementById('catalogSearchInput');
  const clearBtn = document.getElementById('clearCatalogSearch');
  const resetFilterBtn = document.getElementById('resetFilterBtn');
  const filterPills = document.querySelectorAll('.filter-pill');
  const paginationWrap = document.getElementById('paginationControls');

  const syncSearchInputs = (val) => {
    state.searchQuery = val;
    state.currentPage = 1;
    if (quickInput && quickInput.value !== val) quickInput.value = val;
    if (catalogInput && catalogInput.value !== val) catalogInput.value = val;
    if (quickForm) quickForm.classList.toggle('has-value', val.trim().length > 0);
    if (clearBtn) clearBtn.hidden = val.trim().length === 0;
    renderCatalog();
  };

  if (quickInput) {
    quickInput.addEventListener('input', (e) => {
      syncSearchInputs(e.target.value);
    });
  }

  if (quickForm) {
    quickForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const query = quickInput.value.trim();
      window.location.href = query
        ? `destinasi.html?search=${encodeURIComponent(query)}`
        : 'destinasi.html';
    });
  }

  if (catalogInput) {
    catalogInput.addEventListener('input', (e) => {
      syncSearchInputs(e.target.value);
    });
  }

  if (catalogForm) {
    catalogForm.addEventListener('submit', (e) => {
      e.preventDefault();
      syncSearchInputs(catalogInput.value);
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      syncSearchInputs('');
      catalogInput?.focus();
    });
  }

  if (resetFilterBtn) {
    resetFilterBtn.addEventListener('click', () => {
      state.category = 'all';
      filterPills.forEach((p) => p.classList.toggle('active', p.dataset.category === 'all'));
      syncSearchInputs('');
    });
  }

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      state.category = pill.dataset.category;
      state.currentPage = 1;
      filterPills.forEach((p) => p.classList.toggle('active', p === pill));
      renderCatalog();
    });
  });

  if (paginationWrap) {
    paginationWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('.page-btn');
      if (!btn) return;
      state.currentPage = Number(btn.dataset.page);
      renderCatalog();
      document.getElementById('destinasi')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  const initialSearch = new URLSearchParams(window.location.search).get('search');
  if (initialSearch) {
    syncSearchInputs(initialSearch);
  }
}

/* ==========================================================================
   7. SAVED ITINERARY, DETAIL MODAL & TRIP PLANNER
   ========================================================================== */
function showToast(message) {
  const toast = document.getElementById('toastNotification');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}

function updateSavedUI() {
  localStorage.setItem('jn_saved_destinations', JSON.stringify(state.savedIds));

  const badge = document.getElementById('savedCountBadge');
  if (badge) {
    badge.textContent = String(state.savedIds.length);
  }

  // Sync modal save button if open
  if (state.activeModalId) {
    const isSaved = state.savedIds.includes(state.activeModalId);
    const modalSaveBtn = document.getElementById('modalSaveToggle');
    const modalSaveText = document.getElementById('modalSaveText');
    if (modalSaveBtn && modalSaveText) {
      modalSaveBtn.classList.toggle('saved', isSaved);
      modalSaveText.textContent = isSaved ? 'Tersimpan' : 'Simpan Rute';
    }
  }

  // Sync planner saved chips
  const chipsContainer = document.getElementById('savedChipsContainer');
  const chipsList = document.getElementById('savedChipsList');
  if (chipsContainer && chipsList) {
    if (state.savedIds.length === 0) {
      chipsContainer.hidden = true;
    } else {
      chipsContainer.hidden = false;
      chipsList.innerHTML = state.savedIds
        .map((id) => {
          const item = DESTINATIONS.find((d) => d.id === id);
          return item ? `<span class="saved-chip">${item.name} (${item.region})</span>` : '';
        })
        .join('');
    }
  }

  renderCatalog();
}

function toggleSaveDestination(id) {
  const dest = DESTINATIONS.find((d) => d.id === id);
  if (!dest) return;

  const idx = state.savedIds.indexOf(id);
  if (idx === -1) {
    state.savedIds.push(id);
    showToast(`${dest.name} ditambahkan ke rencana perjalanan`);
  } else {
    state.savedIds.splice(idx, 1);
    showToast(`${dest.name} dihapus dari rencana perjalanan`);
  }
  updateSavedUI();
}

function openDetailModal(id) {
  const dest = DESTINATIONS.find((d) => d.id === id);
  const modal = document.getElementById('detailModal');
  if (!dest || !modal) return;

  state.activeModalId = id;

  document.getElementById('modalDestImage').src = dest.image;
  document.getElementById('modalDestImage').alt = `${dest.name}, ${dest.region}`;
  document.getElementById('modalDestCategory').textContent = dest.category;
  document.getElementById('modalDestTitle').textContent = dest.name;
  document.getElementById('modalDestRegion').textContent = dest.region;
  document.getElementById('modalDestFullDesc').textContent = dest.fullDesc;
  document.getElementById('modalDestSeason').textContent = dest.season;
  document.getElementById('modalDestDuration').textContent = dest.duration;
  document.getElementById('modalDestHighlight').textContent = dest.highlight;

  updateSavedUI();
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeDetailModal() {
  const modal = document.getElementById('detailModal');
  if (modal) modal.hidden = true;
  state.activeModalId = null;
  document.body.style.overflow = '';
}

function openPlannerModal(preselectedId = '') {
  const modal = document.getElementById('plannerModal');
  const select = document.getElementById('plannerDestination');
  const successBanner = document.getElementById('plannerSuccessBanner');

  if (!modal || !select) return;

  // Populate select options
  select.innerHTML =
    `<option value="">Pilih destinasi tujuan...</option>` +
    DESTINATIONS.map(
      (d) => `<option value="${d.id}" ${d.id === preselectedId ? 'selected' : ''}>${d.name} — ${d.region}</option>`
    ).join('');

  if (successBanner) successBanner.hidden = true;
  updateSavedUI();
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closePlannerModal() {
  const modal = document.getElementById('plannerModal');
  if (modal) modal.hidden = true;
  document.body.style.overflow = '';
}

function initModalsAndActions() {
  // Global event delegation for "Lihat Detail" & bookmark buttons
  document.addEventListener('click', (e) => {
    const detailBtn = e.target.closest('[data-detail-id]');
    if (detailBtn) {
      openDetailModal(detailBtn.dataset.detailId);
      return;
    }

    const bookmarkBtn = e.target.closest('[data-bookmark-id]');
    if (bookmarkBtn) {
      e.stopPropagation();
      toggleSaveDestination(bookmarkBtn.dataset.bookmarkId);
      return;
    }

    const plannerTrigger = e.target.closest('[data-open-planner]');
    if (plannerTrigger) {
      openPlannerModal();
    }
  });

  // Detail modal buttons
  document.getElementById('closeDetailModal')?.addEventListener('click', closeDetailModal);
  document.getElementById('modalSaveToggle')?.addEventListener('click', () => {
    if (state.activeModalId) toggleSaveDestination(state.activeModalId);
  });
  document.getElementById('planThisDestBtn')?.addEventListener('click', () => {
    const chosenId = state.activeModalId;
    closeDetailModal();
    openPlannerModal(chosenId || '');
  });

  // Planner modal buttons & form submit
  document.getElementById('closePlannerModal')?.addEventListener('click', closePlannerModal);
  document.getElementById('openSavedBtn')?.addEventListener('click', () => {
    openPlannerModal(state.savedIds[0] || '');
  });

  document.getElementById('tripPlannerForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const banner = document.getElementById('plannerSuccessBanner');
    if (banner) banner.hidden = false;
    showToast('Permintaan rencana perjalanan terkirim!');
  });

  // Close modals on backdrop click or Escape key
  [document.getElementById('detailModal'), document.getElementById('plannerModal')].forEach((backdrop) => {
    backdrop?.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        closeDetailModal();
        closePlannerModal();
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDetailModal();
      closePlannerModal();
    }
  });
}

/* ==========================================================================
   8. SUBTLE 3D CARD TILT & MAGNETIC BUTTON INTERACTIONS
   ========================================================================== */
function initMicroInteractions() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  document.querySelectorAll('.magnetic-btn').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const offsetX = (e.clientX - rect.left - rect.width / 2) * 0.16;
      const offsetY = (e.clientY - rect.top - rect.height / 2) * 0.16;
      btn.style.transform = `translate(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ==========================================================================
   9. INITIALIZE APPLICATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  new ParallaxController();
  initScrollReveal();
  initNavigationScrollSpy();
  initSearchAndFilters();
  initModalsAndActions();
  initMicroInteractions();
  updateSavedUI();
});
