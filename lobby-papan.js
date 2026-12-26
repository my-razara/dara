/* Lobby batch 2: game papan & strategi (data untuk lobby.js) */
(function () {
  const S = x => '<svg viewBox="0 0 96 96" width="92" height="92" role="img" aria-hidden="true">' + x + '</svg>';
  const DK = (a, b, acc, soft) => ({ bg: [a, b], ink: '#fff', soft: soft || 'rgba(255,255,255,.78)', acc, onacc: '#1a1a1a', card: 'rgba(255,255,255,.12)' });
  const LT = (a, b, ink, soft, acc) => ({ bg: [a, b], ink, soft, acc, onacc: '#fff', card: 'rgba(255,255,255,.6)' });
  const pip = (x, y, c) => '<circle cx="' + x + '" cy="' + y + '" r="4.2" fill="' + (c || '#8a2020') + '"/>';
  window.LBX = Object.assign(window.LBX || {}, {
    'empat-sejajar': Object.assign(DK('#14285e', '#2552b8', '#ffd23f', '#c4d4f5'), {
      label: 'Game berdua', title: 'Empat Sejajar', tag: 'Jatuhin keping bergantian, yang duluan bikin 4 sejajar menang. Pasang jebakan dan baca langkah lawan!',
      chips: ['2 pemain', 'Bisa online', 'Strategi'], play: 'Play',
      logo: S('<rect x="8" y="12" width="80" height="72" rx="10" fill="#1b3f9a"/><g><circle cx="24" cy="28" r="8" fill="#14285e"/><circle cx="44" cy="28" r="8" fill="#14285e"/><circle cx="64" cy="28" r="8" fill="#14285e"/><circle cx="24" cy="48" r="8" fill="#14285e"/><circle cx="44" cy="48" r="8" fill="#ffd23f"/><circle cx="64" cy="48" r="8" fill="#14285e"/><circle cx="24" cy="68" r="8" fill="#ffd23f"/><circle cx="44" cy="68" r="8" fill="#ff5a6a"/><circle cx="64" cy="68" r="8" fill="#ffd23f"/><circle cx="76" cy="38" r="0"/></g><circle cx="64" cy="28" r="8" fill="#ffd23f"/><circle cx="44" cy="48" r="8" fill="#ffd23f"/><circle cx="24" cy="68" r="8" fill="#ffd23f"/><path d="M60 24L28 72" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>'),
      how: ['Gantian jatuhin keping ke salah satu kolom', 'Yang duluan bikin 4 keping sejajar menang', 'Boleh mendatar, menurun, atau miring', 'Pilih jumlah ronde sebelum mulai']
    }),
    'perang-kapal': Object.assign(DK('#1f2f45', '#3b5575', '#ff6b6b', '#c3d0e2'), {
      label: 'Game berdua', title: 'Perang Kapal', tag: 'Susun armada rahasiamu, lalu tebak posisi kapal lawan. Yang kapalnya tenggelam duluan kalah ⚓',
      chips: ['2 pemain', 'Tebak posisi', 'Strategi'], play: 'Play',
      logo: S('<path d="M12 56h72l-10 16H24z" fill="#ff6b6b"/><rect x="40" y="38" width="22" height="18" rx="3" fill="#e8eef7"/><rect x="48" y="24" width="6" height="14" fill="#e8eef7"/><path d="M54 24h14l-4 5 4 5H54z" fill="#ffd166"/><path d="M6 78c8-6 14 6 22 0s14 6 22 0 14 6 22 0 14 6 18 0" fill="none" stroke="#9fc3ea" stroke-width="4" stroke-linecap="round"/><circle cx="20" cy="40" r="5" fill="none" stroke="#ff6b6b" stroke-width="3"/><path d="M17 37l6 6M23 37l-6 6" stroke="#ff6b6b" stroke-width="2.5" stroke-linecap="round"/>'),
      how: ['Susun kapalmu di papan, rahasia dari lawan', 'Gantian nebak kotak posisi kapal lawan', 'Tembakan kena atau meleset kelihatan di papan tebakan', 'Yang semua kapalnya tenggelam duluan kalah']
    }),
    'dam': Object.assign(LT('#f7e8d0', '#e2c196', '#4a2c10', '#7a5530', '#8a4b1f'), {
      label: 'Game berdua', title: 'Dam', tag: 'Dam klasik berdua: lompati keping lawan, sampai ke ujung papan jadi raja 👑',
      chips: ['2 pemain', 'Klasik', 'Strategi'], play: 'Play',
      logo: S('<rect x="8" y="8" width="80" height="80" rx="8" fill="#f6dfb8"/><g fill="#8a4b1f"><rect x="8" y="8" width="20" height="20"/><rect x="48" y="8" width="20" height="20"/><rect x="28" y="28" width="20" height="20"/><rect x="68" y="28" width="20" height="20"/><rect x="8" y="48" width="20" height="20"/><rect x="48" y="48" width="20" height="20"/><rect x="28" y="68" width="20" height="20"/><rect x="68" y="68" width="20" height="20"/></g><circle cx="38" cy="38" r="9" fill="#2a1a0e"/><circle cx="58" cy="58" r="9" fill="#fff4e0" stroke="#4a2c10" stroke-width="2"/><path d="M52 60l2-7 4 3 4-3 2 7z" fill="#d4a017"/>'),
      how: ['Gerakkan bidak miring ke kotak gelap', 'Lompatin bidak lawan buat makan, wajib makan kalau bisa', 'Sampai ujung papan = jadi raja 👑', 'Bidak abis atau nggak bisa jalan = kalah']
    }),
    'congklak': Object.assign(DK('#123a2c', '#1f6b4f', '#f2c14e', '#bfe3d2'), {
      label: 'Game berdua', title: 'Congklak', tag: 'Permainan tradisional: sebar biji, kumpulin sebanyak mungkin di rumahmu 🌰',
      chips: ['2 pemain', 'Tradisional', 'Hitung biji'], play: 'Play',
      logo: S('<rect x="4" y="26" width="88" height="44" rx="22" fill="#8a5a2b"/><ellipse cx="16" cy="48" rx="9" ry="14" fill="#4a2c10"/><ellipse cx="80" cy="48" rx="9" ry="14" fill="#4a2c10"/><g fill="#4a2c10"><circle cx="30" cy="38" r="5.5"/><circle cx="43" cy="38" r="5.5"/><circle cx="56" cy="38" r="5.5"/><circle cx="69" cy="38" r="5.5"/><circle cx="30" cy="58" r="5.5"/><circle cx="43" cy="58" r="5.5"/><circle cx="56" cy="58" r="5.5"/><circle cx="69" cy="58" r="5.5"/></g><g fill="#f2c14e"><circle cx="14" cy="44" r="3.5"/><circle cx="19" cy="50" r="3.5"/><circle cx="13" cy="53" r="3.5"/><circle cx="43" cy="38" r="3"/><circle cx="56" cy="58" r="3"/><circle cx="80" cy="46" r="3.5"/><circle cx="78" cy="52" r="3.5"/></g>'),
      how: ['Pilih lubang di sisimu, bijinya disebar satu-satu', 'Biji terakhir jatuh di lubang kosong sisi lawan = giliran selesai', 'Kalau satu sisi kosong, permainan selesai dan sisa biji masuk lumbung pemiliknya', 'Biji terbanyak di lumbung menang']
    }),
    'titik-kotak': Object.assign(LT('#eef2f7', '#cfd8e6', '#1f2d44', '#566a8a', '#3b5bdb'), {
      label: 'Game berdua', title: 'Titik dan Kotak', tag: 'Gantian narik garis di antara titik. Yang nutup kotak dapat poin dan jalan lagi ✏️',
      chips: ['2 pemain', 'Santai', 'Rebut kotak'], play: 'Play',
      logo: S('<rect x="26" y="26" width="30" height="30" fill="#3b5bdb" opacity=".25"/><path d="M26 26h30M26 56h30M26 26v30M56 26v30M56 26h30M56 56v0M26 56v30" stroke="#3b5bdb" stroke-width="4" stroke-linecap="round"/><g fill="#1f2d44"><circle cx="10" cy="26" r="4.5"/><circle cx="26" cy="26" r="4.5"/><circle cx="56" cy="26" r="4.5"/><circle cx="86" cy="26" r="4.5"/><circle cx="10" cy="56" r="4.5"/><circle cx="26" cy="56" r="4.5"/><circle cx="56" cy="56" r="4.5"/><circle cx="86" cy="56" r="4.5"/><circle cx="10" cy="86" r="4.5"/><circle cx="26" cy="86" r="4.5"/><circle cx="56" cy="86" r="4.5"/><circle cx="86" cy="86" r="4.5"/></g>'),
      how: ['Gantian narik satu garis di antara dua titik', 'Yang nutup kotak dapat poin dan jalan lagi', 'Kotak paling banyak menang']
    }),
    'dadu-lima': Object.assign(DK('#3b0d0d', '#8a2020', '#ffd166', '#f0c4c4'), {
      label: 'Game berdua', title: 'Dadu Lima', tag: 'Lempar 5 dadu sampai 3 kali, kunci yang bagus, lalu isi kartu skor. Total terbesar menang 🧮',
      chips: ['2 pemain', 'Hoki + strategi', 'Kartu skor'], play: 'Play',
      logo: S('<rect x="8" y="30" width="44" height="44" rx="9" fill="#fff" transform="rotate(-10 30 52)"/><g transform="rotate(-10 30 52)">' + pip(20, 40) + pip(40, 40) + pip(30, 52) + pip(20, 64) + pip(40, 64) + '</g><rect x="50" y="22" width="40" height="40" rx="9" fill="#ffd166" transform="rotate(12 70 42)"/><g transform="rotate(12 70 42)">' + pip(60, 32, '#3b0d0d') + pip(80, 52, '#3b0d0d') + pip(70, 42, '#3b0d0d') + '</g>'),
      how: ['Lempar 5 dadu, maksimal 3 kali per giliran', 'Kunci dadu yang bagus, lempar sisanya', 'Pilih kombinasi buat ngisi kartu skor', 'Total skor terbesar menang']
    }),
    'ambil-batang': Object.assign(LT('#f3ead7', '#dcc79a', '#4a3a14', '#7a6530', '#c0392b'), {
      label: 'Game berdua', title: 'Ambil Batang', tag: 'Gantian ambil batang korek dari satu baris, boleh berapa aja. Kelihatannya gampang, padahal penuh strategi 🧠',
      chips: ['2 pemain', 'Strategi', 'Cepat'], play: 'Play',
      logo: S('<g stroke-linecap="round"><path d="M14 84V30M30 84V30M46 84V30M62 84V30M78 84V30" stroke="#d9a441" stroke-width="7"/><g fill="#c0392b" stroke="none"><ellipse cx="14" cy="27" rx="6" ry="8"/><ellipse cx="30" cy="27" rx="6" ry="8"/><ellipse cx="46" cy="27" rx="6" ry="8"/></g></g><path d="M62 84V30M78 84V30" stroke="#d9a441" stroke-width="7" opacity=".35" stroke-dasharray="2 9"/>'),
      how: ['Ada satu baris batang korek', 'Gantian ambil batang, boleh berapa aja dalam satu giliran', 'Aturan menang dipilih sebelum mulai', 'Baca pola lawan dan jangan sampai kejebak']
    }),
    'bolak-balik': Object.assign(DK('#18181c', '#33333d', '#ff7aa8', '#c8c8d6'), {
      label: 'Game berdua', title: 'Bolak-Balik', tag: 'Jepit keping lawan di antara kepingmu, semuanya kebalik jadi warnamu! Papan paling penuh warnamu menang 💙💗',
      chips: ['2 pemain', 'Strategi', 'Jepit keping'], play: 'Play',
      logo: S('<rect x="8" y="8" width="80" height="80" rx="10" fill="#1f6b4f"/><path d="M8 34h80M8 62h80M34 8v80M62 8v80" stroke="#145038" stroke-width="2.5"/><circle cx="21" cy="48" r="10" fill="#4aa8ff"/><circle cx="48" cy="48" r="10" fill="#ff7aa8"/><circle cx="75" cy="48" r="10" fill="#ff7aa8"/><circle cx="48" cy="21" r="10" fill="#4aa8ff"/><circle cx="48" cy="75" r="10" fill="#4aa8ff"/><path d="M34 48h4M58 48h4" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'),
      how: ['Taruh keping di kotak kosong yang menjepit keping lawan', 'Keping lawan yang terjepit kebalik jadi warnamu', 'Nggak ada langkah? Giliran dilewat', 'Papan penuh, warna terbanyak menang']
    }),
    'satuin-hati': Object.assign(LT('#fff6d1', '#ffd978', '#5a3d00', '#8a6a1a', '#d4572a'), {
      label: 'Game berdua', title: 'Satuin Hati', tag: 'Geser papan, dua hati yang sama nyatu jadi satu yang lebih gede. Bisa sampai 💍 2048?',
      chips: ['Papan sama', '3 menit', 'Adu skor'], play: 'Play',
      logo: S('<rect x="8" y="8" width="80" height="80" rx="12" fill="#f6c453"/><rect x="14" y="14" width="30" height="30" rx="7" fill="#ffe7a8"/><rect x="52" y="14" width="30" height="30" rx="7" fill="#ffe7a8"/><rect x="14" y="52" width="30" height="30" rx="7" fill="#ffe7a8"/><rect x="52" y="52" width="30" height="30" rx="7" fill="#d4572a"/><path d="M29 38c-7-5-10-8-10-11 0-3 2-5 5-5 2 0 4 1 5 3 1-2 3-3 5-3 3 0 5 2 5 5 0 3-3 6-10 11z" fill="#e0456f"/><path d="M67 38c-7-5-10-8-10-11 0-3 2-5 5-5 2 0 4 1 5 3 1-2 3-3 5-3 3 0 5 2 5 5 0 3-3 6-10 11z" fill="#e0456f"/><path d="M67 78c-10-7-14-12-14-17 0-4 3-6 7-6 3 0 5 1 7 4 2-3 4-4 7-4 4 0 7 2 7 6 0 5-4 10-14 17z" fill="#fff"/>'),
      how: ['Geser papan ke atas, bawah, kiri, atau kanan', 'Dua hati yang sama nyatu jadi satu yang lebih gede', 'Terus gabungin sampai 💍 2048', 'Papan kalian sama persis, adu skor dalam 3 menit']
    }),
    'sapu-ranjau': Object.assign(DK('#1e2a2e', '#3a4f55', '#ff6b4a', '#c3d3d8'), {
      label: 'Game berdua', title: 'Sapu Ranjau', tag: 'Buka semua kotak yang aman tanpa nginjek ranjau 💥. Angka = jumlah ranjau di sekitarnya.',
      chips: ['2 pemain', 'Adu cepat', 'Logika'], play: 'Play',
      logo: S('<g><rect x="8" y="8" width="26" height="26" rx="5" fill="#9fb4ba"/><rect x="36" y="8" width="26" height="26" rx="5" fill="#d6e2e5"/><rect x="64" y="8" width="24" height="26" rx="5" fill="#d6e2e5"/><rect x="8" y="36" width="26" height="26" rx="5" fill="#9fb4ba"/><rect x="36" y="36" width="26" height="26" rx="5" fill="#d6e2e5"/><rect x="64" y="36" width="24" height="26" rx="5" fill="#9fb4ba"/><rect x="8" y="64" width="26" height="24" rx="5" fill="#d6e2e5"/><rect x="36" y="64" width="26" height="24" rx="5" fill="#9fb4ba"/><rect x="64" y="64" width="24" height="24" rx="5" fill="#d6e2e5"/></g><g font-family="Poppins,Arial,sans-serif" font-weight="700" font-size="17" text-anchor="middle"><text x="49" y="27" fill="#3b7dd8">1</text><text x="76" y="27" fill="#2f9e5b">2</text><text x="49" y="55" fill="#e0453a">3</text><text x="21" y="82" fill="#3b7dd8">1</text></g><circle cx="49" cy="76" r="8" fill="#14191b"/><path d="M49 64v6M49 82v6M37 76h6M55 76h6" stroke="#14191b" stroke-width="3" stroke-linecap="round"/><path d="M72 46v14l10-5z" fill="#ff6b4a"/>'),
      how: ['Tap kotak buat membuka', 'Angka = jumlah ranjau di kotak sekelilingnya', 'Tandai ranjau dengan bendera', 'Yang paling cepat bersihin papan menang']
    })
  });
})();
