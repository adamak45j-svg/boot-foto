/* =========================================================
   FUNFRAME STUDIO – LDR (Long-Distance) Co-Op Room Mode
   Allows friends/couples in separate locations to join one
   room, trigger a synchronized countdown, and combine photos.
   ========================================================= */
(function (global) {
  const FF = (global.FunFrame = global.FunFrame || {});

  let roomCode = '';
  let clientId = '';
  let pollTimer = null;
  let handledRoundId = 0;
  let lastSlotCount = 0;

  async function apiPost(url, payload) {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload || {})
    });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error(data.error || 'Request failed');
    return data;
  }

  function updateUI(memberCount = 1) {
    const badge = document.getElementById('ldr-status-badge');
    const lobby = document.getElementById('ldr-lobby-panel');
    const active = document.getElementById('ldr-active-panel');
    const codeDisp = document.getElementById('ldr-room-code-display');
    const countEl = document.getElementById('ldr-members-count');

    const inRoom = Boolean(roomCode);
    if (lobby) lobby.classList.toggle('hidden', inRoom);
    if (active) active.classList.toggle('hidden', !inRoom);
    if (badge) {
      badge.textContent = inRoom ? `${FF.i18n.t('ldrSynced')} (${roomCode})` : FF.i18n.t('ldrSolo');
    }
    if (codeDisp) codeDisp.textContent = roomCode || '------';
    if (countEl) countEl.textContent = `👥 ${memberCount} online`;
  }

  async function syncSlotsFromRoom(slots) {
    if (!slots || slots.length === lastSlotCount) return;
    lastSlotCount = slots.length;

    const state = FF.app.state;
    const loaded = await Promise.all(
      slots.slice(0, state.shotCount).map(
        (s) =>
          new Promise((res) => {
            const img = new Image();
            img.onload = () => res(img);
            img.onerror = () => res(null);
            img.src = s.dataUrl;
          })
      )
    );
    loaded.forEach((img, idx) => {
      if (img) state.photos[idx] = img;
    });
    FF.camera.renderSlotsAndPreview();
  }

  async function runSyncedCountdownAndUpload(countdownTarget, serverNow) {
    const msLeft = Math.max(500, countdownTarget - serverNow);
    const secs = Math.max(1, Math.min(4, Math.ceil(msLeft / 1000)));
    await FF.camera.runCountdown(secs);
    FF.camera.triggerScreenFlash();
    FF.camera.playShutterSound();

    const dataUrl = FF.camera.captureQuickDataUrl();
    if (dataUrl) {
      await apiPost('/api/room/photo', { code: roomCode, clientId, dataUrl });
    }
  }

  async function pollRoom() {
    if (!roomCode) return;
    try {
      const res = await fetch(`/api/room/state?code=${encodeURIComponent(roomCode)}&clientId=${encodeURIComponent(clientId)}`, {
        cache: 'no-store'
      });
      const data = await res.json();
      if (!data.ok) {
        leaveRoom();
        return;
      }

      updateUI(data.memberCount || 1);
      const room = data.room;

      if (room.roundId && room.roundId > handledRoundId && room.countdownTarget > data.serverNow - 1500) {
        handledRoundId = room.roundId;
        runSyncedCountdownAndUpload(room.countdownTarget, data.serverNow);
      }

      await syncSlotsFromRoom(room.slots);
    } catch {
      // Ignore transient network hiccup
    }
  }

  function startPolling() {
    stopPolling();
    pollTimer = setInterval(pollRoom, 900);
    pollRoom();
  }

  function stopPolling() {
    if (pollTimer) {
      clearInterval(pollTimer);
      pollTimer = null;
    }
  }

  async function createRoom() {
    if (location.protocol === 'file:') {
      FF.app.toast('⚠️ LDR Mode butuh server lokal. Jalankan: node server.js');
      return;
    }
    try {
      FF.app.toast('🔄 Membuat room...');
      const data = await apiPost('/api/room/create', {
        shotCount: FF.app.state.shotCount,
        selectedFrameId: FF.app.state.selectedFrameId
      });
      roomCode = data.code;
      clientId = data.clientId;
      handledRoundId = data.room.roundId || 0;
      lastSlotCount = 0;
      updateUI(1);
      startPolling();
      FF.app.toast(`✅ Room "${roomCode}" berhasil dibuat! Share kode ini ke teman Anda.`);
    } catch (err) {
      console.error('LDR create error:', err);
      FF.app.toast('❌ Gagal membuat room. Pastikan server berjalan (node server.js)');
    }
  }

  async function joinRoom(code) {
    const clean = String(code || '').trim().toUpperCase();
    if (!clean) {
      FF.app.toast('⚠️ Masukkan kode room terlebih dahulu');
      return;
    }
    if (location.protocol === 'file:') {
      FF.app.toast('⚠️ LDR Mode butuh server lokal. Jalankan: node server.js');
      return;
    }
    try {
      FF.app.toast(`🔄 Joining room ${clean}...`);
      const data = await apiPost('/api/room/join', { code: clean });
      roomCode = data.code;
      clientId = data.clientId;
      handledRoundId = data.room.roundId || 0;
      lastSlotCount = 0;
      updateUI(Object.keys(data.room.members || {}).length || 1);
      await syncSlotsFromRoom(data.room.slots);
      startPolling();
      FF.app.toast(`✅ Berhasil join room "${roomCode}"!`);
    } catch (err) {
      console.error('LDR join error:', err);
      FF.app.toast(`❌ Room "${clean}" tidak ditemukan atau sudah expired`);
    }
  }

  function leaveRoom() {
    stopPolling();
    const oldCode = roomCode;
    roomCode = '';
    clientId = '';
    handledRoundId = 0;
    lastSlotCount = 0;
    updateUI(1);
    if (oldCode) {
      FF.app.toast(`👋 Keluar dari room "${oldCode}"`);
    }
  }

  async function triggerSyncShoot() {
    if (!roomCode) {
      FF.app.toast('⚠️ Anda belum join room manapun');
      return;
    }
    try {
      FF.app.toast('📸 Memulai countdown sync untuk semua member...');
      await apiPost('/api/room/trigger', {
        code: roomCode,
        selectedFrameId: FF.app.state.selectedFrameId,
        shotCount: FF.app.state.shotCount
      });
      pollRoom();
    } catch (err) {
      console.error('LDR trigger error:', err);
      FF.app.toast('❌ Gagal trigger sync shoot. Room mungkin sudah ditutup.');
    }
  }

  function init() {
    const createBtn = document.getElementById('ldr-create-btn');
    const joinBtn = document.getElementById('ldr-join-btn');
    const codeInput = document.getElementById('ldr-code-input');
    const syncBtn = document.getElementById('ldr-sync-shoot-btn');
    const copyBtn = document.getElementById('ldr-copy-link-btn');
    const leaveBtn = document.getElementById('ldr-leave-btn');

    if (createBtn) createBtn.addEventListener('click', createRoom);
    if (joinBtn) joinBtn.addEventListener('click', () => joinRoom(codeInput.value));
    if (syncBtn) syncBtn.addEventListener('click', triggerSyncShoot);
    if (leaveBtn) leaveBtn.addEventListener('click', leaveRoom);

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const inviteUrl = `${location.origin}${location.pathname}?room=${roomCode}`;
        try {
          await navigator.clipboard.writeText(inviteUrl);
          FF.app.toast(FF.i18n.t('ldrLinkCopied'));
        } catch {
          FF.app.toast(inviteUrl);
        }
      });
    }

    // Auto-join if ?room=XXXXXX is in URL
    const params = new URLSearchParams(location.search);
    const urlRoom = params.get('room');
    if (urlRoom) {
      FF.app.navigate('booth');
      joinRoom(urlRoom);
    }
  }

  FF.ldr = {
    init,
    createRoom,
    joinRoom,
    leaveRoom
  };
})(window);
