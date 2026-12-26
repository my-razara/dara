/* Lobby batch 7: game arcade berdua (data untuk lobby.js) */
(function () {
  const S = x => '<svg viewBox="0 0 96 96" width="92" height="92" role="img" aria-hidden="true">' + x + '</svg>';
  const DK = (a, b, acc, soft, onacc) => ({ bg: [a, b], ink: '#fff', soft: soft || 'rgba(255,255,255,.78)', acc, onacc: onacc || '#1a1a1a', card: 'rgba(255,255,255,.12)' });
  const LT = (a, b, ink, soft, acc) => ({ bg: [a, b], ink, soft, acc, onacc: '#fff', card: 'rgba(255,255,255,.6)' });
  const heart = (x, y, s, c) => '<path d="M0 8C-8 2-11-2-11-6c0-3 2-5 5-5 2 0 4 1 6 3 2-2 4-3 6-3 3 0 5 2 5 5 0 4-3 8-11 14z" transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="' + c + '"/>';
  window.LBX = Object.assign(window.LBX || {}, {
    'potong-buah': Object.assign(LT('#e6fbd9', '#ffd1d1', '#3a1a12', '#7a4a3a', '#e0453a'), {
      label: 'Game berdua', title: 'Potong Buah', tag: 'Buah-buahan dilempar ke atas, usap layar buat motong! Potong banyak sekaligus dapat kombo. Awas bom 💥',
      chips: ['2 pemain', '60 detik', 'Kombo'], play: 'Play',
      logo: S('<path d="M10 54a38 38 0 0 0 76 0z" fill="#2f9e44"/><path d="M16 54a32 32 0 0 0 64 0z" fill="#e0453a"/><path d="M22 54a26 26 0 0 0 52 0z" fill="#ff8a8a"/><g fill="#3a1a12"><ellipse cx="36" cy="64" rx="2" ry="3.5"/><ellipse cx="48" cy="70" rx="2" ry="3.5"/><ellipse cx="60" cy="64" rx="2" ry="3.5"/></g><path d="M8 18l80 30" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M8 18l80 30" stroke="#3a1a12" stroke-width="1.8" stroke-linecap="round" opacity=".5"/>'),
      how: ['Usap jari melewati buah buat motong', '3 buah atau lebih dalam 1 usapan = kombo bonus', 'Kena bom: −10 detik. 3 buah lolos jatuh: −5 detik', '60 detik per orang, skor tertinggi menang']
    }),
    'lampu-mati': Object.assign(DK('#0b0f2a', '#1a2a5a', '#ffe46a', '#c3cde8'), {
      label: 'Game berdua', title: 'Lampu Mati', tag: 'Tap satu lampu, dia dan tetangganya ikut nyala atau mati. Matiin semua lampunya! 🌙',
      chips: ['2 pemain', 'Teka-teki', 'Adu cepat'], play: 'Play',
      logo: S('<g><circle cx="22" cy="22" r="12" fill="#ffe46a"/><circle cx="48" cy="22" r="12" fill="#2a3a6a"/><circle cx="74" cy="22" r="12" fill="#ffe46a"/><circle cx="22" cy="48" r="12" fill="#2a3a6a"/><circle cx="48" cy="48" r="12" fill="#ffe46a"/><circle cx="74" cy="48" r="12" fill="#2a3a6a"/><circle cx="22" cy="74" r="12" fill="#ffe46a"/><circle cx="48" cy="74" r="12" fill="#2a3a6a"/><circle cx="74" cy="74" r="12" fill="#ffe46a"/></g><circle cx="48" cy="48" r="17" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="3 4"/>'),
      how: ['Tujuan: semua lampu mati', 'Tap lampu = dia dan 4 tetangganya kebalik', 'Tips: kerjain dari baris atas ke bawah', 'Adu cepat: soalnya sama, gantian ngerjain']
    }),
    'permata': Object.assign({ bg: ['#1b1464', '#5b2ac8'], ink: '#fff', soft: '#d6ccf5', acc: '#7af0ff', onacc: '#10104a', card: 'rgba(255,255,255,.14)' }, {
      label: 'Game berdua', title: 'Permata', tag: 'Tuker 2 permata sebelahan biar 3 atau lebih sejajar, lalu pecah! Bikin efek berantai buat skor gede ✨',
      chips: ['2 pemain', '90 detik', 'Efek berantai'], play: 'Play',
      logo: S('<path d="M22 30l12-16h28l12 16-26 34z" fill="#7af0ff"/><path d="M22 30h52M34 14l14 50M62 14L48 64" stroke="#1b1464" stroke-width="2.5" opacity=".45" fill="none"/><path d="M8 62l8-10 16 0 8 10-16 20z" fill="#ff7ab8"/><path d="M62 70l8-8h12l6 8-12 14z" fill="#ffe46a"/><path d="M80 18l4 8 8 4-8 4-4 8-4-8-8-4 8-4z" fill="#fff"/>'),
      how: ['Geser permata ke sebelahnya (atau tap 2 permata sebelahan) buat nuker', '3 atau lebih sejajar = pecah, 4 dan 5 dapat bonus', 'Pecahan berantai = kombo, poinnya dikali', '90 detik per orang']
    }),
    'ulat-lapar': Object.assign(LT('#e6f7c9', '#bfe27a', '#243a08', '#4a6a18', '#e0453a'), {
      label: 'Game berdua', title: 'Ulat Lapar', tag: 'Arahin ulatnya makan stroberi biar makin panjang. Jangan nabrak tembok atau badan sendiri! 🍓',
      chips: ['Mode berdua', 'Makin ngebut', 'Stroberi'], play: 'Play',
      logo: S('<circle cx="14" cy="64" r="9" fill="#7ac22a"/><circle cx="30" cy="62" r="10" fill="#8ed23a"/><circle cx="47" cy="64" r="10" fill="#7ac22a"/><circle cx="62" cy="52" r="11" fill="#8ed23a"/><circle cx="68" cy="34" r="14" fill="#a4e24a"/><circle cx="63" cy="30" r="3" fill="#fff"/><circle cx="74" cy="30" r="3" fill="#fff"/><circle cx="64" cy="31" r="1.4" fill="#243a08"/><circle cx="75" cy="31" r="1.4" fill="#243a08"/><path d="M62 40q6 4 12 0" fill="none" stroke="#243a08" stroke-width="2.5" stroke-linecap="round"/><path d="M62 22l-4-10M74 22l4-10" stroke="#243a08" stroke-width="2.5" stroke-linecap="round"/><path d="M80 78c-8 0-12-6-10-12s12-6 14 0-2 12-4 12z" fill="#e0453a"/><path d="M78 64l2-4 3 3z" fill="#2f9e44"/>'),
      how: ['Usap layar (atau tombol panah) buat belok', '🍓 = +10 poin. 💗 muncul sebentar = +30 poin', 'Nabrak tembok atau badan sendiri = selesai', 'Mode berdua: posisi makanannya sama persis']
    }),
    'labirin-kejar': Object.assign(DK('#1c2540', '#2f3f75', '#ffd166', '#c9d1ea'), {
      label: 'Game berdua', title: 'Labirin Kejar', tag: 'Labirinnya beda tiap main. Pungut 3 hati 💗 dulu, baru pintunya kebuka 🚪. Yang paling cepat keluar menang!',
      chips: ['2 pemain', 'Labirin acak', 'Adu cepat'], play: 'Play',
      logo: S('<path d="M8 8h80v80H8z" fill="none" stroke="#ffd166" stroke-width="5" stroke-linejoin="round"/><path d="M8 28h44M72 28h16M28 28v32M52 48v40M72 48v26M28 60h12M52 48h20M72 74H52" fill="none" stroke="#ffd166" stroke-width="4" stroke-linecap="round" opacity=".85"/>' + heart(18, 42, .9, '#ff7a9a') + heart(40, 74, .9, '#ff7a9a') + '<rect x="70" y="10" width="14" height="14" rx="2" fill="#fff"/><circle cx="80" cy="18" r="1.6" fill="#1c2540"/>'),
      how: ['Usap ke satu arah: kamu jalan terus sampai ketemu belokan', 'Ambil semua 💗 dulu, baru 🚪 bisa dipakai keluar', 'Waktu paling cepat menang', 'Mode berdua: labirinnya sama persis']
    }),
    'ketuk-irama': Object.assign({ bg: ['#0f1b3a', '#7a2a8a'], ink: '#fff', soft: '#e3cdf0', acc: '#ffd1f0', onacc: '#3a0a4a', card: 'rgba(255,255,255,.14)' }, {
      label: 'Game berdua', title: 'Ketuk Irama', tag: 'Hati-hati berjatuhan di 4 jalur. Ketuk tepat pas nyentuh garis! Makin pas, makin gede poinnya. Jaga kombo 🎶',
      chips: ['2 pemain', '4 jalur', 'Kombo'], play: 'Play',
      logo: S('<path d="M26 8v80M48 8v80M70 8v80" stroke="#fff" stroke-width="2" opacity=".35"/><path d="M8 72h80" stroke="#ffd1f0" stroke-width="4" stroke-linecap="round"/>' + heart(17, 22, 1, '#ff7ab8') + heart(59, 40, 1, '#7af0ff') + heart(38, 8, .8, '#ffd1f0') + '<circle cx="17" cy="72" r="0"/><rect x="8" y="78" width="18" height="10" rx="4" fill="#ff7ab8"/><rect x="30" y="78" width="18" height="10" rx="4" fill="#ffd1f0"/><rect x="52" y="78" width="18" height="10" rx="4" fill="#7af0ff"/><rect x="74" y="78" width="14" height="10" rx="4" fill="#ffe46a"/>'),
      how: ['Ketuk tombol di jalur yang sama pas bulatannya nyentuh garis bawah', 'Pas banget = Perfect (100), agak meleset = Good (50), kelewat = Miss', 'Kombo nambah bonus', 'Lagunya ±40 detik, makin lama makin rame']
    }),
    'ketik-cepat': Object.assign(DK('#0d1117', '#1f2933', '#3ddc97', '#b8c4cf'), {
      label: 'Game berdua', title: 'Ketik Cepat', tag: 'Adu jempol! Ketik 3 kalimat manis secepat dan setepat mungkin. Yang skornya paling tinggi menang ⚡',
      chips: ['2 pemain', '3 kalimat', 'Adu jempol'], play: 'Play',
      logo: S('<rect x="6" y="14" width="84" height="40" rx="8" fill="#1f2933" stroke="#3ddc97" stroke-width="3.5"/><text x="16" y="40" font-family="Poppins,Arial,sans-serif" font-weight="700" font-size="17" fill="#fff">aku</text><text x="52" y="40" font-family="Poppins,Arial,sans-serif" font-weight="700" font-size="17" fill="#ff6b6b">sa</text><rect x="72" y="26" width="3.5" height="20" fill="#3ddc97"/><g fill="#3ddc97"><rect x="8" y="64" width="14" height="12" rx="3"/><rect x="26" y="64" width="14" height="12" rx="3"/><rect x="44" y="64" width="14" height="12" rx="3"/><rect x="62" y="64" width="14" height="12" rx="3"/><rect x="80" y="64" width="8" height="12" rx="3"/><rect x="18" y="80" width="60" height="10" rx="3"/></g>'),
      how: ['Ketik kalimat yang muncul persis sama (huruf kecil semua, tanpa titik)', 'Huruf yang salah jadi merah, hapus dulu baru bisa lanjut', 'Skor = kecepatan × ketepatan, typo bikin skor turun', 'Mode berdua: kalimatnya sama persis']
    }),
    'tembak-permen': Object.assign(LT('#ffe8f6', '#ffc4e8', '#5a0a3a', '#9a3a7a', '#e0457b'), {
      label: 'Game berdua', title: 'Tembak Permen', tag: 'Bidik dan tembak permen bulat ke kumpulan yang warnanya sama. 3 atau lebih langsung pecah! Yang ngegantung ikut jatuh 🍬',
      chips: ['2 pemain', 'Bisa mantul', 'Pecah 3+'], play: 'Play',
      logo: S('<g><circle cx="18" cy="16" r="9" fill="#e0457b"/><circle cx="36" cy="16" r="9" fill="#e0457b"/><circle cx="54" cy="16" r="9" fill="#3a7de0"/><circle cx="72" cy="16" r="9" fill="#f2b632"/><circle cx="27" cy="32" r="9" fill="#3a7de0"/><circle cx="45" cy="32" r="9" fill="#e0457b"/><circle cx="63" cy="32" r="9" fill="#f2b632"/><circle cx="82" cy="32" r="0"/></g><circle cx="48" cy="72" r="9" fill="#e0457b"/><path d="M48 62V44" stroke="#5a0a3a" stroke-width="3" stroke-dasharray="2 5" stroke-linecap="round"/><path d="M34 88l14-10 14 10z" fill="#5a0a3a"/><ellipse cx="14" cy="14" rx="2.5" ry="3.5" fill="#fff" opacity=".5"/>'),
      how: ['Geser jari di layar buat bidik, lepas buat nembak (bisa mantul di dinding)', 'Kumpulin 3 atau lebih warna sama = pecah', 'Yang nggak nyambung ke atas ikut jatuh', 'Tiap beberapa tembakan, langit-langit turun satu baris']
    }),
    'lompat-awan': Object.assign({ bg: ['#c6b8ff', '#f0e8ff'], ink: '#2a1a6a', soft: '#5a4a9a', acc: '#6a4be0', onacc: '#fff', card: 'rgba(255,255,255,.65)' }, {
      label: 'Game berdua', title: 'Lompat Awan', tag: 'Loncat dari awan ke awan setinggi mungkin! Awas awan rapuh, pungut 💗 buat bonus. Jatuh = selesai ☁️',
      chips: ['2 pemain', 'Makin tinggi', 'Miringin HP'], play: 'Play',
      logo: S('<path d="M10 82c-6 0-8-10 0-12 0-10 14-12 18-4 4-6 16-4 16 6 8 0 8 10 0 10z" fill="#fff" stroke="#2a1a6a" stroke-width="3" stroke-linejoin="round"/><path d="M52 52c-6 0-8-10 0-12 0-10 14-12 18-4 4-6 16-4 16 6 8 0 8 10 0 10z" fill="#fff" stroke="#2a1a6a" stroke-width="3" stroke-linejoin="round"/><circle cx="60" cy="22" r="10" fill="#6a4be0"/><circle cx="56" cy="20" r="2" fill="#fff"/><circle cx="64" cy="20" r="2" fill="#fff"/><path d="M56 26q4 3 8 0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M34 60l8-14M46 60l-2-10" stroke="#6a4be0" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 6" opacity="0"/>' + heart(20, 40, .8, '#ff7a9a')),
      how: ['Tahan tombol ◀ / ▶ (atau sisi kiri atau kanan layar) buat geser', 'Lompatnya otomatis tiap napak awan', '🌸 = lompat super. Awan abu-abu rapuh', 'Jatuh = selesai']
    })
  });
})();
