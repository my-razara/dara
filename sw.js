// ═══ Untuk Dara — service worker (bikin website bisa di-install & tetap jalan pas offline) ═══
// Naikkan angka VERSI kalau mau maksa semua HP buang simpanan lama.
const VERSI = 'v241';
// notifikasi tanpa emoji (judul & isi, dari app maupun dari server)
const _EMO = /(?:[\u{1F300}-\u{1FAFF}]|[\u2190-\u21FF\u2300-\u23FF\u2600-\u27BF\u2B00-\u2BFF]\uFE0F|[⌚⌛⏩-⏬⏰⏳◽◾☔☕♈-♓♿⚓⚡⚪⚫⚽⚾⛄⛅⛎⛔⛪⛲⛳⛵⛺⛽✅✊✋✨❌❎❓-❕❗❤➕-➗➰➿⬛⬜⭐⭕])(?:\uFE0F|\u200D[\u{1F300}-\u{1FAFF}\u2640\u2642\u2764]\uFE0F?|[\u{1F3FB}-\u{1F3FF}])*/gu;
const _noEmo = t => String(t == null ? '' : t).replace(_EMO, '').replace(/\s{2,}/g, ' ').trim();
const _show = ServiceWorkerRegistration.prototype.showNotification;
ServiceWorkerRegistration.prototype.showNotification = function (t, o) { o = Object.assign({}, o || {}); if (o.body) o.body = _noEmo(o.body); if (o.tag && !/^razara-/.test(o.tag)) o.tag = 'razara-' + o.tag; let ti = _noEmo(t) || 'Razara'; if (!/razara/i.test(ti)) ti = 'Razara · ' + ti; return _show.call(this, ti, o); };

