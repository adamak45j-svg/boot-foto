/* =========================================================
   FUNFRAME STUDIO – Interactive Photo Editor Controller
   Live Canvas drag-to-pan photos, stickers, text, filters,
   brightness/contrast/saturation, and background picker.
   ========================================================= */
(function (global) {
  const FF = (global.FunFrame = global.FunFrame || {});

  const STICKERS = [
    { kind: 'emoji', value: '🎀' },
    { kind: 'emoji', value: '💖' },
    { kind: 'emoji', value: '✨' },
    { kind: 'emoji', value: '🌟' },
    { kind: 'emoji', value: '🦋' },
    { kind: 'emoji', value: '🌸' },
    { kind: 'emoji', value: '👑' },
    { kind: 'emoji', value: '🧸' },
    { kind: 'emoji', value: '🍓' },
    { kind: 'emoji', value: '🐾' },
    { kind: 'emoji', value: '🌈' },
    { kind: 'emoji', value: '🕶️' },
    { kind: 'emoji', value: '🎉' },
    { kind: 'emoji', value: '🎧' },
    { kind: 'emoji', value: '🐱' },
    { kind: 'badge', value: 'CUTIE ♡', bg: '#FF6BA8' },
    { kind: 'badge', value: 'BFF!', bg: '#9B72FF' },
    { kind: 'badge', value: 'SO FUN!', bg: '#58A6FF' },
    { kind: 'badge', value: 'MEMORIES', bg: '#F59E0B' },
    { kind: 'badge', value: '2026 ★', bg: '#10B981' }
  ];

  const TEXT_COLORS = ['#231B35', '#FFFFFF', '#FF4D8D', '#7C3AED', '#2563EB', '#F59E0B', '#10B981', '#EF4444'];

  const BG_PRESETS = [
    { label: 'Default', type: 'default', preview: 'conic-gradient(#FF6BA8, #9B72FF, #58A6FF, #FFD15C, #FF6BA8)' },
    { label: 'Pastel Pink', type: 'gradient', colors: ['#FFD6E8', '#FFF0F6'], preview: 'linear-gradient(135deg,#FFD6E8,#FFF0F6)' },
    { label: 'Sky Blue', type: 'gradient', colors: ['#CBEBFF', '#EEF8FF'], preview: 'linear-gradient(135deg,#CBEBFF,#EEF8FF)' },
    { label: 'Lavender', type: 'gradient', colors: ['#E5D4FF', '#F5EEFF'], preview: 'linear-gradient(135deg,#E5D4FF,#F5EEFF)' },
    { label: 'Butter Yellow', type: 'gradient', colors: ['#FFF0A6', '#FFFBE0'], preview: 'linear-gradient(135deg,#FFF0A6,#FFFBE0)' },
    { label: 'Soft Mint', type: 'gradient', colors: ['#C8F7E5', '#EBFFF7'], preview: 'linear-gradient(135deg,#C8F7E5,#EBFFF7)' },
    { label: 'Rainbow', type: 'gradient', colors: ['#FFD6EC', '#D6ECFF'], preview: 'linear-gradient(135deg,#FFD6EC,#D6ECFF)' },
    { label: 'Crisp White', type: 'solid', value: '#FFFFFF', preview: '#FFFFFF' },
    { label: 'Studio Black', type: 'solid', value: '#171520', preview: '#171520' }
  ];

  let activeSlot = 0;
  let activeStickerIdx = -1;
  let activeTextIdx = -1;
  let activeFont = 'Fredoka';
  let activeTextColor = '#231B35';
  let dragState = null;
  let editorFlipTimer = null;
  let flipFrameIdx = 0;

  function getPhotosForFrame(idx) {
    const state = FF.app.state;
    const out = [];
    for (let i = 0; i < state.shotCount; i++) {
      const clip = state.motionClips[i];
      if (clip && clip.length) {
        out.push(clip[idx % clip.length]);
      } else {
        out.push(state.photos[i]);
      }
    }
    return out;
  }

  function renderPreview() {
    const canvas = document.getElementById('editor-preview-canvas');
    if (!canvas) return;
    const state = FF.app.state;
    const frame = FF.framesData.getById(state.selectedFrameId);

    FF.renderer.renderComposite(canvas, {
      frame,
      photos: getPhotosForFrame(flipFrameIdx),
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
  }

  function startFlipbookPreview() {
    stopFlipbookPreview();
    if (!FF.app.state.motionClips.some(Boolean)) return;
    editorFlipTimer = setInterval(() => {
      if (FF.app.state.currentView !== 'editor') {
        stopFlipbookPreview();
        return;
      }
      flipFrameIdx = (flipFrameIdx + 1) % 12;
      renderPreview();
    }, 150);
  }

  function stopFlipbookPreview() {
    if (editorFlipTimer) {
      clearInterval(editorFlipTimer);
      editorFlipTimer = null;
    }
  }

  function syncSlotControls() {
    const state = FF.app.state;
    if (activeSlot >= state.shotCount) activeSlot = 0;

    const pillsWrap = document.getElementById('editor-slot-pills');
    if (pillsWrap) {
      pillsWrap.innerHTML = '';
      for (let i = 0; i < state.shotCount; i++) {
        const btn = document.createElement('button');
        btn.className = 'mini-pill' + (i === activeSlot ? ' active' : '');
        btn.textContent = `#${i + 1}`;
        btn.addEventListener('click', () => {
          activeSlot = i;
          syncSlotControls();
        });
        pillsWrap.appendChild(btn);
      }
    }

    const t = state.transforms[activeSlot] || { scale: 1, x: 0, y: 0 };
    const zoomSlider = document.getElementById('zoom-slider');
    const zoomVal = document.getElementById('zoom-val');
    if (zoomSlider) zoomSlider.value = Math.round(t.scale * 100);
    if (zoomVal) zoomVal.textContent = `${Math.round(t.scale * 100)}%`;
  }

  function syncStickerControls() {
    const state = FF.app.state;
    const box = document.getElementById('active-sticker-controls');
    if (!box) return;
    if (activeStickerIdx < 0 || activeStickerIdx >= state.stickers.length) {
      box.classList.add('hidden');
      return;
    }
    box.classList.remove('hidden');
    const st = state.stickers[activeStickerIdx];
    document.getElementById('sticker-size-slider').value = Math.round((st.scale || 1) * 100);
    document.getElementById('sticker-size-val').textContent = `${Math.round((st.scale || 1) * 100)}%`;
    document.getElementById('sticker-rot-slider').value = st.rotation || 0;
    document.getElementById('sticker-rot-val').textContent = `${st.rotation || 0}°`;
  }

  function syncTextControls() {
    const state = FF.app.state;
    const box = document.getElementById('active-text-controls');
    if (!box) return;
    if (activeTextIdx < 0 || activeTextIdx >= state.texts.length) {
      box.classList.add('hidden');
      return;
    }
    box.classList.remove('hidden');
    const txt = state.texts[activeTextIdx];
    document.getElementById('text-size-slider').value = txt.size || 44;
  }

  function renderEditorFramesList() {
    const listEl = document.getElementById('editor-frames-list');
    if (!listEl) return;

    const query = (document.getElementById('editor-frame-search').value || '').trim().toLowerCase();
    const cat = document.getElementById('editor-category-select').value || 'all';
    const state = FF.app.state;

    const filtered = FF.framesData.FRAMES.filter((f) => {
      if (cat !== 'all' && f.category !== cat) return false;
      if (!query) return true;
      return `${f.name} ${f.inspired} ${f.tags} ${f.category}`.toLowerCase().includes(query);
    });

    listEl.innerHTML = '';
    filtered.forEach((frame) => {
      const item = document.createElement('button');
      item.className = 'editor-frame-item' + (frame.id === state.selectedFrameId ? ' active' : '');
      item.innerHTML = `
        <div class="editor-frame-swatch" style="background: linear-gradient(135deg, ${frame.bg[0]}, ${frame.bg[1]}); border: 2px solid ${frame.accent};">
          <span>${frame.emoji}</span>
        </div>
        <span class="editor-frame-name">${frame.name}</span>
      `;
      item.addEventListener('click', () => {
        state.selectedFrameId = frame.id;
        FF.storage.addRecentFrame(frame.id);
        renderEditorFramesList();
        renderPreview();
        FF.camera.renderSlotsAndPreview();
      });
      listEl.appendChild(item);
    });
  }

  function setupCanvasPointerDrag() {
    const canvas = document.getElementById('editor-preview-canvas');
    if (!canvas) return;

    function toCanvasCoords(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((clientX - rect.left) / rect.width) * canvas.width,
        y: ((clientY - rect.top) / rect.height) * canvas.height
      };
    }

    canvas.addEventListener('pointerdown', (e) => {
      const pt = toCanvasCoords(e.clientX, e.clientY);
      const state = FF.app.state;
      const geom = FF.renderer.getLayoutGeometry(state.shotCount, state.layoutMode);

      // 1. Check floating text hit (reverse order)
      for (let i = state.texts.length - 1; i >= 0; i--) {
        const t = state.texts[i];
        if (Math.abs(pt.x - t.x) < 160 && Math.abs(pt.y - t.y) < 42) {
          activeTextIdx = i;
          activeStickerIdx = -1;
          syncTextControls();
          syncStickerControls();
          dragState = { type: 'text', index: i, startX: pt.x, startY: pt.y, origX: t.x, origY: t.y };
          canvas.setPointerCapture(e.pointerId);
          return;
        }
      }

      // 2. Check sticker hit
      for (let i = state.stickers.length - 1; i >= 0; i--) {
        const st = state.stickers[i];
        const hitR = 54 * (st.scale || 1);
        if (Math.hypot(pt.x - st.x, pt.y - st.y) <= hitR) {
          activeStickerIdx = i;
          activeTextIdx = -1;
          syncStickerControls();
          syncTextControls();
          dragState = { type: 'sticker', index: i, startX: pt.x, startY: pt.y, origX: st.x, origY: st.y };
          canvas.setPointerCapture(e.pointerId);
          return;
        }
      }

      // 3. Check photo slot hit -> drag photo position inside frame!
      for (let i = 0; i < geom.slots.length; i++) {
        const s = geom.slots[i];
        if (pt.x >= s.x && pt.x <= s.x + s.w && pt.y >= s.y && pt.y <= s.y + s.h) {
          activeSlot = i;
          activeStickerIdx = -1;
          activeTextIdx = -1;
          syncSlotControls();
          syncStickerControls();
          syncTextControls();
          const t = state.transforms[i] || { scale: 1, x: 0, y: 0 };
          dragState = { type: 'photo', index: i, startX: pt.x, startY: pt.y, origX: t.x, origY: t.y };
          canvas.setPointerCapture(e.pointerId);
          return;
        }
      }
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!dragState) return;
      const pt = toCanvasCoords(e.clientX, e.clientY);
      const dx = pt.x - dragState.startX;
      const dy = pt.y - dragState.startY;
      const state = FF.app.state;

      if (dragState.type === 'sticker') {
        state.stickers[dragState.index].x = dragState.origX + dx;
        state.stickers[dragState.index].y = dragState.origY + dy;
      } else if (dragState.type === 'text') {
        state.texts[dragState.index].x = dragState.origX + dx;
        state.texts[dragState.index].y = dragState.origY + dy;
      } else if (dragState.type === 'photo') {
        const t = state.transforms[dragState.index];
        t.x = Math.max(-260, Math.min(260, dragState.origX + dx));
        t.y = Math.max(-260, Math.min(260, dragState.origY + dy));
      }
      renderPreview();
    });

    canvas.addEventListener('pointerup', () => {
      dragState = null;
    });
  }

  function populateEditorPickers() {
    // Category select inside editor
    const catSel = document.getElementById('editor-category-select');
    if (catSel) {
      catSel.innerHTML = `<option value="all">${FF.i18n.t('catAll')}</option>`;
      FF.framesData.CATEGORIES.forEach((c) => {
        const opt = document.createElement('option');
        opt.value = c.id;
        opt.textContent = `${c.emoji} ${FF.i18n.t(c.i18nKey)}`;
        catSel.appendChild(opt);
      });
    }

    // Filter presets
    const filterGrid = document.getElementById('filter-presets-grid');
    if (filterGrid) {
      filterGrid.innerHTML = '';
      FF.renderer.FILTER_PRESETS.forEach((preset) => {
        const btn = document.createElement('button');
        btn.className = 'filter-chip' + (FF.app.state.adjustments.filter === preset.id ? ' active' : '');
        btn.textContent = preset.name;
        btn.dataset.filter = preset.id;
        btn.addEventListener('click', () => {
          FF.app.state.adjustments.filter = preset.id;
          filterGrid.querySelectorAll('.filter-chip').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          renderPreview();
        });
        filterGrid.appendChild(btn);
      });
    }

    // Stickers palette
    const stGrid = document.getElementById('stickers-palette');
    if (stGrid) {
      stGrid.innerHTML = '';
      STICKERS.forEach((st) => {
        const btn = document.createElement('button');
        btn.className = 'sticker-pick-btn' + (st.kind === 'badge' ? ' text-sticker' : '');
        btn.textContent = st.value;
        btn.addEventListener('click', () => {
          const canvas = document.getElementById('editor-preview-canvas');
          const cx = (canvas ? canvas.width : 900) / 2 + (Math.random() * 120 - 60);
          const cy = (canvas ? canvas.height : 1200) / 2 + (Math.random() * 160 - 80);
          FF.app.state.stickers.push({
            kind: st.kind,
            value: st.value,
            bg: st.bg || '#FF6BA8',
            x: cx,
            y: cy,
            scale: 1,
            rotation: 0
          });
          activeStickerIdx = FF.app.state.stickers.length - 1;
          syncStickerControls();
          renderPreview();
        });
        stGrid.appendChild(btn);
      });
    }

    // Text Color Swatches
    const textSwatches = document.getElementById('text-color-swatches');
    if (textSwatches) {
      textSwatches.innerHTML = '';
      TEXT_COLORS.forEach((col) => {
        const btn = document.createElement('button');
        btn.className = 'swatch-btn' + (col === activeTextColor ? ' active' : '');
        btn.style.background = col;
        btn.addEventListener('click', () => {
          activeTextColor = col;
          textSwatches.querySelectorAll('.swatch-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          if (activeTextIdx >= 0 && FF.app.state.texts[activeTextIdx]) {
            FF.app.state.texts[activeTextIdx].color = col;
            renderPreview();
          }
        });
        textSwatches.appendChild(btn);
      });
    }

    // Background Presets
    const bgSwatches = document.getElementById('bg-swatches');
    if (bgSwatches) {
      bgSwatches.innerHTML = '';
      BG_PRESETS.forEach((bg, idx) => {
        const btn = document.createElement('button');
        btn.className = 'swatch-btn' + (idx === 0 ? ' active' : '');
        btn.title = bg.label;
        btn.style.background = bg.preview;
        btn.addEventListener('click', () => {
          bgSwatches.querySelectorAll('.swatch-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          FF.app.state.bgOverride = bg.type === 'default' ? null : bg;
          renderPreview();
        });
        bgSwatches.appendChild(btn);
      });
    }
  }

  function init() {
    populateEditorPickers();
    setupCanvasPointerDrag();

    // Editor Tabs
    document.querySelectorAll('.editor-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.editorTab;
        document.querySelectorAll('.editor-tab').forEach((t) => t.classList.remove('active'));
        document.querySelectorAll('.editor-tab-panel').forEach((p) => p.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(`tab-panel-${target}`).classList.add('active');
      });
    });

    // Search & Category filter in editor
    document.getElementById('editor-frame-search').addEventListener('input', renderEditorFramesList);
    document.getElementById('editor-category-select').addEventListener('change', renderEditorFramesList);

    // Zoom slider
    document.getElementById('zoom-slider').addEventListener('input', (e) => {
      const val = Number(e.target.value);
      FF.app.state.transforms[activeSlot].scale = val / 100;
      document.getElementById('zoom-val').textContent = `${val}%`;
      renderPreview();
    });

    // Reset photo transform
    document.getElementById('reset-photo-transform-btn').addEventListener('click', () => {
      FF.app.state.transforms[activeSlot] = { scale: 1, x: 0, y: 0 };
      syncSlotControls();
      renderPreview();
    });

    // Nudge buttons
    document.querySelectorAll('.nudge-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const t = FF.app.state.transforms[activeSlot];
        const step = 14;
        const dir = btn.dataset.nudge;
        if (dir === 'left') t.x -= step;
        if (dir === 'right') t.x += step;
        if (dir === 'up') t.y -= step;
        if (dir === 'down') t.y += step;
        renderPreview();
      });
    });

    // Brightness, Contrast, Saturation sliders
    [
      ['brightness-slider', 'brightness-val', 'brightness'],
      ['contrast-slider', 'contrast-val', 'contrast'],
      ['saturation-slider', 'saturation-val', 'saturation']
    ].forEach(([sliderId, valId, key]) => {
      document.getElementById(sliderId).addEventListener('input', (e) => {
        const v = Number(e.target.value);
        FF.app.state.adjustments[key] = v;
        document.getElementById(valId).textContent = `${v}%`;
        renderPreview();
      });
    });

    // Reset adjustments
    document.getElementById('reset-adjustments-btn').addEventListener('click', () => {
      FF.app.state.adjustments = { filter: 'original', brightness: 100, contrast: 100, saturation: 100 };
      document.getElementById('brightness-slider').value = 100;
      document.getElementById('contrast-slider').value = 100;
      document.getElementById('saturation-slider').value = 100;
      document.getElementById('brightness-val').textContent = '100%';
      document.getElementById('contrast-val').textContent = '100%';
      document.getElementById('saturation-val').textContent = '100%';
      document.querySelectorAll('#filter-presets-grid .filter-chip').forEach((b) => {
        b.classList.toggle('active', b.dataset.filter === 'original');
      });
      renderPreview();
    });

    // Sticker sliders & delete
    document.getElementById('sticker-size-slider').addEventListener('input', (e) => {
      if (activeStickerIdx < 0) return;
      const v = Number(e.target.value);
      FF.app.state.stickers[activeStickerIdx].scale = v / 100;
      document.getElementById('sticker-size-val').textContent = `${v}%`;
      renderPreview();
    });

    document.getElementById('sticker-rot-slider').addEventListener('input', (e) => {
      if (activeStickerIdx < 0) return;
      const v = Number(e.target.value);
      FF.app.state.stickers[activeStickerIdx].rotation = v;
      document.getElementById('sticker-rot-val').textContent = `${v}°`;
      renderPreview();
    });

    document.getElementById('delete-sticker-btn').addEventListener('click', () => {
      if (activeStickerIdx < 0) return;
      FF.app.state.stickers.splice(activeStickerIdx, 1);
      activeStickerIdx = -1;
      syncStickerControls();
      renderPreview();
    });

    document.getElementById('clear-stickers-btn').addEventListener('click', () => {
      FF.app.state.stickers = [];
      activeStickerIdx = -1;
      syncStickerControls();
      renderPreview();
    });

    // Text controls
    document.getElementById('add-text-btn').addEventListener('click', () => {
      const inp = document.getElementById('custom-text-input');
      const val = (inp.value || '').trim();
      if (!val) return;
      const canvas = document.getElementById('editor-preview-canvas');
      FF.app.state.texts.push({
        value: val,
        font: activeFont,
        color: activeTextColor,
        size: 46,
        x: (canvas ? canvas.width : 900) / 2,
        y: (canvas ? canvas.height : 1200) * 0.45
      });
      inp.value = '';
      activeTextIdx = FF.app.state.texts.length - 1;
      syncTextControls();
      renderPreview();
    });

    document.getElementById('footer-caption-input').addEventListener('input', (e) => {
      FF.app.state.footerCaption = e.target.value;
      renderPreview();
    });

    document.querySelectorAll('#font-style-pills .mini-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#font-style-pills .mini-pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeFont = btn.dataset.font;
        if (activeTextIdx >= 0 && FF.app.state.texts[activeTextIdx]) {
          FF.app.state.texts[activeTextIdx].font = activeFont;
          renderPreview();
        }
      });
    });

    document.getElementById('text-size-slider').addEventListener('input', (e) => {
      if (activeTextIdx < 0) return;
      FF.app.state.texts[activeTextIdx].size = Number(e.target.value);
      renderPreview();
    });

    document.getElementById('delete-text-btn').addEventListener('click', () => {
      if (activeTextIdx < 0) return;
      FF.app.state.texts.splice(activeTextIdx, 1);
      activeTextIdx = -1;
      syncTextControls();
      renderPreview();
    });

    // Custom BG color picker
    document.getElementById('custom-bg-color').addEventListener('input', (e) => {
      FF.app.state.bgOverride = { type: 'solid', value: e.target.value };
      renderPreview();
    });

    // Date stamp toggle
    document.getElementById('date-stamp-toggle').addEventListener('change', (e) => {
      FF.app.state.showDate = e.target.checked;
      renderPreview();
    });
  }

  function refresh() {
    syncSlotControls();
    syncStickerControls();
    syncTextControls();
    renderEditorFramesList();
    renderPreview();
    startFlipbookPreview();
  }

  FF.editor = {
    init,
    refresh,
    renderPreview,
    stopFlipbookPreview,
    getPhotosForFrame,
    populateEditorPickers
  };
})(window);
