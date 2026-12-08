/* ═══ RAZARA · tampilan baru (Nov 2026) ═══
   Layar pembuka + 4 tab (Beranda · Jelajah · Sehat · Kita) + menu bawah.
   Kartu-kartu lama TETEP dibikin sama kodenya masing-masing — file ini cuma nentuin kartu mana tampil di tab mana
   (pakai data-pane + CSS order), jadi semua fitur lama tetep jalan. */
(function () {
  if (window.__u2) return;
  const $ = id => document.getElementById(id);
  const home = $('home'); if (!home) return;
  const g = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const sv = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const ss = { get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} } };
  const me = () => (window.Who && Who.me && Who.me()) || g('berdua-me', 'Dara');
  const other = () => me() === 'Razan' ? 'Dara' : 'Razan';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const vib = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
  const TABS = ['beranda', 'jelajah', 'sehat', 'kita'];
  const JADIAN0 = new Date(2025, 4, 10);
  const hariKe = () => { const t = new Date(); t.setHours(0, 0, 0, 0); return Math.round((t - JADIAN0) / 864e5); };
  const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  document.documentElement.classList.add('ui2');

  // 🌅 layar pembuka ada di pembuka.js (dimuat paling awal biar ga kedip layar lama)
  const sapa = () => window.Pembuka ? Pembuka.sapa() : ['Halo', '🤍'];

  // ══════════ 🧱 KERANGKA ══════════
  const el = (cls, pane, ord, html, tag) => { const e = document.createElement(tag || 'div'); e.className = cls; e.dataset.pane = pane; e.style.order = ord; e.dataset.u2 = '1'; if (html != null) e.innerHTML = html; home.appendChild(e); return e; };
  const top = el('u2-top', 'beranda', 1, `<button class="u2-av" id="u2-av" aria-label="Ganti orang"></button><div class="u2-hi"><small id="u2-sp"></small><b id="u2-nm"></b></div>
    <div class="u2-ic"><button id="u2-mu" aria-label="Musik">🎵</button><button id="u2-ch" aria-label="Chat">💬<em id="u2-chn"></em></button><button id="u2-ib" aria-label="Kiriman">🔔<em id="u2-ibn"></em></button></div>`);
  const lblBuat = el('u2-lbl', 'beranda', 15, '<span>Buat kamu hari ini</span>');
  const tilesEl = el('u2-tiles', 'beranda', 17, '');
  el('u2-lbl', 'beranda', 39, '<span>🏃 Sehat &amp; Jadwal</span><a href="#sehat">Buka →</a>');
  const shCard = el('u2-card u2-sh', 'beranda', 40, '');
  // 🧸 maskot Razara (dua blob) + kartu "Misi hari ini"
  if (!$('rzm-defs')) document.body.insertAdjacentHTML('beforeend', '<svg id="rzm-defs" width="0" height="0" style="position:absolute" aria-hidden="true"><defs><radialGradient id="rzm-gp" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#ffd3de"/><stop offset=".6" stop-color="#ff9fb8"/><stop offset="1" stop-color="#f27a9c"/></radialGradient><radialGradient id="rzm-gb" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#cfe2ff"/><stop offset=".6" stop-color="#8fb6fb"/><stop offset="1" stop-color="#6c93ec"/></radialGradient><symbol id="rzm-pk" viewBox="0 0 80 84"><ellipse cx="22" cy="18" rx="9" ry="15" fill="url(#rzm-gp)" transform="rotate(-10 22 18)"/><ellipse cx="55" cy="18" rx="9" ry="15" fill="url(#rzm-gp)" transform="rotate(10 55 18)"/><ellipse cx="22" cy="19" rx="4" ry="9" fill="#ffc0d0" transform="rotate(-10 22 19)"/><ellipse cx="55" cy="19" rx="4" ry="9" fill="#ffc0d0" transform="rotate(10 55 19)"/><circle cx="39" cy="52" r="29" fill="url(#rzm-gp)"/><ellipse cx="28" cy="38" rx="9" ry="5" fill="#fff" opacity=".35" transform="rotate(-25 28 38)"/><circle cx="29" cy="52" r="3.6" fill="#40263d"/><circle cx="49" cy="52" r="3.6" fill="#40263d"/><circle cx="30.3" cy="50.7" r="1.2" fill="#fff"/><circle cx="50.3" cy="50.7" r="1.2" fill="#fff"/><path d="M34 60q5 5 10 0" stroke="#40263d" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="21" cy="60" r="5" fill="#ff7fa0" opacity=".55"/><circle cx="57" cy="60" r="5" fill="#ff7fa0" opacity=".55"/></symbol><symbol id="rzm-bl" viewBox="0 0 70 70"><circle cx="35" cy="37" r="27" fill="url(#rzm-gb)"/><ellipse cx="25" cy="24" rx="8" ry="4.5" fill="#fff" opacity=".4" transform="rotate(-25 25 24)"/><circle cx="26" cy="38" r="3.2" fill="#243656"/><circle cx="44" cy="38" r="3.2" fill="#243656"/><circle cx="27" cy="36.8" r="1.1" fill="#fff"/><circle cx="45" cy="36.8" r="1.1" fill="#fff"/><path d="M30 46q5 4.5 10 0" stroke="#243656" stroke-width="2.3" fill="none" stroke-linecap="round"/><circle cx="19" cy="45" r="4.4" fill="#ff9db8" opacity=".5"/><circle cx="51" cy="45" r="4.4" fill="#ff9db8" opacity=".5"/></symbol><symbol id="rzm-cl" viewBox="0 0 120 56"><g fill="#fff"><circle cx="30" cy="36" r="19"/><circle cx="58" cy="26" r="24"/><circle cx="88" cy="36" r="19"/><rect x="12" y="36" width="96" height="20" rx="10"/></g></symbol></defs></svg>');
  const misi = el('u2-misi', 'beranda', 11, '');
  const ymdL = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  function paintMisi() {
    let n = 0, t = 0, rows = '', sub = '';
    if (me() === 'Razan') { const r = (g('ritual-Dara', {}) || {})[ymdL()]; if (!r || !r.t) { misi.style.display = 'none'; return; } n = r.n || 0; t = r.t; sub = n >= t ? 'Dara udah beresin semua' : n ? 'Dara udah ' + n + ' dari ' + t : 'Dara belum mulai'; }
    else {
      const R = window.__ritState && window.__ritState(); if (!R || !R.shown.length) { misi.style.display = 'none'; return; }
      n = R.n; t = R.shown.length; sub = n >= t ? 'Semua beres, mantap' : 'Tinggal ' + (t - n) + ' lagi';
      const ik = r => (window.IKON && (IKON.svg(r.link) || IKON.svg(r.base || ''))) || '';
      rows = [...R.shown].sort((a, b) => a.d - b.d).slice(0, 3).map(r => `<button class="u2m-r${r.d ? ' d' : ''}" data-l="${esc(r.link)}"><span class="e">${ik(r)}</span><span class="m"><b>${esc(r.n)}</b><small>${r.d ? 'Udah beres' : 'Belum dikerjain'}</small></span><i></i></button>`).join('');
    }
    misi.style.display = '';
    misi.innerHTML = `<div class="u2m-b"><svg class="u2m-mc" viewBox="0 0 96 76" aria-hidden="true"><use href="#rzm-cl" x="0" y="26" width="96" height="48"/><use href="#rzm-bl" x="22" y="0" width="52" height="52"/></svg><h3>Misi hari ini</h3><div class="u2m-bar">${'<s class="f"></s>'.repeat(Math.min(n, t)) + '<s></s>'.repeat(Math.max(0, t - n))}</div><span class="u2m-p">${n}/${t} · ${sub}</span></div>${rows ? `<div class="u2m-l">${rows}<button class="u2m-all">Lihat & atur semua misi</button></div>` : ''}`;
    const all = misi.querySelector('.u2m-all'); if (all) all.onclick = () => { vib(6); setTab('kita'); setTimeout(() => { const r = home.querySelector('.rit'); if (r) home.scrollTop = Math.max(0, r.offsetTop - 12); }, 60); };
    misi.querySelectorAll('.u2m-r').forEach(b => b.onclick = () => { vib(6); window.__ritGo ? window.__ritGo(b.dataset.l) : (location.href = b.dataset.l); });
  }

  el('u2-ttl', 'jelajah', 100, '<h2>Jelajah</h2>');
  const seg = el('u2-seg u2-ns', 'jelajah', 115, '');
  const more = el('u2-more u2-ns', 'jelajah', 175, '');
  const shHost = el('u2-sehat', 'sehat', 300, '');
  el('u2-ttl', 'kita', 200, '<h2>Kita</h2>');
  const couple = el('u2-card u2-couple', 'kita', 201, '');
  el('u2-lbl', 'kita', 205, '<span>Lagi ngapain?</span>');
  el('u2-lbl', 'kita', 225, '<span>Hari spesial</span><a href="jadwal-kita.html">Kalender →</a>');
  const hs = el('u2-hs', 'kita', 226, '');
  const kel = el('u2-card u2-kel', 'kita', 276, '');
  const lblSet = el('u2-lbl', 'kita', 279, '<span>Pengaturan</span>');
  const sett = el('u2-card u2-set', 'kita', 280, '');
  // isi grid kategori lama (#cat-body) pindah ke Jelajah
  const cb = $('cat-body'); if (cb) { cb.dataset.u2 = '1'; cb.dataset.pane = 'jelajah'; cb.style.order = 170; cb.classList.add('u2-ns'); home.appendChild(cb); }

  // ── tab mana buat kartu apa ──
  const has = (e, c) => e.classList && e.classList.contains(c);
  const ttl = e => { const t = e.querySelector && e.querySelector('.hx-title span'); return t ? t.textContent.trim() : ''; };
  const RULES = [
    [e => e.id === 'pet-slot', 'beranda', 50], [e => has(e, 'hx-search'), 'jelajah', 110],
    [e => has(e, 'today'), 'beranda', 10], [e => has(e, 'sp-banner'), 'beranda', 5], [e => has(e, 'ms-card'), 'beranda', 6],
    [e => has(e, 'ng-wrap'), 'beranda', 16], [e => has(e, 'ch-card'), 'beranda', 18], [e => has(e, 'on-card'), 'beranda', 19],
    [e => has(e, 'pt-card'), 'beranda', 12], [e => e.id === 'install-card', 'beranda', 11], [e => has(e, 'sc-sec'), 'beranda', 13], [e => has(e, 'ib-card'), 'beranda', 21], [e => has(e, 'kh-card'), 'beranda', 23], [e => has(e, 'lg-card'), 'beranda', 24],
    [e => has(e, 'ck-card'), 'beranda', 25], [e => has(e, 'sa-card'), 'beranda', 22], [e => has(e, 'rk-card'), 'beranda', 27], [e => has(e, 'sr-card'), 'beranda', 26],
    [e => has(e, 'st-card'), 'kita', 210], [e => has(e, 'rit'), 'kita', 212],
    [e => has(e, 'bx-sec'), 'kita', 220], [e => has(e, 'ig-sec'), 'x', 0], [e => has(e, 'sk-sec'), 'kita', 240], [e => has(e, 'tj-sec'), 'kita', 250],
    [e => has(e, 'cad-link'), 'x', 0], [e => has(e, 'hl-link') || has(e, 'af-row'), 'x', 0],
    [e => has(e, 'rnd-btn'), 'jelajah', 118, 1], [e => has(e, 'mem-card'), 'jelajah', 176, 'u2-lain'], [e => has(e, 'otd-card'), 'jelajah', 177, 'u2-lain'],
    [e => has(e, 'hx-sec') && /^⭐/.test(ttl(e)), 'x', 0], [e => has(e, 'hx-sec') && /^🆕/.test(ttl(e)), 'x', 0],
    [e => has(e, 'hx-sec') && /^▶/.test(ttl(e)), 'beranda', 60], [e => has(e, 'hx-sec') && /^🕘/.test(ttl(e)), 'beranda', 61]
  ];
  function tag(e) {
    if (!e || e.nodeType !== 1 || e.dataset.u2) return;
    if (['today-slot', 'hx', 'home-rows', 'ib-btn', 'who-pill', 'theme-btn'].includes(e.id) || has(e, 'home-top') || has(e, 'card-area')) return;
    const r = RULES.find(x => { try { return x[0](e); } catch (er) { return false; } });
    const pane = r ? r[1] : 'beranda', ord = r ? r[2] : 90;
    if (e.dataset.pane !== pane) e.dataset.pane = pane;
    if (e.style.order !== String(ord)) e.style.order = ord;
    if (r && r[3]) { e.classList.add('u2-ns'); if (typeof r[3] === 'string') e.classList.add(r[3]); }
    const tile = pane === 'beranda' && ord >= 18 && ord <= 27; if (tile !== e.classList.contains('u2-tiled')) e.classList.toggle('u2-tiled', tile);
  }
  function route() {
    [...home.children].forEach(tag);
    try { const rb = home.querySelector('.rnd-btn'); if (rb && !rb.querySelector('.u2h-mc')) rb.insertAdjacentHTML('beforeend', '<svg class="u2h-mc" viewBox="0 0 94 72" aria-hidden="true"><use href="#rzm-cl" x="0" y="34" width="94" height="38"/><use href="#rzm-pk" x="10" y="0" width="44" height="46"/><use href="#rzm-bl" x="48" y="16" width="34" height="34"/></svg>'); } catch (e) {}
    try { const th = home.querySelector('#today-slot .today'); if (th && !th.querySelector('.u2h-mc')) th.insertAdjacentHTML('beforeend', '<svg class="u2h-mc" viewBox="0 0 112 92" aria-hidden="true"><use href="#rzm-cl" x="0" y="46" width="112" height="44"/><use href="#rzm-pk" x="14" y="4" width="62" height="66"/><use href="#rzm-bl" x="62" y="30" width="44" height="44"/></svg>'); } catch (e) {}
    ['today-slot', 'home-rows'].forEach(id => { const h = $(id); if (h) [...h.children].forEach(tag); });
    paintTiles();
    const bx = home.querySelector('.bx-sec .bx-row');
    if (bx && !bx.querySelector('.u2-bxm') && bx.children.length > 8) { const m = document.createElement('button'); m.className = 'bx u2-bxm'; m.innerHTML = '<span>➕</span>Lainnya'; m.onclick = () => { bx.classList.add('open'); m.remove(); vib(6); }; bx.insertBefore(m, bx.children[7]); }
    const vis = tilesEl.children.length > 0 || [...home.querySelectorAll('[data-pane="beranda"]')].some(e => +e.style.order === 16 && e.style.display !== 'none' && e.offsetParent !== null);
    lblBuat.style.display = vis ? '' : 'none';
  }
  // 🧩 kartu kabar → kotak kecil 3 kolom (kartu aslinya tetep ada, cuma ngumpet; tap kotak = tap kartu aslinya)
  const cut = (t, n) => { t = String(t || '').replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n - 1) + '…' : t; };
  const emo = t => { const m = /(\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic})*)/u.exec(t || ''); return m ? m[1] : '✨'; };
  let tileSig = '';
  function paintTiles() {
    const L = [];
    home.querySelectorAll('.u2-tiled').forEach(e => {
      if (e.style.display === 'none') return;
      const b = (e.querySelector('b') || {}).textContent || '', sm = (e.querySelector('small') || {}).textContent || '', ic = (e.querySelector('.sr-e, .e, .st-e, .ck-e, span') || {}).textContent || e.textContent;
      let t = b, s2 = sm, m;
      if (has(e, 'rk-card')) { m = /ke-(\d+)/.exec(b); t = 'Rekap bulan'; s2 = m ? `ke-${m[1]} siap` : 'udah siap'; }
      else if (has(e, 'sr-card') && (m = /Surat dari (\w+)/.exec(b))) { t = 'Surat baru'; s2 = 'dari ' + m[1]; }
      else if (has(e, 'ib-card') && (m = /(\d+) kiriman baru dari (\w+)/.exec(b))) { t = m[1] + ' kiriman'; s2 = 'dari ' + m[2]; }
      L.push({ e, ic: emo(ic), t: cut(t.replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u, ''), 22), s: cut(s2, 26), hot: has(e, 'hot') || has(e, 'ib-card') || has(e, 'ch-card') });
    });
        const sig = L.map(x => x.ic + x.t + x.s + (x.hot ? 1 : 0)).join('|'); if (sig === tileSig) return; tileSig = sig;
    tilesEl.innerHTML = L.map((x, i) => `<button data-i="${i}" data-link="${x.e ? esc(x.e.getAttribute('href') || x.e.dataset.link || '') : ''}">${x.hot ? '<em></em>' : ''}<span>${x.ic}</span><b>${esc(x.t)}</b><small>${esc(x.s)}</small></button>`).join('');
    tilesEl.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const x = L[+b.dataset.i]; vib(6); if (x.rit) { setTab('kita'); setTimeout(() => { const r = home.querySelector('.rit'); if (r) home.scrollTop = Math.max(0, r.offsetTop - 12); }, 60); return; } x.e.click(); });
  }
  let rq = 0; const routeSoon = () => { if (rq) return; rq = requestAnimationFrame(() => { rq = 0; route(); }); };
  try { const mo = new MutationObserver(routeSoon); [home, $('today-slot'), $('home-rows')].forEach(h => h && mo.observe(h, { childList: true })); } catch (e) {}

  // ── tab ──
  const pos = {}; let cur = null, swT = 0;
  // ✨ efek: ringan, & mati kalau Mode ringan / HP disetel "kurangi animasi"
  const fxOk = () => !document.documentElement.classList.contains('lite') && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  function fx() { const f = document.createElement('div'); f.className = 'u2-fx'; document.body.appendChild(f); setTimeout(() => f.remove(), 3200); return f; }
  function confetti(n) {
    if (!fxOk()) return; const f = fx(), C = ['#f59bb3', '#a3c8f2', '#f7d58a', '#9fe0c3', '#c9b2ec', '#ffffff'];
    for (let i = 0; i < (n || 40); i++) { const e = document.createElement('i'); e.style.left = Math.random() * 100 + '%'; e.style.background = C[i % C.length]; e.style.setProperty('--dx', (Math.random() * 120 - 60) + 'px'); e.style.setProperty('--r', (Math.random() * 720 - 360) + 'deg'); e.style.animationDuration = (1.6 + Math.random() * 1.2) + 's'; e.style.animationDelay = Math.random() * .3 + 's'; f.appendChild(e); }
  }
  function hearts(x, y) {
    if (!fxOk()) return; const f = fx(), E = ['💗', '💕', '💖', '🤍', '💞'];
    for (let i = 0; i < 6; i++) { const e = document.createElement('b'); e.textContent = E[i % E.length]; e.style.left = (x - 10 + (i - 2.5) * 8) + 'px'; e.style.top = (y - 20) + 'px'; e.style.setProperty('--dx', ((i - 2.5) * 18) + 'px'); e.style.animationDelay = i * 45 + 'ms'; f.appendChild(e); }
  }
  function countUp() {
    const b = home.querySelector('#today-slot .today .td-days b'); if (!b) return; const N = parseInt(b.textContent.replace(/\D/g, ''), 10); if (!N) return;
    const t0 = performance.now(), D = 900, step = now => { const k = Math.min(1, (now - t0) / D), v = Math.round(N * (1 - Math.pow(1 - k, 3))); if (b.isConnected) b.textContent = v.toLocaleString('id-ID'); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  function intro() {
    if (ss.get('u2-intro') || cur !== 'beranda') return; ss.set('u2-intro', '1');
    if (fxOk()) {
      const L = [...home.querySelectorAll('[data-pane="beranda"]')].filter(e => e.offsetParent !== null).sort((a, b) => (+a.style.order || 0) - (+b.style.order || 0));
      L.forEach((e, i) => e.style.setProperty('--i', Math.min(i, 8))); home.classList.add('u2-in'); setTimeout(() => home.classList.remove('u2-in'), 1400);
      countUp();
    }
    // 🎉 hari spesial (anniv, mensive, ultah, ketemuan) → confetti sekali sehari
    const sp = home.querySelector('#today-slot .td-special'), d = new Date(), k = 'u2-cel-' + d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
    if (sp && /anniversary|mensive|ulang tahun|Hari ini ketemuan|hari kita bareng/i.test(sp.textContent) && !g(k, 0)) { sv(k, 1); setTimeout(() => confetti(60), 500); }
  }
  function setTab(t, keep) {
    if (!TABS.includes(t)) t = 'beranda';
    if (cur && cur !== t) { pos[cur] = home.scrollTop; if (cur === 'jelajah' && home.classList.contains('searching') && window.clearSearch) try { clearSearch(); } catch (e) {} }
    const was = cur; cur = t; home.dataset.tab = t; ss.set('u2-tab', t);
    nav.querySelectorAll('[data-t]').forEach(b => b.classList.toggle('on', b.dataset.t === t));
    if (t === 'jelajah' && cb && !cb.children.length) { if (catNow === 'lain') { paintSeg(); } else openCat(catNow === 'hadiah' ? 'hadiah' : catNow === 'fav' ? 'fav' : 'games', true); }
    if (t === 'sehat' && window.Sehat && !shHost.dataset.m) { shHost.dataset.m = 1; Sehat.mount(shHost); } else if (t === 'sehat' && window.Sehat) Sehat.paint();
    if (t === 'kita') { paintKita(); paintKel(); }
    if (t === 'beranda') paintBeranda();
    route();
    if (!keep && was !== t) home.scrollTop = pos[t] || 0;
    if (was && was !== t && fxOk()) { home.classList.remove('u2-sw'); void home.offsetWidth; home.classList.add('u2-sw'); clearTimeout(swT); swT = setTimeout(() => home.classList.remove('u2-sw'), 450); }
  }
  window.__u2 = { intro, confetti, hearts, setTab, refresh: () => { paintBeranda(); if (cur === 'sehat' && window.Sehat) Sehat.paint(); } };

  // ── menu bawah ──
  const nav = $('bnav');
  nav.className = 'bnav u2-nav';
  nav.innerHTML = `<button data-t="beranda"><span>🏠</span>Beranda</button><button data-t="jelajah"><span>🧭</span>Jelajah</button><button class="u2-fab" id="u2-fab" aria-label="Kirim kangen"><span>💗</span></button><button data-t="sehat"><span>🏃</span>Sehat</button><button data-t="kita"><span>👫</span>Kita</button>`;
  nav.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { if (b.dataset.t === cur) { home.scrollTo({ top: 0, behavior: 'smooth' }); return; } vib(6); setTab(b.dataset.t); });
  $('u2-fab').onclick = e => { vib(12); const r = $('u2-fab').getBoundingClientRect(); hearts(r.left + r.width / 2, r.top); setTimeout(() => location.href = 'tombol-kangen.html', fxOk() ? 380 : 0); };
  const nav0 = window.navGo;
  window.navGo = k => { if (k === 'home') return setTab('beranda'); openCat(k); };

  // ── Jelajah: kategori ──
  const SEGS = [['games', '🎮', 'Game'], ['hadiah', '🎁', 'Hadiah'], ['lain', '✨', 'Lainnya']];
  let catNow = ss.get('u2-cat') || 'games', catAsk = false;
  const segOf = k => k === 'games' || k === 'hadiah' ? k : 'lain';
  function paintMore() {
    more.innerHTML = `<div class="u2-card u2-set"><button data-m="fav"><span>⭐</span>Favorit kamu<small></small></button><button data-m="keuangan"><span>💰</span>Kantong (keuangan)<small>pakai sandi</small></button><button data-m="secret"><span>🔒</span>Rahasia tahunan<small>pakai sandi</small></button><button data-m="az"><span>📚</span>Semua fitur A–Z<small></small></button><button data-m="tour"><span>🧭</span>Fitur pindah ke mana?<small></small></button></div>`;
    more.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { const k = b.dataset.m; vib(6); if (k === 'az') return window.__allFitur && __allFitur(); if (k === 'tour') return window.__tourPindah && __tourPindah(); openCat(k, false, true); });
  }
  function cnt(k) { try { const c = CATS.find(x => x.key === k); return c && c.sections ? c.sections.reduce((a, s) => a + s.items.reduce((b, it) => b + (it.folder ? it.folder.length : 1), 0), 0) : 0; } catch (e) { return 0; } }
  function paintSeg() {
    seg.innerHTML = SEGS.map(([k, e, n]) => { const c = k === 'games' || k === 'hadiah' ? cnt(k) : 0; return `<button data-c="${k}" class="${k === segOf(catNow) ? 'on' : ''}">${e} ${n}${c ? `<small>${c}</small>` : ''}</button>`; }).join('');
    seg.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { vib(6); if (b.dataset.c === 'lain') { catNow = 'lain'; ss.set('u2-cat', 'lain'); paintSeg(); return; } openCat(b.dataset.c, false, true); });
    home.dataset.jv = catNow === 'lain' ? 'lain' : 'cat';
  }
  function openCat(k, silent, scroll) {
    if (k === 'fav') { catNow = 'fav'; ss.set('u2-cat', k); paintSeg(); if (nav0) nav0('fav'); }
    else { let i = -1; try { i = CATS.findIndex(c => c.key === k); } catch (e) {} if (i < 0) return; if (k === 'keuangan' || k === 'secret') catAsk = k; else { catNow = k; ss.set('u2-cat', k); } paintSeg(); try { showCat(i); } catch (e) { try { renderCatScreen(i); } catch (er) {} } }
    if (scroll) setTimeout(() => { home.scrollTop = Math.max(0, seg.offsetTop - 8); }, 30);
  }
  // layar kategori lama → tetep di tab Jelajah
  const cs = $('cat-screen');
  if (cs) new MutationObserver(() => {
    if (!cs.classList.contains('active')) return;
    cs.classList.remove('active'); home.classList.add('active');
    if (catAsk) { catNow = catAsk; catAsk = false; ss.set('u2-cat', catNow); paintSeg(); }
    if (cur !== 'jelajah') setTab('jelajah', true);
    nav.querySelectorAll('[data-t]').forEach(b => b.classList.toggle('on', b.dataset.t === cur));
  }).observe(cs, { attributes: true, attributeFilter: ['class'] });

  // ══════════ 🏠 BERANDA ══════════
  function paintBeranda() {
    const [sp, se] = sapa(), w = me();
    $('u2-av').textContent = w[0]; $('u2-sp').textContent = `Selamat ${sp.toLowerCase() === 'malem' ? 'malam' : sp.toLowerCase()} ${se}`; $('u2-nm').textContent = w;
    if (window.Sehat) shCard.innerHTML = Sehat.card();
    shCard.querySelectorAll('[data-sh]').forEach(a => a.onclick = e => { e.preventDefault(); setTab('sehat'); });
    badges(); try { paintMisi(); } catch (e) {}
  }
  function badges() {
    const c = (g('chat-peek-' + me(), {}) || {}).n || 0; $('u2-chn').textContent = c ? (c > 9 ? '9+' : c) : '';
    const ib = $('ib-btn'), n = ib && ib.querySelector('i') ? ib.querySelector('i').textContent : ''; $('u2-ibn').textContent = n || '';
    let on = false; try { on = !!(window.SFX && SFX.mode === 'all' && SFX.playing); } catch (e) {} $('u2-mu').classList.toggle('on', on);
  }
  $('u2-av').onclick = () => { if (window.Who && Who.ask) Who.ask(); };
  $('u2-ch').onclick = () => { vib(6); location.href = 'chat.html'; };
  $('u2-ib').onclick = () => { vib(6); if (window.__inbox) window.__inbox(); };
  // 🎵 tap = panel suara · tahan = ganti lagu
  (function () {
    const b = $('u2-mu'); let t = 0, long = false;
    const sb = () => document.querySelector('.sfx-btn');
    b.addEventListener('pointerdown', () => { long = false; clearTimeout(t); t = setTimeout(() => { long = true; const s = sb(); if (s) { s.dispatchEvent(new PointerEvent('pointerdown')); setTimeout(() => s.dispatchEvent(new PointerEvent('pointerup')), 650); } vib(20); }, 500); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(k => b.addEventListener(k, () => clearTimeout(t)));
    b.addEventListener('contextmenu', e => e.preventDefault());
    b.addEventListener('click', () => { if (long) { long = false; setTimeout(badges, 900); return; } const s = sb(); if (!s) return; s.classList.remove('mini'); s.click(); setTimeout(badges, 400); });
  })();

  // ══════════ 👫 KITA ══════════
  function paintKita() {
    couple.innerHTML = `<div class="u2-pair"><i class="d">D</i><i class="r">R</i><em>💗</em></div><div><b>Dara &amp; Razan</b><small>bareng sejak 10 Mei 2025</small><small>${hariKe().toLocaleString('id-ID')} hari 💞</small></div>`;
    const t0 = new Date(); t0.setHours(0, 0, 0, 0);
    const nextY = (m, d) => { let x = new Date(t0.getFullYear(), m - 1, d); if (x < t0) x = new Date(t0.getFullYear() + 1, m - 1, d); return x; };
    const dd = x => Math.round((x - t0) / 864e5), an = nextY(5, 10), ul = nextY(8, 18), mt = (localStorage.getItem('idx-meet') || '').replace(/"/g, ''), mtD = /^\d{4}-\d{2}-\d{2}$/.test(mt) ? new Date(mt + 'T00:00') : null;
    const BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    hs.innerHTML = `<div class="a"><p>💍 Anniv ke-${an.getFullYear() - 2025}</p><b>${dd(an) || '🎉'}</b><small>${dd(an) ? 'hari lagi · 10 Mei' : 'hari ini!'}</small></div>
      <div class="u"><p>🎂 Ultah Dara</p><b>${dd(ul) || '🎉'}</b><small>${dd(ul) ? 'hari lagi · 18 Agu' : 'hari ini!'}</small></div>
      <button class="k" data-meet><p>🤝 Ketemu</p><b>${mtD && dd(mtD) >= 0 ? (dd(mtD) || '🎉') : '?'}</b><small>${mtD && dd(mtD) >= 0 ? (dd(mtD) ? `hari lagi · ${mtD.getDate()} ${BLN[mtD.getMonth()]}` : 'hari ini!') : 'atur tanggal'}</small></button>`;
    const mb = hs.querySelector('[data-meet]'); if (mb) mb.onclick = () => { if (window.openMeet) openMeet(); };
    const th = g('idx-theme', null) || (localStorage.getItem('idx-theme') || 'auto'), TH = { auto: 'Otomatis', dark: 'Gelap', light: 'Terang' };
    sett.innerHTML = `<button data-k="tema"><span>🎨</span>Tema terang / gelap<small>${TH[th] || 'Otomatis'}</small></button>
      <button data-k="atur"><span>🧩</span>Atur tampilan &amp; mode ringan<small></small></button>
      <a href="atur-notif.html"><span>🔔</span>Notifikasi<small></small></a>${me() === 'Razan' ? `<a href="ucapan-harian.html"><span>💌</span>Ucapan harian buat Dara<small>pagi · bobo</small></a>` : ''}${me() === 'Dara' ? `<a href="notulen-kerja.html"><span>📝</span>Notulen kerja<small>rekam arahan</small></a>` : ''}
      <button data-k="suara"><span>🎵</span>Suara &amp; musik<small></small></button>
      <a href="kunci-pin.html"><span>🔒</span>Kunci PIN<small></small></a>
      <button data-k="who"><span>🙋</span>HP ini punya<small>${esc(me())}</small></button>
      <a href="cadangan.html"><span>💾</span>Cadangan &amp; pindah HP<small></small></a>
      <button data-k="az"><span>📚</span>Semua fitur A–Z<small></small></button>
      <a href="statistik-fitur.html"><span>📊</span>Statistik fitur<small></small></a>`;
    sett.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      const k = b.dataset.k;
      if (k === 'tema' && window.cycleTheme) { cycleTheme(); setTimeout(paintKita, 50); }
      if (k === 'atur' && window.__hlEdit) __hlEdit();
      if (k === 'suara') $('u2-mu').click();
      if (k === 'who' && window.Who && Who.ask) Who.ask();
      if (k === 'az' && window.__allFitur) __allFitur();
    });
  }

  // ── 👨‍👩‍👧 Keluarga (disimpen dulu: kebuka kalau "Pengaturan" ditahan 1,5 detik) ──
  const kelOn = () => { let b = null; ['Razan', 'Dara'].forEach(w => { const r = ((g('kelcfg-' + w, {}) || {})['2000-01-01']) || {}; if (r.at && (!b || r.at > b.at)) b = r; }); return b || {}; };
  function paintKel() { const c = kelOn(); kel.style.display = c.on ? '' : 'none'; if (c.on) kel.innerHTML = `<a href="keluarga.html" style="display:flex;align-items:center;gap:.75rem;padding:.85rem .95rem;text-decoration:none;color:var(--ink)"><span style="width:44px;height:44px;border-radius:15px;background:linear-gradient(140deg,var(--blush),var(--rose));display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0">👨‍👩‍👧</span><span style="flex:1;min-width:0"><b style="display:block;font-size:13.5px">Keluarga Kita</b><small style="display:block;font-size:11px;color:var(--muted)">Jadi ayah &amp; ibu — bareng-bareng</small></span><span style="color:var(--rose)">→</span></a>`; }
  (function () {
    let t = 0; const L = lblSet;
    L.addEventListener('pointerdown', () => { clearTimeout(t); t = setTimeout(() => {
      vib([20, 40, 20]); const c = kelOn(), o = document.createElement('div'); o.className = 'sh-sheet';
      o.innerHTML = `<div><div class="gr"></div><h3>👨‍👩‍👧 ${c.on ? 'Halaman Keluarga udah kebuka' : 'Buka halaman Keluarga?'}</h3><p class="s">${c.on ? 'Mau disembunyiin lagi? Bisa dibuka lagi kapan aja dengan cara yang sama.' : 'Tips jadi ayah & ibu, tumbuh kembang, nilai keluarga, & Mode Anak. Abis dibuka, ' + other() + ' juga bisa liat di tab Kita.'}</p><button class="sh-go" data-y>${c.on ? 'Sembunyiin lagi' : 'Buka sekarang 🤍'}</button><button class="sh-go" data-n style="background:none;color:var(--muted);box-shadow:none">Batal</button></div>`;
      o.onclick = e => { if (e.target === o || e.target.closest('[data-n]')) o.remove(); };
      o.querySelector('[data-y]').onclick = () => { const w = me(), r = ((g('kelcfg-' + w, {}) || {})['2000-01-01']) || {}, nx = Object.assign({}, c, r, { on: c.on ? 0 : 1, at: Date.now() }); try { window.Berdua && Berdua.put('kelcfg', w, '2000-01-01', nx); } catch (e) {} o.remove(); paintKel(); };
      document.body.appendChild(o);
    }, 1500); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(k => L.addEventListener(k, () => clearTimeout(t)));
    L.addEventListener('contextmenu', e => e.preventDefault());
  })();

  // ── mulai ──
  paintSeg(); paintMore();
  addEventListener('hashchange', () => { const h = location.hash.slice(1); if (TABS.includes(h)) { setTab(h); history.replaceState(null, '', location.pathname); } });
  document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return; const h = a.getAttribute('href').slice(1); if (TABS.includes(h)) { e.preventDefault(); setTab(h); } });
  const h0 = location.hash.slice(1);
  setTab(TABS.includes(h0) ? h0 : (ss.get('u2-tab') || 'beranda'), true);
  route(); requestAnimationFrame(() => { document.documentElement.classList.add('u2-ready'); const wl = $('s-welcome'); if (!wl || getComputedStyle(wl).display === 'none' || wl.classList.contains('hide')) { try { window.__ldDone && __ldDone(); } catch (e) {} setTimeout(intro, 120); } });
  if (TABS.includes(h0)) { try { history.replaceState(null, '', location.pathname); } catch (e) {} const wl = $('s-welcome'); if (wl) wl.style.display = 'none'; }
  setInterval(() => { if (!document.hidden) { badges(); route(); } }, 3000);
  setInterval(() => { if (!document.hidden && cur === 'beranda') paintBeranda(); }, 60e3);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { paintBeranda(); if (cur === 'sehat' && window.Sehat) Sehat.paint(); } });
  try { window.Berdua && Berdua.on && Berdua.on(ev => { if (ev.apps && ev.apps.length) { badges(); if (cur === 'beranda') paintBeranda(); } }); } catch (e) {}
})();
