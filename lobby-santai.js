/* Lobby batch 4: game santai & tantangan romantis (data untuk lobby.js) */
(function () {
  const S = x => '<svg viewBox="0 0 96 96" width="92" height="92" role="img" aria-hidden="true">' + x + '</svg>';
  const DK = (a, b, acc, soft, onacc) => ({ bg: [a, b], ink: '#fff', soft: soft || 'rgba(255,255,255,.78)', acc, onacc: onacc || '#1a1a1a', card: 'rgba(255,255,255,.12)' });
  const LT = (a, b, ink, soft, acc) => ({ bg: [a, b], ink, soft, acc, onacc: '#fff', card: 'rgba(255,255,255,.6)' });
  const T = (x, y, t, f, c) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="Poppins,Arial,sans-serif" font-weight="700" font-size="' + f + '" fill="' + c + '">' + t + '</text>';
  const heart = (x, y, s, c) => '<path d="M0 8C-8 2-11-2-11-6c0-3 2-5 5-5 2 0 4 1 6 3 2-2 4-3 6-3 3 0 5 2 5 5 0 4-3 8-11 14z" transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="' + c + '"/>';
  window.LBX = Object.assign(window.LBX || {}, {
    'truth-or-dare': Object.assign(DK('#240a0a', '#6b1414', '#ff8a5c', '#f0c4b8'), {
      label: 'Game berdua', title: 'Truth or Dare', tag: 'Jawab jujur atau terima tantangan. Ada tiga kategori, pilih level keberanian kalian! Skip boleh, tapi -1 poin 😄',
      chips: ['2 pemain', '3 kategori', 'Ada tantangan'], play: 'Play',
      logo: S('<rect x="8" y="16" width="38" height="56" rx="8" fill="#fff" transform="rotate(-9 27 44)"/>' + T(27, 56, 'T', 32, '#6b1414').replace('<text', '<text transform="rotate(-9 27 44)"') + '<rect x="50" y="24" width="38" height="56" rx="8" fill="#ff8a5c" transform="rotate(8 69 52)"/>' + T(69, 64, 'D', 32, '#fff').replace('<text', '<text transform="rotate(8 69 52)"')),
      how: ['Pilih kategori dan level keberanian', 'Jawab jujur (Truth) atau lakuin tantangan (Dare)', 'Skip boleh, tapi -1 poin']
    }),
    'aku-belum-pernah': Object.assign(DK('#2a0f2a', '#5e1b5e', '#ff6fb5', '#e8c3e4'), {
      label: 'Game berdua', title: 'Aku Belum Pernah', tag: 'Statement muncul, kalau kamu pernah, pencet tombolmu! Makin banyak skor makin banyak "dosa" 😈',
      chips: ['2 pemain', 'Timer 10 detik', 'Ada tantangan'], play: 'Play',
      logo: S('<path d="M14 14h56a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8H42l-14 12V52h-14a8 8 0 0 1-8-8V22a8 8 0 0 1 8-8z" fill="#ff6fb5"/>' + T(46, 42, '...', 26, '#2a0f2a') + '<circle cx="60" cy="74" r="16" fill="#fff"/><circle cx="60" cy="74" r="9" fill="#ff6fb5"/><circle cx="60" cy="74" r="22" fill="none" stroke="#ff6fb5" stroke-width="3" opacity=".6"/><path d="M26 66l6-10M18 74l-6-4" stroke="#ffd1e8" stroke-width="3" stroke-linecap="round"/>'),
      how: ['Statement muncul dengan timer 10 detik', 'Kalau kamu pernah, pencet tombolmu', 'Dua-duanya udah pencet, lanjut otomatis', 'Tiap statement ada tantangan, wajib dijalanin! 😏']
    }),
    'lanjut-cerita': Object.assign(LT('#fbf0d9', '#e9cf9a', '#4a3010', '#7a5a28', '#b0651c'), {
      label: 'Game berdua', title: 'Lanjut Cerita', tag: 'Bikin cerita bareng. Satu kalimat gantian, tiap giliran ada twist yang wajib dimasukin! 😂',
      chips: ['2 pemain', 'Ada twist', 'Genre acak'], play: 'Play',
      logo: S('<path d="M48 24c-10-8-26-8-38-4v54c12-4 28-4 38 4 10-8 26-8 38-4V20c-12-4-28-4-38 4z" fill="#fff" stroke="#4a3010" stroke-width="3.5" stroke-linejoin="round"/><path d="M48 24v54" stroke="#4a3010" stroke-width="3"/><path d="M18 36c8-2 16-2 24 2M18 48c8-2 16-2 24 2M54 38c8-4 16-4 24-2M54 50c8-4 16-4 24-2" fill="none" stroke="#b0651c" stroke-width="3" stroke-linecap="round" opacity=".7"/><path d="M60 78l22-30 6 4-22 30-9 3z" fill="#b0651c"/>'),
      how: ['Kalimat pembuka muncul acak sesuai genre', 'Gantian nulis satu kalimat', 'Tiap giliran ada twist yang wajib dimasukin', 'Pasangan yang nilai twist-nya kepake atau nggak']
    }),
    'charades': Object.assign(LT('#ffe9dc', '#ffb890', '#5a1f0a', '#8f4a2c', '#e0451f'), {
      label: 'Game berdua', title: 'Charades Cepat', tag: 'Tempel HP di jidat, pasangan kasih clue tanpa nyebut katanya. Tebak sebanyak mungkin, lalu gantian! 🧠',
      chips: ['2 pemain', 'Tempel di jidat', 'Streak'], play: 'Play',
      logo: S('<circle cx="48" cy="58" r="26" fill="#ffd9b8"/><path d="M28 56c0-14 9-22 20-22s20 8 20 22" fill="#5a1f0a"/><rect x="30" y="8" width="36" height="24" rx="5" fill="#fff" stroke="#e0451f" stroke-width="3.5" transform="rotate(-6 48 20)"/>' + T(48, 26, 'KATA', 13, '#e0451f').replace('<text', '<text transform="rotate(-6 48 20)"') + '<circle cx="40" cy="60" r="2.6" fill="#5a1f0a"/><circle cx="56" cy="60" r="2.6" fill="#5a1f0a"/><path d="M40 70q8 6 16 0" fill="none" stroke="#5a1f0a" stroke-width="3" stroke-linecap="round"/>'),
      how: ['Yang nebak tempel HP di jidat, layar ngadep ke pasangan', 'Pasangan kasih clue, dilarang nyebut kata atau ejaannya', 'Bener = ✓ (atau nunduk), nyerah = ✗ (atau dongak)', 'Bener beruntun = 🔥 streak, paling banyak bener menang']
    }),
    'hp-telungkup': Object.assign(DK('#101820', '#22303f', '#9fe1c0', '#b9c9d6'), {
      label: 'Pas lagi bareng', title: 'HP Telungkup', tag: 'Taruh HP telungkup di meja, terus ngobrol beneran. Yang ngangkat HP duluan kalah 📵',
      chips: ['2 HP', 'Ngobrol beneran', 'Adu sabar'], play: 'Play',
      logo: S('<rect x="26" y="14" width="44" height="64" rx="9" fill="#2f4254" stroke="#9fe1c0" stroke-width="3.5"/><circle cx="38" cy="26" r="5" fill="#1b2631" stroke="#9fe1c0" stroke-width="2"/><path d="M48 52l-8-8h6V36h4v8h6z" fill="#9fe1c0" transform="translate(0 4)"/><path d="M8 84h80" stroke="#9fe1c0" stroke-width="4" stroke-linecap="round"/><path d="M80 22c4 2 6 6 5 10M86 18c6 3 9 9 8 15" fill="none" stroke="#b9c9d6" stroke-width="3" stroke-linecap="round" opacity=".7"/>'),
      how: ['Buka halaman ini di 2 HP, satu tap Berdua, satunya tap Gabung', 'Dua-duanya telungkupin HP di meja, waktu jalan', 'HP yang diangkat atau keluar dari app duluan = kalah', 'Layar dibikin tetap nyala selama main']
    }),
    'tarik-pilihan': Object.assign(LT('#e0f7fa', '#a8e6ee', '#0b4a52', '#2f7e88', '#00a0b0'), {
      label: 'Game berdua', title: 'Tarik Pilihan', tag: 'Jawab diam-diam, reveal barengan, debat, lalu voting jawaban siapa yang paling bagus! 😄',
      chips: ['2 pemain', 'Reveal bareng', 'Voting'], play: 'Play',
      logo: S('<rect x="6" y="18" width="38" height="52" rx="8" fill="#fff" stroke="#00a0b0" stroke-width="3.5"/>' + T(25, 52, 'A', 28, '#00a0b0') + '<rect x="52" y="26" width="38" height="52" rx="8" fill="#00a0b0"/>' + T(71, 60, 'B', 28, '#fff') + '<circle cx="48" cy="84" r="9" fill="#fff" stroke="#0b4a52" stroke-width="3"/><path d="M43 84l4 4 7-8" fill="none" stroke="#0b4a52" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'),
      how: ['Gantian jawab dulu, diam-diam, kunci, oper HP', 'Reveal barengan, lalu 30 detik debat', 'Voting bareng, jawaban terbaik dapat poin', 'Jawaban sama atau mirip? Ada pilihan buat nanganinnya']
    }),
    'bikin-ketawa': Object.assign(LT('#fff4a8', '#ffd24d', '#4a3300', '#7a5a10', '#d4332a'), {
      label: 'Game berdua', title: 'Bikin Ketawa', tag: 'Satu harus serius, lawannya bebas lakuin instruksi absurd buat bikin dia ketawa! Taruh HP di tengah 😈',
      chips: ['2 pemain', 'Hadap-hadapan', 'Gantian peran'], play: 'Play',
      logo: S('<circle cx="30" cy="42" r="22" fill="#fff" stroke="#4a3300" stroke-width="3.5"/><circle cx="22" cy="36" r="2.8" fill="#4a3300"/><circle cx="38" cy="36" r="2.8" fill="#4a3300"/><path d="M20 52h20" stroke="#4a3300" stroke-width="3.5" stroke-linecap="round"/><circle cx="68" cy="56" r="22" fill="#fff" stroke="#4a3300" stroke-width="3.5"/><path d="M58 48q4-4 8 0M72 48q4-4 8 0" fill="none" stroke="#4a3300" stroke-width="3.5" stroke-linecap="round"/><path d="M56 60q12 18 24 0z" fill="#d4332a" stroke="#4a3300" stroke-width="3" stroke-linejoin="round"/><path d="M52 46c-3 4-3 8 0 10M84 46c3 4 3 8 0 10" fill="none" stroke="#4aa8ff" stroke-width="3" stroke-linecap="round"/>'),
      how: ['Satu orang harus serius, satunya jadi komedian', 'Komedian lakuin instruksi absurd buat bikin lawan ketawa', 'Serius ketawa = komedian menang, bertahan = serius menang', 'Gantian peran tiap ronde']
    }),
    'panas-dingin': Object.assign({ bg: ['#ffd2b8', '#c8e6ff'], ink: '#2a2a4a', soft: '#5c5c85', acc: '#e0453a', onacc: '#fff', card: 'rgba(255,255,255,.6)' }, {
      label: 'Game berdua', title: 'Panas Dingin', tag: 'Satu orang sembunyiin titik di layar, yang lain cari. Dikasih petunjuk panas atau dingin tiap tap! 🧊🔥',
      chips: ['2 pemain', 'Cari titik', 'Maks 10 poin'], play: 'Play',
      logo: S('<path d="M48 10a38 38 0 0 0 0 76z" fill="#ff8a4a"/><path d="M48 10a38 38 0 0 1 0 76z" fill="#7fc4ff"/><path d="M30 70c-6-10 2-16 0-26 8 4 14 12 10 22 4-2 6-6 6-10 6 6 6 16-4 22-6 2-10-2-12-8z" fill="#fff" opacity=".9"/><path d="M68 28v40M54 36l28 24M82 36L54 60" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="68" cy="48" r="4" fill="#fff"/>'),
      how: ['Yang sembunyiin: tap titik di layar, kunci, kasih HP ke lawan', 'Yang cari: tap layar, muncul petunjuk 🔥 panas atau 🧊 dingin', 'Makin sedikit percobaan, makin banyak poin (maks 10)']
    })
  });
})();
