/* =========================================================
   PRONTO v7 — Studio Edition IndexedDB Storage Engine
   Stores: vocab, srs, meta, settings, journal, customTexts
   Seamless migration from v6, v5, v4, v3 & v2
   ========================================================= */

const ProntoDB = (() => {
  const DB_NAME = 'ProntoItalianaDB';
  const DB_VERSION = 1;
  const STORE_NAME = 'appState';
  const STATE_KEY = 'main_v7';
  const LEGACY_KEYS = ['main_v6', 'main_v5', 'main_v4', 'main_v3'];

  const MIRROR_V7 = 'pronto_it_mirror_v7';
  const LEGACY_MIRRORS = ['pronto_it_mirror_v6', 'pronto_it_mirror_v5', 'pronto_it_mirror_v4', 'pronto_it_mirror_v3'];
  const V2_KEYS = {
    VOCAB: 'pronto_it_vocab_v2',
    SRS: 'pronto_it_srs_v2',
    META: 'pronto_it_meta_v2',
    SETTINGS: 'pronto_it_settings_v2'
  };

  let dbInstance = null;
  let isPersistent = false;
  let engineLabel = 'IndexedDB';

  function openDB() {
    return new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) {
        engineLabel = 'localStorage';
        return reject(new Error('IndexedDB unavailable'));
      }
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME);
      };
      req.onsuccess = (e) => { dbInstance = e.target.result; resolve(dbInstance); };
      req.onerror = () => { engineLabel = 'localStorage'; reject(req.error); };
    });
  }

  async function requestPersistence() {
    try {
      if (navigator.storage && navigator.storage.persist) {
        isPersistent = await navigator.storage.persist();
      }
    } catch (e) { isPersistent = false; }
    return isPersistent;
  }

  function idbGet(key) {
    return new Promise((resolve, reject) => {
      if (!dbInstance) return reject(new Error('No DB'));
      const tx = dbInstance.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  }

  function idbSet(key, value) {
    return new Promise((resolve, reject) => {
      if (!dbInstance) return reject(new Error('No DB'));
      const tx = dbInstance.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(value, key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  }

  function readLegacyLocal() {
    for (const k of LEGACY_MIRRORS) {
      try {
        const d = JSON.parse(localStorage.getItem(k));
        if (d && typeof d === 'object') return Object.assign({}, d, { migrated: true });
      } catch (e) {}
    }
    try {
      const v = JSON.parse(localStorage.getItem(V2_KEYS.VOCAB));
      const s = JSON.parse(localStorage.getItem(V2_KEYS.SRS));
      const m = JSON.parse(localStorage.getItem(V2_KEYS.META));
      const st = JSON.parse(localStorage.getItem(V2_KEYS.SETTINGS));
      if (v || s || m || st) return { vocab: v, srs: s, meta: m, settings: st, migrated: true };
    } catch (e) {}
    return null;
  }

  async function load() {
    await requestPersistence();
    let data = null;
    try {
      await openDB();
      data = await idbGet(STATE_KEY);
      if (!data) {
        for (const lk of LEGACY_KEYS) {
          const old = await idbGet(lk);
          if (old) { data = Object.assign({}, old, { migrated: true }); break; }
        }
      }
    } catch (e) { engineLabel = 'localStorage'; }

    if (!data) {
      try {
        const m7 = JSON.parse(localStorage.getItem(MIRROR_V7));
        if (m7 && typeof m7 === 'object') data = m7;
      } catch (e) {}
    }
    if (!data) data = readLegacyLocal();
    return data;
  }

  async function save(payload) {
    try { localStorage.setItem(MIRROR_V7, JSON.stringify(payload)); } catch (e) {}
    if (dbInstance) {
      try { await idbSet(STATE_KEY, payload); } catch (e) {}
    }
  }

  return {
    load,
    save,
    getStatus: () => ({ engine: engineLabel, persistent: isPersistent })
  };
})();
