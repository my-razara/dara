/* Lobby batch 6: game seru berdua (data untuk lobby.js) */
(function () {
  const S = x => '<svg viewBox="0 0 96 96" width="92" height="92" role="img" aria-hidden="true">' + x + '</svg>';
  const DK = (a, b, acc, soft, onacc) => ({ bg: [a, b], ink: '#fff', soft: soft || 'rgba(255,255,255,.78)', acc, onacc: onacc || '#1a1a1a', card: 'rgba(255,255,255,.12)' });
  const LT = (a, b, ink, soft, acc) => ({ bg: [a, b], ink, soft, acc, onacc: '#fff', card: 'rgba(255,255,255,.6)' });
  const T = (x, y, t, f, c) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="Poppins,Arial,sans-serif" font-weight="700" font-size="' + f + '" fill="' + c + '">' + t + '</text>';
  const heart = (x, y, s, c) => '<path d="M0 8C-8 2-11-2-11-6c0-3 2-5 5-5 2 0 4 1 6 3 2-2 4-3 6-3 3 0 5 2 5 5 0 4-3 8-11 14z" transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="' + c + '"/>';
  window.LBX = Object.assign(window.LBX || {}, {
    'cermin': Object.assign(LT('#eef1f6', '#c9d2e0', '#1f2a44', '#566a8a', '#3a4a7a'), {
      label: 'Game berdua', title: 'Cermin', tag: 'Satu jadi Pemimpin, satu jadi Cermin. Yang pertama ketawa atau salah tiru, kalah ronde! 😄',
      chips: ['2 pemain', 'Hadap-hadapan', 'Tahan ketawa'], play: 'Play',
      logo: S('<path d="M48 8v80" stroke="#3a4a7a" stroke-width="4" stroke-dasharray="6 5" stroke-linecap="round"/><circle cx="28" cy="38" r="16" fill="#fff" stroke="#1f2a44" stroke-width="3.5"/><circle cx="68" cy="38" r="16" fill="#e8edf7" stroke="#1f2a44" stroke-width="3.5"/><circle cx="23" cy="34" r="2.4" fill="#1f2a44"/><circle cx="33" cy="34" r="2.4" fill="#1f2a44"/><circle cx="63" cy="34" r="2.4" fill="#1f2a44"/><circle cx="73" cy="34" r="2.4" fill="#1f2a44"/><path d="M20 44q8 8 16 0M60 44q8 8 16 0" fill="none" stroke="#1f2a44" stroke-width="3" stroke-linecap="round"/><path d="M14 80c4-14 24-14 28 0M54 80c4-14 24-14 28 0" fill="none" stroke="#3a4a7a" stroke-width="4" stroke-linecap="round"/>'),
      how: ['Taruh HP di tengah, duduk hadap-hadapan', 'Satu jadi Pemimpin, satu jadi Cermin yang menirukan', 'Cermin ketawa atau salah tiru = kalah ronde', 'Cermin bertahan sampai waktu habis = poin buat Cermin']
    }),
    'frekuensi': Object.assign(DK('#101a3a', '#243a8a', '#ff9f43', '#c9d3f0'), {
      label: 'Game berdua', title: 'Frekuensi', tag: 'Satu kata muncul, tulis kata pertama yang kepikiran. Reveal barengan, seberapa satu frekuensi kalian? 📡',
      chips: ['2 pemain', 'Reveal bareng', 'Ada tantangan'], play: 'Play',
      logo: S('<path d="M6 48c10-26 20-26 30 0s20 26 30 0" fill="none" stroke="#ff9f43" stroke-width="5" stroke-linecap="round" transform="translate(0 -12)"/><path d="M6 48c10 26 20 26 30 0s20-26 30 0" fill="none" stroke="#7fb4ff" stroke-width="5" stroke-linecap="round" transform="translate(0 12)"/><circle cx="48" cy="48" r="9" fill="#fff"/><path d="M82 28c6 6 6 14 0 20M88 20c10 10 10 26 0 36" fill="none" stroke="#c9d3f0" stroke-width="3.5" stroke-linecap="round" opacity=".8"/>'),
      how: ['Satu kata muncul, tulis kata pertama yang kepikiran', 'Gantian jawab dulu: kunci, oper HP', 'Sama persis = poin penuh. Beda tapi nyambung = kalian yang putusin', 'Tiap kata ada tantangan kecil']
    }),
    'masak-bareng': Object.assign(LT('#fff1e0', '#ffcf9a', '#5a2a00', '#8f5a28', '#e8502a'), {
      label: 'Game berdua', title: 'Masak Bareng!', tag: 'Kalian punya restoran kecil: satu masak, satu siapin bahan. Layani customer secepat mungkin! 👨‍🍳',
      chips: ['2 pemain', 'Kerja tim', 'Makin mepet'], play: 'Play',
      logo: S('<path d="M28 44c-12-2-14-20-2-22 2-10 18-12 22-4 4-8 20-6 22 4 12 2 10 20-2 22v10H28z" fill="#fff" stroke="#5a2a00" stroke-width="3.5" stroke-linejoin="round"/><rect x="28" y="50" width="40" height="8" rx="2" fill="#e8502a" opacity=".2"/><ellipse cx="48" cy="78" rx="26" ry="8" fill="#5a2a00"/><path d="M74 76h16" stroke="#5a2a00" stroke-width="5" stroke-linecap="round"/><path d="M38 70c0-6 6-6 6-12M52 70c0-6 6-6 6-12" fill="none" stroke="#e8502a" stroke-width="3" stroke-linecap="round" opacity=".7"/>'),
      how: ['Satu masak, satu siapin bahan, HP di tengah', 'Order selesai kalau bahannya pas', 'Salah tap atau timer habis, customer marah 😡', 'Makin lama order makin mepet dan bahan pengecoh makin banyak']
    }),
    'bangun-rumah': Object.assign({ bg: ['#cfe9ff', '#fff1c9'], ink: '#3a2a10', soft: '#6b5a30', acc: '#c0452a', onacc: '#fff', card: 'rgba(255,255,255,.65)' }, {
      label: 'Game berdua', title: 'Bangun Rumah Impian', tag: 'Budget bareng, belanja gantian. Masing-masing punya selera sendiri, bisa nyatu nggak? 🏡',
      chips: ['2 pemain', 'Budget bareng', 'Belanja gantian'], play: 'Play',
      logo: S('<path d="M10 46L48 14l38 32" fill="#c0452a" stroke="#c0452a" stroke-width="4" stroke-linejoin="round"/><rect x="18" y="46" width="60" height="38" rx="3" fill="#fff" stroke="#3a2a10" stroke-width="3.5"/><rect x="40" y="60" width="16" height="24" rx="2" fill="#c0452a"/><rect x="24" y="54" width="12" height="12" rx="2" fill="#9fd0ff" stroke="#3a2a10" stroke-width="2"/><rect x="60" y="54" width="12" height="12" rx="2" fill="#9fd0ff" stroke="#3a2a10" stroke-width="2"/>' + heart(48, 32, .8, '#fff')),
      how: ['Masing-masing dapat budget dan selera sendiri', 'Gantian beli 1 item per giliran', 'Pasangan menilai pilihan kamu', 'Tiap beberapa giliran ada kejutan']
    }),
    'aquarium': Object.assign(DK('#00323f', '#0d9aa8', '#ffd84a', '#b9e8ee'), {
      label: 'Game berdua', title: 'Aquarium Couple', tag: 'Bangun aquarium bareng dari nol. Spin gacha, kasih nama penghuninya, lihat siapa kolektor paling hoki 🐠',
      chips: ['2 pemain', 'Gacha', 'Koleksi'], play: 'Play',
      logo: S('<path d="M10 52c14-24 36-24 52 0-16 24-38 24-52 0z" fill="#ffd84a"/><path d="M62 52l22-16v32z" fill="#ff9f43"/><circle cx="26" cy="46" r="3.4" fill="#00323f"/><path d="M34 40c4 8 4 16 0 24" fill="none" stroke="#ff9f43" stroke-width="3" stroke-linecap="round"/><circle cx="72" cy="20" r="5" fill="none" stroke="#b9e8ee" stroke-width="2.5"/><circle cx="82" cy="10" r="3" fill="none" stroke="#b9e8ee" stroke-width="2.5"/><circle cx="62" cy="12" r="2.5" fill="none" stroke="#b9e8ee" stroke-width="2.5"/><path d="M12 88c8-8 10-18 6-26M26 88c4-6 4-12 0-16" fill="none" stroke="#7ee3a0" stroke-width="4" stroke-linecap="round"/>'),
      how: ['Gantian spin gacha, tiap penghuni punya personality unik', 'Kasih nama penghuninya sendiri', 'Dapat ✨ Legendary = pasangan wajib kasih hadiah manis', 'Lihat siapa kolektor paling hoki']
    }),
    'gartic-berdua': Object.assign(DK('#1d2b23', '#35523f', '#ffe066', '#c9dccd'), {
      label: 'Online, beda HP', title: 'Gartic Berdua', tag: 'Gambar kata rahasia, pasangan tebak! Gantian gambar dan nebak, lalu simpan galerinya buat kenang-kenangan 🖌️',
      chips: ['2 pemain', 'Beda HP', 'Galeri gambar'], play: 'Play',
      logo: S('<rect x="8" y="14" width="64" height="52" rx="8" fill="#fff"/><path d="M18 52c6-20 12-6 18-16s10 14 16 2 8-10 12-6" fill="none" stroke="#e0453a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="30" r="5" fill="#ffe066"/><path d="M58 80l-2-12 28-28 10 10-28 28z" fill="#ffe066"/><path d="M56 68l10 10-12 4z" fill="#fff"/><path d="M84 40l10 10" stroke="#e0453a" stroke-width="5" stroke-linecap="round"/>'),
      how: ['Pelukis dapat kata rahasia (boleh ganti 1x), gambar sebelum waktu habis', 'Penebak menebak dari gambar', 'Boleh minta petunjuk', 'Simpan galerinya buat kenang-kenangan']
    }),
    'terbang-bareng': Object.assign({ bg: ['#bfe6ff', '#fff0c8'], ink: '#14436a', soft: '#3f7099', acc: '#ff7a45', onacc: '#fff', card: 'rgba(255,255,255,.65)' }, {
      label: 'Game berdua', title: 'Terbang Bareng', tag: 'Dua burung kecil terbang barengan lewatin tiang-tiang. Razan tap layar kiri, Dara tap layar kanan 🌤️',
      chips: ['Satu HP', 'Kiri dan kanan', 'Adu bertahan'], play: 'Play',
      logo: S('<ellipse cx="30" cy="44" rx="16" ry="12" fill="#4aa8ff"/><path d="M16 40q-8-8-2-14 4 6 12 8" fill="#2f7fd0"/><circle cx="38" cy="40" r="2.4" fill="#fff"/><path d="M44 44l8 2-8 3z" fill="#ff7a45"/><ellipse cx="66" cy="62" rx="16" ry="12" fill="#ff8ab0"/><path d="M52 58q-8-8-2-14 4 6 12 8" fill="#e0457b"/><circle cx="74" cy="58" r="2.4" fill="#fff"/><path d="M80 62l8 2-8 3z" fill="#ff7a45"/><rect x="82" y="8" width="10" height="26" rx="3" fill="#2f9e44"/><rect x="82" y="72" width="10" height="20" rx="3" fill="#2f9e44"/><rect x="4" y="76" width="10" height="16" rx="3" fill="#2f9e44"/>'),
      how: ['Pegang satu HP berdua', 'Razan tap layar kiri, Dara tap layar kanan', 'Lewatin tiang-tiang tanpa nabrak', 'Yang paling lama bertahan menang']
    }),
    'jejak-cahaya': Object.assign(DK('#07040f', '#1a0a3a', '#ff3df0', '#d4c3ee'), {
      label: 'Game berdua', title: 'Jejak Cahaya', tag: 'Dua motor cahaya ninggalin jejak di belakangnya. Belok-belok, kurung lawan, yang nabrak jejak duluan kalah! ⚡',
      chips: ['Satu HP', 'Belok kiri-kanan', 'Makin ngebut'], play: 'Play',
      logo: S('<path d="M10 80V30h40" fill="none" stroke="#00e5ff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M86 16v50H46" fill="none" stroke="#ff3df0" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="52" cy="30" r="7" fill="#fff" stroke="#00e5ff" stroke-width="3.5"/><circle cx="40" cy="66" r="7" fill="#fff" stroke="#ff3df0" stroke-width="3.5"/><path d="M10 80V30h40" fill="none" stroke="#fff" stroke-width="1.5" opacity=".6"/>'),
      how: ['Razan (biru) pakai 2 tombol kiri, Dara (pink) 2 tombol kanan', 'Tombol ↶ belok kiri, ↷ belok kanan, motor jalan terus', 'Jangan nabrak dinding, jejak sendiri, atau jejak lawan', 'Yang selamat paling lama menang ronde']
    }),
    'ikutin-pola': Object.assign(LT('#ffffff', '#e8e8f4', '#222244', '#666688', '#4a5cff'), {
      label: 'Game berdua', title: 'Ikutin Pola', tag: 'Lihat dan dengerin urutan warnanya, lalu ulangin persis sama. Tiap ronde nambah satu. Sampai mana ingatan kamu? 🧠',
      chips: ['2 pemain', 'Ingatan', 'Makin panjang'], play: 'Play',
      logo: S('<path d="M48 48V10a38 38 0 0 1 38 38z" fill="#2f9e44"/><path d="M48 48h38a38 38 0 0 1-38 38z" fill="#e0453a"/><path d="M48 48v38A38 38 0 0 1 10 48z" fill="#f2b632"/><path d="M48 48H10A38 38 0 0 1 48 10z" fill="#3a7de0"/><circle cx="48" cy="48" r="9" fill="#222244"/><path d="M48 48V8M48 48h40M48 48v40M48 48H8" stroke="#fff" stroke-width="3.5"/><path d="M62 30l6-6" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="0"/>'),
      how: ['Lihat dan dengerin urutan warnanya', 'Ulangin persis sama', 'Tiap ronde nambah satu langkah']
    }),
    'dua-satu': Object.assign(DK('#14110a', '#3a3012', '#ffd23f', '#e6dcb8'), {
      label: 'Game berdua', title: 'Dua Satu', tag: 'Ambil kartu sampai jumlahnya sedekat mungkin ke 21, tapi jangan lewat! Satu kartumu disembunyiin dari pasangan 🤫',
      chips: ['2 pemain', 'Kartu 21', 'Satu kartu rahasia'], play: 'Play',
      logo: S('<rect x="10" y="20" width="40" height="58" rx="7" fill="#fff" transform="rotate(-10 30 49)"/>' + T(30, 60, 'K', 26, '#e0453a').replace('<text', '<text transform="rotate(-10 30 49)"') + '<rect x="46" y="18" width="40" height="58" rx="7" fill="#ffd23f" transform="rotate(8 66 47)"/>' + T(66, 58, 'A', 26, '#14110a').replace('<text', '<text transform="rotate(8 66 47)"') + '<circle cx="74" cy="80" r="14" fill="#14110a" stroke="#ffd23f" stroke-width="3"/>' + T(74, 86, '21', 16, '#ffd23f')),
      how: ['Kartu 2 sampai 10 sesuai angka, J/Q/K = 10, A = 1 atau 11', 'Masing-masing dapat 2 kartu, kartu kedua ketutup buat lawan', 'Giliranmu: Ambil kartu lagi atau Cukup', 'Lewat 21 = kalah ronde, paling dekat ke 21 menang']
    })
  });
})();
