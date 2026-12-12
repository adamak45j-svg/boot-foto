/* =========================================================
   FUNFRAME STUDIO – LocalStorage Preferences & Collections
   ========================================================= */
(function (global) {
  const FF = (global.FunFrame = global.FunFrame || {});
  const KEYS = {
    THEME: 'funframe_theme',
    LANG: 'funframe_lang',
    FAVORITES: 'funframe_favorites',
    RECENT: 'funframe_recent_frames'
  };

  function safeGet(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function safeSet(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore quota or private mode errors gracefully
    }
  }

  FF.storage = {
    getTheme() {
      return safeGet(KEYS.THEME, 'light');
    },
    setTheme(theme) {
      safeSet(KEYS.THEME, theme);
    },
    getLang() {
      return safeGet(KEYS.LANG, 'en');
    },
    setLang(lang) {
      safeSet(KEYS.LANG, lang);
    },
    getFavorites() {
      return safeGet(KEYS.FAVORITES, []);
    },
    isFavorite(frameId) {
      return this.getFavorites().includes(frameId);
    },
    toggleFavorite(frameId) {
      const favs = this.getFavorites();
      const idx = favs.indexOf(frameId);
      let added = false;
      if (idx === -1) {
        favs.unshift(frameId);
        added = true;
      } else {
        favs.splice(idx, 1);
      }
      safeSet(KEYS.FAVORITES, favs);
      return added;
    },
    getRecentFrames() {
      return safeGet(KEYS.RECENT, []);
    },
    addRecentFrame(frameId) {
      let recent = this.getRecentFrames().filter((id) => id !== frameId);
      recent.unshift(frameId);
      if (recent.length > 16) recent = recent.slice(0, 16);
      safeSet(KEYS.RECENT, recent);
    }
  };
})(window);
