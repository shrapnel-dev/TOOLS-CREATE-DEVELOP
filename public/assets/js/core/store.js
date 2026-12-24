export const store = {
  read(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  },

  write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      if (e && e.name === 'QuotaExceededError') {
        window.dispatchEvent(new CustomEvent('sl:storage-full'));
      }
      return false;
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      return;
    }
  },
};

export const settings = {
  key: 'sl:settings',
  defaults: { theme: 'auto', fontSize: 'medium', showPersonalRows: true },

  get() {
    return { ...this.defaults, ...store.read(this.key, {}) };
  },

  patch(changes) {
    const next = { ...this.get(), ...changes };
    store.write(this.key, next);
    return next;
  },
};
