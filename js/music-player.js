/* =========================================================
   FUNFRAME STUDIO – Background Music Player
   Local MP3 playback with persistent user preference
   ========================================================= */
(function (global) {
  const FF = (global.FunFrame = global.FunFrame || {});
  const audio = document.getElementById('background-music');
  let initialized = false;
  const unlockEvents = ['pointerdown', 'keydown', 'touchstart'];

  function removeUnlockListener() {
    unlockEvents.forEach((eventName) => {
      document.removeEventListener(eventName, unlockMusic);
    });
  }

  async function unlockMusic() {
    if (localStorage.getItem('funframe_music_enabled') === 'false') {
      removeUnlockListener();
      return;
    }

    audio.muted = false;
    await playMusic({ announce: false });
  }

  function addUnlockListener() {
    unlockEvents.forEach((eventName) => {
      document.addEventListener(eventName, unlockMusic, { once: true });
    });
  }

  function toast(message) {
    if (FF.app && FF.app.toast) FF.app.toast(message);
  }

  function updateMusicButton(playing) {
    const labels = [
      document.getElementById('music-toggle-btn'),
      document.getElementById('mobile-music-btn')
    ];

    labels.forEach((button) => {
      if (!button) return;
      button.innerHTML = playing ? '🔊 Music ON' : '🔇 Music OFF';
      button.classList.toggle('active', playing);
      button.setAttribute('aria-pressed', String(playing));
    });
  }

  async function playMusic(options = {}) {
    if (!audio) {
      console.error('Background music element was not found');
      return;
    }

    try {
      if (options.autoplayMuted) {
        audio.muted = true;
      } else {
        audio.muted = false;
      }

      await audio.play();

      if (options.autoplayMuted) {
        audio.muted = false;
      }

      removeUnlockListener();
      updateMusicButton(true);
      localStorage.setItem('funframe_music_enabled', 'true');
      if (options.announce !== false) toast('🎵 Music ON');
    } catch (err) {
      updateMusicButton(false);
      console.error('Unable to play background music:', err);
      if (err.name === 'NotAllowedError') addUnlockListener();
      if (options.announce !== false) {
        toast(err.name === 'NotAllowedError'
          ? 'Tap Music again to start playback'
          : 'Unable to play background music');
      }
    }
  }

  function pauseMusic(options = {}) {
    if (!audio) return;
    audio.pause();
    removeUnlockListener();
    updateMusicButton(false);
    localStorage.setItem('funframe_music_enabled', 'false');
    if (options.announce !== false) toast('🔇 Music OFF');
  }

  function toggleMusic() {
    if (audio && !audio.paused) {
      pauseMusic();
    } else {
      playMusic();
    }
  }

  function init() {
    if (initialized || !audio) return;
    initialized = true;

    audio.volume = 0.3;
    audio.loop = true;

    ['music-toggle-btn', 'mobile-music-btn'].forEach((id) => {
      const button = document.getElementById(id);
      if (!button) return;
      button.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        toggleMusic();
      });
    });

    audio.addEventListener('play', () => updateMusicButton(true));
    audio.addEventListener('pause', () => updateMusicButton(false));
    audio.addEventListener('error', () => {
      console.error('Background music could not be loaded');
      updateMusicButton(false);
    });

    const musicPref = localStorage.getItem('funframe_music_enabled');
    if (musicPref === 'false') {
      updateMusicButton(false);
    } else {
      playMusic({ announce: false, autoplayMuted: true });
    }
  }

  FF.music = {
    init,
    play: playMusic,
    pause: pauseMusic,
    toggle: toggleMusic,
    isPlaying: () => Boolean(audio && !audio.paused)
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
