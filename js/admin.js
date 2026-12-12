/* =========================================================
   FUNFRAME STUDIO – Admin Frame Manager
   Add, Edit, Delete, Disable custom frames (stored in localStorage)
   ========================================================= */
(function (global) {
  const FF = (global.FunFrame = global.FunFrame || {});

  const STORAGE_KEY = 'funframe_custom_frames';
  const DISABLED_KEY = 'funframe_disabled_frames';

  let customFrames = [];
  let disabledFrames = [];
  let editingFrameId = null;

  function loadCustomFrames() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      customFrames = stored ? JSON.parse(stored) : [];
    } catch {
      customFrames = [];
    }
  }

  function saveCustomFrames() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customFrames));
    } catch (e) {
      FF.app.toast('⚠️ Gagal menyimpan frame ke localStorage');
    }
  }

  function loadDisabledFrames() {
    try {
      const stored = localStorage.getItem(DISABLED_KEY);
      disabledFrames = stored ? JSON.parse(stored) : [];
    } catch {
      disabledFrames = [];
    }
  }

  function saveDisabledFrames() {
    try {
      localStorage.setItem(DISABLED_KEY, JSON.stringify(disabledFrames));
    } catch (e) {
      FF.app.toast('⚠️ Gagal menyimpan status frame');
    }
  }

  function isFrameDisabled(id) {
    return disabledFrames.includes(id);
  }

  function toggleFrameDisabled(id) {
    const idx = disabledFrames.indexOf(id);
    if (idx >= 0) {
      disabledFrames.splice(idx, 1);
    } else {
      disabledFrames.push(id);
    }
    saveDisabledFrames();
  }

  function getAllFrames() {
    // Merge built-in + custom
    const builtIn = FF.framesData.FRAMES.map((f) => ({ ...f, isBuiltIn: true }));
    const custom = customFrames.map((f) => ({ ...f, isBuiltIn: false }));
    return [...builtIn, ...custom];
  }

  function getFrameById(id) {
    return getAllFrames().find((f) => f.id === id);
  }

  function addCustomFrame(frameData) {
    // Check duplicate ID
    if (getAllFrames().find((f) => f.id === frameData.id)) {
      FF.app.toast('⚠️ ID frame sudah ada. Gunakan ID yang unik.');
      return false;
    }

    customFrames.push(frameData);
    saveCustomFrames();
    FF.app.toast(`✅ Frame "${frameData.name}" berhasil ditambahkan!`);
    return true;
  }

  function updateCustomFrame(id, updates) {
    const idx = customFrames.findIndex((f) => f.id === id);
    if (idx < 0) {
      FF.app.toast('⚠️ Frame tidak ditemukan atau bukan custom frame');
      return false;
    }

    customFrames[idx] = { ...customFrames[idx], ...updates };
    saveCustomFrames();
    FF.app.toast(`✅ Frame "${updates.name || id}" berhasil diupdate!`);
    return true;
  }

  function deleteCustomFrame(id) {
    const idx = customFrames.findIndex((f) => f.id === id);
    if (idx < 0) {
      FF.app.toast('⚠️ Hanya custom frame yang bisa dihapus');
      return false;
    }

    if (confirm(`Hapus frame "${customFrames[idx].name}"?\nData tidak bisa dikembalikan.`)) {
      customFrames.splice(idx, 1);
      saveCustomFrames();
      FF.app.toast('✅ Frame berhasil dihapus');
      return true;
    }
    return false;
  }

  function renderAdminStats() {
    const all = getAllFrames();
    const active = all.filter((f) => !isFrameDisabled(f.id));

    document.getElementById('admin-total-frames').textContent = all.length;
    document.getElementById('admin-custom-frames').textContent = customFrames.length;
    document.getElementById('admin-active-frames').textContent = active.length;
  }

  function renderAdminFramesGrid() {
    const grid = document.getElementById('admin-frames-grid');
    const empty = document.getElementById('admin-empty-frames');
    const searchVal = document.getElementById('admin-search-frames').value.toLowerCase();
    const categoryFilter = document.getElementById('admin-filter-category').value;

    let frames = getAllFrames();

    // Filter
    if (categoryFilter === 'custom') {
      frames = frames.filter((f) => !f.isBuiltIn);
    } else if (categoryFilter !== 'all') {
      frames = frames.filter((f) => f.category === categoryFilter);
    }

    if (searchVal) {
      frames = frames.filter(
        (f) => `${f.id} ${f.name} ${f.inspired} ${f.tags}`.toLowerCase().includes(searchVal)
      );
    }

    grid.innerHTML = '';

    if (frames.length === 0) {
      empty.classList.remove('hidden');
      return;
    }
    empty.classList.add('hidden');

    frames.forEach((frame) => {
      const disabled = isFrameDisabled(frame.id);
      const card = document.createElement('div');
      card.className = 'admin-frame-card';
      if (!frame.isBuiltIn) card.classList.add('is-custom');
      if (disabled) card.classList.add('is-disabled');

      const badge = document.createElement('div');
      badge.className = `admin-type-badge ${frame.isBuiltIn ? 'builtin' : 'custom'}`;
      badge.textContent = frame.isBuiltIn ? 'Built-in' : 'Custom';

      const thumb = document.createElement('div');
      thumb.className = 'admin-frame-thumb';
      const canvas = document.createElement('canvas');
      FF.renderer.renderComposite(canvas, {
        frame,
        photos: [],
        shotCount: 3,
        layoutMode: 'strip',
        showDate: false
      });
      thumb.appendChild(canvas);

      const body = document.createElement('div');
      body.className = 'admin-frame-body';

      const name = document.createElement('h4');
      name.className = 'admin-frame-name';
      name.textContent = `${frame.emoji} ${frame.name}`;

      const meta = document.createElement('p');
      meta.className = 'admin-frame-meta';
      meta.textContent = `${frame.inspired} · ${frame.category}`;

      const actions = document.createElement('div');
      actions.className = 'admin-frame-actions';

      const toggleBtn = document.createElement('button');
      toggleBtn.className = 'btn btn-xs ' + (disabled ? 'btn-pastel' : 'btn-secondary');
      toggleBtn.innerHTML = disabled ? '✅ Aktifkan' : '🚫 Nonaktifkan';
      toggleBtn.addEventListener('click', () => {
        toggleFrameDisabled(frame.id);
        renderAdminFramesGrid();
        renderAdminStats();
        FF.app.toast(
          disabled
            ? `✅ Frame "${frame.name}" diaktifkan`
            : `🚫 Frame "${frame.name}" dinonaktifkan`
        );
      });

      const editBtn = document.createElement('button');
      editBtn.className = 'btn btn-xs btn-ghost';
      editBtn.innerHTML = '✏️ Edit';
      editBtn.addEventListener('click', () => openEditModal(frame));

      const deleteBtn = document.createElement('button');
      deleteBtn.className = 'btn btn-xs btn-danger';
      deleteBtn.innerHTML = '🗑️';
      deleteBtn.disabled = frame.isBuiltIn;
      deleteBtn.title = frame.isBuiltIn ? 'Built-in frame tidak bisa dihapus' : 'Hapus frame';
      deleteBtn.addEventListener('click', () => {
        if (deleteCustomFrame(frame.id)) {
          renderAdminFramesGrid();
          renderAdminStats();
        }
      });

      actions.appendChild(toggleBtn);
      actions.appendChild(editBtn);
      if (!frame.isBuiltIn) actions.appendChild(deleteBtn);

      body.appendChild(name);
      body.appendChild(meta);
      body.appendChild(actions);

      card.appendChild(badge);
      card.appendChild(thumb);
      card.appendChild(body);

      grid.appendChild(card);
    });
  }

  function openEditModal(frame) {
    editingFrameId = frame.id;
    document.getElementById('edit-frame-id').value = frame.id;
    document.getElementById('edit-frame-name').value = frame.name || '';
    document.getElementById('edit-frame-inspired').value = frame.inspired || '';
    document.getElementById('edit-frame-category').value = frame.category || 'aesthetic';
    document.getElementById('edit-frame-emoji').value = frame.emoji || '🎨';
    document.getElementById('edit-frame-tags').value = frame.tags || '';
    document.getElementById('edit-frame-bg1').value = frame.bg ? frame.bg[0] : '#FFB3D9';
    document.getElementById('edit-frame-bg2').value = frame.bg ? frame.bg[1] : '#C9A8FF';
    document.getElementById('edit-frame-accent').value = frame.accent || '#FF6BA8';
    document.getElementById('edit-frame-secondary').value = frame.secondary || '#FFFFFF';
    document.getElementById('edit-frame-textcolor').value = frame.textColor || '#1A1612';
    document.getElementById('edit-frame-font').value = frame.font || 'Fredoka';
    document.getElementById('edit-frame-header').value = frame.headerText || '';
    document.getElementById('edit-frame-footer').value = frame.footerText || '';

    document.getElementById('admin-edit-modal').classList.remove('hidden');
  }

  function closeEditModal() {
    document.getElementById('admin-edit-modal').classList.add('hidden');
    editingFrameId = null;
  }

  function handleEditSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('edit-frame-id').value;
    const updates = {
      name: document.getElementById('edit-frame-name').value,
      inspired: document.getElementById('edit-frame-inspired').value,
      category: document.getElementById('edit-frame-category').value,
      emoji: document.getElementById('edit-frame-emoji').value,
      tags: document.getElementById('edit-frame-tags').value,
      bg: [
        document.getElementById('edit-frame-bg1').value,
        document.getElementById('edit-frame-bg2').value
      ],
      accent: document.getElementById('edit-frame-accent').value,
      secondary: document.getElementById('edit-frame-secondary').value,
      textColor: document.getElementById('edit-frame-textcolor').value,
      font: document.getElementById('edit-frame-font').value,
      headerText: document.getElementById('edit-frame-header').value,
      footerText: document.getElementById('edit-frame-footer').value
    };

    const frame = getFrameById(id);
    if (!frame) return;

    if (frame.isBuiltIn) {
      // Built-in: only save overrides to custom list as new entry
      const overrideFrame = { ...frame, ...updates, id: `${id}-custom-${Date.now()}` };
      if (addCustomFrame(overrideFrame)) {
        renderAdminFramesGrid();
        renderAdminStats();
        closeEditModal();
      }
    } else {
      // Custom: update directly
      if (updateCustomFrame(id, updates)) {
        renderAdminFramesGrid();
        renderAdminStats();
        closeEditModal();
      }
    }
  }

  function handleAddSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const newFrame = {
      id: document.getElementById('admin-frame-id').value.trim(),
      name: document.getElementById('admin-frame-name').value,
      inspired: document.getElementById('admin-frame-inspired').value,
      category: document.getElementById('admin-frame-category').value,
      emoji: document.getElementById('admin-frame-emoji').value,
      tags: document.getElementById('admin-frame-tags').value,
      bg: [
        document.getElementById('admin-frame-bg1').value,
        document.getElementById('admin-frame-bg2').value
      ],
      accent: document.getElementById('admin-frame-accent').value,
      secondary: document.getElementById('admin-frame-secondary').value,
      textColor: document.getElementById('admin-frame-textcolor').value,
      font: document.getElementById('admin-frame-font').value,
      headerText: document.getElementById('admin-frame-header').value,
      footerText: document.getElementById('admin-frame-footer').value,
      pattern: document.getElementById('admin-frame-pattern').value,
      borderStyle: document.getElementById('admin-frame-borderstyle').value,
      motif: 'none'
    };

    if (addCustomFrame(newFrame)) {
      form.reset();
      renderAdminFramesGrid();
      renderAdminStats();
      updateAddPreview();
    }
  }

  function updateAddPreview() {
    const id = document.getElementById('admin-frame-id').value.trim();
    const name = document.getElementById('admin-frame-name').value.trim();

    if (!id || !name) {
      return;
    }

    const tempFrame = {
      id,
      name,
      inspired: document.getElementById('admin-frame-inspired').value,
      emoji: document.getElementById('admin-frame-emoji').value,
      bg: [
        document.getElementById('admin-frame-bg1').value,
        document.getElementById('admin-frame-bg2').value
      ],
      accent: document.getElementById('admin-frame-accent').value,
      secondary: document.getElementById('admin-frame-secondary').value,
      textColor: document.getElementById('admin-frame-textcolor').value,
      font: document.getElementById('admin-frame-font').value,
      headerText: document.getElementById('admin-frame-header').value,
      footerText: document.getElementById('admin-frame-footer').value,
      pattern: document.getElementById('admin-frame-pattern').value,
      borderStyle: document.getElementById('admin-frame-borderstyle').value,
      motif: 'none'
    };

    const canvas = document.getElementById('admin-preview-canvas');
    FF.renderer.renderComposite(canvas, {
      frame: tempFrame,
      photos: [],
      shotCount: 3,
      layoutMode: 'strip',
      showDate: false
    });
  }

  function init() {
    loadCustomFrames();
    loadDisabledFrames();

    // Override framesData.FRAMES getter to include custom + filter disabled
    const originalFrames = FF.framesData.FRAMES;
    Object.defineProperty(FF.framesData, 'FRAMES', {
      get() {
        const all = [...originalFrames, ...customFrames];
        return all.filter((f) => !isFrameDisabled(f.id));
      }
    });

    // Also update getById to check custom
    const originalGetById = FF.framesData.getById;
    FF.framesData.getById = function (id) {
      return getFrameById(id) || originalGetById.call(FF.framesData, id);
    };

    // Bind events
    document.getElementById('admin-add-form').addEventListener('submit', handleAddSubmit);
    document.getElementById('admin-edit-form').addEventListener('submit', handleEditSubmit);

    document.getElementById('admin-close-edit-modal').addEventListener('click', closeEditModal);
    document.getElementById('admin-cancel-edit-btn').addEventListener('click', closeEditModal);

    document.getElementById('admin-search-frames').addEventListener('input', renderAdminFramesGrid);
    document
      .getElementById('admin-filter-category')
      .addEventListener('change', renderAdminFramesGrid);

    document.getElementById('admin-reset-form-btn').addEventListener('click', () => {
      document.getElementById('admin-add-form').reset();
      updateAddPreview();
    });

    // Live preview on add form input
    ['admin-frame-id', 'admin-frame-name', 'admin-frame-inspired', 'admin-frame-emoji', 'admin-frame-bg1', 'admin-frame-bg2', 'admin-frame-accent', 'admin-frame-secondary', 'admin-frame-textcolor', 'admin-frame-font', 'admin-frame-header', 'admin-frame-footer', 'admin-frame-pattern', 'admin-frame-borderstyle'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', updateAddPreview);
    });

    renderAdminStats();
    renderAdminFramesGrid();
    updateAddPreview();
  }

  FF.admin = {
    init,
    getAllFrames,
    renderAdminStats,
    renderAdminFramesGrid
  };
})(window);
