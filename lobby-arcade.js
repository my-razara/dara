/* Lobby batch 5: game tangkap & arcade (data untuk lobby.js) */
(function () {
  const S = x => '<svg viewBox="0 0 96 96" width="92" height="92" role="img" aria-hidden="true">' + x + '</svg>';
  const DK = (a, b, acc, soft, onacc) => ({ bg: [a, b], ink: '#fff', soft: soft || 'rgba(255,255,255,.78)', acc, onacc: onacc || '#1a1a1a', card: 'rgba(255,255,255,.12)' });
  const LT = (a, b, ink, soft, acc) => ({ bg: [a, b], ink, soft, acc, onacc: '#fff', card: 'rgba(255,255,255,.6)' });
  const heart = (x, y, s, c) => '<path d="M0 8C-8 2-11-2-11-6c0-3 2-5 5-5 2 0 4 1 6 3 2-2 4-3 6-3 3 0 5 2 5 5 0 4-3 8-11 14z" transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="' + c + '"/>';
  window.LBX = Object.assign(window.LBX || {}, {
    'heart-catch': Object.assign(DK('#4a0a1e', '#9a1a3f', '#ffd1dc', '#f3c2cf', '#4a0a1e'), {
      label: 'Dari Razan', title: 'Heart Catch', tag: 'Tangkap hati yang jatuh dari Razan. Tiap hati berisi pesan yang makin dalam seiring kamu makin banyak nangkap 🤍',
      chips: ['Solo', 'Pesan rahasia', 'Makin dalam'], play: 'Play',
      logo: S(heart(30, 22, 1.5, '#ff8fa8') + heart(66, 36, 1.1, '#ffd1dc') + heart(46, 12, .8, '#ff5a7a') + '<path d="M14 62h68l-8 24H22z" fill="#ffd1dc"/><path d="M14 62h68" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M30 62l4 24M48 62v24M66 62l-4 24" stroke="#9a1a3f" stroke-width="2" opacity=".5"/>'),
      how: ['Geser keranjang buat nangkap hati yang jatuh', 'Tiap hati berisi pesan dari Razan', 'Makin banyak nangkap, pesannya makin dalam']
    }),
    'balon-pompa': Object.assign({ bg: ['#d6f0ff', '#9ad7ff'], ink: '#0e3a5a', soft: '#2f6f99', acc: '#e0453a', onacc: '#fff', card: 'rgba(255,255,255,.6)' }, {
      label: 'Game berdua', title: 'Balon Pompa', tag: 'Pompa balon gantian. Yang bikin meledak kalah dan kena hukuman! Suit dulu buat nentuin yang mulai 😏',
      chips: ['2 pemain', 'Nekat-nekatan', 'Ada hukuman'], play: 'Play',
      logo: S('<ellipse cx="48" cy="38" rx="26" ry="30" fill="#e0453a"/><path d="M44 66l4 8 4-8z" fill="#e0453a"/><ellipse cx="38" cy="26" rx="6" ry="9" fill="#fff" opacity=".45" transform="rotate(20 38 26)"/><path d="M48 74c0 8-6 8-6 14" fill="none" stroke="#0e3a5a" stroke-width="3" stroke-linecap="round"/><path d="M64 74h24M76 66v8" stroke="#0e3a5a" stroke-width="5" stroke-linecap="round"/><rect x="68" y="80" width="20" height="6" rx="3" fill="#0e3a5a"/>'),
      how: ['Suit dulu buat nentuin siapa yang pompa pertama', 'Gantian pompa balonnya', 'Nggak ada yang tahu kapan balon meledak', 'Yang bikin meledak kalah dan kena hukuman']
    }),
    'time-bomb': Object.assign(DK('#1a1208', '#3a2a10', '#ffb020', '#e6d3ad'), {
      label: 'Game berdua', title: 'Time Bomb', tag: 'Jawab tantangan sebelum bom meledak, lalu lempar ke lawan. Makin lama makin tegang! 💥',
      chips: ['2 pemain', 'Timer tegang', 'Lempar bom'], play: 'Play',
      logo: S('<circle cx="44" cy="56" r="30" fill="#2b2b33"/><ellipse cx="34" cy="44" rx="7" ry="10" fill="#fff" opacity=".2" transform="rotate(30 34 44)"/><rect x="36" y="20" width="16" height="10" rx="3" fill="#6a6a78"/><path d="M52 22c8-4 12-10 14-16" fill="none" stroke="#e8c070" stroke-width="3.5" stroke-linecap="round"/><path d="M66 6l-2 8M66 6l8 3M66 6l-6 4" stroke="#ffb020" stroke-width="3.5" stroke-linecap="round"/><circle cx="44" cy="58" r="14" fill="#ffb020"/><path d="M44 50v9l6 3" fill="none" stroke="#1a1208" stroke-width="3.5" stroke-linecap="round"/>'),
      how: ['Yang pegang bom harus menyelesaikan tantangan', 'Berhasil, lempar bom ke lawan', 'Gagal atau waktu habis, bom meledak', 'Makin lama makin tegang']
    }),
    'bunuh-serangga': Object.assign(DK('#1a1030', '#3a2470', '#b6f05a', '#d6cdf0'), {
      label: 'Game arcade', title: 'Bunuh Serangga!', tag: 'Tap serangga sebanyak mungkin, hindari 💣 bom. Makin lama makin brutal 😈',
      chips: ['Tap cepat', 'Hindari bom', 'Makin brutal'], play: 'Play',
      logo: S('<ellipse cx="48" cy="54" rx="18" ry="24" fill="#b6f05a"/><path d="M48 30v48" stroke="#1a1030" stroke-width="2.5"/><circle cx="48" cy="26" r="9" fill="#7ac22a"/><path d="M42 20l-8-10M54 20l8-10M30 44l-14-6M30 58l-14 4M66 44l14-6M66 58l14 4M32 70l-10 12M64 70l10 12" stroke="#b6f05a" stroke-width="3.5" stroke-linecap="round"/><circle cx="48" cy="52" r="34" fill="none" stroke="#ff6b6b" stroke-width="3" stroke-dasharray="5 6" opacity=".8"/><circle cx="43" cy="24" r="2" fill="#1a1030"/><circle cx="53" cy="24" r="2" fill="#1a1030"/>'),
      how: ['Tap serangga sebanyak mungkin', 'Serangga langka dan ❤️ Love kasih bonus', 'Jangan tap 💣 bom', 'Makin lama makin cepat dan brutal']
    }),
    'frog-battle': Object.assign(DK('#0a3a3a', '#14808a', '#a4ff6a', '#bde8e8'), {
      label: 'Game berdua', title: 'Frog Battle', tag: 'Dua katak, satu kolam. Loncat antar daun teratai, tangkap serangga, injak kepala lawan! 🪰',
      chips: ['2 pemain', 'Power-up', 'Miringin HP'], play: 'Play',
      logo: S('<ellipse cx="48" cy="72" rx="38" ry="14" fill="#2fa84a"/><path d="M48 72l12-12" stroke="#14808a" stroke-width="3"/><ellipse cx="48" cy="52" rx="20" ry="16" fill="#a4ff6a"/><circle cx="36" cy="38" r="9" fill="#a4ff6a"/><circle cx="60" cy="38" r="9" fill="#a4ff6a"/><circle cx="36" cy="38" r="5" fill="#fff"/><circle cx="60" cy="38" r="5" fill="#fff"/><circle cx="37" cy="39" r="2.4" fill="#0a3a3a"/><circle cx="61" cy="39" r="2.4" fill="#0a3a3a"/><path d="M38 56q10 8 20 0" fill="none" stroke="#0a3a3a" stroke-width="3" stroke-linecap="round"/><circle cx="84" cy="22" r="3" fill="#fff"/><path d="M80 18l-6-4M88 18l6-4" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'),
      how: ['Miringin HP (landscape) buat main', 'Loncat antar daun teratai', 'Tangkap serangga buat poin, 5 beruntun = bonus', 'Injak kepala lawan, ambil power-up: Super Loncat, Ngebut, Freeze, Raksasa, Magnet']
    }),
    'coin-drop': Object.assign(DK('#3a2a00', '#a37a00', '#fff1a8', '#f5e3a8'), {
      label: 'Game berdua', title: 'Coin Drop Battle', tag: 'Jatuhin koin lewat hutan paku, incar slot poin tertinggi. Hoki atau skill? Dua-duanya! 🍀',
      chips: ['2 pemain', 'Hoki + skill', 'Slot poin'], play: 'Play',
      logo: S('<g fill="#fff1a8"><circle cx="48" cy="14" r="3.5"/><circle cx="36" cy="28" r="3.5"/><circle cx="60" cy="28" r="3.5"/><circle cx="24" cy="42" r="3.5"/><circle cx="48" cy="42" r="3.5"/><circle cx="72" cy="42" r="3.5"/><circle cx="36" cy="56" r="3.5"/><circle cx="60" cy="56" r="3.5"/></g><circle cx="54" cy="24" r="9" fill="#ffd23f" stroke="#a37a00" stroke-width="2.5"/><path d="M54 20v8M51 22h6" stroke="#a37a00" stroke-width="2" stroke-linecap="round"/><path d="M8 70h80M8 70v16M28 70v16M48 70v16M68 70v16M88 70v16" stroke="#fff1a8" stroke-width="3" stroke-linecap="round"/><path d="M8 86h80" stroke="#fff1a8" stroke-width="3" stroke-linecap="round"/>'),
      how: ['Tiap ronde masing-masing jatuhin koin', 'Koin memantul lewat hutan paku ke slot poin', 'Slot tengah, slot bonus, dan ronde terakhir punya aturan sendiri', 'Tiap ronde gantian yang jatuhin duluan']
    }),
    'sort-blocks': Object.assign({ bg: ['#e8fff0', '#d9e8ff'], ink: '#18344a', soft: '#4a6a85', acc: '#7a4be0', onacc: '#fff', card: 'rgba(255,255,255,.65)' }, {
      label: 'Game berdua', title: 'Sort the Blocks Race', tag: 'Susun blok warna biar tiap tabung isinya satu warna. Papannya sama buat berdua, siapa paling cepat? 🏁',
      chips: ['2 pemain', 'Papan sama', 'Adu cepat'], play: 'Play',
      logo: S('<g fill="none" stroke="#18344a" stroke-width="3.5" stroke-linejoin="round"><path d="M12 14v56a8 8 0 0 0 16 0V14"/><path d="M40 14v56a8 8 0 0 0 16 0V14"/><path d="M68 14v56a8 8 0 0 0 16 0V14"/></g><rect x="14.5" y="52" width="11" height="11" rx="2" fill="#e0453a"/><rect x="14.5" y="40" width="11" height="11" rx="2" fill="#e0453a"/><rect x="42.5" y="52" width="11" height="11" rx="2" fill="#3a7de0"/><rect x="42.5" y="40" width="11" height="11" rx="2" fill="#3a7de0"/><rect x="42.5" y="28" width="11" height="11" rx="2" fill="#3a7de0"/><rect x="70.5" y="52" width="11" height="11" rx="2" fill="#f2b632"/><rect x="70.5" y="40" width="11" height="11" rx="2" fill="#7a4be0"/><path d="M28 84h40" stroke="#7a4be0" stroke-width="4" stroke-linecap="round"/><path d="M62 78l8 6-8 6" fill="none" stroke="#7a4be0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'),
      how: ['Tap tabung, blok paling atas terangkat', 'Tap tabung tujuan buat mindahin', 'Tiap tabung harus berisi satu warna', 'Waktu tercepat menang ronde, nyerah atau waktu habis = DNF']
    }),
    'susun-menara': Object.assign({ bg: ['#4a2a6a', '#f08a5a'], ink: '#fff', soft: '#ffe3d0', acc: '#ffe08a', onacc: '#3a1a00', card: 'rgba(255,255,255,.16)' }, {
      label: 'Game berdua', title: 'Susun Menara', tag: 'Balok meluncur kiri-kanan, tap pas di atas menara! Yang nyeleneh kepotong. Seberapa tinggi menara cinta kalian? 🏰',
      chips: ['2 pemain', 'Timing', 'Makin tipis'], play: 'Play',
      logo: S('<rect x="22" y="76" width="52" height="12" rx="3" fill="#ffe08a"/><rect x="26" y="62" width="46" height="12" rx="3" fill="#ffb86a"/><rect x="28" y="48" width="40" height="12" rx="3" fill="#ff8a8a"/><rect x="32" y="34" width="32" height="12" rx="3" fill="#ffe08a"/><rect x="36" y="20" width="24" height="12" rx="3" fill="#fff"/><rect x="62" y="8" width="26" height="10" rx="3" fill="#ffffff" opacity=".6"/><path d="M60 13h-12M54 9l-6 4 6 4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/>'),
      how: ['Balok meluncur kiri-kanan', 'Tap pas di atas menara', 'Bagian yang nyeleneh kepotong, makin tinggi makin tipis', 'Kejar menara paling tinggi']
    }),
    'pecah-bata': Object.assign(DK('#101018', '#2a1a3a', '#00e5ff', '#c9c9dd'), {
      label: 'Solo atau gantian', title: 'Pecah Bata', tag: 'Geser papan, pantulin bola, pecahin semua bata! Bata 💗 kasih bonus: papan lebar, bola jadi dua 🎉',
      chips: ['3 nyawa', 'Naik level', 'Mode berdua'], play: 'Play',
      logo: S('<g><rect x="8" y="12" width="24" height="12" rx="3" fill="#ff5a8a"/><rect x="36" y="12" width="24" height="12" rx="3" fill="#ffb020"/><rect x="64" y="12" width="24" height="12" rx="3" fill="#00e5ff"/><rect x="8" y="28" width="24" height="12" rx="3" fill="#ffb020"/><rect x="36" y="28" width="24" height="12" rx="3" fill="#00e5ff"/><rect x="64" y="28" width="24" height="12" rx="3" fill="#ff5a8a"/></g>' + heart(48, 24, .55, '#fff') + '<circle cx="56" cy="62" r="5.5" fill="#fff"/><path d="M60 58l8-8" stroke="#fff" stroke-width="2" stroke-dasharray="1 5" stroke-linecap="round"/><rect x="28" y="80" width="40" height="8" rx="4" fill="#00e5ff"/>'),
      how: ['Geser jari di mana aja buat gerakin papan, tap buat lempar bola', '3 nyawa, semua bata pecah = naik level', '💗 = bata bonus: papan lebar, bola dobel, atau +1 nyawa', 'Mode berdua: gantian main, skor tertinggi menang']
    }),
    'balok-jatuh': Object.assign(LT('#fff3e0', '#ffd9a0', '#4a2a00', '#8a5a20', '#e07a00'), {
      label: 'Game arcade', title: 'Balok Jatuh', tag: 'Susun balok yang jatuh biar jadi satu baris penuh. Barisnya ilang, poin nambah. Jangan numpuk ke atas! 🧱',
      chips: ['Klasik', 'Naik level', 'Kombo baris'], play: 'Play',
      logo: S('<g stroke="#4a2a00" stroke-width="2.5" stroke-linejoin="round"><rect x="38" y="8" width="16" height="16" fill="#e07a00"/><rect x="54" y="8" width="16" height="16" fill="#e07a00"/><rect x="54" y="24" width="16" height="16" fill="#e07a00"/><rect x="54" y="40" width="16" height="16" fill="#e07a00"/><rect x="8" y="72" width="16" height="16" fill="#3a7de0"/><rect x="24" y="72" width="16" height="16" fill="#3a7de0"/><rect x="40" y="72" width="16" height="16" fill="#e0453a"/><rect x="56" y="72" width="16" height="16" fill="#2f9e44"/><rect x="72" y="72" width="16" height="16" fill="#7a4be0"/><rect x="8" y="56" width="16" height="16" fill="#2f9e44"/><rect x="24" y="56" width="16" height="16" fill="#f2b632"/></g>'),
      how: ['Tombol ◀ ▶ buat geser, ⟳ buat putar, ▼ turun pelan, ⤓ jatuhin langsung', 'Di layar: tap = putar, usap kiri atau kanan = geser, usap bawah = jatuhin', 'Hapus beberapa baris sekaligus dapat poin lebih besar', 'Tiap 10 baris naik level']
    })
  });
})();
