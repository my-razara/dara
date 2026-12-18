/* ═══ 🔑 KODE PASANGAN — tiap permintaan ke server Razara dibawain kode rahasia yang disimpen di HP ini (bukan di kodingan) ═══
   Kode masuk lewat link  …/#kode=rz-xxxx  (sekali tap) atau diketik di layar kode. */
(function () {
  if (window.RZ) return;
  var K = 'rz-kode', ls = null; try { ls = window.localStorage; } catch (e) {}
  var ok = function (k) { return /^rz-[a-z0-9]{12,40}$/i.test(String(k || '').trim()); };
  function kode() { try { var v = ls.getItem(K); return v && ok(v) ? v : ''; } catch (e) { return ''; } }
  function set(k) { k = String(k || '').trim(); if (!ok(k)) return false; try { ls.setItem(K, k); } catch (e) { return false; } return true; }
  // link #kode=… → simpen, terus ilangin dari alamat biar ga kebaca orang
  try { var m = /(?:^#|&)kode=(rz-[A-Za-z0-9]{12,40})/.exec(location.hash || ''); if (m) { var fresh = kode() !== m[1]; set(m[1]); history.replaceState(null, '', location.pathname + location.search); if (fresh) setTimeout(function () { toast('🔑 Kode Razara kesimpen di HP ini'); }, 600); } } catch (e) {}
  var SRV = /^https:\/\/script\.google\.com\/macros\//;
  function addQ(u) { var k = kode(); if (!k || /[?&]kode=/.test(u)) return u; return u + (u.indexOf('?') < 0 ? '?' : '&') + 'kode=' + encodeURIComponent(k); }
  function addB(b) { var k = kode(); if (!k || typeof b !== 'string' || b.charAt(0) !== '{') return b; try { var o = JSON.parse(b); if (o && typeof o === 'object' && !o.kode) { o.kode = k; return JSON.stringify(o); } } catch (e) {} return b; }
  function seen(t) { if (typeof t === 'string' && /"error"\s*:\s*"kode"/.test(t.slice(0, 200))) ask(true); }
  // XHR
  try {
    var X = XMLHttpRequest.prototype, o0 = X.open, s0 = X.send;
    X.open = function (m, u) { var a = Array.prototype.slice.call(arguments); this.__rz = SRV.test(String(u || '')); if (this.__rz) { this.__rzm = String(m || 'GET').toUpperCase(); if (this.__rzm === 'GET') a[1] = addQ(String(u)); } return o0.apply(this, a); };
    X.send = function (b) { if (this.__rz) { if (this.__rzm !== 'GET') b = addB(b); var x = this; this.addEventListener('load', function () { try { seen(x.responseText); } catch (e) {} }); } return s0.call(this, b); };
  } catch (e) {}
  // fetch
  try {
    var f0 = window.fetch;
    if (f0) window.fetch = function (input, init) {
      try {
        var u = typeof input === 'string' ? input : (input && input.url) || '';
        if (SRV.test(u)) {
          var m = String((init && init.method) || (input && input.method) || 'GET').toUpperCase();
          if (m === 'GET' && typeof input === 'string') input = addQ(input);
          else if (m !== 'GET' && init && typeof init.body === 'string') init = Object.assign({}, init, { body: addB(init.body) });
          return f0.call(window, input, init).then(function (r) { try { r.clone().text().then(seen).catch(function () {}); } catch (e) {} return r; });
        }
      } catch (e) {}
      return f0.apply(window, arguments);
    };
  } catch (e) {}
  function toast(t) { try { var el = document.createElement('div'); el.textContent = t; el.style.cssText = 'position:fixed;left:50%;bottom:calc(1.2rem + env(safe-area-inset-bottom));transform:translateX(-50%);background:#2d1f1a;color:#fff;font:500 12.5px Poppins,system-ui,sans-serif;padding:.65rem 1.1rem;border-radius:50px;z-index:2147483001;max-width:calc(100% - 2rem);text-align:center'; (document.body || document.documentElement).appendChild(el); setTimeout(function () { el.remove(); }, 3200); } catch (e) {} }
  // layar masukin kode (muncul kalau server nolak karena belum ada kode / kodenya salah)
  var shown = false;
  function ask(auto) {
    var EMB = false; try { EMB = window.self !== window.top; } catch (e) { EMB = true; }
    if (EMB) { try { window.top.RZ && window.top.RZ.ask(auto); } catch (e) {} return; }
    if (shown || document.getElementById('rz-gate')) return;
    var wg = document.getElementById('who-gate'); if (wg && wg.className === 'ob') return;   // lagi di layar pertama kali → kodenya diminta di langkah 2
    if (!document.body) { document.addEventListener('DOMContentLoaded', function () { ask(auto); }); return; }
    shown = true;
    var g = document.createElement('div'); g.id = 'rz-gate';
    g.style.cssText = 'position:fixed;inset:0;z-index:2147483200;background:rgba(30,22,28,.6);display:flex;align-items:center;justify-content:center;padding:1.2rem;font-family:Poppins,system-ui,sans-serif;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)';
    g.innerHTML = '<div style="background:#fff;color:#2d1f1a;border-radius:24px;padding:1.4rem 1.2rem 1.2rem;width:100%;max-width:340px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.3)">' +
      '<div style="font-size:2.4rem;line-height:1.1">🔑</div><h3 style="font-size:16px;margin:.3rem 0 .25rem">Masukin kode Razara</h3>' +
      '<p style="font-size:12px;color:#8a7a72;line-height:1.5;margin:0 0 .8rem">' + (kode() ? 'Kode di HP ini udah ga cocok sama server. ' : 'Biar data kalian ga bisa dibuka orang lain, HP ini butuh kode Razara sekali aja. ') + 'Minta link kodenya ke pasanganmu, atau tempel kodenya di sini.</p>' +
      '<input id="rz-in" placeholder="rz-…" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:100%;box-sizing:border-box;font:600 15px Poppins,system-ui,sans-serif;text-align:center;padding:.7rem;border:2px solid #eee;border-radius:14px;outline:none;color:#2d1f1a">' +
      '<div id="rz-err" style="color:#c0392b;font-size:11.5px;min-height:1.3em;margin:.3rem 0 .4rem"></div>' +
      '<div style="display:flex;gap:.5rem"><button id="rz-no" style="flex:1;border:none;border-radius:50px;padding:.75rem;font:600 13px Poppins,system-ui,sans-serif;background:#f3eee9;color:#7a6a62;cursor:pointer">Nanti</button><button id="rz-ok" style="flex:1;border:none;border-radius:50px;padding:.75rem;font:700 13px Poppins,system-ui,sans-serif;background:#c17a6f;color:#fff;cursor:pointer">Simpan</button></div></div>';
    document.body.appendChild(g);
    var inp = g.querySelector('#rz-in');
    g.querySelector('#rz-no').onclick = function () { g.remove(); shown = false; };
    g.querySelector('#rz-ok').onclick = function () { var v = inp.value.replace(/\s+/g, ''); var mm = /(rz-[A-Za-z0-9]{12,40})/.exec(v); if (!mm || !set(mm[1])) { g.querySelector('#rz-err').textContent = 'Kodenya ga valid — awalnya “rz-”'; return; } g.remove(); toast('🔑 Kode kesimpen'); setTimeout(function () { location.reload(); }, 700); };
  }
  window.RZ = { kode: kode, set: set, ask: ask, has: function () { return !!kode(); }, link: function () { var k = kode(); return k ? location.origin + location.pathname.replace(/[^\/]*$/, '') + '#kode=' + k : ''; }, clear: function () { try { ls.removeItem(K); } catch (e) {} } };
})();
/* ═══ SIAPA YANG PAKAI HP INI — satu pilihan buat seluruh web ═══
   Dipilih sekali (pakai PIN), semua halaman otomatis ngikut: data, notif, sama warna tema.
   Dara = nuansa pink 💗 · Razan = nuansa biru 💙 */
(function () {
  if (window.Who) return;
  var PIN = { Dara: '18', Razan: '17' };
  // kunci "aku siapa" lama di tiap halaman — sekarang semuanya diisi otomatis dari pilihan global
  var KEYS = ['berdua-me', 'bl-me', 'daftar-me', 'dd-me', 'film-me', 'gembok-me', 'gm-me', 'gt-me', 'hk-me', 'ingat-me', 'janji-me', 'jarak-me', 'kalk-me', 'kamus-me', 'kangen-me', 'kb-me', 'ketemu-me', 'kk-me', 'kl-me', 'kmk-me', 'kode-me', 'lampion-me', 'lc-me', 'md-me', 'minum-me', 'mood-me', 'mw-me', 'ori-me', 'pn-me', 'qa-me', 'ramalan-me', 'resep-me', 'rs-me', 'syukur-me', 'tarot-me', 'terserah-me', 'wish-me'];
  var ls = null; try { ls = window.localStorage; } catch (e) {}
  var rawSet = Storage.prototype.setItem;
  function get(k) { try { return JSON.parse(ls.getItem(k)); } catch (e) { return null; } }
  function put(k, v) { try { rawSet.call(ls, k, JSON.stringify(v)); } catch (e) {} }
  var valid = function (w) { return w === 'Razan' || w === 'Dara'; };
  var cur = get('who-ok') && valid(get('berdua-me')) ? get('berdua-me') : null;
  var html = document.documentElement;

  // ── 🎨 tema baru buat halaman dalam: nular otomatis ke halaman berlatar krem polos (game/hadiah/fitur), halaman yang punya latar sendiri ga disentuh ──
  function temaBaru() {
    try {
      if (html.classList.contains('ui2') || html.classList.contains('night') || /(^|\/)chat\.html$/.test(location.pathname) || !document.body) return;
      var t = document.createElement('i'); t.style.cssText = 'display:none;background:var(--cream)'; document.body.appendChild(t);
      var cb = getComputedStyle(t).backgroundColor, bb = getComputedStyle(document.body), ok = cb === bb.backgroundColor && bb.backgroundImage === 'none'; t.remove();
      if (!ok || document.getElementById('rz-tema')) return;
      var st = document.createElement('style'); st.id = 'rz-tema';
      var Q = 'html.rz-t:not(.night)';
      st.textContent = Q + '{--n1:#5b49c8;--n2:#8767e6;--bg1:#e9dffa;--bg2:#f6e7f1;--bg3:#fbe5e1;--dot:130,100,200}' +
        Q + '[data-user=Dara]{--n1:#c4517b;--n2:#8f67e3;--bg1:#f3dcf3;--bg2:#f9e6ef;--bg3:#fce6e2;--dot:200,100,160}' +
        Q + '[data-user=Razan]{--n1:#2f5db8;--n2:#6a8cf0;--bg1:#dde8fb;--bg2:#ebeefb;--bg3:#f6e9ee;--dot:90,130,200}' +
        Q + ',' + Q + ' body{background:linear-gradient(172deg,var(--bg1) 0%,var(--bg2) 50%,var(--bg3) 100%) fixed}' +
        Q + ' body::before{background:radial-gradient(rgba(var(--dot),.2) 1.1px,transparent 1.4px) 0 0/9px 9px!important}' +
        Q + ' .card{border:none;box-shadow:0 9px 22px -10px rgba(var(--dot),.42)}' +
        Q + ' .btn:not(.ghost){background:linear-gradient(115deg,var(--n1),var(--n2));box-shadow:0 10px 18px -10px var(--n1)}' +
        Q + ' .pill{border:none;box-shadow:0 5px 14px -8px rgba(var(--dot),.5)}' +
        Q + ' .title span{color:var(--n1)}' +
        Q + ' .chips button.on{background:var(--n1);border-color:var(--n1)}';
      document.head.appendChild(st); html.classList.add('rz-t');
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(temaBaru, 0); }); else setTimeout(temaBaru, 0);

  // ── warna tema ──
  var css = 'html[data-user=Dara]:not(.night){--rose:#d4718a;--deep:#8a3352;--blush:#f2c4d0;--warm:#fbedf1;--cream:#fdf6f8}' +
    'html[data-user=Razan]:not(.night){--rose:#5a8fcc;--deep:#2c4f7c;--blush:#c3d8ee;--warm:#eaf2fa;--cream:#f5f9fd;--muted:#7f8ea3;--ink:#1e2836}' +
    'html.night[data-user=Dara]{--rose:#e58aa2;--deep:#f0a8bd;--blush:#4d3440}' +
    'html.night[data-user=Razan]{--rose:#79a8e0;--deep:#a9c9f0;--blush:#33415a}' +
    '#who-gate{position:fixed;inset:0;z-index:2147483000;background:rgba(30,22,28,.55);display:flex;align-items:center;justify-content:center;padding:1.2rem;font-family:Poppins,sans-serif;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}' +
    '#who-gate .wb{background:#fff;color:#2d1f1a;border-radius:24px;padding:1.4rem 1.2rem 1.2rem;width:100%;max-width:330px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.3);animation:whoIn .3s cubic-bezier(.3,1.4,.5,1)}' +
    '@keyframes whoIn{from{transform:scale(.88);opacity:0}}' +
    '#who-gate h3{font-size:16px;font-weight:700;margin-bottom:.25rem}#who-gate p{font-size:12px;color:#8a7a72;line-height:1.45;margin-bottom:.9rem}' +
    '#who-gate .wp{display:grid;grid-template-columns:1fr 1fr;gap:.5rem;margin-bottom:.9rem}' +
    '#who-gate .wp button{border:2px solid #eee;background:#fff;border-radius:18px;padding:.7rem .3rem;font:600 13px Poppins,sans-serif;cursor:pointer;color:#2d1f1a}' +
    '#who-gate .wp button span{display:block;font-size:1.8rem;margin-bottom:.15rem}' +
    '#who-gate .wp button.R.on{border-color:#5a8fcc;background:#eaf2fa;color:#2c4f7c}#who-gate .wp button.D.on{border-color:#d4718a;background:#fbedf1;color:#8a3352}' +
    '#who-gate input{width:100%;font:600 24px Poppins,sans-serif;letter-spacing:.5em;text-align:center;padding:.55rem .3rem .55rem .8rem;border:2px solid #eee;border-radius:16px;outline:none;margin-bottom:.3rem;color:#2d1f1a;background:#fff}' +
    '#who-gate input::placeholder{letter-spacing:normal;font-size:14px;font-weight:400;color:#b8aaa2}#who-gate input:focus{border-color:#c9a96e}#who-gate .err{color:#c0392b;font-size:11.5px;min-height:1.2em;margin-bottom:.5rem}' +
    '#who-gate .shake{animation:whoSh .35s}@keyframes whoSh{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}' +
    '#who-gate .wa{display:flex;gap:.5rem}#who-gate .wa button{flex:1;border:none;border-radius:50px;padding:.75rem;font:600 13px Poppins,sans-serif;cursor:pointer}' +
    '#who-gate .ok{color:#fff;background:#c17a6f}#who-gate .ok.R{background:#5a8fcc}#who-gate .ok.D{background:#d4718a}#who-gate .no{background:#f3eee9;color:#7a6a62}';
  var st = document.createElement('style'); st.textContent = css; (document.head || html).appendChild(st);
  // ── tampilan baru (Nov 2026) buat halaman dalam: tombol balik kotak, kartu & tombol ikut warna tema ──
  try {
    var base = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '');
    if (base !== 'index' && base !== '') {
      html.classList.add('ui2p');
      var pc = document.createElement('style'); pc.id = 'ui2p-css';
      pc.textContent = 'html.ui2p .top>a.pill[href="index.html"],html.ui2p .top>a.pill[href="./"]{font-size:0!important;width:38px;height:38px;padding:0!important;border-radius:14px!important;display:inline-flex!important;align-items:center;justify-content:center;background:var(--card,#fff)!important;border:1px solid rgba(138,51,82,.1)!important;flex-shrink:0}' +
        'html.ui2p .top>a.pill[href="index.html"]::before,html.ui2p .top>a.pill[href="./"]::before{content:"←";font-size:16px;color:var(--ink)}' +
        'html.ui2p .top>.pill:not(a){border-radius:14px;min-height:38px;display:inline-flex;align-items:center;background:var(--card,#fff);border-color:rgba(138,51,82,.1);color:var(--deep);font-weight:500}' +
        'html.ui2p .card{border-radius:22px;border-color:rgba(138,51,82,.09);box-shadow:0 6px 20px -12px rgba(138,51,82,.22)}' +
        'html.ui2p [class="btn"]{border-radius:18px;background:linear-gradient(135deg,var(--rose),var(--deep));box-shadow:0 10px 22px -12px var(--deep)}' +
        'html.ui2p .btn.ghost{border-radius:18px}html.ui2p .btn.wa{border-radius:18px}' +
        'html.ui2p .chips button.on{background:var(--deep);border-color:var(--deep)}' +
        'html.ui2p .sub-tabs a.on{background:linear-gradient(135deg,var(--rose),var(--deep))!important}' +
        'html.ui2p .hub-tabs a.on{background:linear-gradient(135deg,var(--rose),var(--deep));box-shadow:0 6px 14px -6px var(--deep)}' +
        '@media (prefers-reduced-motion:no-preference){html.ui2p:not(.lite) :is(.btn,.pill,.chips button,.hub-tabs a,.sub-tabs a,.card[onclick],a.card){transition:transform .14s ease}html.ui2p:not(.lite) :is(.btn,.pill,.chips button,.hub-tabs a,.sub-tabs a):active{transform:scale(.96)}}' +
        'html.ui2p .sheet{border-radius:28px 28px 0 0}html.ui2p .ov.center .sheet{border-radius:28px}' +
        'html.night.ui2p [class="btn"],html.night.ui2p .hub-tabs a.on{background:linear-gradient(135deg,#c95f7b,#7a3f5a)}html.night.ui2p .chips button.on{background:var(--rose);border-color:var(--rose)}';
      (document.head || html).appendChild(pc);
    }
  } catch (e) {}
  function apply() { if (cur) html.setAttribute('data-user', cur); else html.removeAttribute('data-user'); }
  // isi semua kunci lama biar halaman lama otomatis ngikut
  function mirror() { if (!cur) return; var v = JSON.stringify(cur); KEYS.forEach(function (k) { try { if (ls.getItem(k) !== v) rawSet.call(ls, k, v); } catch (e) {} }); }
  // kasih tau service worker (notif per orang)
  function tellSW() { try { if (cur && window.caches) caches.open('untuk-dara-meta').then(function (c) { return c.put('/__me', new Response(JSON.stringify({ me: cur }))); }).catch(function () {}); } catch (e) {} }
  apply(); mirror(); tellSW();

  // halaman lama yang nyoba ganti orang sendiri → dicegat, diganti jadi ganti global pakai PIN
  Storage.prototype.setItem = function (k, v) {
    if (this === ls && cur && KEYS.indexOf(k) >= 0) {
      var w = null; try { w = JSON.parse(v); } catch (e) {}
      if (w !== cur) { if (valid(w) && !document.getElementById('who-gate')) setTimeout(function () { ask(w, { revert: true }); }, 0); return; }
    }
    return rawSet.call(this, k, v);
  };

  var subs = [];
  function done(w) {
    var changed = w !== cur;
    cur = w; put('who-ok', true); mirror(); apply(); tellSW();
    subs.forEach(function (f) { try { f(w); } catch (e) {} });
    return changed;
  }
  function close() { var o = document.getElementById('who-gate'); if (o) o.remove(); }
  // ── 👋 pertama kali di HP baru: layar penuh 3 langkah (siapa + PIN → kode Razara → notif) ──
  var obCss = '#who-gate.ob{background:linear-gradient(180deg,#fdf7f9,#fbedf1 60%,#f2c4d0 140%);align-items:stretch;padding:0;-webkit-backdrop-filter:none;backdrop-filter:none;overflow-y:auto}' +
    '#who-gate.ob .obw{width:100%;max-width:400px;margin:0 auto;padding:calc(1.2rem + env(safe-area-inset-top)) 1.3rem calc(1.4rem + env(safe-area-inset-bottom));display:flex;flex-direction:column;min-height:100%;color:#2a1c22;text-align:center}' +
    '#who-gate .obb{font-size:11px;letter-spacing:.42em;font-weight:600;color:#d4718a;margin-top:.3rem}' +
    '#who-gate .obs{display:flex;gap:6px;justify-content:center;margin:.9rem 0 1.3rem}#who-gate .obs i{width:26px;height:5px;border-radius:5px;background:#f2c4d0}#who-gate .obs i.on{background:#d4718a;width:40px}' +
    '#who-gate .ob h2{font-size:1.5rem;font-weight:700;letter-spacing:-.4px}#who-gate .ob .obp{font-size:12.5px;color:#9a8590;margin:.3rem 0 1.2rem;line-height:1.5}' +
    '#who-gate .obwho{display:grid;grid-template-columns:1fr 1fr;gap:.7rem}' +
    '#who-gate .obwho button{background:#fff;border:2px solid rgba(138,51,82,.08);border-radius:24px;padding:1rem .5rem .8rem;font:600 15px Poppins,sans-serif;color:#2a1c22;cursor:pointer}' +
    '#who-gate .obwho button i{width:60px;height:60px;border-radius:21px;margin:0 auto .55rem;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:700;font-style:normal;color:#fff}' +
    '#who-gate .obwho button small{display:block;font-size:10.5px;color:#9a8590;font-weight:400}' +
    '#who-gate .obwho button.on.D{border-color:#d4718a;background:#fdeef2;box-shadow:0 12px 24px -12px rgba(212,113,138,.7)}#who-gate .obwho button.on.R{border-color:#5a8fcc;background:#eaf2fa;box-shadow:0 12px 24px -12px rgba(90,143,204,.7)}' +
    '#who-gate .obpin{margin-top:1.2rem;font-size:12px;color:#9a8590}#who-gate .obdots{display:flex;gap:12px;justify-content:center;margin:.55rem 0 .2rem;min-height:14px}#who-gate .obdots i{width:13px;height:13px;border-radius:13px;border:2px solid #d4718a}#who-gate .obdots i.f{background:#d4718a}' +
    '#who-gate .obpad{display:grid;grid-template-columns:repeat(3,1fr);gap:.55rem;margin:.9rem .4rem 0}#who-gate .obpad button{height:50px;border-radius:17px;background:#fff;border:1px solid rgba(138,51,82,.09);font:500 19px Poppins,sans-serif;color:#2a1c22;cursor:pointer}#who-gate .obpad button.x{background:none;border:none;font-size:15px;color:#9a8590}#who-gate .obpad button:active{transform:scale(.94)}' +
    '#who-gate .ob .err{margin:.3rem 0 0}#who-gate .ob input.k{width:100%;font:600 16px Poppins,sans-serif;text-align:center;padding:.85rem;border:2px solid rgba(138,51,82,.12);border-radius:18px;outline:none;letter-spacing:normal;margin:0 0 .3rem;background:#fff}' +
    '#who-gate .obgo{display:block;width:100%;border:none;border-radius:18px;padding:.95rem;font:600 14px Poppins,sans-serif;color:#fff;background:linear-gradient(135deg,#d4718a,#8a3352);cursor:pointer;margin-top:.6rem}#who-gate .obgo.R{background:linear-gradient(135deg,#5a8fcc,#2c4f7c)}' +
    '#who-gate .oblater{background:none;border:none;font:500 12.5px Poppins,sans-serif;color:#9a8590;margin-top:.7rem;cursor:pointer;padding:.4rem}' +
    '#who-gate .obbig{font-size:3.4rem;margin:.6rem 0 .3rem}';
  function onboard(opt) {
    if (!document.getElementById('ob-css')) { var sc = document.createElement('style'); sc.id = 'ob-css'; sc.textContent = obCss; (document.head || html).appendChild(sc); }
    var o = document.createElement('div'); o.id = 'who-gate'; o.className = 'ob'; document.body.appendChild(o);
    var pick = valid(get('berdua-me')) ? get('berdua-me') : null, pin = '', changed = false, R = window.RZ;
    var needKode = !!(R && !R.has()), needNotif = 'Notification' in window && 'serviceWorker' in navigator && Notification.permission === 'default';
    var steps = 1 + (needKode ? 1 : 0) + (needNotif ? 1 : 0);
    function frame(i, body) { o.innerHTML = '<div class="obw"><div class="obb">RAZARA</div><div class="obs">' + Array.apply(null, Array(steps)).map(function (_, j) { return '<i class="' + (j === i ? 'on' : '') + '"></i>'; }).join('') + '</div>' + body + '</div>'; }
    function finish() { o.remove(); try { navigator.vibrate && navigator.vibrate(20); } catch (e) {} if (opt.onDone) opt.onDone(pick, changed); else location.reload(); }
    function s1() {
      frame(0, '<h2>Ini HP siapa? 👀</h2><p class="obp">Cukup sekali — semua halaman, notif &amp; warna tema langsung ngikut</p>' +
        '<div class="obwho"><button class="D" data-w="Dara"><i style="background:linear-gradient(140deg,#f3b5c4,#d4718a)">D</i>Dara<small>tema pink 💗</small></button><button class="R" data-w="Razan"><i style="background:linear-gradient(140deg,#9cc3ec,#5a8fcc)">R</i>Razan<small>tema biru 💙</small></button></div>' +
        '<p class="obpin">' + (pick ? 'Masukin PIN ' + pick : 'Pilih dulu, terus masukin PIN') + '</p><div class="obdots"></div><div class="err"></div>' +
        '<div class="obpad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return '<button data-n="' + n + '">' + n + '</button>'; }).join('') + '<button class="x" data-c="1">Hapus</button><button data-n="0">0</button><button class="x" data-b="1">⌫</button></div>');
      var dots = o.querySelector('.obdots'), err = o.querySelector('.err'), box = o.querySelector('.obw');
      function paint() {
        o.querySelectorAll('.obwho button').forEach(function (b) { b.classList.toggle('on', b.dataset.w === pick); });
        o.querySelector('.obpin').textContent = pick ? 'Masukin PIN ' + pick : 'Pilih dulu, terus masukin PIN';
        var n = Math.max(pin.length + 1, 2), h = ''; for (var i = 0; i < Math.min(n, 4); i++) h += '<i class="' + (i < pin.length ? 'f' : '') + '"></i>'; dots.innerHTML = pick ? h : '';
      }
      o.querySelectorAll('.obwho button').forEach(function (b) { b.onclick = function () { pick = b.dataset.w; pin = ''; err.textContent = ''; paint(); }; });
      o.querySelectorAll('.obpad button').forEach(function (b) {
        b.onclick = function () {
          if (!pick) { err.textContent = 'Pilih Dara atau Razan dulu 👆'; return; }
          if (b.dataset.c) pin = ''; else if (b.dataset.b) pin = pin.slice(0, -1); else if (pin.length < 4) pin += b.dataset.n;
          err.textContent = ''; paint();
          if (pin.length >= PIN[pick].length) {
            if (pin === PIN[pick]) { changed = done(pick) || changed; setTimeout(next, 180); }
            else if (pin.length >= 4 || pin.length === PIN[pick].length) { err.textContent = 'PIN-nya salah 🙈'; pin = ''; box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake'); try { navigator.vibrate && navigator.vibrate([40, 40, 40]); } catch (e) {} setTimeout(paint, 250); }
          }
        };
      });
      paint();
    }
    var stage = 0;
    function next() { stage++; if (stage === 1 && needKode) return s2(); if (stage <= 2 && needNotif) { stage = 2; return s3(); } finish(); }
    function s2() {
      frame(1, '<div class="obbig">🔑</div><h2>Satu lagi: kode Razara</h2><p class="obp">Biar data kalian ga bisa dibuka orang lain. Minta link kodenya ke ' + (pick === 'Razan' ? 'Dara' : 'Razan') + ', atau tempel kodenya di sini.</p>' +
        '<input class="k" placeholder="rz-…" autocomplete="off" autocapitalize="off" spellcheck="false"><div class="err"></div><button class="obgo ' + (pick || '')[0] + '">Simpan</button><button class="oblater">Nanti aja</button>');
      var inp = o.querySelector('input'), err = o.querySelector('.err');
      o.querySelector('.obgo').onclick = function () { var m = /(rz-[A-Za-z0-9]{12,40})/.exec(inp.value.replace(/\s+/g, '')); if (!m || !R.set(m[1])) { err.textContent = 'Kodenya ga valid — awalnya “rz-”'; return; } changed = true; next(); };
      o.querySelector('.oblater').onclick = next;
    }
    function s3() {
      frame(steps - 1, '<div class="obbig">🔔</div><h2>Nyalain notif?</h2><p class="obp">Biar langsung tau kalau ' + (pick === 'Razan' ? 'Dara' : 'Razan') + ' ngechat, kangen, atau ngirim sesuatu 💌<br>Bisa diatur lagi kapan aja.</p>' +
        '<button class="obgo ' + (pick || '')[0] + '">Nyalain notif</button><button class="oblater">Nanti aja</button>');
      o.querySelector('.obgo').onclick = function () { try { Notification.requestPermission().then(function (p) { if (p === 'granted') { try { window.Push && Push.register && Push.register(true); } catch (e) {} } finish(); }, finish); } catch (e) { finish(); } };
      o.querySelector('.oblater').onclick = finish;
    }
    s1();
  }
  // opt: { force: true } = wajib pilih (pertama kali), { revert } = halaman lama yang minta ganti
  function ask(target, opt) {
    opt = opt || {};
    if (!document.body) { document.addEventListener('DOMContentLoaded', function () { ask(target, opt); }); return; }
    close();
    if (opt.force && !cur) return onboard(opt);
    var pick = valid(target) ? target : (cur ? (cur === 'Razan' ? 'Dara' : 'Razan') : (valid(get('berdua-me')) ? get('berdua-me') : null));
    var o = document.createElement('div'); o.id = 'who-gate';
    o.innerHTML = '<div class="wb"><h3>' + (opt.force ? '👋 Ini HP siapa?' : '🔄 Ganti orang') + '</h3><p>' + (opt.force ? 'Pilih sekali aja — semua game, hadiah, notif & warna tema langsung ngikut.' : 'Semua halaman, notif & warna tema bakal ikut ganti.') + '</p>' +
      '<div class="wp"><button class="R" data-w="Razan"><span>🙋‍♂️</span>Razan</button><button class="D" data-w="Dara"><span>🙋‍♀️</span>Dara</button></div>' +
      '<input type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" placeholder="PIN"><div class="err"></div>' +
      '<div class="wa">' + (opt.force ? '' : '<button class="no">Batal</button>') + '<button class="ok">Masuk</button></div></div>';
    document.body.appendChild(o);
    var inp = o.querySelector('input'), err = o.querySelector('.err'), ok = o.querySelector('.ok'), box = o.querySelector('.wb');
    function paint() {
      o.querySelectorAll('.wp button').forEach(function (b) { b.classList.toggle('on', b.dataset.w === pick); });
      ok.className = 'ok' + (pick ? ' ' + pick[0] : ''); ok.textContent = pick ? (pick === 'Razan' ? 'Masuk 💙' : 'Masuk 💗') : 'Pilih dulu';
      inp.placeholder = pick ? 'PIN ' + pick : 'PIN';
    }
    o.querySelectorAll('.wp button').forEach(function (b) { b.onclick = function () { pick = b.dataset.w; err.textContent = ''; inp.value = ''; paint(); inp.focus(); }; });
    function go() {
      if (!pick) { err.textContent = 'Pilih Razan atau Dara dulu'; return; }
      if (inp.value !== PIN[pick]) { err.textContent = 'PIN-nya salah 🙈'; inp.value = ''; box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake'); try { navigator.vibrate && navigator.vibrate([40, 40, 40]); } catch (e) {} return; }
      var changed = done(pick); close();
      try { navigator.vibrate && navigator.vibrate(20); } catch (e) {}
      if (opt.onDone) opt.onDone(pick, changed);
      else if (changed) location.reload();
    }
    ok.onclick = go;
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
    var no = o.querySelector('.no'); if (no) no.onclick = function () { close(); if (opt.revert && !document.getElementById('who-btn')) location.reload(); };
    paint(); setTimeout(function () { try { inp.focus(); } catch (e) {} }, 120);
  }
  // kalau diganti di tab/halaman lain (misal di dalam hub) → halaman ini ikut
  window.addEventListener('storage', function (e) {
    if (e.key !== 'berdua-me' || !get('who-ok')) return;
    var w = get('berdua-me'); if (valid(w) && w !== cur) { cur = w; apply(); location.reload(); }
  });
  // notif instan antar HP (push.js) — dimuat belakangan biar ga ngeberatin halaman
  // dibuka di dalam halaman lain (fitur yang dilebur) → ga usah tombol melayang / kirim lokasi dobel, link keluar ke halaman utama
  var EMB = false; try { EMB = window.self !== window.top; } catch (e) { EMB = true; }
  if (EMB) {
    html.classList.add('embed');
    var es = document.createElement('style'); es.textContent = 'html.embed .sfx-btn,html.embed .sfx-tip,html.embed .cfab,html.embed #lok-pill{display:none!important}html.embed .top>a.pill[href="index.html"],html.embed a.back[href="index.html"],html.embed .back-btn[href="index.html"]{visibility:hidden}'; (document.head || html).appendChild(es);
    document.addEventListener('click', function (e) { var a = e.target && e.target.closest && e.target.closest('a[href]'); if (!a || a.target || e.defaultPrevented) return; var h = a.getAttribute('href') || ''; if (!h || h.charAt(0) === '#' || /^(javascript|blob|data):/i.test(h) || a.hasAttribute('download')) return; a.target = '_top'; }, false);
  }
  // klaim voucher yang belum dikirim ke WA → layar ditutup dulu dari awal (klaim.js yang nampilin tombol WA-nya)
  if (!EMB && get('klaim-pending')) { html.classList.add('klaimlock'); var ks = document.createElement('style'); ks.textContent = 'html.klaimlock body{visibility:hidden!important}'; (document.head || html).appendChild(ks); setTimeout(function () { if (!document.getElementById('klaim-ov')) html.classList.remove('klaimlock'); }, 5000); }
  try { (EMB ? ['push.js', 'ritual.js', 'skor.js'] : ['push.js', 'ritual.js', 'skor.js', 'chatfab.js', 'lokasi.js', 'klaim.js']).forEach(function (f) { var ps = document.createElement('script'); ps.src = f; ps.defer = true; (document.head || html).appendChild(ps); }); } catch (e) {}
  window.Who = {
    me: function () { return cur; },
    ready: function () { return !!cur; },
    other: function () { return cur === 'Razan' ? 'Dara' : 'Razan'; },
    ask: ask,
    on: function (f) { subs.push(f); }
  };
})();

/* ═══ ⚡ MODE RINGAN + 🔒 KUNCI PIN (opsional, cuma berlaku di HP ini) ═══ */
(function () {
  if (window.Kunci) return;
  var ls = null; try { ls = window.localStorage; } catch (e) { return; }
  function g(k) { try { return JSON.parse(ls.getItem(k)); } catch (e) { return null; } }
  var html = document.documentElement, head = document.head || html;
  // ⚡ mode ringan: matiin efek blur kaca (paling berat di HP) — otomatis nyala di HP yang RAM-nya kecil / mode hemat data
  var lite = g('lite-mode');
  if (lite == null) { try { lite = (navigator.deviceMemory && navigator.deviceMemory <= 3) || (navigator.connection && navigator.connection.saveData) ? 1 : 0; } catch (e) { lite = 0; } }
  if (lite) html.classList.add('lite');
  var st = document.createElement('style');
  st.textContent = 'html.lite *{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}' +
    'html.pinlock body{visibility:hidden!important}' +
    '#pin-gate{position:fixed;inset:0;z-index:2147483600;visibility:visible;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.9rem;padding:1.2rem;font-family:Poppins,system-ui,sans-serif;background:linear-gradient(160deg,#fdf6f0,#f3e1d8);color:#2d1f1a;text-align:center;user-select:none;-webkit-user-select:none}' +
    'html[data-user=Razan] #pin-gate{background:linear-gradient(160deg,#f5f9fd,#dce9f6)}html[data-user=Dara] #pin-gate{background:linear-gradient(160deg,#fdf6f8,#f6dbe3)}' +
    '#pin-gate .pi{font-size:2.4rem;line-height:1}#pin-gate h3{font-size:16px;font-weight:700;margin:0}#pin-gate p{font-size:12px;color:#8a7a72;margin:0;min-height:1.2em}' +
    '#pin-gate .dots{display:flex;gap:.7rem;margin:.2rem 0}#pin-gate .dots i{width:14px;height:14px;border-radius:50%;border:2px solid #c17a6f;display:block}#pin-gate .dots i.f{background:#c17a6f}' +
    'html[data-user=Razan] #pin-gate .dots i{border-color:#5a8fcc}html[data-user=Razan] #pin-gate .dots i.f{background:#5a8fcc}' +
    '#pin-gate .kp{display:grid;grid-template-columns:repeat(3,64px);gap:.7rem}#pin-gate .kp button{width:64px;height:64px;border-radius:50%;border:none;background:rgba(255,255,255,.85);font:600 22px Poppins,system-ui,sans-serif;color:#2d1f1a;cursor:pointer;box-shadow:0 3px 10px rgba(0,0,0,.06)}' +
    '#pin-gate .kp button:active{transform:scale(.92)}#pin-gate .kp button.x{background:none;box-shadow:none;font-size:18px}' +
    '#pin-gate .lp{border:none;background:none;color:#9a8070;font:500 12px Poppins,system-ui,sans-serif;text-decoration:underline;cursor:pointer;margin-top:.2rem}' +
    '#pin-gate .shake{animation:pinSh .35s}@keyframes pinSh{25%{transform:translateX(-10px)}75%{transform:translateX(10px)}}' +
    '@media (max-height:560px){#pin-gate .kp{grid-template-columns:repeat(3,54px)}#pin-gate .kp button{width:54px;height:54px;font-size:19px}}';
  head.appendChild(st);

  var PRIV = ['keuangan-dara', 'keuangan-razan', 'keuangan-berdua', 'period-tracker', 'buku-harian', 'chat', 'jarak-kita'];
  function hash(salt, pin) {
    var s = salt + '|' + pin + '|razara';
    try { if (window.crypto && crypto.subtle && window.TextEncoder) return crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function (b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }); } catch (e) {}
    var h = 5381; for (var r = 0; r < 500; r++) for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i) + r) | 0;
    return Promise.resolve('x' + (h >>> 0).toString(16));
  }
  var P = g('app-pin');
  var PAGE = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '') || 'index';
  var on = !!(P && P.h && P.s);
  var EMB2 = false; try { EMB2 = window.self !== window.top; } catch (e) { EMB2 = true; }
  var need = !EMB2 && on && (P.scope === 'all' || PRIV.indexOf(PAGE) >= 0 || PAGE === 'kunci-pin');
  var TO = Math.max(10000, (P && P.t != null ? +P.t : 1) * 60000);   // "langsung" = 10 detik (biar pindah halaman ga dikunci terus)
  var ss = null; try { ss = window.sessionStorage; } catch (e) {}
  function sg(k) { try { return +ss.getItem(k) || 0; } catch (e) { return 0; } }
  function sset(k, v) { try { ss.setItem(k, String(v)); } catch (e) {} }
  function fresh() { var ok = sg('pin-ok'), seen = sg('pin-seen'); return ok && Date.now() - Math.max(ok, seen) < TO; }
  function seenNow() { if (!html.classList.contains('pinlock')) sset('pin-seen', Date.now()); }
  var gate = null, typed = '';
  function show() {
    if (gate) return; html.classList.add('pinlock');
    gate = document.createElement('div'); gate.id = 'pin-gate'; gate.setAttribute('role', 'dialog'); gate.setAttribute('aria-label', 'Kunci PIN');
    var n = P.n || 4;
    gate.innerHTML = '<div class="pi">🔒</div><h3>Razara kekunci</h3><p class="msg">Masukin PIN kamu</p><div class="dots">' + Array(n + 1).join('<i></i>') + '</div>' +
      '<div class="kp">' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (d) { return '<button data-d="' + d + '">' + d + '</button>'; }).join('') + '<button class="x" data-x="1" aria-label="Hapus">⌫</button><button data-d="0">0</button><span></span></div>' +
      '<button class="lp">Lupa PIN?</button>';
    html.appendChild(gate);
    var dots = gate.querySelectorAll('.dots i'), msg = gate.querySelector('.msg'), box = gate.querySelector('.dots');
    function paint() { for (var i = 0; i < dots.length; i++) dots[i].className = i < typed.length ? 'f' : ''; }
    function wait() { var f = g('pin-fail') || {}; return f.until && f.until > Date.now() ? Math.ceil((f.until - Date.now()) / 1000) : 0; }
    function check() {
      var w = wait(); if (w) { msg.textContent = 'Kebanyakan salah — tunggu ' + w + ' detik'; typed = ''; paint(); return; }
      var t = typed;
      hash(P.s, t).then(function (h) {
        if (h === P.h) { try { ls.removeItem('pin-fail'); } catch (e) {} sset('pin-ok', Date.now()); sset('pin-seen', Date.now()); hide(); return; }
        var f = g('pin-fail') || { n: 0 }; f.n = (f.n || 0) + 1; if (f.n >= 5) { f.until = Date.now() + 30000 * Math.pow(2, Math.min(4, f.n - 5)); }
        try { ls.setItem('pin-fail', JSON.stringify(f)); } catch (e) {}
        typed = ''; paint(); msg.textContent = f.until && f.until > Date.now() ? 'Kebanyakan salah — tunggu ' + wait() + ' detik' : 'PIN salah 🙈';
        box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake'); try { navigator.vibrate && navigator.vibrate([40, 40, 40]); } catch (e) {}
      });
    }
    gate.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('button'); if (!b) return;
      if (b.classList.contains('lp')) {
        if (!confirm('Lupa PIN?\n\nPIN cuma bisa dihapus dengan RESET app di HP ini: semua data yang kesimpen di HP ini dihapus (yang udah ke-sync bakal balik lagi setelah login ulang, tapi catatan rahasia yang cuma di HP ini ikut ilang).\n\nLanjut reset?')) return;
        try { ls.clear(); } catch (e) {} try { ss.clear(); } catch (e) {} try { indexedDB.deleteDatabase('razara-chat'); } catch (e) {}
        location.replace('index.html'); return;
      }
      try { navigator.vibrate && navigator.vibrate(8); } catch (e) {}
      if (b.dataset.x) { typed = typed.slice(0, -1); paint(); return; }
      if (b.dataset.d != null && typed.length < n) { typed += b.dataset.d; paint(); if (typed.length === n) setTimeout(check, 120); }
    });
    document.addEventListener('keydown', onKey, true);
    function onKey(e) { if (!gate) { document.removeEventListener('keydown', onKey, true); return; } if (/^\d$/.test(e.key) && typed.length < n) { typed += e.key; paint(); if (typed.length === n) setTimeout(check, 120); e.preventDefault(); } else if (e.key === 'Backspace') { typed = typed.slice(0, -1); paint(); e.preventDefault(); } }
    var w0 = wait(); if (w0) msg.textContent = 'Kebanyakan salah — tunggu ' + w0 + ' detik';
  }
  function hide() { if (gate) { gate.remove(); gate = null; } typed = ''; html.classList.remove('pinlock'); try { window.dispatchEvent(new Event('pin-unlock')); } catch (e) {} }
  if (need) {
    if (!fresh()) show(); else seenNow();
    document.addEventListener('visibilitychange', function () { if (document.hidden) seenNow(); else if (!fresh()) show(); });
    window.addEventListener('pagehide', seenNow);
    setInterval(function () { if (!document.hidden) seenNow(); }, 5000);
  } else if (on) {
    // halaman yang ga dikunci tetep nyatet "terakhir aktif" biar pas pindah ke halaman pribadi ga langsung ditanya lagi
    var touch = function () { if (!sg('pin-ok')) return; if (fresh()) sset('pin-seen', Date.now()); else sset('pin-ok', 0); };   // kelamaan ditinggal → harus PIN lagi
    touch();
    document.addEventListener('visibilitychange', touch);
    window.addEventListener('pagehide', touch);
    setInterval(function () { if (!document.hidden) touch(); }, 5000);
  }
  window.Kunci = { on: on, scope: on ? P.scope : '', PRIV: PRIV, hash: hash, locked: function () { return !!gate; }, lock: function () { if (on) { sset('pin-ok', 0); show(); } } };
})();
/* ═══ 🌙 MODE BOBO — Razan bisa ngunci Razara di HP Dara (manual atau otomatis tiap malam). Chat tetep bisa dibuka ═══ */
(function () {
  var EMB = false; try { EMB = window.self !== window.top; } catch (e) { EMB = true; }
  if (EMB || window.__boboLock) return; window.__boboLock = 1;
  function g(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  var PAGE = (location.pathname.split('/').pop() || 'index.html');
  var ov = null;
  function p2(n) { return ('0' + n).slice(-2); }
  function ymd(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function mins(hm) { var m = /^(\d{1,2}):(\d{2})$/.exec(hm || ''); return m ? (+m[1]) * 60 + (+m[2]) : null; }
  // jendela otomatis: dari jam "from" sampai "to" (boleh lewat tengah malam). Kunci malam ini = tanggal mulainya
  function autoNow(a, now) {
    var f = mins(a.from), t = mins(a.to); if (f == null || t == null || f === t) return null;
    var cur = now.getHours() * 60 + now.getMinutes(), inWin = f < t ? (cur >= f && cur < t) : (cur >= f || cur < t); if (!inWin) return null;
    var start = new Date(now); if (!(f < t) && cur < t) start.setDate(start.getDate() - 1);
    var end = new Date(start); end.setHours(Math.floor(t / 60), t % 60, 0, 0); if (!(f < t)) end.setDate(end.getDate() + 1);
    return { key: ymd(start), until: end.getTime() };
  }
  function st() {
    var r = (g('bobo-Razan') || {})['2000-01-01']; if (!r) return null; var now = new Date();
    if (r.on && (!r.until || now.getTime() < r.until)) return r;
    var a = r.auto; if (a && a.on) { var w = autoNow(a, now); if (w && r.skip !== w.key) return { on: 1, auto: 1, until: w.until, msg: a.msg || r.msg, at: 'auto' + w.key }; }
    return null;
  }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function hm(t) { var d = new Date(t); return p2(d.getHours()) + ':' + p2(d.getMinutes()); }
  function left(t) { var m = Math.max(0, Math.ceil((t - Date.now()) / 6e4)); return m >= 60 ? Math.floor(m / 60) + ' jam ' + (m % 60) + ' menit' : m + ' menit'; }
  function css() {
    if (document.getElementById('bobo-css')) return; var c = document.createElement('style'); c.id = 'bobo-css';
    c.textContent = '#bobo-lock .st{position:absolute;border-radius:50%;background:#fff;animation:boboTw 3s ease-in-out infinite}@keyframes boboTw{50%{opacity:.15;transform:scale(.6)}}' +
      '#bobo-lock .mn{font-size:4.6rem;line-height:1.1;display:inline-block;filter:drop-shadow(0 0 24px rgba(246,239,210,.5));animation:boboFl 5s ease-in-out infinite}@keyframes boboFl{50%{transform:translateY(-10px) rotate(-6deg)}}' +
      '#bobo-lock .zz{position:absolute;font:700 15px Poppins,system-ui,sans-serif;color:#c6bcd8;animation:boboZ 3.2s ease-in infinite;opacity:0}@keyframes boboZ{0%{opacity:0;transform:translate(0,0) scale(.7)}30%{opacity:1}100%{opacity:0;transform:translate(26px,-46px) scale(1.2)}}';
    (document.head || document.documentElement).appendChild(c);
  }
  function show(r) {
    if (!document.body) return; css();
    if (!ov) {
      ov = document.createElement('div'); ov.id = 'bobo-lock';
      ov.style.cssText = 'position:fixed;inset:0;z-index:2147483600;display:flex;align-items:center;justify-content:center;padding:1.4rem;text-align:center;font-family:Poppins,system-ui,sans-serif;color:#f3ecdf;background:radial-gradient(ellipse 80% 60% at 50% 0%,#3a3f78,#171a2e 70%);overflow:hidden';
      document.documentElement.appendChild(ov); document.documentElement.style.overflow = 'hidden';
    }
    var key = (r.at || 0) + '|' + (r.until || 0);
    if (ov.dataset.k !== key) {
      ov.dataset.k = key;
      var stars = ''; for (var i = 0; i < 40; i++) { var z = 1 + Math.random() * 2.2; stars += '<i class="st" style="left:' + (Math.random() * 100) + '%;top:' + (Math.random() * 100) + '%;width:' + z + 'px;height:' + z + 'px;animation-delay:' + (Math.random() * 3) + 's;opacity:' + (.4 + Math.random() * .6) + '"></i>'; }
      ov.innerHTML = stars + '<div style="position:relative;max-width:330px;width:100%"><div style="position:relative;display:inline-block"><span class="mn">🌙</span><span class="zz" style="left:62%;top:6%">z</span><span class="zz" style="left:70%;top:-4%;animation-delay:1.1s">z</span><span class="zz" style="left:78%;top:-14%;animation-delay:2.2s">Z</span></div>' +
        '<h2 style="font-size:1.35rem;margin:.6rem 0 .3rem;color:#fff">Waktunya bobo, sayang</h2>' +
        '<p style="font-size:13.5px;line-height:1.6;color:#d8cfe8;margin:0 0 .6rem">' + esc(r.msg || 'Besok lagi mainnya ya, sekarang istirahat dulu 🤍') + '</p>' +
        '<p style="font-size:11.5px;color:#a59cb8;margin:0">— Razan · ' + (r.auto ? 'kunci otomatis tiap malam' : 'Razara dikunci') + ' sampai jam ' + hm(r.until) + '</p>' +
        '<p id="bobo-left" style="font:600 12.5px Poppins,system-ui,sans-serif;color:#f3d58c;margin:.35rem 0 1.2rem"></p>' +
        '<button id="bobo-ok" style="display:block;width:100%;border:none;border-radius:50px;padding:.9rem;font:700 14px Poppins,system-ui,sans-serif;color:#2a2340;background:linear-gradient(135deg,#fff3c4,#f3d58c);cursor:pointer;margin-bottom:.6rem">😴 Oke, aku bobo</button>' +
        '<a href="chat.html" style="display:block;border-radius:50px;padding:.8rem;font:600 13px Poppins,system-ui,sans-serif;color:#f3ecdf;border:1.5px solid rgba(255,255,255,.25);text-decoration:none">💬 Chat Razan</a></div>';
      ov.querySelector('#bobo-ok').onclick = function () {
        try { navigator.vibrate && navigator.vibrate(30); } catch (e) {}
        var k = 'bobo-ok-' + key; if (!g(k)) { try { localStorage.setItem(k, '1'); } catch (e) {} try { window.Push && Push.notify({ title: '😴 Dara: oke, aku bobo', body: 'Met bobo juga sayang 🤍', url: 'tidur-kita.html', tag: 'tidur-oke' }); } catch (e) {} }
        this.textContent = '💤 Met bobo, mimpi indah ya'; this.disabled = true;
      };
    }
    var lf = ov.querySelector('#bobo-left'); if (lf) lf.textContent = '⏳ Kebuka lagi dalam ' + left(r.until);
  }
  function hide() { if (ov) { ov.remove(); ov = null; document.documentElement.style.overflow = ''; } }
  function check() { var me = g('berdua-me'); var r = me === 'Dara' && g('who-ok') ? st() : null; if (r && PAGE !== 'chat.html') show(r); else hide(); }
  window.__boboState = st;
  function needSync() { if (g('berdua-me') === 'Dara' && !window.Berdua && !document.querySelector('script[src="sync.js"]')) { var sc = document.createElement('script'); sc.src = 'sync.js'; document.head.appendChild(sc); } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { check(); setTimeout(needSync, 1500); }); else { check(); setTimeout(needSync, 1500); }
  setInterval(check, 2000);
  window.addEventListener('storage', check); window.addEventListener('berdua', check);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
})();

/* ═══ 🎨 IKON — dimuat paling awal + emoji lama diumpetin sampai ikonnya kepasang (biar logo lama ga sempet kedip) ═══ */
(function () {
  if (window.IKON || window.__ikw) return; window.__ikw = 1;
  var H = document.documentElement;
  if (/(^|\/)(index\.html)?$/.test(location.pathname)) H.classList.add('ik-idx');
  try { var st = document.createElement('style'); st.textContent = 'html:not(.ik-off) :is(.sc-tile[data-link] .sc-ico,.grid-item .item-icon-wrap,.mini .mi-ico,a.bx>span,.u2-bxm>span,.fg button>span:first-child,#af-ls .e,#bnav button>span,#u2-fab>span,.rit-pill>span:first-child,.u2-tiles button>span:first-of-type,.ng-e,.u2-next>span:first-child,.u2-set>:is(button,a)>span:first-child,.rb-ico,.mem-card>.mc-ico,#home a[href]>span.e:first-child,.sh-ev a.b[href]>span:first-child,.sh-links a[href]>span:first-child,.sh-ev>time,.u2-ic button):not(.has-ik):not([data-ikx]):not([data-ik]),html:not(.ik-off) .u2-ring svg>text:not([data-ikx]),html:not(.ik-off):not(.ik-hd):not(.ik-idx) :is(.head .ico,.intro-icon,.hero-icon,.hero-ico,.header-icon,.big-ico,.p-ico,.m-ico,span.ico,span.icon,.g-ico,h1,h2):not(.has-ik){visibility:hidden}'; (document.head || H).appendChild(st); } catch (e) {}
  try {
    if (document.readyState === 'loading' && document.currentScript) document.write('<script src="ikon.js"><\/script>');
    else { var sc = document.createElement('script'); sc.src = 'ikon.js'; (document.head || H).appendChild(sc); }
  } catch (e) {}
  setTimeout(function () { if (!window.IKON) H.classList.add('ik-off'); }, 3500);   // ikon.js gagal kemuat → balik ke emoji
})();

;(function () { try { document.addEventListener('click', function (e) { var a = e.target && e.target.closest && e.target.closest('a[href*="wa.me"]'); if (!a) return; var d = new Date(), p = function (n) { return String(n).padStart(2, '0'); }; localStorage.setItem('rit-wa', JSON.stringify(d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()))); }, true); } catch (e) {} })();
