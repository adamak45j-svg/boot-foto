/* =========================================================
   FUNFRAME STUDIO – Camera Photobooth & Gallery Controller
   MediaDevices API, countdown, mirror, flash, audio shutter,
   multi-shot session, retake slot, and gallery upload.
   ========================================================= */
(function (global) {
  const FF = (global.FunFrame = global.FunFrame || {});

  let stream = null;
  let facingMode = 'user';
  let selectedDeviceId = '';
  let isMirrored = true;
  let flashEnabled = false;
  let soundEnabled = true;
  let timerSeconds = 3;
  let isCapturing = false;
  let targetSlotForSingleRetake = null;
  let audioCtx = null;

  function playTone(freq, duration, type = 'sine', gainVal = 0.08) {
    if (!soundEnabled) return;
    try {
      const AudioCtx = global.AudioContext || global.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtx) audioCtx = new AudioCtx();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch {
      // Ignore audio blocks
    }
  }

  function playShutterSound() {
    playTone(960, 0.06, 'triangle', 0.12);
    setTimeout(() => playTone(620, 0.08, 'sine', 0.08), 45);
  }

  function triggerScreenFlash() {
    if (!flashEnabled) return;
    const flashEl = document.getElementById('screen-flash');
    if (flashEl) {
      flashEl.classList.add('active');
      setTimeout(() => flashEl.classList.remove('active'), 170);
    }
  }

  async function setHardwareTorch(on) {
    if (!stream) return;
    const track = stream.getVideoTracks()[0];
    if (!track || !track.getCapabilities) return;
    try {
      const caps = track.getCapabilities();
      if (caps.torch) {
        await track.applyConstraints({ advanced: [{ torch: on }] });
      }
    } catch {
      // Torch not supported on this device/browser
    }
  }

  async function populateCameraList() {
    const select = document.getElementById('camera-device-select');
    if (!select || !navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return;
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const videoInputs = devices.filter((d) => d.kind === 'videoinput');
      select.innerHTML = '';
      if (videoInputs.length === 0) {
        select.classList.add('hidden');
        return;
      }
      select.classList.remove('hidden');
      videoInputs.forEach((dev, idx) => {
        const opt = document.createElement('option');
        opt.value = dev.deviceId;
        opt.textContent = dev.label || `Camera ${idx + 1}`;
        if (dev.deviceId === selectedDeviceId) opt.selected = true;
        select.appendChild(opt);
      });
    } catch {
      // Ignore enumeration failure
    }
  }

  async function startCamera() {
    const video = document.getElementById('camera-video');
    const placeholder = document.getElementById('camera-placeholder');
    const titleEl = document.getElementById('camera-status-title');

    stopCamera();

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (placeholder) placeholder.classList.remove('hidden');
      if (titleEl) titleEl.textContent = FF.i18n.t('toastCamError');
      return false;
    }

    const constraints = {
      audio: false,
      video: selectedDeviceId
        ? { deviceId: { exact: selectedDeviceId }, width: { ideal: 1600 }, height: { ideal: 1200 } }
        : { facingMode, width: { ideal: 1600 }, height: { ideal: 1200 } }
    };

    try {
      stream = await navigator.mediaDevices.getUserMedia(constraints);
      video.srcObject = stream;
      await video.play();
      if (placeholder) placeholder.classList.add('hidden');

      const track = stream.getVideoTracks()[0];
      if (track && track.getSettings) {
        const settings = track.getSettings();
        if (settings.deviceId) selectedDeviceId = settings.deviceId;
      }
      await populateCameraList();
      return true;
    } catch (err) {
      if (placeholder) placeholder.classList.remove('hidden');
      if (titleEl) titleEl.textContent = FF.i18n.t('toastCamError');
      return false;
    }
  }

  function stopCamera() {
    if (stream) {
      stream.getTracks().forEach((t) => t.stop());
      stream = null;
    }
  }

  function runCountdown(seconds) {
    return new Promise((resolve) => {
      if (!seconds || seconds <= 0) {
        resolve();
        return;
      }
      const overlay = document.getElementById('countdown-overlay');
      const numEl = document.getElementById('countdown-number');
      overlay.classList.remove('hidden');

      let remaining = seconds;
      numEl.textContent = remaining;
      playTone(540, 0.12);

      const timer = setInterval(() => {
        remaining -= 1;
        if (remaining <= 0) {
          clearInterval(timer);
          overlay.classList.add('hidden');
          resolve();
        } else {
          numEl.textContent = remaining;
          playTone(540, 0.12);
        }
      }, 950);
    });
  }

  function captureFrameFromVideo() {
    const video = document.getElementById('camera-video');
    if (!video || !video.videoWidth) return null;

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');

    if (isMirrored) {
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const img = new Image();
    img.src = canvas.toDataURL('image/jpeg', 0.92);
    return img;
  }

  async function recordFlipbookClip() {
    const pill = document.getElementById('flipbook-recording-pill');
    if (pill) pill.classList.remove('hidden');
    const frames = [];
    const totalFrames = 12;
    const intervalMs = 135;

    for (let i = 0; i < totalFrames; i++) {
      const img = captureFrameFromVideo();
      if (img) {
        await new Promise((res) => {
          img.onload = res;
          img.onerror = res;
        });
        frames.push(img);
      }
      if (i < totalFrames - 1) {
        await new Promise((r) => setTimeout(r, intervalMs));
      }
    }
    if (pill) pill.classList.add('hidden');
    return frames;
  }

  async function captureSlot(slotIdx) {
    const state = FF.app.state;
    if (state.captureMode === 'flipbook') {
      playShutterSound();
      const clip = await recordFlipbookClip();
      if (clip.length) {
        state.motionClips[slotIdx] = clip;
        state.photos[slotIdx] = clip[Math.floor(clip.length / 2)];
        renderSlotsAndPreview();
      }
      return;
    }

    if (flashEnabled) await setHardwareTorch(true);
    triggerScreenFlash();
    playShutterSound();

    const img = captureFrameFromVideo();
    if (flashEnabled) setTimeout(() => setHardwareTorch(false), 220);

    if (img) {
      await new Promise((res) => {
        img.onload = () => {
          state.motionClips[slotIdx] = null;
          state.photos[slotIdx] = img;
          renderSlotsAndPreview();
          res();
        };
      });
    }
  }

  async function takeSingleShot(explicitSlotIndex = null) {
    if (isCapturing) return;
    const video = document.getElementById('camera-video');
    if (!stream || !video.videoWidth) {
      const ok = await startCamera();
      if (!ok) {
        FF.app.toast(FF.i18n.t('toastCamError'));
        return;
      }
    }

    const state = FF.app.state;
    let slotIdx = explicitSlotIndex !== null ? explicitSlotIndex : targetSlotForSingleRetake;
    if (slotIdx === null || slotIdx === undefined) {
      slotIdx = state.photos.findIndex((p) => !p);
      if (slotIdx === -1) slotIdx = state.shotCount - 1;
    }

    isCapturing = true;
    try {
      await runCountdown(timerSeconds);
      await captureSlot(slotIdx);
      targetSlotForSingleRetake = null;
    } finally {
      isCapturing = false;
    }
  }

  async function runAutoBurst() {
    if (isCapturing) return;
    const video = document.getElementById('camera-video');
    if (!stream || !video.videoWidth) {
      const ok = await startCamera();
      if (!ok) {
        FF.app.toast(FF.i18n.t('toastCamError'));
        return;
      }
    }

    const state = FF.app.state;
    isCapturing = true;
    try {
      for (let i = 0; i < state.shotCount; i++) {
        if (state.photos[i]) continue;
        await runCountdown(timerSeconds || 2);
        await captureSlot(i);
      }
    } finally {
      isCapturing = false;
    }
  }

  function loadFilesIntoSlots(files, startSlotIndex = null) {
    if (!files || !files.length) return;
    const state = FF.app.state;

    Array.from(files).forEach((file, offset) => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          let idx;
          if (startSlotIndex !== null && offset === 0) {
            idx = startSlotIndex;
          } else {
            idx = state.photos.findIndex((p) => !p);
            if (idx === -1) idx = offset % state.shotCount;
          }
          state.photos[idx] = img;
          FF.camera.renderSlotsAndPreview();
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function renderSlotsAndPreview() {
    const state = FF.app.state;
    const grid = document.getElementById('captured-slots-grid');
    const counter = document.getElementById('booth-shot-counter');
    const proceedBtn = document.getElementById('go-to-editor-btn');
    const retakeAllBtn = document.getElementById('retake-all-btn');

    const filledCount = state.photos.slice(0, state.shotCount).filter(Boolean).length;
    if (counter) {
      counter.textContent = FF.i18n.t('photoProgress', { done: filledCount, total: state.shotCount });
    }
    if (proceedBtn) proceedBtn.disabled = filledCount === 0;
    if (retakeAllBtn) retakeAllBtn.classList.toggle('hidden', filledCount === 0);

    if (grid) {
      grid.innerHTML = '';
      for (let i = 0; i < state.shotCount; i++) {
        const tile = document.createElement('div');
        tile.className = 'slot-tile' + (state.photos[i] ? ' filled' : '');
        if (state.photos[i]) {
          const imgEl = document.createElement('img');
          imgEl.src = state.photos[i].src;
          imgEl.alt = `Shot ${i + 1}`;
          tile.appendChild(imgEl);

          const badge = document.createElement('span');
          badge.className = 'slot-badge';
          badge.textContent = state.motionClips[i] ? `🎬 #${i + 1}` : `#${i + 1}`;
          tile.appendChild(badge);

          const overlay = document.createElement('div');
          overlay.className = 'slot-retake-overlay';
          overlay.innerHTML = `<span>🔁 ${FF.i18n.t('slotRetakeHint')}</span>`;
          tile.appendChild(overlay);

          tile.addEventListener('click', () => {
            if (stream) {
              takeSingleShot(i);
            } else {
              targetSlotForSingleRetake = i;
              document.getElementById('single-slot-upload').click();
            }
          });
        } else {
          tile.innerHTML = `<div>📷</div><div>${FF.i18n.t('slotEmpty', { n: i + 1 })}</div><small>${FF.i18n.t('slotClickHint')}</small>`;
          tile.addEventListener('click', () => {
            if (stream) {
              takeSingleShot(i);
            } else {
              targetSlotForSingleRetake = i;
              document.getElementById('single-slot-upload').click();
            }
          });
        }
        grid.appendChild(tile);
      }
    }

    // Update live mini strip preview in booth sidebar
    const miniCanvas = document.getElementById('booth-live-preview-canvas');
    if (miniCanvas) {
      const frame = FF.framesData.getById(state.selectedFrameId);
      FF.renderer.renderComposite(miniCanvas, {
        frame,
        photos: state.photos.slice(0, state.shotCount),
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

    // Update active frame pill on camera viewport
    const frame = FF.framesData.getById(state.selectedFrameId);
    const pillEmoji = document.getElementById('booth-frame-emoji');
    const pillName = document.getElementById('booth-frame-name');
    if (pillEmoji) pillEmoji.textContent = frame.emoji;
    if (pillName) pillName.textContent = frame.name;
  }

  function init() {
    const mirrorBtn = document.getElementById('toggle-mirror-btn');
    const flashBtn = document.getElementById('toggle-flash-btn');
    const soundBtn = document.getElementById('toggle-sound-btn');
    const flipBtn = document.getElementById('switch-camera-btn');
    const retryBtn = document.getElementById('retry-camera-btn');
    const devSelect = document.getElementById('camera-device-select');
    const takeBtn = document.getElementById('take-photo-btn');
    const autoBtn = document.getElementById('auto-session-btn');
    const retakeAllBtn = document.getElementById('retake-all-btn');
    const videoEl = document.getElementById('camera-video');

    if (mirrorBtn) {
      mirrorBtn.addEventListener('click', () => {
        isMirrored = !isMirrored;
        mirrorBtn.classList.toggle('active', isMirrored);
        videoEl.classList.toggle('mirrored', isMirrored);
      });
    }

    if (flashBtn) {
      flashBtn.addEventListener('click', () => {
        flashEnabled = !flashEnabled;
        flashBtn.classList.toggle('active', flashEnabled);
      });
    }

    if (soundBtn) {
      soundBtn.addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        soundBtn.classList.toggle('active', soundEnabled);
      });
    }

    if (flipBtn) {
      flipBtn.addEventListener('click', () => {
        facingMode = facingMode === 'user' ? 'environment' : 'user';
        selectedDeviceId = '';
        isMirrored = facingMode === 'user';
        if (mirrorBtn) mirrorBtn.classList.toggle('active', isMirrored);
        videoEl.classList.toggle('mirrored', isMirrored);
        startCamera();
      });
    }

    if (retryBtn) retryBtn.addEventListener('click', startCamera);

    if (devSelect) {
      devSelect.addEventListener('change', (e) => {
        selectedDeviceId = e.target.value;
        startCamera();
      });
    }

    if (takeBtn) takeBtn.addEventListener('click', () => takeSingleShot());
    if (autoBtn) autoBtn.addEventListener('click', runAutoBurst);

    if (retakeAllBtn) {
      retakeAllBtn.addEventListener('click', () => {
        FF.app.state.photos = [null, null, null, null];
        FF.app.state.motionClips = [null, null, null, null];
        renderSlotsAndPreview();
      });
    }

    // Gallery uploads
    ['gallery-upload-input', 'gallery-upload-bar'].forEach((id) => {
      const inp = document.getElementById(id);
      if (inp) {
        inp.addEventListener('change', (e) => {
          loadFilesIntoSlots(e.target.files);
          e.target.value = '';
        });
      }
    });

    const singleUpload = document.getElementById('single-slot-upload');
    if (singleUpload) {
      singleUpload.addEventListener('change', (e) => {
        loadFilesIntoSlots(e.target.files, targetSlotForSingleRetake);
        targetSlotForSingleRetake = null;
        e.target.value = '';
      });
    }

    // Shot count selector (1, 2, 3, 4)
    document.querySelectorAll('#shot-count-selector .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#shot-count-selector .seg-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const count = Number(btn.dataset.shots);
        FF.app.state.shotCount = count;

        const gridBtn = document.getElementById('grid-layout-btn');
        if (gridBtn) {
          gridBtn.disabled = count !== 4;
          if (count !== 4 && FF.app.state.layoutMode === 'grid') {
            FF.app.state.layoutMode = 'strip';
            document.querySelectorAll('#layout-mode-selector .seg-btn').forEach((b) => {
              b.classList.toggle('active', b.dataset.layout === 'strip');
            });
          }
        }
        renderSlotsAndPreview();
      });
    });

    // Layout selector (Strip / 2x2 Grid)
    document.querySelectorAll('#layout-mode-selector .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        document.querySelectorAll('#layout-mode-selector .seg-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        FF.app.state.layoutMode = btn.dataset.layout;
        renderSlotsAndPreview();
      });
    });

    // Timer selector
    document.querySelectorAll('#timer-selector .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#timer-selector .seg-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        timerSeconds = Number(btn.dataset.timer);
      });
    });

    // Capture Mode selector (Photo vs Flipbook)
    document.querySelectorAll('#capture-mode-selector .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#capture-mode-selector .seg-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        FF.app.state.captureMode = btn.dataset.captureMode;
      });
    });

    // Spacebar shutter shortcut when in booth view
    document.addEventListener('keydown', (e) => {
      if (e.code === 'Space' && FF.app.state.currentView === 'booth' && document.activeElement.tagName !== 'INPUT') {
        e.preventDefault();
        takeSingleShot();
      }
    });
  }

  function captureQuickDataUrl() {
    const video = document.getElementById('camera-video');
    const c = document.createElement('canvas');
    if (stream && video && video.videoWidth) {
      const w = 640;
      const h = Math.round((video.videoHeight / video.videoWidth) * w);
      c.width = w;
      c.height = h;
      const ctx = c.getContext('2d');
      if (isMirrored) {
        ctx.translate(w, 0);
        ctx.scale(-1, 1);
      }
      ctx.drawImage(video, 0, 0, w, h);
      return c.toDataURL('image/jpeg', 0.85);
    }
    // Fallback if participant has no webcam connected
    const sample = FF.illustrations.getSampleImages()[Math.floor(Math.random() * 4)];
    return sample.toDataURL('image/jpeg', 0.85);
  }

  FF.camera = {
    init,
    startCamera,
    stopCamera,
    renderSlotsAndPreview,
    runCountdown,
    captureQuickDataUrl,
    playShutterSound,
    triggerScreenFlash
  };
})(window);