const CACHE = 'untuk-dara-' + VERSI;
// (daftar lama — sekarang halaman disimpen pas dibuka)
const HALAMAN = [
"nonton-bareng.html",
"fokus-bareng.html",
"kebiasaan-bareng.html",
"tidur-kita.html",
"ibadah-bareng.html",
"wrapped.html",
"buku-harian.html",
"rekap-mingguan.html",
"liga-razara.html",
"kunci-pin.html",
"voucher-harian.html",
"atur-notif.html",
"_teka-teki-surat.html",
"_kapsul-waktu.html",
"_mesin-terserah.html",
"_ramuan-cinta.html",
"_bucket-bunga.html",
"_jendela-embun.html",
"_kalkulator-cinta.html",
"_pop-it.html",
"_taman-bunga.html",
"_origami-hati.html",
"_kode-rahasia.html",
"_lampion-harapan.html",
"_mind-reader.html",
"_penghargaan.html",
"_hal-kecil.html",
"_kaleidoskop.html",
"_kotak-musik.html",
"jadwal-kita.html",
"jadwal-mingguan.html",
"tantangan-mingguan.html",
"peliharaan.html",
"satuin-hati.html",
"ulat-lapar.html",
"labirin-kejar.html",
"sapu-ranjau.html",
"sudoku-mini.html",
"ketuk-irama.html",
"ketik-cepat.html",
"chat.html",
"balok-jatuh.html",
"tembak-permen.html",
"lompat-awan.html",
"dadu-lima.html",
"ambil-batang.html",
"mini-golf.html",
"pecah-bata.html",
"jejak-cahaya.html",
"ikutin-pola.html",
"dua-satu.html",
"potong-buah.html",
"lampu-mati.html",
"permata.html",
"bioskop-kita.html",
"jarak-kita.html",
"rekam-suara.html",
"mewarnai.html",
"daftar-bareng.html",
"jaga-minum.html",
"janji-kita.html",
"kembang-api.html",
"stretching.html",
"ramuan-cinta.html",
"pengingat.html",
"cadangan.html",
"keuangan-berdua.html",
"titik-kotak.html",
"bolak-balik.html",
"susun-menara.html",
"terbang-bareng.html",
"origami-hati.html",
"resep-kita.html",
"piano-mini.html",
"gelang-manik.html",
"hias-kue.html",
"bikin-komik.html",
"masa-depan.html",
"kamus-kita.html",
"dandan-berdua.html",
"kaleidoskop.html",
"./",
"index.html",
"kotak-surat.html",
"ketemuan.html",
"kuis-kita.html",
"tenangin-diri.html",
"voucher-razan.html",
"hadiah-harian.html",
"ramalan-tarot.html",
"kejutan-pesan.html",
"misi-acak.html",
"kartu-ngobrol.html",
"wishlist.html",
"rekap-bulanan.html",
"air-hockey.html",
"aku-adalah.html",
"aku-belum-pernah.html",
"aquarium.html",
"archery.html",
"badminton.html",
"balance-beam.html",
"balon-pompa.html",
"bangun-rumah.html",
"bikin-ketawa.html",
"bowling.html",
"bucket-bunga.html",
"bucket-list.html",
"bunuh-serangga.html",
"cermin.html",
"charades.html",
"coin-drop.html",
"congklak.html",
"dam.html",
"darts.html",
"dna-hubungan.html",
"empat-sejajar.html",
"frekuensi.html",
"frog-battle.html",
"gartic-berdua.html",
"gembok-cinta.html",
"hal-kecil.html",
"heart-catch.html",
"jendela-embun.html",
"jurnal-syukur.html",
"kalender-mood.html",
"kalkulator-cinta.html",
"kapsul-waktu.html",
"kartu-pacar.html",
"kartu-ucapan.html",
"keuangan-dara.html",
"keuangan-razan.html",
"kode-rahasia.html",
"koran-dara.html",
"kotak-musik.html",
"kupon-maaf.html",
"lampion-harapan.html",
"lanjut-cerita.html",
"love-quest.html",
"masak-bareng.html",
"memories.html",
"memory-match.html",
"mesin-gombal.html",
"mesin-terserah.html",
"mind-reader.html",
"moodboard-dara.html",
"panas-dingin.html",
"penalty.html",
"pencapaian.html",
"penghargaan.html",
"perang-kapal.html",
"period-tracker.html",
"pertanyaan-harian.html",
"peta-bintang.html",
"peta-kenangan.html",
"photobooth.html",
"playlist-dara.html",
"polaroid-wall.html",
"video-kita.html",
"mp4-muxer.js",
"pop-it.html",
"puzzle-foto.html",
"radio-razan.html",
"rapor-razan.html",
"rating-ketemu.html",
"sambung-kata.html",
"scramble-kata.html",
"sort-blocks.html",
"stiker-wa.html",
"tabletennis.html",
"taman-bunga.html",
"tarik-pilihan.html",
"tarik-tambang.html",
"tebak-kenangan.html",
"tebak-warna.html",
"teka-teki-surat.html",
"tictactoe.html",
"time-bomb.html",
"timeline-kita.html",
"tiup-lilin.html",
"tombol-kangen.html",
"truth-or-dare.html",
"ular-tangga.html",
"who-knows-me.html",
"word-search.html"
];
const ASET = ['who.js', 'push.js', 'ritual.js', 'skor.js', 'chatfab.js', 'musim.js', 'pet.js', 'wa-manis.js', 'sfx.js', 'sync.js', 'cadangan.js', 'pengingat.js', 'online.js', 'duel.js', 'meja.js', 'hub.js', 'sub.js', 'ui2.js', 'ui2.css', 'sehat.js', 'pembuka.js', 'lobby.js', 'lobby-kata.js', 'lobby-papan.js', 'lobby-aksi.js', 'lobby-santai.js', 'lobby-arcade.js', 'lobby-ruang.js', 'lobby-akhir.js', 'ikon.js', 'keluarga.html', 'ucapan-harian.html', 'notulen-kerja.html', 'lame.min.js', '_tebak-pasangan.html', '_deep-talk.html', 'klaim.js', 'lokasi.js', 'manifest.json', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png', 'icons/badge-96.png'];

// ── disisipin ke tiap halaman: warna bar atas HP ngikutin warna bagian paling atas halaman ──
const SYNC_BAR = `<script>(function(){
function grad(el){var g=getComputedStyle(el).backgroundImage;if(!g||g==='none'||!/(linear|radial)-gradient/.test(g))return null;if(/linear-gradient\\((?!\\s*(to bottom|180deg|rgb))/.test(g))return null;var m=g.match(/rgba?\\([^)]+\\)/);return m?m[0]:null;}
function kanvas(el){try{if(el&&el.tagName==='CANVAS'&&el.width&&el.height){var r=el.getBoundingClientRect(),sx=el.width/r.width,sy=el.height/r.height;
 var d=el.getContext('2d').getImageData(Math.max(0,Math.floor((window.innerWidth/2-r.left)*sx)),Math.max(0,Math.floor((2-r.top)*sy)),1,1).data;if(d[3]>200)return 'rgb('+d[0]+','+d[1]+','+d[2]+')';}}catch(e){}return null;}
function warna(el){var kv=kanvas(el);if(kv)return kv;while(el&&el!==document.documentElement){var c=getComputedStyle(el).backgroundColor;if(c&&c!=='transparent'&&!/rgba\\([^)]*,\\s*0\\)/.test(c))return c;var gg=grad(el);if(gg)return gg;el=el.parentElement;}
 var b=getComputedStyle(document.body).backgroundColor;if(b&&b!=='transparent'&&!/,\\s*0\\)/.test(b))return b;return getComputedStyle(document.documentElement).backgroundColor||'#faf6f0';}
function solid(c){var m=c.match(/rgba?\\(([^)]+)\\)/);if(!m)return c;var p=m[1].split(',').map(parseFloat);if(p.length<4||p[3]>=0.98)return 'rgb('+p[0]+','+p[1]+','+p[2]+')';
 var a=p[3],bg=[250,246,240];return 'rgb('+Math.round(p[0]*a+bg[0]*(1-a))+','+Math.round(p[1]*a+bg[1]*(1-a))+','+Math.round(p[2]*a+bg[2]*(1-a))+')';}
var app=false;try{app=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;}catch(e){}
function cap(c){if(!app||!document.body)return;var d=document.getElementById('__barcap');if(!d){d=document.createElement('div');d.id='__barcap';d.setAttribute('aria-hidden','true');
 d.style.cssText='position:fixed;top:0;left:0;right:0;height:26px;pointer-events:none;z-index:2147483647';document.body.appendChild(d);}
 var t=c.replace('rgb(','rgba(').replace(')',',');d.style.background='linear-gradient(to bottom,'+t+'1) 0,'+t+'1) 2px,'+t+'.6) 8px,'+t+'.25) 16px,'+t+'0) 26px)';}
function sync(){try{var cp=document.getElementById('__barcap');if(cp)cp.style.display='none';var el=document.elementFromPoint(window.innerWidth/2,2)||document.body;if(cp)cp.style.display='';var c=solid(warna(el));
 var m=document.querySelector('meta[name=theme-color]');if(!m){m=document.createElement('meta');m.name='theme-color';document.head.appendChild(m);}if(m.content!==c)m.content=c;cap(c);}catch(e){}}
document.addEventListener('DOMContentLoaded',sync);window.addEventListener('load',sync);[300,1000,2500].forEach(function(t){setTimeout(sync,t)});
document.addEventListener('click',function(){setTimeout(sync,350)},true);document.addEventListener('visibilitychange',sync);
})();<\/script>`;
async function sisipin(res) {
  try {
    const type = res.headers.get('content-type') || '';
    if (!res.ok || !type.includes('text/html')) return res;
    const html = await res.text();
    const out = html.includes('</head>') ? html.replace('</head>', SYNC_BAR + '</head>') : SYNC_BAR + html;
    return new Response(out, { status: res.status, statusText: res.statusText, headers: res.headers });
  } catch (e) { return res; }
}

// ═══ 📶 UPDATE HEMAT KUOTA ═══
// versi.json = daftar "sidik jari" tiap file. Pas update, file yang sidik jarinya sama tinggal dipindah dari simpanan lama
// (ga didownload ulang). Yang berubah aja yang diambil lagi. Halaman yang belum pernah dibuka di HP ini ga didownload duluan —
// disimpen otomatis pas pertama dibuka (biar update ga nyedot kuota).
const INTI = ['index.html', 'chat.html'];
const pathOf = u => { try { const x = new URL(u, self.location.href); const b = x.pathname.split('/').pop(); return b || 'index.html'; } catch (e) { return ''; } };
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    let neu = null; try { const r = await fetch('versi.json', { cache: 'no-store' }); if (r.ok) neu = await r.json(); } catch (er) {}
    const meta = await caches.open('untuk-dara-meta');
    let old = null; try { const r = await meta.match('/__versi'); if (r) old = await r.json(); } catch (er) {}
    const olds = (await caches.keys()).filter(k => k.startsWith('untuk-dara-') && k !== CACHE && k !== 'untuk-dara-meta');
    const done = new Set(), redo = new Set();
    for (const k of olds) {
      const oc = await caches.open(k);
      for (const req of await oc.keys()) {
        const same = new URL(req.url).origin === self.location.origin, f = same ? pathOf(req.url) : '';
        if (same && neu && neu[f] != null) {
          if (old && old[f] === neu[f]) { const r = await oc.match(req); if (r) { await c.put(req, r); done.add(f); } }
          else redo.add(f);                       // berubah → ambil lagi (cuma yang emang pernah dipakai di HP ini)
        } else if (!same) { const r = await oc.match(req); if (r) await c.put(req, r); }   // font & ikon dari luar: pindahin aja
      }
    }
    const want = new Set(ASET.concat(INTI).concat([...redo]));
    await Promise.all([...want].filter(f => !done.has(f)).map(f => fetch(f, { cache: 'reload' }).then(r => r.ok ? c.put(f, r) : null).catch(() => {})));
    if (neu) await meta.put('/__versi', new Response(JSON.stringify(neu)));
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('untuk-dara-') && k !== CACHE && k !== 'untuk-dara-meta').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Buka LANGSUNG dari simpanan HP (cepet & jalan offline). Yang belum pernah dibuka → ambil dari internet lalu disimpan.
// Update dari GitHub masuk lewat service worker versi baru (install di atas ngunduh ulang file yang berubah).
async function cacheDulu(req, olah, cadangan) {
  const c = await caches.match(req, { ignoreSearch: true });
  if (c) return olah(c);
  try {
    const r = await fetch(req, { cache: 'no-cache' });
    if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(x => x.put(req, cp)); }
    return olah(r);
  } catch (er) { return cadangan(); }
}
// Ambil versi terbaru dari internet, TAPI kalau sinyal lemot (lewat `ms`) dan ada simpanan → pakai simpanan dulu.
// Unduhan terbaru tetap jalan di belakang & nyimpen ke cache, jadi buka berikutnya udah versi baru.
// (Dulu nunggu internet tanpa batas → Back ke Beranda bisa macet lama di sinyal jelek.)
function cepat(e, req, ms, opt, olah, cadangan) {
  return new Promise(selesai => {
    let beres = false;
    const kirim = r => { if (!beres) { beres = true; selesai(r); } };
    const simpanan = () => caches.match(req, { ignoreSearch: true });
    const net = fetch(req, opt).then(r => { if (r.ok) { const cp = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(req, cp))); } return r; });
    e.waitUntil(net.catch(() => {}));
    const t = setTimeout(() => simpanan().then(c => { if (c) kirim(olah(c)); }), ms);
    net.then(r => { clearTimeout(t); if (!beres) kirim(olah(r)); })
       .catch(() => { clearTimeout(t); simpanan().then(c => kirim(c ? olah(c) : cadangan())); });
  });
}

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;                       // kirim data (upload, keuangan) → langsung ke internet
  if (url.origin !== location.origin) {                    // Google Fonts & ikon: simpan biar tampilan tetap rapi offline
    if (/fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com/.test(url.host)) e.respondWith(staleWhileRevalidate(req));
    return;                                                // Google Script, Drive, foto, WhatsApp → nggak disentuh
  }
  // halaman HTML & file kode: langsung dari simpanan HP (ga nunggu internet). Update masuk lewat SW versi baru.
  if (req.mode === 'navigate' || req.destination === 'document' || url.pathname.endsWith('.html')) {
    e.respondWith(cacheDulu(req, sisipin, () => caches.match('index.html').then(sisipin)));
    return;
  }
  if (/\.(js|css)$/.test(url.pathname)) { e.respondWith(cacheDulu(req, r => r, () => fetch(req))); return; }
  if (/\.json$/.test(url.pathname)) {
    e.respondWith(cepat(e, req, 1000, { cache: 'no-cache' }, r => r, () => fetch(req)));
    return;
  }
  e.respondWith(staleWhileRevalidate(req));
});
function staleWhileRevalidate(req) {
  return caches.open(CACHE).then(c => c.match(req).then(hit => {
    const net = fetch(req).then(r => { if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
}

// siapa yang pakai HP ini (dititip who.js) → notif disesuaiin per orang
async function siapa() { try { const c = await caches.open('untuk-dara-meta'), r = await c.match('/__me'); return r ? ((await r.json()).me || 'Dara') : 'Dara'; } catch (e) { return 'Dara'; } }
// ═══ NOTIF "ADA YANG BARU" ═══
// HP ngecek sendiri secara berkala (Chrome Android, kalau web-nya udah dipasang jadi aplikasi & notif dinyalain).
// Sumbernya daftar UPDATED + KABAR di index.html — jadi tiap upload update baru, notifnya otomatis.
async function metaGet() { try { const c = await caches.open('untuk-dara-meta'); const r = await c.match('/__kabar'); return r ? await r.json() : {}; } catch (e) { return {}; } }
async function metaSet(o) { try { const c = await caches.open('untuk-dara-meta'); await c.put('/__kabar', new Response(JSON.stringify(o))); } catch (e) {} }
// setelan 🔔 Atur Notif (dititip halaman atur-notif): jenis yang dimatiin & jam tenang
async function notifOk(cat) {
  try { const c = await caches.open('untuk-dara-meta'), r = await c.match('/__notifset'); if (!r) return true; const S = await r.json();
    if ((S.off || []).includes(cat)) return false;
    const q = S.q; if (q && q.on) { const h = new Date().getHours(), f = +q.from, t = +q.to; if (f !== t && (f > t ? (h >= f || h < t) : (h >= f && h < t))) return false; }
  } catch (e) {} return true;
}
async function cekKabar() {
  if (self.Notification && Notification.permission !== 'granted') return;
  if (!(await notifOk('update'))) return;
  let html = '';
  try { const r = await fetch('index.html?cek=' + Date.now(), { cache: 'no-store' }); if (!r.ok) return; html = await r.text(); } catch (e) { return; }
  const now = new Date(), today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const upd = {}; const ub = /const UPDATED = \{([\s\S]*?)\};/.exec(html);
  if (ub) for (const m of ub[1].matchAll(/'([\w-]+\.html)':\s*'(\d{4}-\d{2}-\d{2})'/g)) upd[m[1]] = m[2];
  const kabar = []; const kb = /const KABAR = \[([\s\S]*?)\];/.exec(html);
  if (kb) for (const m of kb[1].matchAll(/d:\s*'(\d{4}-\d{2}-\d{2}(?: \d{2}:\d{2})?)',\s*t:\s*'((?:[^'\\]|\\.)*)'/g)) kabar.push({ d: m[1], t: m[2].replace(/\\'/g, "'") });
  const dates = Object.values(upd).concat(kabar.map(k => k.d)).filter(d => d.slice(0, 10) <= today).sort(), maxD = dates[dates.length - 1];
  if (!maxD) return;
  const meta = await metaGet();
  if (!meta.d) { await metaSet({ d: maxD }); return; }      // pertama kali: catat aja, jangan langsung notif
  if (maxD <= meta.d) return;
  if (meta.at && Date.now() - meta.at < 6.5 * 864e5) return;   // notif update maksimal seminggu sekali (biar Chrome ga nganggep spam) — di dalam app tetep muncul
  const names = [], label = l => { const m = new RegExp("label:'((?:[^'\\\\]|\\\\.)*)'[^\\n]*?link:'" + l.replace(/[.]/g, '\\.') + "'").exec(html); return m ? m[1] : null; };
  Object.entries(upd).filter(([, d]) => d > meta.d && d <= today).sort((a, b) => b[1].localeCompare(a[1])).forEach(([l]) => { const n = label(l); if (n) names.push(n); });
  const news = kabar.filter(k => k.d > meta.d && k.d.slice(0, 10) <= today).sort((a, b) => b.d.localeCompare(a.d));
  const body = news.length ? news[0].t + (names.length ? `\n${names.slice(0, 3).join(', ')}${names.length > 3 ? ` +${names.length - 3} lagi` : ''}` : '')
    : names.length ? `${names.slice(0, 3).join(', ')}${names.length > 3 ? ` & ${names.length - 3} lainnya` : ''} — cobain yuk!` : 'Ada update baru di web kita 💝';
  const me = await siapa();
  await self.registration.showNotification('✨ Razara ada update', { body, icon: 'icons/icon-192.png', badge: 'icons/badge-96.png', tag: 'kabar-baru', renotify: true, data: { url: './' } });
  await metaSet({ d: maxD, at: Date.now() });
}
// ═══ PENGINGAT HARI SPESIAL ═══ (jadwalnya dititip menu utama lewat pengingat.js)
async function cekIngat() {
  if (self.Notification && Notification.permission !== 'granted') return;
  if (!(await notifOk('jadwal'))) return;
  try {
    const c = await caches.open('untuk-dara-meta'), r = await c.match('/__ingat'); if (!r) return;
    const { list } = await r.json(), sr = await c.match('/__ingat-sent'), sent = sr ? await sr.json() : {};
    const p = n => String(n).padStart(2, '0'), d = new Date(), today = `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
    const y = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1), yday = `${y.getFullYear()}-${p(y.getMonth() + 1)}-${p(y.getDate())}`;
    // yang jadwalnya hari ini (atau kemarin kalau HP telat ngecek), satu notif per acara
    const due = {}; (list || []).forEach(n => { if ((n.on === today || n.on === yday) && !sent[n.id]) { const ev = n.id.split('@')[0]; if (!due[ev] || n.on > due[ev].on) due[ev] = n; } });
    for (const n of Object.values(due)) {
      await self.registration.showNotification(n.title, { body: n.body, icon: 'icons/icon-192.png', badge: 'icons/badge-96.png', tag: n.id.split('@')[0], renotify: true, data: { url: 'pengingat.html' } });
      list.filter(x => x.id.split('@')[0] === n.id.split('@')[0] && x.on <= n.on).forEach(x => sent[x.id] = x.on);
    }
    Object.keys(sent).forEach(k => { if (sent[k] < yday) delete sent[k]; });
    await c.put('/__ingat-sent', new Response(JSON.stringify(sent)));
  } catch (e) {}
}

// ═══ 🏃 PENGINGAT SEHAT ═══ (ringkasan dititip sync.js) — maks 1 notif sehari, ga pas jam tidur
async function cekSehat() {
  if (self.Notification && Notification.permission !== 'granted') return;
  try {
    const c = await caches.open('untuk-dara-meta'), r = await c.match('/__sehat'); if (!r) return;
    const v = await r.json(), d = new Date(), h = d.getHours(), p = n => String(n).padStart(2, '0'), today = `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
    const sr = await c.match('/__sehat-sent'), sent = sr ? await sr.json() : {}; if (sent.d === today) return;
    const fresh = v.d === today, m = fresh ? v.m : 0, gl = fresh ? Math.floor((v.ml || 0) / 250) : 0, goal = v.g || 8;
    let title = '', body = '';
    if (h >= 17 && h < 21 && m < (v.tgt || 30) / 2) { title = '🏃 Belum gerak hari ini'; body = m ? `Baru ${m} menit. Stretching 5 menit aja juga udah lumayan 💪` : 'Yoga santai atau stretching 5 menit aja yuk, biar badan ga kaku 💪'; }
    else if (h >= 14 && h < 18 && gl < goal / 2) { title = '💧 Jangan lupa minum'; body = gl ? `Baru ${gl} gelas hari ini, target ${goal}. Minum segelas dulu yuk` : `Target ${goal} gelas hari ini. Minum segelas dulu yuk`; }
    else return;
    await self.registration.showNotification(title, { body, icon: 'icons/icon-192.png', badge: 'icons/badge-96.png', tag: 'sehat-ingat', data: { url: './#sehat' } });
    await c.put('/__sehat-sent', new Response(JSON.stringify({ d: today })));
  } catch (e) {}
}

// ═══ PELIHARAAN LAPER ═══ (status dititip pet.js)
async function cekPet() {
  if (self.Notification && Notification.permission !== 'granted') return;
  try {
    const c = await caches.open('untuk-dara-meta'), r = await c.match('/__pet'); if (!r) return;
    const p = await r.json(); if (!p || !p.v) return;
    const now = Date.now(), h = new Date().getHours(); if (h < 8 || h >= 22) return;
    const hrs = Math.max(0, (now - p.t) / 36e5), slept = Math.max(0, Math.min(now, p.sleep || 0) - p.t) / 36e5;
    const k = p.v.k - 7 * (hrs - slept) - 3.5 * slept, s = p.v.s - 5 * (hrs - slept);
    const sr = await c.match('/__pet-sent'), sent = sr ? await sr.json() : { at: 0 };
    if (now - (sent.at || 0) < 6 * 36e5) return;
    const me = await siapa(), fed = p.fed ? `${p.fed.w === me ? 'Kamu' : p.fed.w} terakhir ngasih makan ${Math.round((now - p.fed.t) / 36e5)} jam lalu.` : '';
    let title = '', body = '';
    const idle = (now - (p.ref || p.t)) / 36e5;
    if (idle > 48) { title = `${p.e} ${p.n} kabur ke rumah nenek 🧳`; body = 'Udah 2 hari ga ada yang ngurus. Panggil pulang bareng yuk 📣'; }
    else if (idle > 24 || p.sick) { title = `${p.e} ${p.n} lagi sakit 🤒`; body = 'Kasih obat 💊 atau rawat berdua biar cepet sembuh'; }
    else if (k < 25) { title = `${p.e} ${p.n} laper nih 🥺`; body = `${fed} Kasih makan yuk!`.trim(); }
    else if (s < 20) { title = `${p.e} ${p.n} kesepian…`; body = 'Udah lama ga diajak main. Elus atau ajak main bentar yuk 🎾'; }
    else return;
    await self.registration.showNotification(title, { body, icon: 'icons/icon-192.png', badge: 'icons/badge-96.png', tag: 'pet', renotify: true, data: { url: 'peliharaan.html' } });
    await c.put('/__pet-sent', new Response(JSON.stringify({ at: now })));
  } catch (e) {}
}

// ═══ MISI HARIAN BELUM BERES ═══ (progres dititip menu utama) — dicek sore-malem, sekali sehari
async function cekMisi() {
  if (self.Notification && Notification.permission !== 'granted') return;
  try {
    const d = new Date(), h = d.getHours(); if (h < 17 || h >= 22) return;
    const p = n => String(n).padStart(2, '0'), today = `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
    const c = await caches.open('untuk-dara-meta'), r = await c.match('/__misi'); if (!r) return;
    const m = await r.json(), sr = await c.match('/__misi-sent'), sent = sr ? await sr.json() : {};
    if (sent.d === today || !m.t) return;
    if ((await siapa()) === 'Razan') return;                    // misi harian cuma buat Dara
    const left = m.d === today ? (m.left || []) : null;          // belum buka web sama sekali hari ini → semua belum
    if (left && !left.length) return;
    const me = await siapa(), n = left ? left.length : m.t;
    const body = left ? `Tinggal ${n} lagi: ${left.slice(0, 3).join(', ')}${n > 3 ? ` +${n - 3}` : ''}` : `${m.t} misi hari ini masih nunggu kamu${m.st ? ` — jangan sampe streak ${m.st} hari putus!` : ''}`;
    await self.registration.showNotification(me === 'Razan' ? '☀️ Misi harian belum beres' : '☀️ Misi harian kamu belum beres 🥺', { body, icon: 'icons/icon-192.png', badge: 'icons/badge-96.png', tag: 'misi', renotify: true, data: { url: './' } });
    await c.put('/__misi-sent', new Response(JSON.stringify({ d: today })));
  } catch (e) {}
}
// ═══ NOTIF INSTAN dari pasangan (Firebase Cloud Messaging → push) ═══
self.addEventListener('push', e => {
  let d = {};
  try { const j = e.data ? e.data.json() : {}; d = j.data || j.notification || j || {}; } catch (x) { try { d = { body: e.data.text() }; } catch (y) {} }
  const title = d.title || '💌 Ada kiriman buat kamu';
  try { e.waitUntil(caches.open('untuk-dara-meta').then(c => c.put('/__lastpush', new Response(JSON.stringify({ at: Date.now(), t: String(title).slice(0, 60) }))))); } catch (x) {}
  e.waitUntil(self.registration.showNotification(title, { body: d.body || '', icon: 'icons/icon-192.png', badge: 'icons/badge-96.png', tag: d.tag || 'kiriman', renotify: true, vibrate: [120, 60, 120], data: { url: d.url || './' } }));
});
// alamat notif diganti browser → tandain, nanti halaman daftar ulang pas dibuka
self.addEventListener('pushsubscriptionchange', e => { e.waitUntil(caches.open('untuk-dara-meta').then(c => c.put('/__pushchg', new Response('1')))); });
self.addEventListener('periodicsync', e => { if (e.tag === 'cek-kabar') e.waitUntil(Promise.all([cekKabar(), cekIngat(), cekPet(), cekMisi(), cekSehat()])); });
self.addEventListener('message', e => { if (e.data === 'cek-kabar') e.waitUntil(cekKabar()); if (e.data === 'cek-ingat') e.waitUntil(cekIngat()); if (e.data === 'cek-pet') e.waitUntil(cekPet()); if (e.data === 'cek-misi') e.waitUntil(cekMisi()); if (e.data === 'cek-sehat') e.waitUntil(cekSehat()); });
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => { for (const c of cs) { if ('focus' in c) { c.navigate && c.navigate(url).catch(() => {}); return c.focus(); } } return self.clients.openWindow(url); }));
});
