/* ═══ 🚪 LOBBY GAME — layar depan tiap game (logo + tema sendiri), muncul sebelum pengaturan/permainan ═══
   Game baru: tambah entri di LB (kunci = nama file tanpa .html) lalu pasang <script src="lobby.js"></script> di akhir <body>. */
(function () {
  const PAGE = (location.pathname.split('/').pop() || '').replace(/\.html$/, '');
  const S = (b, x) => '<svg viewBox="0 0 96 96" width="92" height="92" role="img" aria-hidden="true">' + x + '</svg>';
  const LB = {
    'memory-match': {
      bg: ['#2b1d4a', '#4a2f86'], ink: '#fff', soft: '#cbbdf0', acc: '#ffd76a', onacc: '#3a2a00', card: 'rgba(255,255,255,.1)',
      label: 'Game berdua', title: 'Memory Match', tag: 'Inget posisi kartu, cari pasangannya. Awas, ada 💘 Kartu Cinta yang nyelip!',
      chips: ['2 pemain', '±5 menit', '4 tema kartu'], play: 'Play',
      logo: S(0, '<rect x="10" y="22" width="36" height="52" rx="7" fill="#7a5cd6" transform="rotate(-10 28 48)"/><rect x="50" y="22" width="36" height="52" rx="7" fill="#ffd76a" transform="rotate(8 68 48)"/><path d="M68 62c-9-6-13-11-13-16 0-4 3-6 6-6 3 0 5 2 7 4 2-2 4-4 7-4 3 0 6 2 6 6 0 5-4 10-13 16z" fill="#c0365c" transform="translate(-0.5 -2) rotate(8 68 48)"/><circle cx="28" cy="48" r="5" fill="#ffd76a" opacity=".8" transform="rotate(-10 28 48)"/>'),
      how: ['Gantian buka 2 kartu. Cocok = +10 dan lanjut main', 'Cocok beruntun = combo, tiap combo +5', 'Nemu 💘 Kartu Cinta = +20, pasangan kasih hadiah manis', 'Skor terbanyak menang ronde']
    },
    'tictactoe': {
      bg: ['#0f2a2e', '#17565e'], ink: '#fff', soft: '#9fe3d6', acc: '#8fe3d4', onacc: '#0f2a2e', card: 'rgba(255,255,255,.08)',
      label: 'Game berdua', title: 'Love Tic-Tac-Toe', tag: 'Tic-Tac-Toe biasa terlalu gampang. Tiap naruh simbol, lolos tantangan dulu 🎯',
      chips: ['2 pemain', 'Bisa online', 'Ada tantangan'], play: 'Play',
      logo: S(0, '<path d="M34 14v68M62 14v68M14 34h68M14 62h68" stroke="#8fe3d4" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M18 18l12 12M30 18L18 30" stroke="#ff8fa3" stroke-width="5" stroke-linecap="round"/><path d="M71 69c-8-5-11-9-11-13 0-3 2-5 5-5 2 0 4 1 6 3 2-2 4-3 6-3 3 0 5 2 5 5 0 4-3 8-11 13z" fill="#ff8fa3" transform="translate(-1 3) scale(.9)"/><circle cx="48" cy="48" r="7" fill="none" stroke="#8fe3d4" stroke-width="4.5"/>'),
      how: ['Razan = ✕, Dara = ♡. Tiga sejajar menang ronde', 'Tap kotak, tantangan muncul', 'Berhasil = simbol masuk. Gagal = giliran pindah 😈', 'Tantangan 💘 Love dinilai pasangan, jujur ya!']
    },
    'tebak-kata-harian': {
      bg: ['#fbf3e0', '#f1dfae'], ink: '#3d2f12', soft: '#8a6a2a', acc: '#3d2f12', onacc: '#fbf3e0', card: 'rgba(255,255,255,.65)',
      label: 'Tiap hari', title: 'Tebak Kata Harian', tag: '1 kata, 6 kesempatan. Kata yang sama buat kalian berdua, adu siapa paling cepat.',
      chips: ['1x sehari', '6 tebakan', 'Adu streak'], play: 'Play',
      logo: S(0, '<g font-family="Poppins,Arial,sans-serif" font-weight="700" font-size="20" text-anchor="middle"><rect x="4" y="30" width="16" height="22" rx="3" fill="#6aa84f"/><text x="12" y="47" fill="#fff">K</text><rect x="22" y="30" width="16" height="22" rx="3" fill="#d9a441"/><text x="30" y="47" fill="#fff">A</text><rect x="40" y="30" width="16" height="22" rx="3" fill="#b9b09a"/><text x="48" y="47" fill="#fff">T</text><rect x="58" y="30" width="16" height="22" rx="3" fill="#6aa84f"/><text x="66" y="47" fill="#fff">A</text><rect x="76" y="30" width="16" height="22" rx="3" fill="#fff" stroke="#c9b88a" stroke-dasharray="3 2"/></g><rect x="4" y="58" width="88" height="6" rx="3" fill="#e6d7b0"/><rect x="4" y="58" width="52" height="6" rx="3" fill="#6aa84f"/>'),
      how: ['Tebak kata 5 huruf, maksimal 6 kali', 'Hijau = huruf dan tempatnya pas', 'Kuning = hurufnya ada, tempatnya salah', 'Abu = hurufnya nggak ada. Kata baru tiap hari']
    },
    'ular-tangga': {
      bg: ['#e4f3dc', '#bfe3a8'], ink: '#1f3d15', soft: '#3f7a2e', acc: '#3f7a2e', onacc: '#fff', card: 'rgba(255,255,255,.65)',
      label: 'Game berdua', title: 'Ular Tangga Cinta', tag: 'Ular tangga klasik dengan kejutan romantis. Kena kotak spesial = misi atau tantangan berdua 🤍',
      chips: ['2 pemain', 'Ada misi', 'Dadu 🎲'], play: 'Play',
      logo: S(0, '<rect x="8" y="8" width="80" height="80" rx="10" fill="#fff7c2" stroke="#9cc984" stroke-width="3"/><path d="M26 76V28M40 76V28M26 36h14M26 50h14M26 64h14" stroke="#b9873a" stroke-width="4" stroke-linecap="round"/><path d="M78 24c-12 2-18 10-8 18s2 14-10 16-4 12 8 14" fill="none" stroke="#3f7a2e" stroke-width="7" stroke-linecap="round"/><circle cx="79" cy="23" r="5" fill="#3f7a2e"/><circle cx="80.5" cy="21.5" r="1.4" fill="#fff"/><rect x="52" y="66" width="22" height="22" rx="5" fill="#fff" stroke="#3f7a2e" stroke-width="3"/><circle cx="58" cy="72" r="2.3" fill="#3f7a2e"/><circle cx="68" cy="82" r="2.3" fill="#3f7a2e"/><circle cx="63" cy="77" r="2.3" fill="#3f7a2e"/>'),
      how: ['Lempar dadu, maju sesuai angka', 'Ular = turun + hukuman. Tangga = naik + bonus', 'Kotak 💌 dan 🌸 = misi romantis atau tantangan', 'Dapet angka 6 = lempar lagi!']
    }
  };
  const C = Object.assign({}, LB, window.LBX || {})[PAGE];
  if (!C || location.search || location.hash || window.top !== window.self) return;
  const me = () => { try { return (window.Who && Who.me && Who.me()) || JSON.parse(localStorage.getItem('berdua-me')) || ''; } catch (e) { return ''; } };
  const css = '#lb{position:fixed;inset:0;z-index:9000;display:flex;flex-direction:column;align-items:center;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:max(.9rem,env(safe-area-inset-top)) 1rem max(1.2rem,env(safe-area-inset-bottom));font-family:Poppins,system-ui,sans-serif;color:' + C.ink + ';background:linear-gradient(165deg,' + C.bg[0] + ',' + C.bg[1] + ');animation:lbin .35s ease}' +
    '@keyframes lbin{from{opacity:0}to{opacity:1}}@keyframes lbup{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}@keyframes lbfl{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}' +
    '#lb *{box-sizing:border-box}#lb .lb-top{width:100%;max-width:420px;display:flex;justify-content:space-between;align-items:center;font-size:12px}' +
    '#lb .lb-top a{color:' + C.ink + ';text-decoration:none;background:' + C.card + ';border-radius:20px;padding:.4rem .8rem;font-weight:600}#lb .lb-top span{color:' + C.soft + '}' +
    '#lb .lb-mid{flex:1;width:100%;max-width:420px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:.6rem;padding:1rem 0;animation:lbup .5s ease both}' +
    '#lb .lb-logo{width:132px;height:132px;border-radius:34px;background:' + C.card + ';display:flex;align-items:center;justify-content:center;animation:lbfl 3.4s ease-in-out infinite}#lb .lb-logo svg{width:92px;height:92px}' +
    '#lb .lb-lab{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:' + C.soft + ';font-weight:600;margin-top:.4rem}' +
    '#lb h1{margin:0;font-size:clamp(1.45rem,7.2vw,1.9rem);line-height:1.15;font-weight:700;overflow-wrap:anywhere}' +
    '#lb .lb-tag{margin:0;font-size:13px;line-height:1.6;color:' + C.soft + ';max-width:320px}' +
    '#lb .lb-chips{display:flex;flex-wrap:wrap;gap:.4rem;justify-content:center}#lb .lb-chips span{font-size:11px;background:' + C.card + ';border-radius:20px;padding:.25rem .7rem}' +
    '#lb .lb-play{margin-top:.5rem;width:100%;max-width:300px;border:0;border-radius:50px;padding:.95rem;background:' + C.acc + ';color:' + C.onacc + ';font:700 16px Poppins,system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.22);transition:transform .15s}#lb .lb-play:active{transform:scale(.97)}' +
    '#lb .lb-how{background:none;border:0;color:' + C.soft + ';font:600 12px Poppins,system-ui,sans-serif;cursor:pointer;padding:.4rem;text-decoration:underline}' +
    '#lb .lb-rules{width:100%;max-width:340px;margin:0;padding:.7rem .9rem;list-style:none;background:' + C.card + ';border-radius:14px;text-align:left;font-size:12px;line-height:1.55;display:none}#lb .lb-rules.on{display:block}#lb .lb-rules li{padding:.25rem 0 .25rem 1.1rem;position:relative}#lb .lb-rules li:before{content:"";position:absolute;left:0;top:.75rem;width:6px;height:6px;border-radius:50%;background:' + C.acc + '}';
  function build() {
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    const o = document.createElement('div'); o.id = 'lb'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'Lobby ' + C.title);
    const n = me();
    o.innerHTML = '<div class="lb-top"><a href="index.html">← Menu</a><span>' + (n ? 'Halo, ' + n : '') + '</span></div>' +
      '<div class="lb-mid"><div class="lb-logo">' + C.logo + '</div><div class="lb-lab">' + C.label + '</div><h1>' + C.title + '</h1><p class="lb-tag">' + C.tag + '</p>' +
      '<div class="lb-chips">' + C.chips.map(c => '<span>' + c + '</span>').join('') + '</div>' +
      '<button class="lb-play" id="lb-play">▶ ' + C.play + '</button><button class="lb-how" id="lb-how" aria-expanded="false">Cara main</button>' +
      '<ul class="lb-rules" id="lb-rules">' + C.how.map(x => '<li>' + x + '</li>').join('') + '</ul></div>';
    document.body.appendChild(o);
    document.getElementById('lb-how').onclick = function () { const r = document.getElementById('lb-rules'); const on = r.classList.toggle('on'); this.setAttribute('aria-expanded', on); };
    document.getElementById('lb-play').onclick = function () { try { navigator.vibrate && navigator.vibrate(12); } catch (e) {} o.style.transition = 'opacity .25s'; o.style.opacity = '0'; setTimeout(() => o.remove(), 260); };
  }
  if (document.body) build(); else document.addEventListener('DOMContentLoaded', build);
})();
