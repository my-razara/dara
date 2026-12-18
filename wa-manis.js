/* 💌 Kirim WA manis: 30 pesan buat Razan→Dara, 30 buat Dara→Razan. Pilih sendiri, sekali pakai. */
(function () {
  var JADIAN = '2025-05-10';
  var DARA = [ // dikirim Razan ke Dara
    'Hari ini hari ke-{hari} sama kamu, dan aku masih selalu seneng pas lihat namamu muncul di HP 🤍',
    'Dara, makasih ya udah sabar sama aku. Aku sayang kamu, lebih dari yang bisa aku tulis di sini 💗',
    'Lagi apa? Aku cuma mau bilang: kamu orang yang paling pengen aku ajak cerita tiap hari 🌷',
    'Kamu pakai hijab apa pun tetap cantik. Tapi yang paling cantik itu pas kamu ketawa 😊',
    'Aku bangga banget sama kamu, walau kadang kamu sendiri ga sadar kamu sehebat itu ✨',
    'Kalau hari ini capek, inget ya: ada aku yang selalu di pihak kamu 🫶',
    'Hari ke-{hari}, dan aku makin yakin kita itu pasangan yang pas. Love you, Dara 🤍',
    'Sejak 10 Mei 2025 hari-hariku jadi lebih ringan. Makasih ya udah jadi rumah buat aku 🏡',
    'Jangan lupa makan dan minum ya. Aku ga mau kamu sakit, soalnya aku yang paling khawatir 🥺',
    'Mimi aja kangen kamu, apalagi aku 🐾 Kabarin aku kalau udah senggang ya',
    'Kamu tau ga? Senyum kamu itu alasan aku semangat nyelesaiin hari 🌅',
    'Aku mau jadi orang pertama yang kamu cari pas lagi seneng, dan orang pertama yang kamu cari pas lagi sedih 🤝',
    'Pelan-pelan aja ya hari ini. Ga harus sempurna, yang penting kamu baik-baik aja 🍃',
    'Aku bikin Razara bukan buat apa-apa, cuma biar kamu tau seberapa aku mikirin kamu 💌',
    'Kalau aku bisa milih lagi, aku tetap milih kamu. Sekali lagi, dan seterusnya 🤍',
    'Dara, kamu itu bagian favorit aku dari tiap hari. Titik 😌',
    'Tiap kali lihat foto kita, aku senyum sendiri kayak orang aneh. Itu semua gara-gara kamu 😆',
    'Aku mau cerita banyak malam ini. Boleh telepon bentar nanti? Kangen suaramu 📞',
    'Kamu ga perlu jadi siapa-siapa buat aku. Jadi diri kamu sendiri aja udah lebih dari cukup 🌸',
    'Doain aku bisa jadi orang yang pantas buat kamu, ya. Aku lagi berusaha tiap hari 💪',
    'Makasih udah nemenin aku dari awal sampai sekarang. Perjalanan kita masih panjang, ayo lanjut bareng 🛤️',
    'Kangen. Itu aja. Sisanya aku simpan buat pas ketemu nanti 🤍',
    'Semoga hari kamu semanis kamu. Kalau ga, ceritain ke aku, nanti aku manisin 🍯',
    'Hari ini aku bersyukur banget, salah satunya karena ada kamu 🙏',
    'Kamu tau cara bikin hari yang berat jadi lebih ringan: cukup bilang "halo" ke aku 👋',
    'Aku sayang kamu hari ini, besok, dan hari-hari setelahnya. Hari ke-{hari} ga akan jadi yang terakhir 💞',
    'Pengen banget ngajak kamu jalan dan ga ngapa-ngapain, cuma ngobrol sambil lihatin kamu 😌',
    'Dara, kamu hebat. Kamu kuat. Dan kamu dicintai. Jangan lupa tiga hal itu ya ✨',
    'Kalau ada yang bikin kamu kepikiran, cerita ke aku. Beban kamu, setengahnya jadi punyaku 🫂',
    'Selamat menjalani hari, sayangku. Aku di sini, dan aku ga ke mana-mana 🤍'
  ];
  var RAZAN = [ // dikirim Dara ke Razan
    'Hari ke-{hari} sama kamu, dan aku masih aja senyum tiap lihat chat dari kamu 🤍',
    'Razan, makasih ya udah selalu ada. Aku sayang kamu banyak-banyak 💗',
    'Lagi apa? Aku cuma kangen, ga ada alasan lain 🥺',
    'Kamu itu orang yang paling bikin aku ngerasa aman. Makasih ya 🫶',
    'Aku bangga sama kamu, serius. Kamu udah berusaha keras banget 💪',
    'Kalau hari ini capek, istirahat dulu ya. Aku di sini nemenin walau cuma lewat chat 🌷',
    'Sejak 10 Mei 2025 aku ngerasa lebih tenang. Makasih udah jadi tempat pulang aku 🏡',
    'Jangan lupa makan ya, jangan sampai telat. Nanti aku yang ngomel 😤🍚',
    'Mimi aja nanyain kamu terus 🐾 Kabarin aku kalau udah senggang ya',
    'Kamu pakai jaket hitam itu ganteng banget, tau. Tapi lebih ganteng pas kamu lagi ketawa 😊',
    'Aku seneng banget kamu bikinin aku Razara. Tiap buka, aku ngerasa disayang 💌',
    'Kalau aku boleh milih lagi, aku tetap pilih kamu. Selalu kamu 🤍',
    'Pelan-pelan aja ya hari ini. Kamu ga harus sempurna buat aku sayang 🍃',
    'Makasih udah sabar sama sifat aku yang kadang bikin pusing. Aku sayang kamu 🥹',
    'Tiap lihat foto kita, aku jadi senyum sendiri. Kamu bikin aku kayak gini 😆',
    'Ceritain hari kamu dong malam ini. Aku mau dengerin sampai habis 📞',
    'Kamu tau ga? Kamu itu bagian favorit aku dari hari-hariku 😌',
    'Semoga hari kamu semanis kamu. Kalau ga, bilang ke aku, nanti aku hibur 🍯',
    'Doain aku juga ya biar bisa jadi pasangan yang baik buat kamu. Aku lagi belajar tiap hari 🌸',
    'Aku bersyukur banget hari ini, dan salah satu alasannya ya kamu 🙏',
    'Hari ke-{hari} dan aku makin yakin: kita bakal kuat sampai jauh 🛤️',
    'Kalau ada yang bikin kamu kepikiran, cerita ke aku ya. Jangan dipendam sendiri 🫂',
    'Kangen. Titik. Sisanya aku simpan buat pas ketemu nanti 🤍',
    'Kamu ga perlu jadi siapa-siapa. Kamu yang sekarang aja udah lebih dari cukup buat aku ✨',
    'Aku mau jadi orang pertama yang kamu cari pas seneng, dan pas sedih juga 🤝',
    'Kamu hebat, kamu kuat, dan kamu disayang. Inget tiga hal itu ya 💞',
    'Pengen banget ngajak kamu jalan, terus ga ngapa-ngapain, cuma ngobrol berdua 😌',
    'Terima kasih ya udah jadi kamu. Aku sayang kamu hari ini, besok, dan seterusnya 💗',
    'Tiap kali kamu bilang "ga apa-apa aku di sini", hatiku jadi tenang banget. Makasih ya 🤍',
    'Selamat menjalani hari, sayangku. Aku di sini, ga ke mana-mana 🌤️'
  ];
  var g = function (k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  var s = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  function hari() { var a = JADIAN.split('-'), t = new Date(+a[0], a[1] - 1, +a[2]), n = new Date(); n.setHours(0, 0, 0, 0); return Math.max(1, Math.round((n - t) / 864e5) + 1); }
  function list(from) { return from === 'Razan' ? DARA : RAZAN; }
  function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var CSS = '#wm-ov{position:fixed;inset:0;z-index:9500;background:rgba(45,31,26,.45);display:flex;align-items:flex-end;justify-content:center}#wm-ov .wm{background:#fffaf7;width:100%;max-width:480px;max-height:88vh;border-radius:20px 20px 0 0;padding:14px 12px calc(14px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:8px;box-sizing:border-box;color:#2d1f1a;font-family:inherit}#wm-ov h3{margin:0;font-size:15px}#wm-ov small{color:#8a6b63;font-size:11px;line-height:1.4}#wm-ov .wl{overflow-y:auto;display:flex;flex-direction:column;gap:6px;min-height:0;flex:1}#wm-ov .wl button{all:unset;box-sizing:border-box;cursor:pointer;background:#fff;border:1px solid rgba(193,122,111,.25);border-radius:12px;padding:9px 11px;font-size:12.5px;line-height:1.45;overflow-wrap:anywhere}#wm-ov .wl button.on{border-color:#c17a6f;background:#fdeeea}#wm-ov textarea{width:100%;box-sizing:border-box;border:1px solid rgba(193,122,111,.35);border-radius:12px;padding:9px;font:inherit;font-size:13px;resize:none;color:#2d1f1a;background:#fff}#wm-ov .r{display:flex;gap:6px}#wm-ov .r button{all:unset;box-sizing:border-box;cursor:pointer;flex:1;text-align:center;padding:10px 6px;border-radius:12px;font-size:13px;font-weight:600;background:#f3e3de;color:#7a3f35}#wm-ov .r button.go{background:#25a85a;color:#fff;flex:2}#wm-ov .r button[disabled]{opacity:.45}';
  function open(o) {
    o = o || {}; var me = o.me || 'Dara', L = list(me), key = 'wam-used-' + me, used = g(key, []), sel = -1;
    var old = document.getElementById('wm-ov'); if (old) old.remove();
    if (!document.getElementById('wm-css')) { var st = document.createElement('style'); st.id = 'wm-css'; st.textContent = CSS; document.head.appendChild(st); }
    var ov = document.createElement('div'); ov.id = 'wm-ov'; document.body.appendChild(ov);
    function close() { ov.remove(); }
    function paint() {
      var free = L.map(function (t, i) { return i; }).filter(function (i) { return used.indexOf(i) < 0; });
      if (!free.length) { ov.innerHTML = '<div class="wm"><h3>💌 Semua 30 udah kepakai</h3><small>Kamu udah kirim semua pesan manisnya. Mau mulai putaran baru?</small><div class="r"><button id="wm-x">Tutup</button><button class="go" id="wm-re">🔄 Mulai lagi</button></div></div>'; ov.querySelector('#wm-x').onclick = close; ov.querySelector('#wm-re').onclick = function () { used = []; s(key, used); sel = -1; paint(); }; return; }
      ov.innerHTML = '<div class="wm"><h3>💌 Pilih pesan manis</h3><small>Sisa ' + free.length + ' dari 30. Pesan yang udah dikirim ga bisa dipakai lagi. Boleh diedit dulu.</small><div class="wl">' + free.map(function (i) { return '<button data-i="' + i + '" class="' + (i === sel ? 'on' : '') + '">' + esc(L[i].replace(/\{hari\}/g, hari())) + '</button>'; }).join('') + '</div><textarea id="wm-t" rows="3" placeholder="Tap salah satu pesan di atas"></textarea><div class="r"><button id="wm-x">Batal</button><button class="go" id="wm-go" disabled>Kirim ke WA</button></div></div>';
      var ta = ov.querySelector('#wm-t'), go = ov.querySelector('#wm-go');
      if (sel >= 0) { ta.value = L[sel].replace(/\{hari\}/g, hari()); go.disabled = false; }
      ov.querySelectorAll('.wl button').forEach(function (b) { b.onclick = function () { sel = +b.dataset.i; ov.querySelectorAll('.wl button').forEach(function (x) { x.classList.toggle('on', x === b); }); ta.value = L[sel].replace(/\{hari\}/g, hari()); go.disabled = false; ta.scrollIntoView && ta.scrollIntoView({ block: 'nearest' }); }; });
      ov.querySelector('#wm-x').onclick = close;
      go.onclick = function () { var t = ta.value.trim(); if (!t || sel < 0) return; used.push(sel); s(key, used); close(); if (o.onSend) o.onSend(t); };
    }
    ov.onclick = function (e) { if (e.target === ov) close(); };
    paint();
  }
  window.WaManis = { open: open, DARA: DARA, RAZAN: RAZAN, hari: hari };
})();
