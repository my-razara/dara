/* ═══ PELIHARAAN KITA — satu peliharaan buat berdua ═══
   Status turun ngikutin waktu asli (dihitung dari selisih jam, ga ada timer jalan terus → ringan).
   Tiap orang nyimpen 1 baris di app 'pet' (Data Berdua); yang kepakai = aksi paling baru dari siapa pun. */
(function () {
  if (window.Pet) return;
  const APP = 'pet', ROW = '2000-01-01', H = 36e5;
  const ANIMALS = [
    { k: 'kucing', e: '🐱', n: 'Kucing', fav: 'ikan' }, { k: 'anjing', e: '🐶', n: 'Anjing', fav: 'daging' },
    { k: 'kelinci', e: '🐰', n: 'Kelinci', fav: 'wortel' }, { k: 'hamster', e: '🐹', n: 'Hamster', fav: 'kacang' },
    { k: 'panda', e: '🐼', n: 'Panda', fav: 'bambu' }, { k: 'beruang', e: '🐻', n: 'Beruang', fav: 'madu' },
    { k: 'rubah', e: '🦊', n: 'Rubah', fav: 'stroberi' }, { k: 'pinguin', e: '🐧', n: 'Pinguin', fav: 'ikan' }
  ];
  const FOODS = [
    { k: 'ikan', e: '🐟', n: 'Ikan' }, { k: 'daging', e: '🍖', n: 'Daging' }, { k: 'wortel', e: '🥕', n: 'Wortel' }, { k: 'kacang', e: '🌰', n: 'Kacang' },
    { k: 'bambu', e: '🎋', n: 'Bambu' }, { k: 'madu', e: '🍯', n: 'Madu' }, { k: 'stroberi', e: '🍓', n: 'Stroberi' }, { k: 'kue', e: '🍪', n: 'Camilan', treat: 1 }
  ];
  const ACC = [
    { k: '', e: '', n: 'Polos', lv: 1 }, { k: 'pita', e: '🎀', n: 'Pita', lv: 2 }, { k: 'bunga', e: '🌸', n: 'Bunga', lv: 3 }, { k: 'topi', e: '🎩', n: 'Topi', lv: 4 },
    { k: 'kacamata', e: '🕶️', n: 'Kacamata', lv: 5 }, { k: 'syal', e: '🧣', n: 'Syal', lv: 6 }, { k: 'mahkota', e: '👑', n: 'Mahkota', lv: 8 }, { k: 'toga', e: '🎓', n: 'Toga', lv: 10 },
    { k: 'pelangi', e: '🌈', n: 'Pelangi', lv: 1, st: 7 }, { k: 'sayap', e: '🪽', n: 'Sayap', lv: 1, st: 14 }, { k: 'bintang', e: '🌟', n: 'Bintang', lv: 1, st: 30 }
  ];
  // ── 👗 Lemari 3D: 5 bagian, dibeli pakai koin (yang lama kebuka lewat level/streak tetep gratis) ──
  const SLOTS = [['top', '🎩', 'Kepala'], ['eye', '👓', 'Mata'], ['body', '👕', 'Baju'], ['neck', '🧣', 'Leher'], ['back', '🪽', 'Punggung']];
  const ITEMS = [
    { k: 'gaunputih', s: 'body', g: 1, e: '👰', n: 'Gaun Pengantin', p: 110 }, { k: 'gaunbiru', s: 'body', g: 1, e: '👸', n: 'Gaun Putri', p: 95 }, { k: 'gaunmerah', s: 'body', g: 1, e: '💃', n: 'Gaun Flamenco', p: 90 }, { k: 'gaunkuning', s: 'body', g: 1, e: '🌻', n: 'Gaun Matahari', p: 85 },
    { k: 'gaunungu', s: 'body', g: 1, e: '💜', n: 'Gaun Lavender', p: 90 }, { k: 'gaunsakura', s: 'body', g: 1, e: '🌸', n: 'Gaun Sakura', p: 100 }, { k: 'gaunmalam', s: 'body', g: 1, e: '✨', n: 'Gaun Malam Bintang', p: 105 },
    { k: 'roktutu', s: 'body', g: 1, e: '🩰', n: 'Rok Tutu Balet', p: 80 }, { k: 'rokpelangi', s: 'body', g: 1, e: '🌈', n: 'Tutu Pelangi', p: 95 }, { k: 'rokplisket', s: 'body', g: 1, e: '🏫', n: 'Rok Sekolah', p: 70 }, { k: 'rokdenim', s: 'body', g: 1, e: '🔵', n: 'Rok Jeans', p: 65 }, { k: 'rokbunga', s: 'body', g: 1, e: '🌺', n: 'Rok Bunga', p: 75 },
    { k: 'pita', s: 'top', e: '🎀', n: 'Pita', lv: 2 }, { k: 'bunga', s: 'top', e: '🌸', n: 'Bunga', lv: 3 }, { k: 'topi', s: 'top', e: '🎩', n: 'Topi Tinggi', lv: 4 }, { k: 'mahkota', s: 'top', e: '👑', n: 'Mahkota', lv: 8 },
    { k: 'toga', s: 'top', e: '🎓', n: 'Toga', lv: 10 }, { k: 'pelangi', s: 'top', e: '🌈', n: 'Pelangi', st: 7 }, { k: 'bintang', s: 'top', e: '🌟', n: 'Bintang', st: 30 },
    { k: 'kupluk', s: 'top', e: '🧶', n: 'Kupluk', p: 40 }, { k: 'cap', s: 'top', e: '🧢', n: 'Topi Biru', p: 45 }, { k: 'ultah', s: 'top', e: '🥳', n: 'Topi Ultah', p: 30 }, { k: 'chef', s: 'top', e: '👨‍🍳', n: 'Topi Koki', p: 60 },
    { k: 'pantai', s: 'top', e: '👒', n: 'Topi Pantai', p: 55 }, { k: 'penyihir', s: 'top', e: '🧙', n: 'Topi Penyihir', p: 80 }, { k: 'florcrown', s: 'top', e: '💐', n: 'Mahkota Bunga', p: 70 }, { k: 'tiara', s: 'top', e: '💎', n: 'Tiara', p: 90 }, { k: 'headphone', s: 'top', e: '🎧', n: 'Headphone', p: 75 },
    { k: 'kacamata', s: 'eye', e: '🕶️', n: 'Kacamata Hitam', lv: 5 }, { k: 'bulat', s: 'eye', e: '👓', n: 'Kacamata Bulat', p: 35 }, { k: 'hatiglass', s: 'eye', e: '😍', n: 'Kacamata Hati', p: 50 }, { k: 'bintangglass', s: 'eye', e: '🤩', n: 'Kacamata Bintang', p: 50 },
    { k: 'monokel', s: 'eye', e: '🧐', n: 'Monokel', p: 60 }, { k: 'masker', s: 'eye', e: '😴', n: 'Masker Tidur', p: 40 },
    { k: 'kaos', s: 'body', e: '👕', n: 'Kaos Merah', p: 30 }, { k: 'belang', s: 'body', e: '🦓', n: 'Kaos Belang', p: 40 }, { k: 'polkadot', s: 'body', e: '🩷', n: 'Polkadot', p: 40 }, { k: 'hoodie', s: 'body', e: '🧥', n: 'Hoodie', p: 70 },
    { k: 'sweater', s: 'body', e: '🍂', n: 'Sweater', p: 60 }, { k: 'jas', s: 'body', e: '🤵', n: 'Jas', p: 90 }, { k: 'batik', s: 'body', e: '🟫', n: 'Batik', p: 80 }, { k: 'jersey', s: 'body', e: '⚽', n: 'Jersey Bola', p: 65 },
    { k: 'piyama', s: 'body', e: '🌙', n: 'Piyama', p: 50 }, { k: 'gaun', s: 'body', g: 1, e: '👗', n: 'Gaun Hati', p: 75 }, { k: 'overall', s: 'body', e: '👖', n: 'Overall Jeans', p: 60 }, { k: 'superhero', s: 'body', e: '🦸', n: 'Superhero', p: 85 },
    { k: 'syal', s: 'neck', e: '🧣', n: 'Syal', lv: 6 }, { k: 'dasi', s: 'neck', e: '👔', n: 'Dasi', p: 45 }, { k: 'dasikupu', s: 'neck', e: '🎗️', n: 'Dasi Kupu', p: 40 }, { k: 'lonceng', s: 'neck', e: '🔔', n: 'Kalung Lonceng', p: 35 },
    { k: 'mutiara', s: 'neck', e: '📿', n: 'Kalung Mutiara', p: 70 }, { k: 'medali', s: 'neck', e: '🏅', n: 'Medali', p: 60 },
    { k: 'sayap', s: 'back', e: '🪽', n: 'Sayap Malaikat', st: 14 }, { k: 'kupu', s: 'back', e: '🦋', n: 'Sayap Kupu', p: 80 }, { k: 'ransel', s: 'back', e: '🎒', n: 'Ransel', p: 55 }, { k: 'jubah', s: 'back', e: '🦹', n: 'Jubah', p: 70 }, { k: 'balon', s: 'back', e: '🎈', n: 'Balon', p: 45 },
    { k: 'santa', s: 'top', e: '🎅', n: 'Topi Santa', p: 60 },
    { k: 'cowboy', s: 'top', e: '🤠', n: 'Topi Cowboy', p: 70 },
    { k: 'bandana', s: 'top', e: '🏴‍☠️', n: 'Bandana Merah', p: 50 },
    { k: 'telinga', s: 'top', e: '🐱', n: 'Bando Telinga', p: 55 },
    { k: 'jamur', s: 'top', e: '🍄', n: 'Topi Jamur', p: 65 },
    { k: 'bulatpink', s: 'eye', e: '💗', n: 'Kacamata Pink', p: 40 },
    { k: 'bajak', s: 'eye', e: '☠️', n: 'Penutup Mata', p: 45 },
    { k: 'persegi', s: 'eye', e: '🤓', n: 'Kacamata Kotak', p: 40 },
    { k: 'kaosbiru', s: 'body', e: '👕', n: 'Kaos Biru', p: 30 },
    { k: 'kaoskuning', s: 'body', e: '🌻', n: 'Kaos Kuning', p: 30 },
    { k: 'flanel', s: 'body', e: '🟥', n: 'Kemeja Flanel', p: 55 },
    { k: 'sweaterhijau', s: 'body', e: '🟩', n: 'Sweater Hijau', p: 60 },
    { k: 'jerseybiru', s: 'body', e: '🏀', n: 'Jersey Biru', p: 65 },
    { k: 'kaosbintang', s: 'body', e: '⭐', n: 'Kaos Bintang', p: 50 },
    { k: 'syalbiru', s: 'neck', e: '🧣', n: 'Syal Biru', p: 45 },
    { k: 'bandanaleher', s: 'neck', e: '🟦', n: 'Bandana Leher', p: 40 },
    { k: 'kalungbintang', s: 'neck', e: '🌠', n: 'Kalung Bintang', p: 60 },
    { k: 'kalunghati', s: 'neck', e: '💖', n: 'Kalung Hati', p: 60 },
    { k: 'ranselpink', s: 'back', e: '🎒', n: 'Ransel Pink', p: 55 },
    { k: 'jubahbiru', s: 'back', e: '🦸', n: 'Jubah Biru', p: 70 },
    { k: 'balonbiru', s: 'back', e: '🔵', n: 'Balon Biru', p: 45 }
  ];
  const FUR = [['asli', 'Asli', 0], ['putih', 'Putih', 40], ['abu', 'Abu', 40], ['cokelat', 'Cokelat', 40], ['hitam', 'Hitam', 40], ['pink', 'Pink', 50], ['biru', 'Biru', 50], ['ungu', 'Ungu', 50], ['mint', 'Mint', 50], ['kuning', 'Kuning', 50]];
  const COIN0 = 100;   // modal awal koin buat berdua
  const COIN = { makan: 3, elus: 2, mandi: 4, main: 2, tidur: 2 };
  // 🍂 musim (efek di ruangan) & 🐥 teman (bikin satu stat turun lebih pelan) & 🍳 resep spesial (butuh 2 oleh-oleh liburan)
  const MS = { hujan: ['🌧️', 'Hujan', 40], bunga: ['🌸', 'Bunga', 40], daun: ['🍂', 'Daun gugur', 40], salju: ['❄️', 'Salju', 60] };
  const TM = { anak: ['🐥', 'Anak ayam', 80, 'k', 'kenyangnya turun lebih pelan'], kupu: ['🦋', 'Kupu-kupu', 80, 's', 'senangnya turun lebih pelan'], kodok: ['🐸', 'Kodok', 70, 'b', 'bersihnya turun lebih pelan'], lebah: ['🐝', 'Lebah', 70, 'e', 'energinya turun lebih pelan'], kura: ['🐢', 'Kura-kura', 150, 'all', 'semua stat turun lebih pelan'] };
  const RESEP = {
    sup: ['🍲', 'Sup Kerang', ['🐚', '🦀'], 12, { k: 55, s: 12 }],
    kelapa: ['🥥', 'Es Kelapa', ['🌴', '🐚'], 10, { s: 30, e: 15, k: 15 }],
    jamur: ['🍄', 'Tumis Jamur', ['🍄', '🌲'], 12, { k: 50, e: 20 }],
    teh: ['🍵', 'Teh Hutan', ['🌲', '🦌'], 12, { s: 25, e: 25 }],
    kincir: ['🎂', 'Kue Kincir', ['🎡', '🍰'], 15, { s: 35, k: 30 }],
    piknik: ['🧺', 'Piknik Kota', ['🛍️', '🌴'], 15, { s: 40, k: 30, e: 10 }]
  };
  const RESEP_CD = 3 * H;
  const STATS = [['k', '🍗', 'Kenyang'], ['s', '💗', 'Senang'], ['b', '🛁', 'Bersih'], ['e', '⚡', 'Energi']];
  const DECAY = { k: 7, s: 5, b: 3, e: 4 };          // turun per jam
  const ACTS = { makan: '🍗', elus: '🤲', mandi: '🛁', main: '🎾', tidur: '🌙' };
  const ACTN = { makan: 'ngasih makan', elus: 'ngelus', mandi: 'mandiin', main: 'ngajak main', tidur: 'nidurin', hadiah: 'nyelesaiin tantangan 🏆 bareng', bangun: 'bangunin', obat: 'ngasih obat', panggil: 'manggil pulang', liburan: 'ngajak liburan', jemput: 'jemput pulang liburan', olahraga: 'olahraga bareng' };
  const ACTI = { hadiah: '🏆', bangun: '☀️', obat: '💊', panggil: '📣', liburan: '✈️', jemput: '🎁', olahraga: '🏃' };   // ikon riwayat buat aksi di luar ACTS
  // 🤒 dicuekin >24 jam → sakit · 🧳 >48 jam → kabur ke rumah nenek
  const SICK = 24 * H, AWAY = 48 * H, OBAT = 15;

  const g = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const pad = n => String(n).padStart(2, '0');
  const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const clamp = v => Math.max(0, Math.min(100, v));
  const BD = () => window.Berdua;
  const me = () => (window.Who && Who.me()) || (BD() ? BD().me() : g('berdua-me', 'Dara'));
  const rowOf = w => ((g(APP + '-' + w, {}) || {})[ROW]) || null;

  // ── gabungin baris Razan & Dara ──
  function state() {
    const R = rowOf('Razan'), D = rowOf('Dara'), rows = [R && Object.assign({ w: 'Razan' }, R), D && Object.assign({ w: 'Dara' }, D)].filter(Boolean);
    if (!rows.some(r => r.a)) return null;
    const base = rows.slice().sort((a, b) => (b.t || 0) - (a.t || 0))[0];
    const cfg = rows.filter(r => r.a).sort((a, b) => (b.cfg || 0) - (a.cfg || 0))[0];
    const days = [...new Set(rows.flatMap(r => r.days || []))].sort().slice(-40);
    const log = rows.flatMap(r => (r.log || []).map(x => ({ w: r.w, a: x[0], t: x[1] }))).sort((a, b) => b.t - a.t).slice(0, 12);
    const xp = rows.reduce((s, r) => s + (r.xp || 0), 0), xw = { Razan: 0, Dara: 0 }; rows.forEach(r => { xw[r.w] = r.xp || 0; });
    const born = Math.min(...rows.map(r => r.born || Date.now()));
    const td = ymd(new Date()), dc = {}; rows.forEach(r => { if (r.dc && r.dc.d === td) Object.entries(r.dc.c || {}).forEach(([k, n]) => dc[k] = (dc[k] || 0) + n); });
    const wd = rows.some(r => r.wd === td);
    const fit = cfg.fit || legacyFit(cfg.acc), col = cfg.col || 'asli';
    const own = [...new Set(rows.flatMap(r => r.own || []))], coins = COIN0 + rows.reduce((s, r) => s + (r.ce || 0) - (r.sp || 0), 0);
    const tw = {}, call = {}; rows.forEach(r => { tw[r.w] = r.t || 0; call[r.w] = r.call || 0; });
    const tp = rows.filter(r => r.trip).sort((a, b) => (b.trip.t || 0) - (a.trip.t || 0))[0], svs = [...new Set(rows.flatMap(r => r.sv || []))], dk = rows.filter(r => r.dk).sort((a, b) => (b.dk.t || 0) - (a.dk.t || 0))[0], sk = Math.max(0, ...rows.map(r => r.sk || 0)), cure = Math.max(0, ...rows.map(r => r.cure || 0));
    const pk = f => rows.filter(r => r[f]).sort((a, b) => (b[f].t || 0) - (a[f].t || 0))[0], pms = pk('ms'), ptm = pk('tm'), rsm = {}; rows.forEach(r => Object.entries(r.rs || {}).forEach(([k, t]) => rsm[k] = Math.max(rsm[k] || 0, t)));
    return { ms: pms ? pms.ms.k : '', tm: ptm ? ptm.tm.k : '', rs: rsm, a: cfg.a, n: cfg.n, acc: cfg.acc || '', fit, col, own, coins, v: base.v || { k: 80, s: 80, b: 80, e: 80 }, t: base.t || Date.now(), sleep: base.sleep || 0, by: base.w, days, log, xp, xw, born, dc, wd, tw, call, sk, cure, dk: dk ? dk.dk : {}, trip: tp ? tp.trip : null, sv: svs };
  }
  function legacyFit(acc) { const it = ITEMS.find(x => x.k === acc); return it ? { [it.s]: it.k } : {}; }
  // nilai sekarang setelah dikurangin waktu
  function now(st, at) {
    at = at || Date.now(); const v = Object.assign({}, st.v);
    const hrs = Math.max(0, (at - st.t) / H), slept = Math.max(0, Math.min(at, st.sleep || 0) - st.t) / H, awake = hrs - slept;
    const T = TM[st.tm], tf = k => T ? (T[3] === 'all' ? .88 : T[3] === k ? .75 : 1) : 1;   // teman bikin salah satu stat turunnya lebih pelan
    v.k = clamp(v.k - DECAY.k * tf('k') * awake - DECAY.k * tf('k') * .5 * slept);
    v.s = clamp(v.s - DECAY.s * tf('s') * awake - DECAY.s * tf('s') * .3 * slept);
    v.b = clamp(v.b - DECAY.b * tf('b') * hrs);
    v.e = clamp(v.e - DECAY.e * tf('e') * awake + 30 * slept);
    return v;
  }
  const lvl = xp => 1 + Math.floor(Math.sqrt((xp || 0) / 40));
  const lvlXp = l => 40 * (l - 1) * (l - 1);
  const stage = l => l >= 6 ? { k: 'dewasa', n: 'Dewasa', sc: 1.1 } : l >= 3 ? { k: 'remaja', n: 'Remaja', sc: .95 } : { k: 'bayi', n: 'Bayi', sc: .8 };
  const animal = k => ANIMALS.find(a => a.k === k) || ANIMALS[0];
  const accOf = k => ACC.find(a => a.k === k) || ACC[0];
  const asleep = st => (st.sleep || 0) > Date.now();
  // terakhir kali diurus (bobo dihitung masih diurus)
  const ref = st => Math.max(st.t || 0, Math.min(st.sleep || 0, Date.now()));
  function away(st) {
    if (!st) return null; const r = ref(st); if (Date.now() - r <= AWAY) return null;
    const since = r + AWAY, c = st.call || {};
    return { since, calls: { Razan: (c.Razan || 0) >= since, Dara: (c.Dara || 0) >= since } };
  }
  function sick(st) {
    if (!st) return null; const r = ref(st), comp = Date.now() - r > SICK ? r + SICK : 0, since = Math.max(st.sk || 0, comp);
    if (!since || (st.cure || 0) >= since) return null;
    const tw = st.tw || {}, by = { Razan: (tw.Razan || 0) >= since, Dara: (tw.Dara || 0) >= since };
    if (by.Razan && by.Dara) return null;      // udah dirawat berdua → sembuh
    return { since, by };
  }
  function streak(st) { const set = new Set(st.days); let n = 0; const d = new Date(); if (!set.has(ymd(d))) d.setDate(d.getDate() - 1); while (set.has(ymd(d))) { n++; d.setDate(d.getDate() - 1); } return n; }
  // perasaan & gelembung omongan
  // ── ikatan: siapa yang lebih sering ngurus ──
  function bond(st) {
    const R = (st.xw || {}).Razan || 0, D = (st.xw || {}).Dara || 0, T = R + D; if (T < 30) return null;
    const pr = R / T, lead = pr >= .62 ? 'Razan' : pr <= .38 ? 'Dara' : ''; if (!lead) return null;
    return { lead, lag: lead === 'Razan' ? 'Dara' : 'Razan', sh: Math.max(pr, 1 - pr), T };
  }
  const jealous = (st, w) => { const b = bond(st); return !!(b && b.sh >= .7 && b.lag === w && Date.now() - ((st.tw || {})[w] || 0) > 6 * H); };
  const bk = n => Math.floor(Date.now() / 6e5) % n;
  function mood(st) {
    const v = now(st), nm = st.n || 'Dia', sk = sick(st);
    { const tr = trip(st); if (tr) return { f: 'biasa', t: tr.done ? `✈️ ${nm} udah sampe rumah lagi! Jemput oleh-olehnya 🎁` : `✈️ ${nm} lagi liburan ke ${tr.d.n} ${tr.d.e} · pulang ±${Math.max(1, Math.round((tr.until - Date.now()) / 6e4))} menit lagi` }; }
    if (away(st)) return { f: 'kabur', t: `🧳 ${nm} kabur ke rumah nenek… ga ada yang ngurus 2 hari. Panggil pulang bareng yuk` };
    if (asleep(st)) return { f: 'tidur', t: sk ? `${nm} bobo, badannya masih anget 🤒` : `${nm} lagi bobo… sstt 💤` };
    if (sk) return { f: 'sakit', t: `🤒 ${nm} lagi sakit… kasih obat 💊 atau rawat bareng ya` };
    const age = Math.floor((Date.now() - (st.born || Date.now())) / 864e5);
    if ([7, 30, 50, 100, 200, 365, 500, 730].includes(age)) return { f: 'senang', t: `🎂 Hari ini ${nm} genap ${age} hari bareng kalian! Rayain dong 🥳` };
    const avg = (v.k + v.s + v.b + v.e) / 4, low = STATS.map(s => [s[0], v[s[0]]]).sort((a, b) => a[1] - b[1])[0];
    if (avg < 25) return { f: 'ngambek', t: `${nm} ngambek 😤 tapi masih sayang kok… urusin dong` };
    if (low[1] < 30) return { f: 'sedih', t: { k: `${nm} laper 🥺 kasih makan dong`, s: `${nm} kesepian 🥺 ajak main yuk`, b: `${nm} bau acem 🙈 mandiin yuk`, e: `${nm} ngantuk banget 😪` }[low[0]] };
    { const bd = bond(st), w0 = me();
      if (bd && w0 === bd.lag && jealous(st, w0)) { const L = bd.lead; return { f: 'ngambek', t: [`😾 ${nm} ngambek ke ${w0}, udah lama ga diurus… elus sekali aja langsung luluh`, `😾 ${nm} buang muka dari ${w0}. Bujuk pake camilan gih 🍪`, `😾 ${nm} bilang: "${L} terus yang ngurus… aku juga mau dielus ${w0}"`][bk(3)] }; }
      if (bd && bk(3) !== 0) { const L = bd.lead; if (w0 === bd.lag) return { f: 'biasa', t: [`${nm} ngelirik… biasanya ${L} yang ngurus 🤨`, `Hmm, kamu siapa ya? …oh ${w0}. Boleh deh 😼`, `${nm} jaim dulu ke ${w0}, ${L} lebih sering ngurus sih 😏`, `${nm} pura-pura cuek, padahal nungguin ${w0} 🙈`][bk(4) % 4] };
        if (w0 === L) return { f: 'senang', t: [`${L}!! ${nm} nungguin kamu dari tadi 🥰`, `${nm} nyender manja ke ${L} 💕 orang favoritnya nih`, `Orang kesayangan ${nm} dateng! ${L} 😻`][bk(3)] }; } }
    if (avg > 75) return { f: 'senang', t: `${nm} lagi seneng banget 💕` };
    const h = new Date().getHours(), w = me(), last = st.log && st.log[0], o = w === 'Razan' ? 'Dara' : 'Razan';
    if (last && last.w === o && Date.now() - last.t < 2 * H) return { f: 'biasa', t: `${o} barusan ${ACTN[last.a] || 'ngurus'} ${nm} 💕 sekarang giliran ${w}!` };
    return { f: 'biasa', t: [`${nm} lagi santai ✨`, `${nm} nungguin kalian 🐾`, `${nm} kangen dielus 🤲`, h < 11 ? `Pagi ${w}! ${nm} udah bangun nih ☀️` : h < 18 ? `Hai ${w}! ${nm} seneng kamu dateng 🐾` : `Malem ${w}, ${nm} pengen ditemenin 🌙`][(h + new Date().getDate()) % 4] };
  }
  // ── 🎯 keinginan harian: sama buat berdua (diacak dari tanggal), diisi bareng-bareng ──
  const WISH = [['elus', 3, 'dielus'], ['main', 2, 'diajak main'], ['makan', 2, 'dikasih makan'], ['mandi', 1, 'dimandiin'], ['elus', 5, 'dielus'], ['main', 3, 'diajak main']];
  function wish(st) {
    if (!st) return null;
    const td = ymd(new Date()); let hsh = 0; for (const ch of td + (st.a || '')) hsh = (hsh * 31 + ch.charCodeAt(0)) >>> 0;
    const [a, n, txt] = WISH[hsh % WISH.length], p = Math.min(n, (st.dc || {})[a] || 0);
    return { a, n, p, txt, e: ACTS[a], done: !!st.wd || p >= n };
  }
  function ago(t) { const m = Math.round((Date.now() - t) / 6e4); return m < 1 ? 'barusan' : m < 60 ? `${m} menit lalu` : m < 1440 ? `${Math.round(m / 60)} jam lalu` : `${Math.round(m / 1440)} hari lalu`; }

  function save(w, row) {
    if (BD() && BD().put) BD().put(APP, w, ROW, row);
    else { const m = g(APP + '-' + w, {}) || {}; m[ROW] = row; try { localStorage.setItem(APP + '-' + w, JSON.stringify(m)); } catch (e) {} }
    tellSW();
  }
  // adopsi / ganti hewan / nama / aksesoris
  function setup(o) {
    const w = me(), old = rowOf(w) || {}, st = state();
    const row = Object.assign({}, old, { cfg: Date.now() });
    ['a', 'n', 'acc', 'fit', 'col'].forEach(k => { if (o[k] != null) row[k] = o[k]; else if (st && st[k] != null) row[k] = st[k]; });
    if (!st) Object.assign(row, { v: { k: 80, s: 80, b: 90, e: 90 }, t: Date.now(), born: Date.now(), xp: 0, days: [], log: [] });
    else if (!old.t) Object.assign(row, { v: now(st), t: Date.now(), sleep: st.sleep || 0, born: st.born });
    save(w, row); return state();
  }
  // aksi → { ok, msg, gain }
  function act(name, opt) {
    opt = opt || {};
    const st = state(); if (!st) return { ok: false, msg: 'Adopsi dulu yuk 🐾' };
    const w = me(), v = now(st), nm = st.n || 'Dia', A = animal(st.a);
    let sleep = st.sleep || 0, gain = 10, msg = '', spend = 0, cure = 0;
    if (away(st)) return { ok: false, msg: `${nm} lagi di rumah nenek 🧳 panggil pulang dulu yuk` };
    if (trip(st)) return { ok: false, msg: `${nm} lagi liburan ✈️ tunggu pulang dulu ya` };
    const sk = sick(st), o = w === 'Razan' ? 'Dara' : 'Razan';
    if (name === 'main' && sk) return { ok: false, msg: `${nm} lagi sakit 🤒 belum kuat main. Kasih obat atau rawat bareng dulu` };
    if (asleep(st) && !['tidur', 'bangun', 'obat'].includes(name)) {
      if (name !== 'elus') return { ok: false, msg: `${nm} lagi bobo 💤 bangun ±${Math.max(1, Math.round((sleep - Date.now()) / 6e4))} menit lagi` };
    }
    if (name === 'makan') {
      const f = FOODS.find(x => x.k === opt.food) || FOODS.find(x => x.k === A.fav);
      if (v.k >= 95 && !f.treat) return { ok: false, msg: `${nm} masih kenyang 😋` };
      if (f.treat) { v.k += 12; v.s += 15; gain = 6; msg = `${f.e} Nyam! ${nm} suka camilan`; }
      else if (f.k === A.fav) { v.k += 45; v.s += 8; msg = `${f.e} Makanan favorit! ${nm} seneng banget`; gain = 14; }
      else { v.k += 32; msg = `${f.e} ${nm} makan lahap`; }
    } else if (name === 'elus') {
      if (asleep(st)) { v.s += 5; gain = 2; msg = `${nm} senyum sambil tidur 🥰`; }
      else { if (v.s >= 97) gain = 1; v.s += opt.amt || 14; msg = `🤲 ${nm} merem melek keenakan`; if (gain > 1) gain = 6; }
    } else if (name === 'mandi') {
      if (v.b >= 92) return { ok: false, msg: `${nm} masih wangi kok ✨` };
      v.b = 100; v.e -= 5; v.s += A.k === 'kucing' ? -4 : 6; msg = A.k === 'kucing' ? `🛁 ${nm} agak sebel dimandiin, tapi sekarang wangi` : `🛁 ${nm} seger & wangi`;
    } else if (name === 'main') {
      if (v.e < 15) return { ok: false, msg: `${nm} capek 😪 tidurin dulu` };
      if (v.k < 10) return { ok: false, msg: `${nm} kelaperan, kasih makan dulu 🥺` };
      const sc = Math.max(.5, Math.min(1.5, opt.score != null ? opt.score / 8 : 1));
      v.s += Math.round(28 * sc); v.e -= 15; v.k -= 5; v.b -= 6; gain = Math.round(10 * sc); msg = `🎾 ${nm} seneng diajak main!`;
    } else if (name === 'tidur') {
      if (asleep(st)) return { ok: false, msg: `${nm} udah bobo 💤 mau dibangunin? tap ☀️ Bangunin` };
      if (v.e > 85) return { ok: false, msg: `${nm} belum ngantuk, masih pengen main 😆` };
      sleep = Date.now() + Math.round((100 - v.e) / 30 * H); msg = `🌙 ${nm} bobo dulu ya… nyenyak`;
    } else if (name === 'bangun') {
      if (!asleep(st)) return { ok: false, msg: `${nm} udah melek kok 👀` };
      sleep = Date.now(); v.s -= 3; gain = 1; msg = `☀️ ${nm} bangun sambil kucek-kucek mata 🥱`;
    } else if (name === 'obat') {
      if (!sk) return { ok: false, msg: `${nm} sehat kok 💪` };
      if (st.coins < OBAT) return { ok: false, msg: `Koinnya kurang ${OBAT - st.coins} 🪙 — rawat bareng ${o} aja yuk` };
      spend = OBAT; cure = Date.now(); v.s += 10; gain = 5; msg = `💊 ${nm} minum obat… udah enakan! 🥰`;
    } else if (name === 'masak') {
      const R = RESEP[opt.id]; if (!R) return { ok: false, msg: 'Resepnya ga ketemu' };
      const have = st.sv || [], need = R[2].filter(x => !have.includes(x));
      if (need.length) return { ok: false, msg: `Bahannya belum lengkap: butuh oleh-oleh ${R[2].join(' + ')} (ajak ${nm} liburan dulu ✈️)` };
      const cd = ((st.rs || {})[opt.id] || 0) + RESEP_CD - Date.now(); if (cd > 0) return { ok: false, msg: `${R[1]} baru aja dimasak 🍳 bisa lagi ±${Math.ceil(cd / 6e4)} menit` };
      if (R[4].k && v.k >= 95) return { ok: false, msg: `${nm} masih kenyang 😋` };
      if (st.coins < R[3]) return { ok: false, msg: `Koinnya kurang ${R[3] - st.coins} 🪙` };
      spend = R[3]; gain = 14; Object.entries(R[4]).forEach(([k, n]) => v[k] += n); msg = `${R[0]} ${nm} lahap banget makan ${R[1]}!`;
    } else return { ok: false, msg: '…' };
    if (sk && name !== 'obat') {
      if ((st.tw || {})[o] >= sk.since) { cure = Date.now(); msg += ` · 🤗 dirawat berdua, ${nm} sembuh!`; }
      else msg += ` · 🤒 tinggal ${o} ikut ngurus biar sembuh`;
    }
    STATS.forEach(([k]) => v[k] = Math.round(clamp(v[k])));
    const old = rowOf(w) || {}, today = ymd(new Date());
    const dc0 = old.dc && old.dc.d === today ? old.dc : { d: today, c: {} }, dc = { d: today, c: Object.assign({}, dc0.c, { [name]: (dc0.c[name] || 0) + 1 }) };
    const W0 = wish(st), wishNow = W0 && !W0.done && W0.a === name && W0.p + 1 >= W0.n;
    if (wishNow) { gain += 25; msg += ` · 🎁 Keinginan ${nm} kepenuhin! +25 XP`; }
    { const bd0 = bond(st), jl = jealous(st, w);
      if (bd0 && bd0.lag === w && gain > 2) { gain = Math.round(gain * 1.5); msg += ' · 🚀 XP kejar ×1.5'; }
      if (jl) msg += ` · 😽 ${nm} luluh sama ${w}!`; else if (bd0 && bd0.lag === w) msg += ` · 🤨 ${nm} jaim… tapi mau kok`; else if (bd0 && bd0.lead === w) msg += ` · 🥰 ${nm} nyender manja ke ${w}`; }
    let coin = COIN[name] || 0; if (jealous(st, w)) coin += 5; if (name === 'main') coin += Math.min(10, Math.round((opt.score || 0) / 2)); if (wishNow) coin += 15;
    const first = !(st.days || []).includes(today0()); if (first) coin += 5;
    const upNow = lvl(st.xp + gain) > lvl(st.xp); if (upNow) coin += 25;
    const row = Object.assign({}, old, name === 'masak' ? { rs: Object.assign({}, old.rs || {}, { [opt.id]: Date.now() }) } : {}, { sp: (old.sp || 0) + spend, sk: sk ? Math.max(old.sk || 0, sk.since) : old.sk, cure: cure || old.cure, ce: (old.ce || 0) + coin, dc, wd: wishNow ? today : old.wd, v, t: Date.now(), sleep, xp: (old.xp || 0) + gain, days: [...new Set((old.days || []).concat(today))].slice(-40), log: (old.log || []).concat([[name, Date.now()]]).slice(-6) });
    if (!old.a) { row.a = st.a; row.n = st.n; row.acc = st.acc; row.fit = st.fit; row.col = st.col; row.cfg = 1; row.born = st.born; }
    const before = lvl(st.xp); save(w, row);
    const after = lvl(st.xp + gain);
    try { const k = 'pet-tell', l = g(k, 0); if (window.Push && Date.now() - l > (sk && !cure ? 1 : 4) * H) { localStorage.setItem(k, JSON.stringify(Date.now())); Push.notify({ title: `${A.e} ${w} barusan ${ACTN[name]} ${nm}`, body: sk && !cure ? `${nm} lagi sakit 🤒 ikut rawat yuk biar sembuh` : wishNow ? `Keinginan ${nm} hari ini kepenuhin 🎁` : `Giliran kamu nengokin ${nm} yuk 🐾`, url: 'peliharaan.html', tag: 'pet' }); } } catch (e) {}
    return { ok: true, msg, gain, coin, up: after > before ? after : 0, wish: wishNow };
  }
  // titip ke service worker buat notif "laper"
  function tellSW() {
    try {
      const st = state(); if (!st || !window.caches) return;
      const A = animal(st.a), last = st.log.find(x => x.a === 'makan');
      caches.open('untuk-dara-meta').then(c => c.put('/__pet', new Response(JSON.stringify({ n: st.n || A.n, e: A.e, v: st.v, t: st.t, sleep: st.sleep, ref: ref(st), sick: !!sick(st), away: !!away(st), fed: last ? { w: last.w, t: last.t } : null, at: Date.now() })))).catch(() => {});
    } catch (e) {}
  }
  const accLock = (a, st) => (st ? lvl(st.xp) : 1) < a.lv || (a.st && (!st || streak(st) < a.st));
  // bonus XP dari luar (misal hadiah Tantangan Mingguan)
  function bonus(xp, why) {
    const st = state(); if (!st) return false;
    const w = me(), old = rowOf(w) || {}, row = Object.assign({}, old, { ce: (old.ce || 0) + Math.round((xp || 0) / 2), xp: (old.xp || 0) + (xp || 0), log: (old.log || []).concat([['hadiah', Date.now()]]).slice(-6) });
    if (!old.a) { row.a = st.a; row.n = st.n; row.acc = st.acc; row.cfg = 1; row.born = st.born; }
    save(w, row); return true;
  }
  // 🏃 koin dari olahraga (tab Sehat): ga ngubah status, cuma nambah koin + XP kecil
  function reward(coin, xp) {
    const st = state(); if (!st || !(coin > 0)) return false;
    const w = me(), old = rowOf(w) || {}, row = Object.assign({}, old, { ce: (old.ce || 0) + Math.round(coin), xp: (old.xp || 0) + (xp || 0), log: (old.log || []).concat([['olahraga', Date.now()]]).slice(-6) });
    if (!old.a) { row.a = st.a; row.n = st.n; row.acc = st.acc; row.fit = st.fit; row.col = st.col; row.cfg = 1; row.born = st.born; }
    save(w, row); return true;
  }
  // ── 🪙 koin & toko ──
  // 🎁 paket lengkap: topi + kacamata + baju + kalung + punggung sekali beli (diskon 30%)
  const BUNDLES = [
    ['putri', '👸', 'Putri Kerajaan', { top: 'tiara', body: 'gaunbiru', neck: 'mutiara', back: 'kupu' }],
    ['pengantin', '👰', 'Pengantin Cantik', { top: 'florcrown', body: 'gaunputih', neck: 'mutiara', back: 'balon' }],
    ['balerina', '🩰', 'Balerina Manis', { top: 'telinga', eye: 'hatiglass', body: 'roktutu', neck: 'kalunghati', back: 'kupu' }],
    ['sekolah', '🏫', 'Anak Sekolah', { top: 'cap', eye: 'bulat', body: 'rokplisket', neck: 'dasikupu', back: 'ransel' }],
    ['flamenco', '💃', 'Penari Flamenco', { top: 'pantai', eye: 'hatiglass', body: 'gaunmerah', neck: 'mutiara', back: 'balon' }],
    ['sakura', '🌸', 'Sakura Cantik', { top: 'florcrown', eye: 'bulatpink', body: 'gaunsakura', neck: 'kalunghati', back: 'kupu' }],
    ['malam', '✨', 'Putri Malam', { top: 'penyihir', eye: 'bintangglass', body: 'gaunmalam', neck: 'kalungbintang', back: 'jubahbiru' }],
    ['pelangi', '🌈', 'Pelangi Ceria', { top: 'headphone', eye: 'bintangglass', body: 'rokpelangi', neck: 'kalungbintang', back: 'balonbiru' }],
    ['hero', '🦸', 'Pahlawan Mimi', { top: 'bandana', eye: 'bajak', body: 'superhero', neck: 'medali', back: 'jubahbiru' }],
    ['cowboy', '🤠', 'Koboi Keren', { top: 'cowboy', eye: 'bajak', body: 'flanel', neck: 'bandanaleher', back: 'ransel' }],
    ['bobo', '🌙', 'Piyama Bobo', { top: 'kupluk', eye: 'masker', body: 'piyama', back: 'balon' }]
  ];
  const bdOf = k => BUNDLES.find(x => x[0] === k);
  const bdItems = b => Object.values(b[3]);
  const bdFull = b => bdItems(b).reduce((s, k) => s + ((itemOf(k) || {}).p || 0), 0);
  const bdPrice = (st, b) => Math.max(5, Math.round(bdItems(b).filter(k => !(st.own || []).includes(k)).reduce((s, k) => s + ((itemOf(k) || {}).p || 0), 0) * .7 / 5) * 5);
  const bdOwned = (st, b) => bdItems(b).every(k => (st.own || []).includes(k));
  function buyBundle(k) {
    const st = state(); if (!st) return { ok: false, msg: 'Adopsi dulu yuk 🐾' };
    const b = bdOf(k); if (!b) return { ok: false, msg: 'Paket ga ketemu' };
    if (bdOwned(st, b)) return { ok: false, msg: 'Semua isi paket udah punya 😊' };
    const price = bdPrice(st, b); if (st.coins < price) return { ok: false, msg: `Koinnya kurang ${price - st.coins} 🪙 — rawat & ajak main dulu yuk` };
    const w = me(), old = rowOf(w) || {}, row = Object.assign({}, old, { sp: (old.sp || 0) + price, own: [...new Set((old.own || []).concat(bdItems(b)))] });
    if (!old.a) { row.a = st.a; row.n = st.n; row.acc = st.acc; row.fit = st.fit; row.col = st.col; row.cfg = 1; row.born = st.born; }
    save(w, row); return { ok: true, msg: `🎁 Paket ${b[2]} kebeli! −${price} 🪙` };
  }
  const itemOf = k => ITEMS.find(x => x.k === k);
  function owns(st, k) { const it = itemOf(k); if (!it) return false; if (it.p) return (st.own || []).includes(k); return !accLock(it, st); }
  function ownsFur(st, c) { const f = FUR.find(x => x[0] === c); return !!f && (!f[2] || (st.own || []).includes('fur:' + c)); }
  function buy(k) {
    if (k.startsWith('bd:')) return buyBundle(k.slice(3));
    const st = state(); if (!st) return { ok: false, msg: 'Adopsi dulu yuk 🐾' };
    const fur = k.startsWith('fur:'), dk = k.startsWith('dk:'), ms = k.startsWith('ms:'), tm = k.startsWith('tm:'), it = fur || dk || ms || tm ? null : itemOf(k), price = ms ? (MS[k.slice(3)] || [])[2] : tm ? (TM[k.slice(3)] || [])[2] : dk ? dekPrice(k) : fur ? (FUR.find(x => 'fur:' + x[0] === k) || [])[2] : it && it.p;
    if (!price) return { ok: false, msg: 'Item ini kebuka lewat level/streak 🔒' };
    if ((st.own || []).includes(k)) return { ok: false, msg: 'Udah punya 😊' };
    if (st.coins < price) return { ok: false, msg: `Koinnya kurang ${price - st.coins} 🪙 — rawat & ajak main dulu yuk` };
    const w = me(), old = rowOf(w) || {}, row = Object.assign({}, old, { sp: (old.sp || 0) + price, own: [...new Set((old.own || []).concat(k))] });
    if (!old.a) { row.a = st.a; row.n = st.n; row.acc = st.acc; row.fit = st.fit; row.col = st.col; row.cfg = 1; row.born = st.born; }
    save(w, row); return { ok: true, msg: `🛍️ Kebeli! −${price} 🪙` };
  }
  // 📣 panggil pulang dari rumah nenek: harus dua-duanya manggil
  function panggil() {
    const st = state(); if (!st) return { ok: false, msg: 'Adopsi dulu yuk 🐾' };
    const nm = st.n || 'Dia', A = animal(st.a), aw = away(st); if (!aw) return { ok: false, msg: `${nm} ada di rumah kok 🏠` };
    const w = me(), o = w === 'Razan' ? 'Dara' : 'Razan', old = rowOf(w) || {}, T = Date.now();
    if (aw.calls[w]) return { ok: false, msg: `Kamu udah manggil 📣 tinggal ${o} manggil juga` };
    const row = Object.assign({}, old, { call: T, log: (old.log || []).concat([['panggil', T]]).slice(-6) });
    if (!old.a) { row.a = st.a; row.n = st.n; row.acc = st.acc; row.fit = st.fit; row.col = st.col; row.cfg = 1; row.born = st.born; }
    if (aw.calls[o]) {
      const td = today0();
      Object.assign(row, { v: { k: 60, s: 75, b: 55, e: 70 }, t: T, sleep: 0, cure: T, xp: (old.xp || 0) + 10, days: [...new Set((old.days || []).concat(td))].slice(-40) });
      save(w, row);
      try { window.Push && Push.notify({ title: `${A.e} ${nm} udah pulang! 🏠`, body: `Kalian berdua manggil, ${nm} kangen banget 🥹💕`, url: 'peliharaan.html', tag: 'pet' }); } catch (e) {}
      return { ok: true, back: true, msg: `🏠 ${nm} pulang! Kangen kalian berdua 🥹💕` };
    }
    save(w, row);
    try { window.Push && Push.notify({ title: `${A.e} ${nm} kabur ke rumah nenek 🧳`, body: `${w} udah manggil pulang. Sekarang giliran kamu 📣`, url: 'peliharaan.html', tag: 'pet' }); } catch (e) {}
    return { ok: true, msg: `📣 Kamu udah manggil ${nm}… tinggal ${o} manggil juga biar pulang` };
  }

  // 🏠 dekor ruangan: wallpaper (ganti warna ruangan) + perabot (nempel di pojok). key: dk:<ruang>:w:<id> / dk:<ruang>:f:<id>
  const DEK = {
    kamar: { w: [['asli', 'Mawar', 'linear-gradient(180deg,#f6e3e6 0 64%,#d9b8a0 64% 100%)', 0], ['lavender', 'Lavender', 'linear-gradient(180deg,#e6dcf5 0 64%,#c9b6a8 64% 100%)', 80], ['mint', 'Mint', 'linear-gradient(180deg,#d9f1e6 0 64%,#d3bfa3 64% 100%)', 80], ['senja', 'Senja', 'linear-gradient(180deg,#ffd9b8 0 64%,#d9a78a 64% 100%)', 120]], f: [['tanaman', '🪴', 'Tanaman', 70], ['jam', '🕰️', 'Jam', 90], ['foto', '🖼️', 'Bingkai', 110], ['lampu', '💡', 'Lampu', 150]] },
    dapur: { w: [['asli', 'Krem', 'linear-gradient(180deg,#fff7e8 0 64%,#e9cfa8 64% 100%)', 0], ['biru', 'Biru muda', 'linear-gradient(180deg,#e0efff 0 64%,#d6c3a3 64% 100%)', 80], ['hijau', 'Sage', 'linear-gradient(180deg,#e3efd9 0 64%,#d9bf9a 64% 100%)', 80], ['pink', 'Pink', 'linear-gradient(180deg,#ffe3ea 0 64%,#e6c3a3 64% 100%)', 120]], f: [['kue', '🧁', 'Kue', 70], ['teko', '🫖', 'Teko', 90], ['bunga', '🌷', 'Bunga', 110], ['roti', '🥖', 'Roti', 150]] },
    mandi: { w: [['asli', 'Biru', 'linear-gradient(180deg,#dcefff 0 64%,#b9dcf2 64% 100%)', 0], ['mint', 'Mint', 'linear-gradient(180deg,#d9f5ec 0 64%,#a9dccd 64% 100%)', 80], ['pink', 'Pink', 'linear-gradient(180deg,#ffe3f0 0 64%,#f2bcd2 64% 100%)', 80], ['ungu', 'Ungu', 'linear-gradient(180deg,#e9e0ff 0 64%,#c5b6ea 64% 100%)', 120]], f: [['sabun', '🧼', 'Sabun', 70], ['handuk', '🧺', 'Keranjang', 90], ['lilin', '🕯️', 'Lilin', 110], ['bunga', '🌸', 'Bunga', 150]] },
    main: { w: [['asli', 'Cerah', 'linear-gradient(180deg,#cdefff 0 60%,#a9db98 60% 100%)', 0], ['sore', 'Sore', 'linear-gradient(180deg,#ffe0b8 0 60%,#a9c98a 60% 100%)', 90], ['malam', 'Malam', 'linear-gradient(180deg,#5b6aa8 0 60%,#6f9a6a 60% 100%)', 120], ['salju', 'Salju', 'linear-gradient(180deg,#e8f2ff 0 60%,#f6f9ff 60% 100%)', 120]], f: [['bola', '⚽', 'Bola', 70], ['balon', '🎈', 'Balon', 90], ['tenda', '⛺', 'Tenda', 150], ['piala', '🏆', 'Piala', 200]] }
  };
  const DSLOT = [[4, 8], [76, 8], [4, 74], [76, 74]];   // posisi awal perabot (% kiri, % atas); bisa digeser sendiri
  const dekPrice = k => { const m = /^dk:(\w+):([wf]):(\w+)$/.exec(k); if (!m || !DEK[m[1]]) return null; const l = DEK[m[1]][m[2]].find(x => x[0] === m[3]); return l ? l[m[2] === 'w' ? 3 : 3] : null; };
  function dekOwn(st, k) { const p = dekPrice(k); return p === 0 || (st.own || []).includes(k); }
  function setDk(mut) {
    const st = state(); if (!st) return; const w = me(), old = rowOf(w) || {};
    const dk = JSON.parse(JSON.stringify(st.dk || {})); dk.w = dk.w || {}; dk.off = dk.off || []; mut(dk); dk.t = Date.now();
    const row = Object.assign({}, old, { dk });
    if (!old.a) { row.a = st.a; row.n = st.n; row.acc = st.acc; row.fit = st.fit; row.col = st.col; row.cfg = 1; row.born = st.born; }
    save(w, row);
  }

  // ✈️ liburan: bayar koin, peliharaan pergi beberapa jam, pulang bawa koin + oleh-oleh
  const LIB = { pantai: { e: '🏖️', n: 'Pantai', p: 100, h: 2, r: [120, 160], sv: ['🐚', '🦀', '🌴'] }, gunung: { e: '⛰️', n: 'Gunung', p: 200, h: 4, r: [250, 330], sv: ['🌲', '🍄', '🦌'] }, kota: { e: '🏙️', n: 'Kota', p: 300, h: 6, r: [380, 500], sv: ['🎡', '🍰', '🛍️'] } };
  function trip(st) { const t = st && st.trip; if (!t || t.fin || !LIB[t.k]) return null; return { k: t.k, d: LIB[t.k], until: t.until, done: Date.now() >= t.until }; }
  function libur(k) {
    const st = state(); if (!st) return { ok: false, msg: 'Adopsi dulu yuk 🐾' };
    const nm = st.n || 'Dia', d = LIB[k]; if (!d) return { ok: false, msg: 'Tujuannya ga ada' };
    if (away(st)) return { ok: false, msg: `${nm} lagi di rumah nenek 🧳 panggil pulang dulu` };
    if (trip(st)) return { ok: false, msg: `${nm} lagi liburan ✈️` };
    if (sick(st)) return { ok: false, msg: `${nm} lagi sakit 🤒 sembuhin dulu baru liburan` };
    if (st.coins < d.p) return { ok: false, msg: `Koinnya kurang ${d.p - st.coins} 🪙` };
    const w = me(), old = rowOf(w) || {}, T = Date.now();
    const row = Object.assign({}, old, { sp: (old.sp || 0) + d.p, trip: { k, until: T + d.h * H, t: T, by: w }, log: (old.log || []).concat([['liburan', T]]).slice(-6) });
    if (!old.a) { row.a = st.a; row.n = st.n; row.acc = st.acc; row.fit = st.fit; row.col = st.col; row.cfg = 1; row.born = st.born; }
    save(w, row);
    try { window.Push && Push.notify({ title: `${animal(st.a).e} ${nm} berangkat liburan ${d.e}`, body: `${w} ngajak ${nm} liburan ke ${d.n}. Pulang ±${d.h} jam lagi`, url: 'peliharaan.html', tag: 'pet' }); } catch (e) {}
    return { ok: true, msg: `✈️ ${nm} berangkat ke ${d.n} ${d.e} −${d.p} 🪙` };
  }
  function jemput() {
    const st = state(), tr = trip(st); if (!tr) return { ok: false, msg: 'Lagi ga liburan kok' };
    const nm = st.n || 'Dia'; if (!tr.done) return { ok: false, msg: `${nm} belum pulang, ±${Math.max(1, Math.round((tr.until - Date.now()) / 6e4))} menit lagi ⏳` };
    const d = tr.d, w = me(), old = rowOf(w) || {}, T = Date.now(), v = now(st), up = x => Math.min(100, x + 20);
    const coin = d.r[0] + Math.floor(Math.random() * (d.r[1] - d.r[0] + 1)), sv = d.sv[Math.floor(Math.random() * d.sv.length)];
    const row = Object.assign({}, old, { trip: Object.assign({}, st.trip, { fin: 1, t: T }), ce: (old.ce || 0) + coin, xp: (old.xp || 0) + 15, sv: [...new Set((old.sv || []).concat(sv))], v: { k: up(v.k), s: up(v.s), b: up(v.b), e: up(v.e) }, t: T, log: (old.log || []).concat([['jemput', T]]).slice(-6) });
    if (!old.a) { row.a = st.a; row.n = st.n; row.acc = st.acc; row.fit = st.fit; row.col = st.col; row.cfg = 1; row.born = st.born; }
    save(w, row);
    return { ok: true, back: true, sv, coin, msg: `🏠 ${nm} pulang dari ${d.n}! Bawa ${sv} + ${coin} 🪙` };
  }
  function wear(slot, k) { const st = state(); if (!st || (k && !owns(st, k))) return false; const fit = Object.assign({}, st.fit); if (k) fit[slot] = k; else delete fit[slot]; setup({ fit }); }
  function today0() { return ymd(new Date()); }
  function setOpt(f, k) {
    const st = state(); if (!st) return { ok: false };
    const tbl = f === 'ms' ? MS : TM; if (k && !tbl[k]) return { ok: false }; if (k && !(st.own || []).includes(f + ':' + k)) return { ok: false, msg: 'Beli dulu ya 🛍️' };
    const w = me(), old = rowOf(w) || {}, row = Object.assign({}, old, { [f]: { k, t: Date.now() } });
    if (!old.a) { row.a = st.a; row.n = st.n; row.acc = st.acc; row.fit = st.fit; row.col = st.col; row.cfg = 1; row.born = st.born; }
    save(w, row); return { ok: true };
  }
  const setMs = k => setOpt('ms', k), setTm = k => setOpt('tm', k);
  ACTS.masak = '🍳'; ACTN.masak = 'masakin resep spesial buat'; COIN.masak = 3;
  window.Pet = { BUNDLES, bdOf, bdItems, bdFull, bdPrice, bdOwned, bond, jealous, MS, TM, RESEP, RESEP_CD, setMs, setTm, LIB, trip, libur, jemput, DEK, DSLOT, dekOwn, dekPrice, setDk, bonus, reward, APP, SLOTS, ITEMS, FUR, COIN0, itemOf, owns, ownsFur, buy, wear, ANIMALS, FOODS, ACC, STATS, ACTS, ACTN, ACTI, OBAT, state, sick, away, panggil, now, lvl, lvlXp, stage, animal, accOf, asleep, streak, mood, ago, setup, act, tellSW, me, wish, accLock };
  setTimeout(tellSW, 1500);
})();
