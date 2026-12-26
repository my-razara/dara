/* Lobby batch 1: game kata & tebak-tebakan (data untuk lobby.js) */
(function () {
  const S = x => '<svg viewBox="0 0 96 96" width="92" height="92" role="img" aria-hidden="true">' + x + '</svg>';
  const DK = (a, b, acc, soft) => ({ bg: [a, b], ink: '#fff', soft: soft || 'rgba(255,255,255,.78)', acc, onacc: '#1a1a1a', card: 'rgba(255,255,255,.12)' });
  const LT = (a, b, ink, soft, acc) => ({ bg: [a, b], ink, soft, acc, onacc: '#fff', card: 'rgba(255,255,255,.6)' });
  const T = (x, y, t, f, c) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="Poppins,Arial,sans-serif" font-weight="700" font-size="' + f + '" fill="' + c + '">' + t + '</text>';
  window.LBX = Object.assign(window.LBX || {}, {
    'tebak-senandung': Object.assign(DK('#3a1020', '#7a1f3d', '#ff9ad0', '#f6c6d8'), {
      label: 'Game berdua', title: 'Tebak Senandung', tag: 'Senandungin satu lagu tanpa lirik, pasangan nebak judulnya. Makin cepat ketebak, makin gede poinnya!',
      chips: ['2 pemain', 'Hum aja', 'Adu cepat'], play: 'Play',
      logo: S('<circle cx="34" cy="68" r="12" fill="#ff9ad0"/><path d="M45 68V22l26 8v10l-16-5v33" fill="none" stroke="#ff9ad0" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><path d="M76 46c5 4 5 12 0 16M84 40c9 8 9 22 0 30" fill="none" stroke="#ffd1e6" stroke-width="4" stroke-linecap="round"/>'),
      how: ['Satu orang nyenandungin lagu (hum, tanpa lirik)', 'Pasangan nebak judulnya', 'Makin cepat ketebak, makin gede poinnya', 'Gantian peran tiap ronde']
    }),
    'scramble-kata': Object.assign(LT('#fff1e0', '#ffd9b0', '#5a2d0c', '#8a5428', '#e8742c'), {
      label: 'Game berdua', title: 'Scramble Kata', tag: 'Huruf diacak, susun ulang jadi kata yang bener secepat mungkin. Semua kata tentang Razan dan Dara 🤍',
      chips: ['2 pemain', 'Adu cepat', 'Kata tentang kita'], play: 'Play',
      logo: S('<g transform="rotate(-14 24 52)"><rect x="8" y="34" width="30" height="36" rx="6" fill="#e8742c"/>' + T(23, 61, 'R', 24, '#fff') + '</g><g transform="rotate(9 52 46)"><rect x="37" y="26" width="30" height="36" rx="6" fill="#f2a65a"/>' + T(52, 53, 'A', 24, '#fff') + '</g><g transform="rotate(-6 76 60)"><rect x="61" y="42" width="30" height="36" rx="6" fill="#c9561a"/>' + T(76, 69, 'Z', 24, '#fff') + '</g><path d="M20 84c14 8 40 8 56-2" fill="none" stroke="#5a2d0c" stroke-width="3.5" stroke-linecap="round"/><path d="M72 76l6 6-8 3" fill="none" stroke="#5a2d0c" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'),
      how: ['Huruf muncul teracak', 'Susun jadi kata yang bener secepat mungkin', 'Semua kata tentang kalian berdua', 'Yang paling cepat dapat poin lebih']
    }),
    'sambung-kata': Object.assign(DK('#10243f', '#1f4a82', '#7fd0ff', '#b9dcf5'), {
      label: 'Game berdua', title: 'Sambung Kata', tag: 'Sambung dari huruf terakhir kata sebelumnya. Buntu atau kehabisan waktu = kalah ronde dan kena hukuman 😈',
      chips: ['2 pemain', 'Ada timer', 'Ada hukuman'], play: 'Play',
      logo: S('<rect x="6" y="32" width="34" height="32" rx="7" fill="#7fd0ff"/>' + T(23, 57, 'K', 24, '#10243f') + '<rect x="56" y="32" width="34" height="32" rx="7" fill="#fff"/>' + T(73, 57, 'A', 24, '#10243f') + '<path d="M40 48h16" stroke="#7fd0ff" stroke-width="5" stroke-linecap="round"/><path d="M50 41l8 7-8 7" fill="none" stroke="#7fd0ff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="48" cy="80" r="9" fill="none" stroke="#b9dcf5" stroke-width="3.5"/><path d="M48 75v5l3 2" fill="none" stroke="#b9dcf5" stroke-width="3" stroke-linecap="round"/>'),
      how: ['Sambung kata dari huruf terakhir kata sebelumnya', 'Kata yang udah dipakai nggak boleh', 'Tiap 3 kata, timer makin pendek (minimal 5 detik)', 'Buntu atau kehabisan waktu = kalah dan kena hukuman']
    }),
    'word-search': Object.assign(LT('#e3f6f1', '#b7e6da', '#0f4a40', '#2f7a6b', '#14907a'), {
      label: 'Game berdua', title: 'Word Search', tag: 'Cari kata-kata tersembunyi di grid: tentang kita, tentang cinta, tentang hidup. Ada 3 mode dan banyak kategori.',
      chips: ['3 mode', 'Banyak kategori', 'Santai'], play: 'Play',
      logo: S('<rect x="8" y="8" width="72" height="72" rx="10" fill="#fff"/><g font-family="Poppins,Arial,sans-serif" font-weight="700" font-size="14" fill="#2f7a6b" text-anchor="middle"><text x="22" y="30">C</text><text x="40" y="30">I</text><text x="58" y="30">N</text><text x="22" y="48">A</text><text x="40" y="48">T</text><text x="58" y="48">T</text><text x="22" y="66">K</text><text x="40" y="66">A</text><text x="58" y="66">A</text></g><rect x="14" y="36" width="60" height="16" rx="8" fill="#14907a" opacity=".28"/><circle cx="66" cy="66" r="13" fill="none" stroke="#0f4a40" stroke-width="5"/><path d="M76 76l12 12" stroke="#0f4a40" stroke-width="6" stroke-linecap="round"/>'),
      how: ['Cari kata yang tersembunyi di grid huruf', 'Kata bisa mendatar, menurun, atau miring', 'Tap atau geser buat milih hurufnya', 'Pilih mode dan kategori sesuka kalian']
    }),
    'tebak-warna': Object.assign(DK('#1a1a24', '#2d2d44', '#ffcf4a', '#c9c9dd'), {
      label: 'Game berdua', title: 'Tebak Warna', tag: 'Lihat warna teksnya, bukan artinya! Tap jawaban di sisimu secepat mungkin. Otak kalian bakal ketipu sendiri 😄',
      chips: ['2 pemain', 'Adu refleks', 'Ada ronde kebalik'], play: 'Play',
      logo: S('<rect x="8" y="22" width="80" height="34" rx="10" fill="#fff"/>' + T(48, 47, 'BIRU', 24, '#e0453a') + '<circle cx="22" cy="74" r="9" fill="#e0453a"/><circle cx="44" cy="74" r="9" fill="#3a7de0"/><circle cx="66" cy="74" r="9" fill="#ffcf4a"/><circle cx="86" cy="74" r="0" fill="none"/>'),
      how: ['Lihat WARNA teksnya, bukan tulisan artinya', 'Tap jawaban di sisimu, yang bener duluan dapat poin', 'Salah = poin berkurang', 'Awas ronde KEBALIK, makin lama makin tricky']
    }),
    'tebak-kenangan': Object.assign(DK('#3b2a22', '#6b4a38', '#f2c48a', '#ddc3ad'), {
      label: 'Game berdua', title: 'Tebak Kenangan', tag: 'Muncul satu foto dari Memories kita, tebak itu kapan. Kelihatannya gampang… 😏',
      chips: ['2 pemain', 'Foto kita', '2 tingkat'], play: 'Play',
      logo: S('<rect x="10" y="14" width="64" height="52" rx="6" fill="#f2c48a" transform="rotate(-6 42 40)"/><rect x="16" y="20" width="52" height="34" rx="3" fill="#6b4a38" transform="rotate(-6 42 40)"/><circle cx="34" cy="34" r="6" fill="#f2c48a" transform="rotate(-6 42 40)"/><path d="M20 52l14-12 10 8 10-10 12 14z" fill="#8a6350" transform="rotate(-6 42 40)"/><circle cx="68" cy="68" r="19" fill="#fff"/>' + T(68, 77, '?', 26, '#6b4a38')),
      how: ['Muncul satu foto dari Memories kalian', 'Tebak foto itu diambil kapan', 'Pilih tingkat mudah atau susah', 'Makin deket tebakannya, makin besar poinnya']
    }),
    'puzzle-foto': Object.assign(LT('#e3f0ff', '#b9d8fb', '#14365e', '#3f6a9c', '#2f7bd6'), {
      label: 'Game berdua', title: 'Puzzle Foto Kita', tag: 'Fotonya diacak jadi kotak-kotak, geser balik sampai utuh lagi 📸',
      chips: ['2 pemain', 'Foto kita', 'Geser kotak'], play: 'Play',
      logo: S('<rect x="8" y="8" width="26" height="26" rx="5" fill="#2f7bd6"/><rect x="36" y="8" width="26" height="26" rx="5" fill="#7fb4f0"/><rect x="64" y="8" width="24" height="26" rx="5" fill="#2f7bd6"/><rect x="8" y="36" width="26" height="26" rx="5" fill="#7fb4f0"/><rect x="36" y="36" width="26" height="26" rx="5" fill="#fff" stroke="#2f7bd6" stroke-width="2.5" stroke-dasharray="4 3"/><rect x="64" y="36" width="24" height="26" rx="5" fill="#7fb4f0"/><rect x="8" y="64" width="26" height="24" rx="5" fill="#2f7bd6"/><rect x="36" y="64" width="26" height="24" rx="5" fill="#7fb4f0"/><rect x="64" y="64" width="24" height="24" rx="5" fill="#2f7bd6"/><circle cx="21" cy="21" r="5" fill="#ffd76a"/><path d="M40 52h18" stroke="#14365e" stroke-width="4" stroke-linecap="round"/>'),
      how: ['Foto dari kenangan kalian diacak jadi kotak-kotak', 'Geser kotak ke tempat kosong', 'Susun sampai fotonya utuh lagi', 'Makin sedikit langkah, makin keren']
    }),
    'sudoku-mini': Object.assign(LT('#f1eef9', '#d9d2ef', '#2f2658', '#6a5fa0', '#5b46c4'), {
      label: 'Game berdua', title: 'Sudoku Mini', tag: 'Sudoku versi kecil 6×6: santai tapi bikin mikir. Isi angka 1 sampai 6 tanpa ada yang dobel.',
      chips: ['2 pemain', '6×6', 'Adu cepat'], play: 'Play',
      logo: S('<rect x="8" y="12" width="80" height="72" rx="8" fill="#fff"/><path d="M8 36h80M8 60h80M35 12v72M62 12v72" stroke="#5b46c4" stroke-width="3"/><g font-family="Poppins,Arial,sans-serif" font-weight="700" font-size="16" fill="#2f2658" text-anchor="middle"><text x="21" y="31">3</text><text x="48" y="31" fill="#5b46c4">6</text><text x="75" y="55">1</text><text x="21" y="79" fill="#5b46c4">5</text><text x="48" y="55">2</text><text x="75" y="79">4</text></g>'),
      how: ['Isi kotak kosong dengan angka 1 sampai 6', 'Tiap baris, kolom, dan blok nggak boleh ada angka dobel', 'Yang paling cepat beres menang']
    }),
    'who-knows-me': Object.assign(LT('#fff0f4', '#ffc9d6', '#6b1f3a', '#a04466', '#d6406a'), {
      label: 'Kuis berdua', title: 'Who Knows Me Better?', tag: 'Bikin pertanyaan tentang dirimu, pasangan harus nebak jawabannya. Seberapa kenal kalian? 🤍',
      chips: ['2 pemain', 'Beda HP', 'Ada hadiah'], play: 'Play',
      logo: S('<path d="M10 14h50a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8H34l-14 12V52h-10a8 8 0 0 1-8-8V22a8 8 0 0 1 8-8z" transform="translate(0 0)" fill="#d6406a"/>' + T(34, 43, '?', 28, '#fff') + '<path d="M40 56h40a8 8 0 0 1 8 8v14a8 8 0 0 1-8 8h-4v10L62 86H40a8 8 0 0 1-8-8V64a8 8 0 0 1 8-8z" fill="#fff"/><path d="M60 78c-6-4-8-7-8-10 0-2 2-4 4-4 2 0 3 1 4 2 1-1 2-2 4-2 2 0 4 2 4 4 0 3-2 6-8 10z" fill="#d6406a"/>'),
      how: ['Bikin pertanyaan tentang dirimu plus jawaban aslinya', 'Kunci, lalu oper HP ke pasangan', 'Pasangan nebak, yang bikin pertanyaan yang nilai', 'Bener dapat hadiah 🎁, salah dapat tugas kecil 📝']
    }),
    'aku-adalah': Object.assign(DK('#14141f', '#2a2540', '#e6c46a', '#cfc7e6'), {
      label: 'Game berdua', title: 'Aku Adalah...', tag: 'Satu orang dapat identitas rahasia, pasangannya nebak lewat pertanyaan YA atau TIDAK! 🤫',
      chips: ['2 pemain', 'Ya / Tidak', 'Rahasia'], play: 'Play',
      logo: S('<circle cx="48" cy="34" r="16" fill="#e6c46a"/><path d="M18 84c0-18 13-30 30-30s30 12 30 30z" fill="#e6c46a"/><rect x="30" y="28" width="36" height="9" rx="4.5" fill="#14141f"/><circle cx="68" cy="22" r="13" fill="#fff"/>' + T(68, 31, '?', 20, '#2a2540')),
      how: ['Satu orang dapat identitas rahasia', 'Pasangan nebak lewat pertanyaan YA atau TIDAK', 'Makin cepat ketebak, makin banyak poin', 'Tebakan mirip tapi beda tulisan? Pemegang identitas yang mutusin']
    })
  });
})();
