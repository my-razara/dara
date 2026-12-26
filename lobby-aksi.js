/* Lobby batch 3: game aksi & olahraga (data untuk lobby.js) */
(function () {
  const S = x => '<svg viewBox="0 0 96 96" width="92" height="92" role="img" aria-hidden="true">' + x + '</svg>';
  const DK = (a, b, acc, soft, onacc) => ({ bg: [a, b], ink: '#fff', soft: soft || 'rgba(255,255,255,.78)', acc, onacc: onacc || '#1a1a1a', card: 'rgba(255,255,255,.12)' });
  const LT = (a, b, ink, soft, acc) => ({ bg: [a, b], ink, soft, acc, onacc: '#fff', card: 'rgba(255,255,255,.6)' });
  window.LBX = Object.assign(window.LBX || {}, {
    'badminton': Object.assign(LT('#eefbd8', '#cfeea0', '#26420f', '#4e7a1f', '#4c9a1c'), {
      label: 'Game berdua', title: 'Badminton Battle', tag: 'Satu HP ditaruh di meja, kalian duduk berhadapan. Geser, tahan, lepas buat mukul! 🔥',
      chips: ['Satu HP', 'Berhadapan', 'Ada power'], play: 'Play',
      logo: S('<ellipse cx="34" cy="34" rx="22" ry="26" fill="none" stroke="#26420f" stroke-width="5" transform="rotate(-35 34 34)"/><path d="M20 22l28 24M28 14l24 28M14 32l28 20" stroke="#4c9a1c" stroke-width="1.8" opacity=".6"/><path d="M48 52l26 30" stroke="#26420f" stroke-width="7" stroke-linecap="round"/><path d="M62 56l8-14 14 8z" fill="#fff" stroke="#26420f" stroke-width="2.5" stroke-linejoin="round"/><circle cx="64" cy="64" r="0"/><path d="M70 42l-6-8M76 46l-2-10" stroke="#26420f" stroke-width="2" opacity="0"/>'),
      how: ['Taruh satu HP di meja, kalian duduk berhadapan', 'Tahan dan geser, lepas buat mukul', 'Power penuh plus timing pas = smash', 'Tombol ⚡ Speed dan 🌀 Curve aktif di pukulan berikutnya (1x per game)']
    }),
    'penalty': Object.assign(DK('#0d3a1e', '#237a3e', '#ffffff', '#c6ead0', '#0d3a1e'), {
      label: 'Game berdua', title: 'Penalty Shootout', tag: 'Adu penalti adu mental: penendang pilih arah diam-diam, kiper nebak. Seri? Sudden death! 🥅',
      chips: ['2 pemain', 'Tendang vs kiper', 'Sudden death'], play: 'Play',
      logo: S('<path d="M10 74V30h76v44" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M26 30v44M42 30v44M58 30v44M74 30v44M10 46h76M10 60h76" stroke="#fff" stroke-width="1.6" opacity=".5"/><circle cx="62" cy="62" r="13" fill="#fff"/><path d="M62 54l7 5-3 8h-8l-3-8z" fill="#1a1a1a"/><path d="M62 49v5M69 59l6-2M66 67l4 5M58 67l-4 5M55 59l-6-2" stroke="#1a1a1a" stroke-width="2"/>'),
      how: ['Penendang pilih arah tendangan diam-diam', 'Kiper nebak arahnya', 'Ada gaya tendangan khusus seperti ⚽ Placing dan 🎩 Panenka', 'Skor seri = sudden death']
    }),
    'air-hockey': Object.assign(DK('#0a2a4a', '#0f6fa8', '#7df3ff', '#b9e4f5'), {
      label: 'Game berdua', title: 'Air Hockey', tag: 'Taruh HP rata di meja, duduk berhadapan. Geser paddle, pukul puck, bobol gawang lawan! 🏆',
      chips: ['Satu HP', 'Berhadapan', 'First to target'], play: 'Play',
      logo: S('<rect x="8" y="10" width="80" height="76" rx="14" fill="none" stroke="#7df3ff" stroke-width="4"/><path d="M8 48h80" stroke="#7df3ff" stroke-width="2.5" opacity=".6"/><circle cx="48" cy="48" r="11" fill="none" stroke="#7df3ff" stroke-width="2.5" opacity=".6"/><path d="M34 10h28M34 86h28" stroke="#ff6b8a" stroke-width="6" stroke-linecap="round"/><circle cx="36" cy="28" r="9" fill="#ff6b8a"/><circle cx="36" cy="28" r="4" fill="#0a2a4a" opacity=".35"/><circle cx="60" cy="68" r="9" fill="#7df3ff"/><circle cx="60" cy="68" r="4" fill="#0a2a4a" opacity=".35"/><circle cx="52" cy="46" r="5" fill="#fff"/>'),
      how: ['Taruh HP rata di meja, kalian duduk berhadapan', 'Dara di atas, Razan di bawah. Paddle cuma di setengah lapangan sendiri', 'Pukulan makin kenceng kalau paddle digeser cepat pas nabrak puck', 'Yang kebobolan dapat puck buat servis berikutnya']
    }),
    'bowling': Object.assign(DK('#3a0f3f', '#8a1f7a', '#ffb347', '#f0c9ea'), {
      label: 'Game berdua', title: 'Bowling Mini', tag: 'Geser posisi, swipe ke atas. Pin-nya beneran saling tabrak. Kejar strike, jangan masuk talang! 😬',
      chips: ['2 pemain', 'Fisika pin', 'Skor asli'], play: 'Play',
      logo: S('<g fill="#fff"><path d="M48 10c4 0 6 4 5 9-1 4-3 6-3 10 0 5 4 8 4 15 0 8-3 14-6 14s-6-6-6-14c0-7 4-10 4-15 0-4-2-6-3-10-1-5 1-9 5-9z" transform="translate(-22 4) scale(.8)"/><path d="M48 10c4 0 6 4 5 9-1 4-3 6-3 10 0 5 4 8 4 15 0 8-3 14-6 14s-6-6-6-14c0-7 4-10 4-15 0-4-2-6-3-10-1-5 1-9 5-9z" transform="translate(8 4) scale(.8)"/><path d="M48 10c4 0 6 4 5 9-1 4-3 6-3 10 0 5 4 8 4 15 0 8-3 14-6 14s-6-6-6-14c0-7 4-10 4-15 0-4-2-6-3-10-1-5 1-9 5-9z" transform="translate(38 4) scale(.8)"/></g><path d="M27 36h6M57 36h6M87 36h0" stroke="#e63946" stroke-width="3"/><circle cx="48" cy="72" r="16" fill="#ffb347"/><circle cx="43" cy="67" r="2.6" fill="#3a0f3f"/><circle cx="51" cy="65" r="2.6" fill="#3a0f3f"/><circle cx="47" cy="74" r="2.6" fill="#3a0f3f"/>'),
      how: ['Geser kiri-kanan buat atur posisi', 'Swipe ke atas buat melempar bola', 'Strike dan spare dapat bonus lemparan berikutnya', 'Tiap frame, gantian main sampai selesai']
    }),
    'archery': Object.assign(LT('#f2ecd8', '#d4c79a', '#3a3410', '#6b6226', '#b32d2d'), {
      label: 'Game berdua', title: 'Archery Duel', tag: 'Tarik busur ke belakang, bidik, lepas! Target dan angin berubah tiap ronde 🏹',
      chips: ['2 pemain', 'Ada angin', 'Skor ring'], play: 'Play',
      logo: S('<circle cx="40" cy="52" r="34" fill="#fff" stroke="#3a3410" stroke-width="3"/><circle cx="40" cy="52" r="26" fill="#3a3410"/><circle cx="40" cy="52" r="18" fill="#4aa8ff"/><circle cx="40" cy="52" r="10" fill="#e63946"/><circle cx="40" cy="52" r="4" fill="#ffd23f"/><path d="M40 52L86 14" stroke="#6b4a1f" stroke-width="4" stroke-linecap="round"/><path d="M78 12h12v12M72 22l6-6M78 28l6-6" fill="none" stroke="#b32d2d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'),
      how: ['Tarik busur ke belakang, makin jauh makin kenceng', 'Lepas buat nembak, panah nancep di papan', 'Ronde 2 ke atas ada angin', 'Skor sesuai ring yang kena, gantian yang duluan tiap ronde']
    }),
    'darts': Object.assign(DK('#1b1b1b', '#3a3a3a', '#e63946', '#d0d0d0', '#fff'), {
      label: 'Game berdua', title: 'Darts Duel', tag: 'Papan dart asli, angka 1 sampai 20. Bidik, lepas, dan kejar bullseye 🎯',
      chips: ['2 pemain', '3 dart / ronde', 'Mode 301'], play: 'Play',
      logo: S('<circle cx="46" cy="50" r="38" fill="#222" stroke="#fff" stroke-width="3"/><circle cx="46" cy="50" r="30" fill="#e8dcc0"/><circle cx="46" cy="50" r="30" fill="none" stroke="#e63946" stroke-width="5" stroke-dasharray="8 8"/><circle cx="46" cy="50" r="20" fill="#2f9e44" opacity=".85"/><circle cx="46" cy="50" r="20" fill="none" stroke="#e8dcc0" stroke-width="4" stroke-dasharray="7 7"/><circle cx="46" cy="50" r="9" fill="#e63946"/><circle cx="46" cy="50" r="4" fill="#fff"/><path d="M50 46L84 12" stroke="#ffd23f" stroke-width="4" stroke-linecap="round"/><path d="M78 8l10 4-4 10z" fill="#e63946"/>'),
      how: ['Bidikan geser, lepas buat melempar', 'Cincin tipis dalam = triple, cincin luar = double', 'Tengah = bullseye', 'Tiap ronde 3 dart per orang, gantian pegang HP']
    }),
    'mini-golf': Object.assign(LT('#fff9c4', '#d4ec7a', '#334d00', '#5c7a10', '#5a9a00'), {
      label: 'Game berdua', title: 'Mini Golf', tag: '9 lubang lucu. Tarik bolanya ke belakang kayak ketapel, lepas! Pukulan paling sedikit yang menang 🏌️',
      chips: ['2 pemain', '9 lubang', 'Santai'], play: 'Play',
      logo: S('<ellipse cx="48" cy="76" rx="38" ry="12" fill="#5a9a00"/><ellipse cx="62" cy="72" rx="9" ry="4" fill="#334d00"/><path d="M62 72V20" stroke="#334d00" stroke-width="4" stroke-linecap="round"/><path d="M62 20l22 8-22 10z" fill="#e63946"/><circle cx="30" cy="66" r="9" fill="#fff" stroke="#334d00" stroke-width="2.5"/><circle cx="27" cy="63" r="1.3" fill="#334d00"/><circle cx="32" cy="65" r="1.3" fill="#334d00"/><circle cx="29" cy="69" r="1.3" fill="#334d00"/><path d="M36 60l10-12M42 54l-2-4" stroke="#334d00" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="1 6"/>'),
      how: ['Taruh jari di mana aja, tarik ke arah berlawanan dari tujuan, lepas', 'Makin jauh ditarik, makin kenceng', 'Bola masuk kalau lewat lubang dengan pelan', 'Pukulan paling sedikit menang']
    }),
    'tabletennis': Object.assign(DK('#8a3a00', '#e8760a', '#fff3c4', '#ffe0b8'), {
      label: 'Game berdua', title: 'Table Tennis Rally', tag: 'Geser paddle, pantulkan bola ke sisi lawan. Bola makin cepat tiap reli! 🏓',
      chips: ['2 pemain', 'Makin cepat', 'Reli'], play: 'Play',
      logo: S('<circle cx="38" cy="40" r="26" fill="#e63946"/><circle cx="38" cy="40" r="26" fill="none" stroke="#fff3c4" stroke-width="4"/><path d="M52 60l24 26" stroke="#fff3c4" stroke-width="9" stroke-linecap="round"/><path d="M50 58l8 8" stroke="#8a3a00" stroke-width="5" stroke-linecap="round"/><circle cx="72" cy="26" r="9" fill="#fff"/><path d="M56 34l-8-3M60 24l-8-6" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>'),
      how: ['Geser jari di sisimu buat gerakkan paddle', 'Bola pantul makin cepat tiap reli', 'Pukul pakai ujung paddle = bola miring', 'HP berdiri = atas lawan bawah, HP miring = kiri lawan kanan']
    }),
    'tarik-tambang': Object.assign({ bg: ['#ffd6d6', '#d6e4ff'], ink: '#2a2a4a', soft: '#5c5c85', acc: '#e0453a', onacc: '#fff', card: 'rgba(255,255,255,.6)' }, {
      label: 'Game berdua', title: 'Tarik Tambang', tag: 'Tap sisi kamu secepat mungkin, tarik tambangnya ke arahmu! Yang duluan sampai target menang 💪',
      chips: ['2 pemain', 'Tap cepat', 'Lawan komputer'], play: 'Play',
      logo: S('<path d="M6 52h84" stroke="#a0522d" stroke-width="9" stroke-linecap="round"/><path d="M6 52h84" stroke="#d9a441" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round"/><path d="M48 30v44" stroke="#2a2a4a" stroke-width="3" stroke-dasharray="3 3"/><path d="M42 38l6-10 6 10z" fill="#e0453a"/><rect x="6" y="40" width="14" height="24" rx="5" fill="#e0453a"/><rect x="76" y="40" width="14" height="24" rx="5" fill="#3a7de0"/><path d="M30 80l-12-6 12-6M66 80l12-6-12-6" fill="none" stroke="#2a2a4a" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'),
      how: ['Taruh HP di tengah: Razan di atas, Dara di bawah', 'Tap di setengah layarmu secepat mungkin, boleh pakai 2 jari', 'Tambang bergerak ke arah yang lebih banyak tap', 'Yang duluan sampai target menang']
    }),
    'balance-beam': Object.assign(DK('#4a0e2e', '#a3195b', '#ffd23f', '#f2c4dc'), {
      label: 'Game berdua', title: 'Balance Beam Walk', tag: 'Jalan di atas tali sirkus. Langkah kiri-kanan, jaga badan biar nggak jatuh 🎪',
      chips: ['2 pemain', 'Tap kiri-kanan', 'Awas angin'], play: 'Play',
      logo: S('<path d="M6 66h84" stroke="#ffd23f" stroke-width="5" stroke-linecap="round"/><path d="M12 66v20M84 66v20" stroke="#ffd23f" stroke-width="4" stroke-linecap="round"/><circle cx="48" cy="24" r="8" fill="#fff"/><path d="M48 32v18M48 38l-14-6M48 38l14 6M48 50l-8 16M48 50l8 16" stroke="#fff" stroke-width="4.5" stroke-linecap="round" fill="none"/><path d="M18 32h60" stroke="#ff9ec7" stroke-width="3" stroke-linecap="round"/><path d="M82 24l8-6M82 36l8 6" stroke="#f2c4dc" stroke-width="3" stroke-linecap="round" opacity=".7"/>'),
      how: ['Tap kiri-kanan gantian buat melangkah', 'Miring ke satu sisi? Tap sisi sebaliknya buat nyeimbangin', 'Awas angin, ada peringatan sebelum datang', 'Makin ke tengah dan ronde akhir, makin goyang']
    })
  });
})();
