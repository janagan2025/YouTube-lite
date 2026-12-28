(() => {
  'use strict';

  const LS_MODE = 'ylite.mode';
  const LS_INSTANCE = 'ylite.instance';
  const LS_INSTANCES = 'ylite.instances';
  const LS_INSTANCES_TS = 'ylite.instancesTs';

  // Curated fallback instances (public, ad-free frontends).
  const DEFAULT_INSTANCES = [
    { name: 'yewtu.be', type: 'invidious', base: 'https://yewtu.be' },
    { name: 'invidious.privacyredirect.com', type: 'invidious', base: 'https://invidious.privacyredirect.com' },
    { name: 'iv.melmac.space', type: 'invidious', base: 'https://iv.melmac.space' },
    { name: 'invidious.nerdvpn.de', type: 'invidious', base: 'https://invidious.nerdvpn.de' },
    { name: 'piped.video', type: 'piped', base: 'https://piped.video' },
    { name: 'piped.kavin.rocks', type: 'piped', base: 'https://piped.kavin.rocks' }
  ];

  // ---- DOM refs ----
  const form = document.getElementById('searchForm');
  const input = document.getElementById('searchInput');
  const modeButtons = document.querySelectorAll('.mode-btn');
  const modeSubtitle = document.getElementById('modeSubtitle');
  const modeNote = document.getElementById('modeNote');
  const instanceRow = document.getElementById('instanceRow');
  const instanceSelect = document.getElementById('instanceSelect');
  const refreshInstances = document.getElementById('refreshInstances');
  const tiles = document.querySelectorAll('a[data-link]');
  const installBtn = document.getElementById('installBtn');

  // ---- State ----
  let mode = localStorage.getItem(LS_MODE) || 'youtube';
  let instances = loadInstances();
  let currentInstance = localStorage.getItem(LS_INSTANCE) || '';

  function loadInstances() {
    try {
      const raw = localStorage.getItem(LS_INSTANCES);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr) && arr.length) return arr;
      }
    } catch (_) {}
    return DEFAULT_INSTANCES.slice();
  }

  function saveInstances(arr) {
    try { localStorage.setItem(LS_INSTANCES, JSON.stringify(arr)); } catch (_) {}
    try { localStorage.setItem(LS_INSTANCES_TS, String(Date.now())); } catch (_) {}
  }

  // ---- Mode logic ----
  function setMode(next) {
    mode = next === 'adfree' ? 'adfree' : 'youtube';
    localStorage.setItem(LS_MODE, mode);

    modeButtons.forEach(btn => {
      const isActive = btn.dataset.mode === mode;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    if (mode === 'adfree') {
      modeSubtitle.textContent = 'Ad-Free mode — Invidious/Piped proxy வழியாக YouTube. Ads block ஆகும்.';
      instanceRow.hidden = false;
      rebuildInstanceSelect();
      updateTileLinks();
    } else {
      modeSubtitle.textContent = 'Native YouTube mode — ads may appear. Ad-free mode-க்கு மேலே மாற்றவும்.';
      instanceRow.hidden = true;
      updateTileLinks();
    }
  }

  // ---- Instance handling ----
  function rebuildInstanceSelect() {
    if (!instances.length) {
      instances = DEFAULT_INSTANCES.slice();
    }
    if (!currentInstance || !instances.some(i => i.base === currentInstance)) {
      currentInstance = instances[0].base;
      localStorage.setItem(LS_INSTANCE, currentInstance);
    }
    instanceSelect.innerHTML = '';
    instances.forEach(inst => {
      const opt = document.createElement('option');
      opt.value = inst.base;
      opt.textContent = `${inst.name} (${inst.type})`;
      if (inst.base === currentInstance) opt.selected = true;
      instanceSelect.appendChild(opt);
    });
  }

  function currentInstanceObj() {
    return instances.find(i => i.base === currentInstance) || instances[0] || DEFAULT_INSTANCES[0];
  }

  // Build ad-free equivalent URL for a given native YouTube URL.
  function toAdFreeUrl(nativeUrl) {
    const inst = currentInstanceObj();
    try {
      const u = new URL(nativeUrl);
      const host = u.hostname;

      // YouTube Music -> Invidious has no music UI; fall back to piped music if piped, else music.youtube.com via DNS.
      if (host === 'music.youtube.com') {
        return nativeUrl; // keep native; user needs DNS for music ads
      }

      if (host === 'www.youtube.com' || host === 'youtube.com' || host === 'm.youtube.com') {
        const p = u.pathname;
        // Root / home
        if (p === '/' || p === '') {
          return inst.base + '/';
        }
        // Search
        if (p === '/results') {
          const q = u.searchParams.get('search_query') || '';
          if (inst.type === 'piped') {
            return `${inst.base}/results?search_query=${encodeURIComponent(q)}`;
          }
          return `${inst.base}/search?q=${encodeURIComponent(q)}`;
        }
        // Subscriptions
        if (p.startsWith('/feed/subscriptions')) {
          if (inst.type === 'piped') {
            return `${inst.base}/feed/subscriptions`;
          }
          return `${inst.base}/feed/subscriptions`;
        }
        // Library / history
        if (p.startsWith('/feed/library') || p.startsWith('/feed/history')) {
          if (inst.type === 'piped') {
            return `${inst.base}/feed/history`;
          }
          return `${inst.base}/feed/history`;
        }
        // Watch / other — pass path through
        return inst.base + p + (u.search || '');
      }
      return nativeUrl;
    } catch (_) {
      return nativeUrl;
    }
  }

  // Update tile hrefs based on mode.
  function updateTileLinks() {
    tiles.forEach(tile => {
      const key = tile.dataset.link;
      const nativeMap = {
        home: 'https://www.youtube.com/',
        music: 'https://music.youtube.com/',
        subs: 'https://www.youtube.com/feed/subscriptions',
        library: 'https://www.youtube.com/feed/library'
      };
      const native = nativeMap[key];
      if (!native) return;
      if (mode === 'adfree' && key !== 'music') {
        tile.href = toAdFreeUrl(native);
      } else {
        tile.href = native;
      }
    });
  }

  // ---- Search ----
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const query = input.value.trim();
    if (!query) return;

    if (mode === 'adfree') {
      const inst = currentInstanceObj();
      const target = inst.type === 'piped'
        ? `${inst.base}/results?search_query=${encodeURIComponent(query)}`
        : `${inst.base}/search?q=${encodeURIComponent(query)}`;
      location.href = target;
    } else {
      location.href = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(query);
    }
  });

  // ---- Mode button wiring ----
  modeButtons.forEach(btn => {
    btn.addEventListener('click', () => setMode(btn.dataset.mode));
  });

  // ---- Instance change ----
  instanceSelect.addEventListener('change', () => {
    currentInstance = instanceSelect.value;
    localStorage.setItem(LS_INSTANCE, currentInstance);
    updateTileLinks();
  });

  // ---- Optional: fetch Invidious public instances list ----
  async function refreshInstanceList() {
    try {
      const res = await fetch('https://api.invidious.io/instances.json?sort_by=health', { cache: 'no-store' });
      if (!res.ok) throw new Error('bad status');
      const data = await res.json();
      const fetched = [];
      data.forEach(row => {
        const [name, meta] = row;
        if (meta && meta.type === 'https' && meta.api !== false) {
          fetched.push({ name, type: 'invidious', base: `https://${name}` });
        }
      });
      if (fetched.length) {
        instances = fetched.slice(0, 8).concat(DEFAULT_INSTANCES.filter(d => d.type === 'piped'));
        saveInstances(instances);
        rebuildInstanceSelect();
        updateTileLinks();
        modeNote.textContent = `Instance list refreshed (${fetched.length} Invidious instances found).`;
        setTimeout(() => {
          modeNote.textContent = 'Ad-Free mode third-party server (Invidious/Piped) வழியாக YouTube-ஐ proxy செய்யும். Ads block ஆகும், ஆனால் server reliability மாறக்கூடும்.';
        }, 4000);
      }
    } catch (_) {
      modeNote.textContent = 'Instance refresh தோல்வி. Default instances பயன்படுத்தப்படும்.';
    }
  }

  refreshInstances.addEventListener('click', refreshInstanceList);

  // ---- Install prompt (Chrome + Brave) ----
  let installPrompt = null;

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    installPrompt = event;
    installBtn.hidden = false;
  });

  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    installBtn.hidden = true;
  });

  installBtn.addEventListener('click', async () => {
    if (!installPrompt) return;
    const promptEvent = installPrompt;
    installPrompt = null;
    installBtn.hidden = true;
    promptEvent.prompt();
    try { await promptEvent.userChoice; } catch (_) {}
  });

  // ---- Service worker ----
  const isSecure =
    location.protocol === 'https:' ||
    location.hostname === 'localhost' ||
    location.hostname === '127.0.0.1';

  if ('serviceWorker' in navigator && isSecure) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // ---- Init ----
  setMode(mode);
  updateTileLinks();
})();
