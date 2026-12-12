/* =========================================================
   FUNFRAME STUDIO – Main Application Controller
   Routing, Home & Explorer Galleries, Search/Filters,
   Theme & Language, Result HD Export (PNG/JPG) & Share.
   ========================================================= */
(function (global) {
  const FF = (global.FunFrame = global.FunFrame || {});

  const state = {
    currentView: 'home',
    selectedFrameId: 'korean-photobooth-classic',
    shotCount: 4,
    layoutMode: 'strip', // 'strip' | 'grid'
    captureMode: 'photo', // 'photo' | 'flipbook'
    photos: [null, null, null, null],
    motionClips: [null, null, null, null],
    transforms: [
      { scale: 1, x: 0, y: 0 },
      { scale: 1, x: 0, y: 0 },
      { scale: 1, x: 0, y: 0 },
      { scale: 1, x: 0, y: 0 }
    ],
    adjustments: { filter: 'original', brightness: 100, contrast: 100, saturation: 100 },
    stickers: [],
    texts: [],
    footerCaption: '',
    showDate: true,
    bgOverride: null,

    // Explorer Filters
    explorerCategory: 'all',
    explorerQuick: 'all',
    explorerSearch: '',
    explorerPreviewLayout: '4' // '1','2','3','4','grid'
  };

  function toast(msg) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => el.remove(), 2900);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const icon = document.getElementById('theme-icon');
    if (icon) icon.textContent = theme === 'dark' ? '☀️' : '🌙';
    FF.storage.setTheme(theme);
  }

  function navigate(viewName) {
    state.currentView = viewName;
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add('active');

    document.querySelectorAll('.nav-link').forEach((btn) => {
      const isMusic = btn.id === 'music-toggle-btn';
      if (!isMusic) {
        btn.classList.toggle('active', btn.dataset.nav === viewName);
      }
    });

    const mobileDrawer = document.getElementById('mobile-drawer');
    if (mobileDrawer) mobileDrawer.classList.add('hidden');

    if (viewName === 'booth') {
      FF.camera.startCamera();
      FF.camera.renderSlotsAndPreview();
      renderBoothQuickFrames();
    } else {
      FF.camera.stopCamera();
    }

    if (viewName === 'editor') {
      FF.editor.refresh();
    } else {
      FF.editor.stopFlipbookPreview();
    }

    if (viewName === 'result') {
      renderResultView();
    } else {
      stopResultFlipbook();
    }

    if (viewName === 'home') {
      renderPersonalSection();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function selectFrameAndGo(frameId, destView = 'booth') {
    state.selectedFrameId = frameId;
    FF.storage.addRecentFrame(frameId);
    if (destView === 'editor') {
      navigate('editor');
    } else {
      navigate('booth');
    }
  }

  function pickRandomFrame() {
    const list = FF.framesData.FRAMES;
    const rand = list[Math.floor(Math.random() * list.length)];
    state.selectedFrameId = rand.id;
    FF.storage.addRecentFrame(rand.id);
    toast(FF.i18n.t('toastRandomPicked', { name: rand.name }));

    if (state.currentView === 'booth') {
      FF.camera.renderSlotsAndPreview();
      renderBoothQuickFrames();
    } else if (state.currentView === 'editor') {
      FF.editor.refresh();
    } else {
      navigate('booth');
    }
  }

  function createFrameCard(frame, previewCount = 3, previewMode = 'strip') {
    const card = document.createElement('article');
    card.className = 'frame-card';

    // Badges
    if (frame.trending || frame.isNew) {
      const badges = document.createElement('div');
      badges.className = 'frame-card-badges';
      if (frame.trending) {
        badges.innerHTML += '<span class="badge-pill badge-trending">🔥 Trending</span>';
      }
      if (frame.isNew) {
        badges.innerHTML += '<span class="badge-pill badge-new">✨ New</span>';
      }
      card.appendChild(badges);
    }

    // Favorite heart button
    const isFav = FF.storage.isFavorite(frame.id);
    const favBtn = document.createElement('button');
    favBtn.className = 'fav-heart-btn';
    favBtn.setAttribute('aria-label', 'Toggle Favorite');
    favBtn.textContent = isFav ? '💖' : '🤍';
    favBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const added = FF.storage.toggleFavorite(frame.id);
      favBtn.textContent = added ? '💖' : '🤍';
      toast(FF.i18n.t(added ? 'toastFavAdded' : 'toastFavRemoved'));
      renderPersonalSection();
      if (state.currentView === 'frames' && state.explorerQuick === 'favorites') {
        renderExplorerFrames();
      }
    });
    card.appendChild(favBtn);

    // Live Canvas Thumbnail
    const thumbWrap = document.createElement('div');
    thumbWrap.className = 'frame-thumb-wrap';
    const canvas = document.createElement('canvas');
    FF.renderer.renderComposite(canvas, {
      frame,
      photos: [],
      shotCount: previewCount,
      layoutMode: previewMode,
      showDate: false
    });
    thumbWrap.appendChild(canvas);
    thumbWrap.addEventListener('click', () => {
      const hasAnyPhoto = state.photos.some(Boolean);
      selectFrameAndGo(frame.id, hasAnyPhoto ? 'editor' : 'booth');
    });
    card.appendChild(thumbWrap);

    // Info
    const info = document.createElement('div');
    info.className = 'frame-card-info';
    info.innerHTML = `
      <h3 class="frame-card-title">${frame.emoji} ${frame.name}</h3>
      <span class="frame-card-meta">${frame.inspired}</span>
    `;
    card.appendChild(info);

    // Action Buttons
    const actions = document.createElement('div');
    actions.className = 'frame-card-actions';

    const useBtn = document.createElement('button');
    useBtn.className = 'btn btn-primary btn-sm';
    useBtn.textContent = FF.i18n.t('useFrame');
    useBtn.addEventListener('click', () => {
      const hasAnyPhoto = state.photos.some(Boolean);
      selectFrameAndGo(frame.id, hasAnyPhoto ? 'editor' : 'booth');
    });

    const boothBtn = document.createElement('button');
    boothBtn.className = 'btn btn-pastel btn-sm';
    boothBtn.title = 'Open Photobooth';
    boothBtn.textContent = '📸';
    boothBtn.addEventListener('click', () => selectFrameAndGo(frame.id, 'booth'));

    actions.appendChild(useBtn);
    actions.appendChild(boothBtn);
    card.appendChild(actions);

    return card;
  }

  function renderHeroShowcase() {
    const stage = document.getElementById('hero-showcase-stage');
    if (!stage) return;
    stage.innerHTML = '';

    const featuredIds = ['sweet-ribbon-kitty', 'korean-photobooth-classic', 'turbo-racing-95'];
    featuredIds.forEach((id) => {
      const frame = FF.framesData.getById(id);
      const wrap = document.createElement('div');
      wrap.className = 'showcase-strip-card';
      const c = document.createElement('canvas');
      FF.renderer.renderComposite(c, {
        frame,
        photos: [],
        shotCount: 3,
        layoutMode: 'strip',
        showDate: false
      });
      const label = document.createElement('div');
      label.className = 'showcase-strip-label';
      label.textContent = `${frame.emoji} ${frame.name}`;
      wrap.appendChild(c);
      wrap.appendChild(label);
      wrap.addEventListener('click', () => selectFrameAndGo(frame.id, 'booth'));
      stage.appendChild(wrap);
    });
  }

  function renderHomeCategories() {
    const grid = document.getElementById('home-category-grid');
    if (!grid) return;
    grid.innerHTML = '';

    FF.framesData.CATEGORIES.forEach((cat) => {
      const count = FF.framesData.getByCategory(cat.id).length;
      const card = document.createElement('button');
      card.className = 'category-card';
      card.style.setProperty('--cat-tint', cat.tint);
      card.innerHTML = `
        <span class="cat-emoji">${cat.emoji}</span>
        <h3 class="cat-name">${FF.i18n.t(cat.i18nKey)}</h3>
        <span class="cat-count">${count} Frames →</span>
      `;
      card.addEventListener('click', () => {
        state.explorerCategory = cat.id;
        state.explorerQuick = 'all';
        navigate('frames');
        renderExplorerCategories();
        renderExplorerFrames();
      });
      grid.appendChild(card);
    });
  }

  function renderHomeSections() {
    const trendingGrid = document.getElementById('home-trending-grid');
    if (trendingGrid) {
      trendingGrid.innerHTML = '';
      FF.framesData.FRAMES.filter((f) => f.trending).slice(0, 8).forEach((f) => {
        trendingGrid.appendChild(createFrameCard(f, 3, 'strip'));
      });
    }

    const newGrid = document.getElementById('home-new-grid');
    if (newGrid) {
      newGrid.innerHTML = '';
      FF.framesData.FRAMES.filter((f) => f.isNew).slice(0, 8).forEach((f) => {
        newGrid.appendChild(createFrameCard(f, 3, 'strip'));
      });
    }

    renderPersonalSection();
  }

  function renderPersonalSection() {
    const sec = document.getElementById('home-personal-section');
    const grid = document.getElementById('home-personal-grid');
    if (!sec || !grid) return;

    const favs = FF.storage.getFavorites();
    const recent = FF.storage.getRecentFrames();
    const mergedIds = [...new Set([...favs, ...recent])].slice(0, 8);

    if (mergedIds.length === 0) {
      sec.classList.add('hidden');
      return;
    }

    sec.classList.remove('hidden');
    grid.innerHTML = '';
    mergedIds.forEach((id) => {
      const f = FF.framesData.getById(id);
      if (f) grid.appendChild(createFrameCard(f, 3, 'strip'));
    });
  }

  function renderExplorerCategories() {
    const pills = document.getElementById('explorer-category-pills');
    if (!pills) return;
    pills.innerHTML = '';

    const allBtn = document.createElement('button');
    allBtn.className = 'chip-btn' + (state.explorerCategory === 'all' ? ' active' : '');
    allBtn.textContent = FF.i18n.t('catAll');
    allBtn.addEventListener('click', () => {
      state.explorerCategory = 'all';
      renderExplorerCategories();
      renderExplorerFrames();
    });
    pills.appendChild(allBtn);

    FF.framesData.CATEGORIES.forEach((cat) => {
      const btn = document.createElement('button');
      btn.className = 'chip-btn' + (state.explorerCategory === cat.id ? ' active' : '');
      btn.textContent = `${cat.emoji} ${FF.i18n.t(cat.i18nKey)}`;
      btn.addEventListener('click', () => {
        state.explorerCategory = cat.id;
        renderExplorerCategories();
        renderExplorerFrames();
      });
      pills.appendChild(btn);
    });

    document.querySelectorAll('.quick-filter-pills .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.quickFilter === state.explorerQuick);
    });
  }

  function renderExplorerFrames() {
    const grid = document.getElementById('explorer-frames-grid');
    const empty = document.getElementById('explorer-empty-state');
    const countLabel = document.getElementById('explorer-count-label');
    if (!grid) return;

    const q = state.explorerSearch.trim().toLowerCase();
    const favs = FF.storage.getFavorites();
    const recent = FF.storage.getRecentFrames();

    let list = FF.framesData.FRAMES.filter((f) => {
      if (state.explorerCategory !== 'all' && f.category !== state.explorerCategory) return false;
      if (state.explorerQuick === 'trending' && !f.trending) return false;
      if (state.explorerQuick === 'new' && !f.isNew) return false;
      if (state.explorerQuick === 'favorites' && !favs.includes(f.id)) return false;
      if (state.explorerQuick === 'recent' && !recent.includes(f.id)) return false;
      if (!q) return true;
      return `${f.name} ${f.inspired} ${f.tags} ${f.category}`.toLowerCase().includes(q);
    });

    if (state.explorerQuick === 'recent') {
      list.sort((a, b) => recent.indexOf(a.id) - recent.indexOf(b.id));
    }

    if (countLabel) {
      countLabel.textContent = FF.i18n.t('showingFrames', { n: list.length });
    }

    grid.innerHTML = '';
    if (list.length === 0) {
      empty.classList.remove('hidden');
      return;
    }
    empty.classList.add('hidden');

    const pLayout = state.explorerPreviewLayout;
    const pCount = pLayout === 'grid' ? 4 : Number(pLayout);
    const pMode = pLayout === 'grid' ? 'grid' : 'strip';

    list.forEach((f) => {
      grid.appendChild(createFrameCard(f, pCount, pMode));
    });
  }

  function renderBoothQuickFrames() {
    const wrap = document.getElementById('booth-quick-frames');
    if (!wrap) return;
    wrap.innerHTML = '';

    const quickIds = [
      'korean-photobooth-classic',
      'sweet-ribbon-kitty',
      'punk-goth-bunny',
      'turbo-racing-95',
      'toy-box-space',
      'vintage-35mm-film'
    ];

    quickIds.forEach((id) => {
      const f = FF.framesData.getById(id);
      const chip = document.createElement('button');
      chip.className = 'quick-frame-chip' + (state.selectedFrameId === f.id ? ' active' : '');
      chip.textContent = `${f.emoji} ${f.name}`;
      chip.addEventListener('click', () => {
        state.selectedFrameId = f.id;
        FF.storage.addRecentFrame(f.id);
        renderBoothQuickFrames();
        FF.camera.renderSlotsAndPreview();
      });
      wrap.appendChild(chip);
    });
  }

  let resultFlipTimer = null;
  let resultFlipIdx = 0;

  function stopResultFlipbook() {
    if (resultFlipTimer) {
      clearInterval(resultFlipTimer);
      resultFlipTimer = null;
    }
  }

  function renderResultView() {
    stopResultFlipbook();
    const canvas = document.getElementById('result-final-canvas');
    if (!canvas) return;
    const frame = FF.framesData.getById(state.selectedFrameId);

    const drawAt = (idx) =>
      FF.renderer.renderComposite(canvas, {
        frame,
        photos: FF.editor.getPhotosForFrame(idx),
        shotCount: state.shotCount,
        layoutMode: state.layoutMode,
        transforms: state.transforms,
        adjustments: state.adjustments,
        stickers: state.stickers,
        texts: state.texts,
        footerCaption: state.footerCaption,
        showDate: state.showDate,
        bgOverride: state.bgOverride
      });

    const geom = drawAt(0);
    const hasFlip = state.motionClips.some(Boolean);
    const flipBtn = document.getElementById('download-flipbook-btn');
    if (flipBtn) flipBtn.classList.toggle('hidden', !hasFlip);

    if (hasFlip) {
      resultFlipTimer = setInterval(() => {
        if (state.currentView !== 'result') {
          stopResultFlipbook();
          return;
        }
        resultFlipIdx = (resultFlipIdx + 1) % 12;
        drawAt(resultFlipIdx);
      }, 150);
    }

    const frameBadge = document.getElementById('result-frame-badge');
    const resBadge = document.getElementById('result-res-badge');
    if (frameBadge) frameBadge.textContent = `${frame.emoji} ${frame.name}`;
    if (resBadge) resBadge.textContent = `${geom.width} × ${geom.height} px`;
  }

  async function downloadFlipbookVideo() {
    const canvas = document.getElementById('result-final-canvas');
    if (!canvas || !canvas.captureStream || typeof MediaRecorder === 'undefined') {
      toast(FF.i18n.t('toastFlipbookUnsupported'));
      return;
    }

    const stream = canvas.captureStream(10);
    const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
      ? 'video/webm;codecs=vp9'
      : 'video/webm';
    const recorder = new MediaRecorder(stream, { mimeType });
    const chunks = [];
    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };

    const done = new Promise((resolve) => {
      recorder.onstop = () => resolve(new Blob(chunks, { type: 'video/webm' }));
    });

    recorder.start();
    // Record ~3.6 seconds (2 full loops of Flipbook frames)
    await new Promise((r) => setTimeout(r, 3600));
    recorder.stop();

    const blob = await done;
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = `funframe-flipbook-${state.selectedFrameId}-${Date.now()}.webm`;
    link.href = url;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    toast(FF.i18n.t('toastFlipbookExported'));
  }

  function downloadResult(format = 'png') {
    const canvas = document.getElementById('result-final-canvas');
    if (!canvas) return;

    const mime = format === 'jpg' ? 'image/jpeg' : 'image/png';
    const ext = format === 'jpg' ? 'jpg' : 'png';
    const quality = format === 'jpg' ? 0.96 : 1.0;

    const dataUrl = canvas.toDataURL(mime, quality);
    const link = document.createElement('a');
    link.download = `funframe-${state.selectedFrameId}-${Date.now()}.${ext}`;
    link.href = dataUrl;
    link.click();
    toast(FF.i18n.t('toastDownloaded'));
  }

  async function shareResult() {
    const canvas = document.getElementById('result-final-canvas');
    if (!canvas) return;

    if (navigator.share && navigator.canShare) {
      try {
        const blob = await new Promise((res) => canvas.toBlob(res, 'image/png'));
        const file = new File([blob], 'funframe-studio.png', { type: 'image/png' });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: 'FUNFRAME STUDIO',
            text: 'Check out my photobooth strip from FUNFRAME STUDIO!',
            files: [file]
          });
          return;
        }
      } catch {
        // Fallback to modal if user cancels or OS rejects file sharing
      }
    }

    document.getElementById('share-modal').classList.remove('hidden');
  }

  function init() {
    // Load persisted preferences
    applyTheme(FF.storage.getTheme());
    FF.i18n.setLang(FF.storage.getLang());

    // Mount cute mascots & logo (DISABLED - removed for cleaner aesthetic)
    // FF.illustrations.mountMascots();

    // Update frame counter stat dynamically
    const statCount = document.getElementById('stat-frame-count');
    if (statCount) statCount.textContent = `${FF.framesData.FRAMES.length}+`;

    // Initialize modules
    FF.camera.init();
    FF.editor.init();
    FF.ldr.init();
    if (FF.admin) FF.admin.init();
    if (FF.music) FF.music.init();

    // Render Home & Explorer
    renderHeroShowcase();
    renderHomeCategories();
    renderHomeSections();
    renderExplorerCategories();
    renderExplorerFrames();

    // Navigation bindings
    document.querySelectorAll('[data-nav]').forEach((el) => {
      el.addEventListener('click', () => navigate(el.dataset.nav));
    });

    // Mobile menu toggle
    document.getElementById('mobile-menu-btn').addEventListener('click', () => {
      document.getElementById('mobile-drawer').classList.toggle('hidden');
    });

    // Theme toggle
    document.getElementById('theme-toggle').addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });

    // Language toggle
    document.getElementById('lang-toggle').addEventListener('click', () => {
      const next = FF.i18n.getLang() === 'en' ? 'id' : 'en';
      FF.storage.setLang(next);
      FF.i18n.setLang(next);
      renderHomeCategories();
      renderHomeSections();
      renderExplorerCategories();
      renderExplorerFrames();
      FF.editor.populateEditorPickers();
      FF.camera.renderSlotsAndPreview();
    });

    // Random Frame buttons
    ['home-random-frame-btn', 'explorer-random-btn', 'booth-random-frame-btn', 'editor-random-frame-btn'].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener('click', pickRandomFrame);
    });

    // Home "See More" shortcuts
    document.getElementById('view-trending-btn').addEventListener('click', () => {
      state.explorerCategory = 'all';
      state.explorerQuick = 'trending';
      navigate('frames');
      renderExplorerCategories();
      renderExplorerFrames();
    });

    document.getElementById('view-new-btn').addEventListener('click', () => {
      state.explorerCategory = 'all';
      state.explorerQuick = 'new';
      navigate('frames');
      renderExplorerCategories();
      renderExplorerFrames();
    });

    // Explorer Search & Quick Filters
    const searchInput = document.getElementById('frame-search-input');
    const clearSearchBtn = document.getElementById('clear-search-btn');
    searchInput.addEventListener('input', (e) => {
      state.explorerSearch = e.target.value;
      clearSearchBtn.classList.toggle('hidden', !state.explorerSearch);
      renderExplorerFrames();
    });

    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      state.explorerSearch = '';
      clearSearchBtn.classList.add('hidden');
      renderExplorerFrames();
    });

    document.querySelectorAll('.quick-filter-pills .chip-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.explorerQuick = btn.dataset.quickFilter;
        renderExplorerCategories();
        renderExplorerFrames();
      });
    });

    document.getElementById('reset-filters-btn').addEventListener('click', () => {
      state.explorerCategory = 'all';
      state.explorerQuick = 'all';
      state.explorerSearch = '';
      searchInput.value = '';
      clearSearchBtn.classList.add('hidden');
      renderExplorerCategories();
      renderExplorerFrames();
    });

    document.querySelectorAll('[data-preview-layout]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-preview-layout]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.explorerPreviewLayout = btn.dataset.previewLayout;
        renderExplorerFrames();
      });
    });

    // Booth -> Editor
    document.getElementById('go-to-editor-btn').addEventListener('click', () => {
      if (!state.photos.some(Boolean)) {
        toast(FF.i18n.t('toastNeedPhoto'));
        return;
      }
      navigate('editor');
    });

    // Layout Picker Grid
    document.querySelectorAll('.layout-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.layout-option').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        
        const layoutName = btn.dataset.layout;
        const shots = Number(btn.dataset.shots) || 4;
        
        state.layoutMode = layoutName;
        state.shotCount = shots;
        
        // Update slots based on new count
        while (state.photos.length < shots) {
          state.photos.push(null);
          state.transforms.push({ scale: 1, x: 0, y: 0 });
        }
        
        FF.camera.renderSlotsAndPreview();
        toast(`✨ Layout: ${btn.dataset.layoutName} (${shots} foto)`);
      });
    });

    // Editor -> Result
    document.getElementById('finish-to-result-btn').addEventListener('click', () => {
      navigate('result');
    });

    // Result View Buttons
    document.getElementById('download-png-btn').addEventListener('click', () => downloadResult('png'));
    document.getElementById('download-jpg-btn').addEventListener('click', () => downloadResult('jpg'));
    document.getElementById('download-flipbook-btn').addEventListener('click', downloadFlipbookVideo);
    document.getElementById('share-photo-btn').addEventListener('click', shareResult);
    document.getElementById('result-change-frame-btn').addEventListener('click', () => navigate('editor'));
    document.getElementById('result-retake-btn').addEventListener('click', () => {
      state.photos = [null, null, null, null];
      state.motionClips = [null, null, null, null];
      navigate('booth');
    });

    // Share Modal
    const closeShare = () => document.getElementById('share-modal').classList.add('hidden');
    document.getElementById('close-share-modal').addEventListener('click', closeShare);
    document.getElementById('share-modal-backdrop').addEventListener('click', closeShare);
    document.getElementById('modal-download-png-btn').addEventListener('click', () => {
      downloadResult('png');
      closeShare();
    });
    document.getElementById('copy-image-btn').addEventListener('click', async () => {
      const canvas = document.getElementById('result-final-canvas');
      try {
        const blob = await new Promise((res) => canvas.toBlob(res, 'image/png'));
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        toast(FF.i18n.t('toastCopied'));
        closeShare();
      } catch {
        toast(FF.i18n.t('toastCopyFail'));
      }
    });
  }

  FF.app = {
    state,
    navigate,
    toast,
    init
  };

  // Hide page loader when DOM ready & trigger entrance animations
  window.addEventListener('load', () => {
    setTimeout(() => {
      const loader = document.getElementById('page-loader');
      if (loader) loader.classList.add('hidden');
    }, 800);
  });

  document.addEventListener('DOMContentLoaded', init);
})(window);
