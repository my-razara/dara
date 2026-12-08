/* emo.js — emoji → ikon garis Razara (ikut warna teks/tema). Teks emoji asli tetap ada di DOM (disembunyiin),
   jadi logika game yang baca textContent tetap jalan. Isi pilihan/papan permainan yang emojinya kembar sengaja dibiarin. */
(function () {
  if (window.__emo) return; window.__emo = 1;
  var SRC = document.currentScript && document.currentScript.src;
  if (/chat\.html$/.test(location.pathname)) return; // isi pesan = tulisan Dara/Razan sendiri
  var I = {
    heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>',
    star: '<path d="M12 3.6l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z"/>',
    spark: '<path d="M12 3.5c.7 4.6 3.9 7.8 8.5 8.5-4.6.7-7.8 3.9-8.5 8.5-.7-4.6-3.9-7.8-8.5-8.5 4.6-.7 7.8-3.9 8.5-8.5z"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5.5a2.5 2.5 0 0 0 2.8 3.8M16 6h2.5a2.5 2.5 0 0 1-2.8 3.8M12 13v4M8.5 20h7M10 17h4"/>',
    home: '<path d="M4 11l8-7 8 7M6 9.5V20h12V9.5M10 20v-5.5h4V20"/>',
    flame: '<path d="M12 3c.8 3.6 5.2 5.4 5.2 10.2a5.2 5.2 0 0 1-10.4 0c0-2 1-3.4 2.2-4.4.1 1.8.9 2.5 1.6 2.6C10.2 8.6 10.6 5.4 12 3z"/>',
    chat: '<path d="M4 5.5h16V16H10l-4.5 3.5V16H4z"/>',
    users: '<circle cx="9" cy="8.5" r="3"/><circle cx="17" cy="9.5" r="2.3"/><path d="M3 19.5c0-3.2 2.7-5.3 6-5.3s6 2.1 6 5.3M15.5 14.4c3 0 5.5 1.6 5.5 4.6"/>',
    user: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20c0-3.8 3.1-6.3 7-6.3s7 2.5 7 6.3"/>',
    mail: '<rect x="3" y="5.5" width="18" height="13" rx="2.2"/><path d="M3.5 7.5l8.5 6 8.5-6"/>',
    gift: '<rect x="4" y="10" width="16" height="10" rx="1.6"/><path d="M3 7h18v3H3zM12 7v13M12 7C9.5 7 8 6 8 4.8S10.2 3 12 7zM12 7c2.5 0 4-1 4-2.2S13.8 3 12 7z"/>',
    camera: '<path d="M4 8h3.2l1.6-2.5h6.4L16.8 8H20v11H4z"/><circle cx="12" cy="13.3" r="3.6"/>',
    moon: '<path d="M20 14.6A8.2 8.2 0 1 1 9.4 4a6.6 6.6 0 0 0 10.6 10.6z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="#000"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="M7.8 12.4l3 3 5.6-6"/>',
    x: '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
    down: '<path d="M12 4.5v14M6 13l6 6 6-6"/>',
    arrow: '<path d="M4.5 12h15M13 6l6 6-6 6"/>',
    refresh: '<path d="M19.5 12a7.5 7.5 0 1 1-2.4-5.5M19.5 4.5v4.8h-4.8"/>',
    dice: '<rect x="4" y="4" width="16" height="16" rx="3.5"/><circle cx="9" cy="9" r="1.2" fill="#000"/><circle cx="15" cy="15" r="1.2" fill="#000"/><circle cx="12" cy="12" r="1.2" fill="#000"/>',
    flower: '<circle cx="12" cy="12" r="2.2"/><circle cx="12" cy="6.2" r="2.6"/><circle cx="17.5" cy="10.2" r="2.6"/><circle cx="15.4" cy="16.6" r="2.6"/><circle cx="8.6" cy="16.6" r="2.6"/><circle cx="6.5" cy="10.2" r="2.6"/>',
    leaf: '<path d="M5 19c0-8.5 4.5-13.5 14-14 0 9-5 14-14 14zM5 19l7-7"/>',
    film: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M8 5v14M16 5v14M3.5 9.5H8M3.5 14.5H8M16 9.5h4.5M16 14.5h4.5"/>',
    bolt: '<path d="M13 3L5.5 13.2H11L10 21l7.5-10.2H12z"/>',
    lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2.2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    key: '<circle cx="8" cy="15" r="3.8"/><path d="M11 12.5L19.5 4M16 7.5l2.5 2.5"/>',
    pen: '<path d="M4.5 19.5l.9-4L16.5 4.4l3.1 3.1L8.5 18.6zM14.2 6.7l3.1 3.1"/>',
    note: '<path d="M6 3.5h8.5L19 8v12.5H6zM14 3.5V8.5h5M9 13h7M9 16.5h7"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>',
    book: '<path d="M3.5 5.5h6A2.5 2.5 0 0 1 12 8v11.5a2 2 0 0 0-2-2H3.5zM20.5 5.5h-6A2.5 2.5 0 0 0 12 8v11.5a2 2 0 0 1 2-2h6.5z"/>',
    music: '<path d="M9 17.5V6l10-2v11.5"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="15.5" r="2.5"/>',
    sword: '<path d="M5 19L18 6M14 6h4v4M19 19L6 6M6 10V6h4"/>',
    palette: '<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.6 0 2-1.2 1.4-2.2s-.2-2.3 1.4-2.3H17a3.5 3.5 0 0 0 3.5-3.5C20.5 7.3 16.7 3.5 12 3.5z"/><circle cx="8" cy="11" r="1.1" fill="#000"/><circle cx="11.5" cy="7.5" r="1.1" fill="#000"/><circle cx="16" cy="9.5" r="1.1" fill="#000"/>',
    warn: '<path d="M12 4L21.5 20h-19zM12 10v4.5M12 17.3v.3"/>',
    food: '<path d="M7 3.5v7M4.5 3.5v4.5a2.5 2.5 0 0 0 5 0V3.5M7 10.5v10M17 20.5v-17c-2.4 1.4-3.5 4.2-3.5 7.5H17"/>',
    bulb: '<path d="M9.3 18h5.4M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1 1.3 1 2.2h5.2c0-.9.3-1.6 1-2.2A6 6 0 0 0 12 3z"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15" rx="2.4"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    party: '<path d="M4 20.5l4.2-11.5 7.3 7.3zM12.5 5v2M18.5 8l-1.4 1.4M20 13.5h-2M14 3.5l.5 1M19 4.5l-1 1"/>',
    robot: '<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 8V4.5M2.5 13v2M21.5 13v2"/><circle cx="9.3" cy="13" r="1.2" fill="#000"/><circle cx="14.7" cy="13" r="1.2" fill="#000"/>',
    crown: '<path d="M4 18.5L3 8l5 4 4-7 4 7 5-4-1 10.5z"/>',
    paw: '<ellipse cx="12" cy="16" rx="4.6" ry="3.6"/><circle cx="6.2" cy="11.2" r="1.8"/><circle cx="9.7" cy="6.8" r="1.8"/><circle cx="14.3" cy="6.8" r="1.8"/><circle cx="17.8" cy="11.2" r="1.8"/>',
    cloud: '<path d="M7 18.5a4 4 0 0 1-.6-7.9 5.5 5.5 0 0 1 10.6 1.2A3.4 3.4 0 0 1 17 18.5z"/>',
    pin: '<path d="M12 21s-6.5-5.6-6.5-10.8a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z"/><circle cx="12" cy="10" r="2.4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
    coin: '<circle cx="12" cy="12" r="9"/><path d="M14.8 9.2c-.5-1-1.5-1.4-2.8-1.4-1.6 0-2.7.8-2.7 2s1 1.7 2.7 2.1c1.8.4 2.9 1 2.9 2.3s-1.2 2.1-2.9 2.1c-1.4 0-2.5-.5-3-1.6M12 6.5v1.3M12 16.2v1.3"/>',
    phone: '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/>',
    bell: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15zM10 21a2 2 0 0 0 4 0"/>',
    balloon: '<ellipse cx="12" cy="9.5" rx="5.8" ry="6.5"/><path d="M12 16l-1 1.6h2zM12 17.6c0 1.6-1.6 1.6-1.6 3.4"/>',
    gem: '<path d="M6.5 4h11l3.5 5.2-9 11.3-9-11.3zM3 9.2h18M9.5 4l-1.6 5.2 4.1 11.3M14.5 4l1.6 5.2-4.1 11.3"/>',
    hand: '<path d="M8.5 12.5V6.2a1.5 1.5 0 0 1 3 0V11M11.5 10.5V4.7a1.5 1.5 0 0 1 3 0V11M14.5 11V6.2a1.5 1.5 0 0 1 3 0V14c0 4-2.5 6.5-6 6.5-3 0-4.7-1.6-6.2-4l-1.5-2.7a1.5 1.5 0 0 1 2.6-1.5l1.6 2"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8.2 14.2a4.4 4.4 0 0 0 7.6 0"/><circle cx="9" cy="9.6" r=".9" fill="#000"/><circle cx="15" cy="9.6" r=".9" fill="#000"/>',
    laugh: '<circle cx="12" cy="12" r="9"/><path d="M7.5 13h9a4.5 4.5 0 0 1-9 0zM7.8 9.4l2.2.4M16.2 9.4L14 9.8"/>',
    sad: '<circle cx="12" cy="12" r="9"/><path d="M8.2 16.2a4.4 4.4 0 0 1 7.6 0"/><circle cx="9" cy="9.6" r=".9" fill="#000"/><circle cx="15" cy="9.6" r=".9" fill="#000"/>',
    cry: '<circle cx="12" cy="12" r="9"/><path d="M8.2 16.2a4.4 4.4 0 0 1 7.6 0M16.6 11.6c.8 1.1 1.2 1.8 1.2 2.3a1.2 1.2 0 0 1-2.4 0c0-.5.4-1.2 1.2-2.3z"/><circle cx="9" cy="9.6" r=".9" fill="#000"/><circle cx="15" cy="9.6" r=".9" fill="#000"/>',
    angry: '<circle cx="12" cy="12" r="9"/><path d="M7.8 8.6l2.8 1.2M16.2 8.6l-2.8 1.2M8.6 16h6.8"/>',
    neutral: '<circle cx="12" cy="12" r="9"/><path d="M8.5 15.5h7"/><circle cx="9" cy="9.6" r=".9" fill="#000"/><circle cx="15" cy="9.6" r=".9" fill="#000"/>',
    love: '<circle cx="12" cy="12" r="9"/><path d="M8.2 14.6a4.4 4.4 0 0 0 7.6 0"/><path d="M9 11.4s-2-1.1-2-2.4a1.1 1.1 0 0 1 2-.5 1.1 1.1 0 0 1 2 .5c0 1.3-2 2.4-2 2.4zM15 11.4s-2-1.1-2-2.4a1.1 1.1 0 0 1 2-.5 1.1 1.1 0 0 1 2 .5c0 1.3-2 2.4-2 2.4z" fill="#000"/>',
    wow: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="15.8" rx="1.8" ry="2.3"/><circle cx="9" cy="9.4" r=".9" fill="#000"/><circle cx="15" cy="9.4" r=".9" fill="#000"/>',
    wink: '<circle cx="12" cy="12" r="9"/><path d="M8.2 14.2a4.4 4.4 0 0 0 7.6 0M13.6 9.8h2.8"/><circle cx="9" cy="9.6" r=".9" fill="#000"/>'
  };
  var DOT = { dotr: '#e5484d', doto: '#f08a3c', doty: '#f2c230', dotg: '#3fae6a', dotb: '#4a7de0', dotp: '#8b5cd6', dotn: '#8a6a4f', dotk: '#333', dotw: '#fff' };
  var RE_ALL = /(?:[\u{1F300}-\u{1FAFF}]|[\u2190-\u21FF\u2300-\u23FF\u2600-\u27BF\u2B00-\u2BFF]\uFE0F|[\u2705\u274C\u2728\u26A1\u2B50\u231B\u23F3\u2764\u2753\u2757])(?:\uFE0F|\u200D[\u{1F300}-\u{1FAFF}\u2640\u2642\u2764]\uFE0F?|[\u{1F3FB}-\u{1F3FF}])*/gu;
  var G = {"arrow": "↔↩➡⬅⬆🏹📈📲🔀", "down": "↕⬇👇", "paw": "⌨♟🌭🎠🎣🐈🐉🐊🐌🐍🐑🐔🐕🐘🐙🐛🐜🐞🐟🐠🐡🐢🐣🐤🐥🐦🐧🐨🐪🐬🐾🕊🕷🦀🦂🦅🦆🦈🦉🦌🦏🦔🦗🦘🦙🦜🦢🦦🦩🦭🧸🪲🪶🪸🪼", "hand": "⏭☝✌🌽🍵🏳👂👃👆👉👋👍👏👜💆💇💪🤏🤞🤳🦴🦵🦶🦷🫁", "clock": "⏱⏲⏳🕒🕓🕘🕛🕰", "sun": "☀🌅🌤🌦", "cloud": "☁☂⛈⛰❄🌈🌊🌋🌍🌐🌧🌨🌫🏔🏖🏝💧🗺", "leaf": "☘🌱🌲🌳🌴🌵🌿🍀🍂🍃🍄🎄🎋🤲🥬🪴", "user": "♻🌀🏊🏍👒👤👦👧👨👩👰👴👵👶👸💁💂💃💻🕺🙇🙋🙌🙏🚲🚴🚿🛁🤰🤵🤸🦸🧍🧎🧑🧒🧓🧔🧘🧙🧜🧞🫃", "sword": "⚔🛡", "warn": "⚠❓❗", "bolt": "⚡", "check": "✅✔", "mail": "✉💌📨📬📭🔠🔤🧧", "pen": "✍✏🖊🖋🖌🖍🪥", "spark": "✨🌟🌠💫", "x": "❌🚫", "heart": "❤🎀🎗💓💔💕💖💗💘💙💚💛💜💝💞🖤🤍🤎🧡🩷🫶", "star": "⭐🍮", "moon": "🌃🌑🌒🌓🌔🌕🌖🌗🌘🌙💤😪😴🛌", "home": "🌇🎒🎪🏕🏗🏛🏠🏡🏢🏦🏨🏫🏰👮💵", "food": "🌌🌮🌰🌶🌾🍅🍇🍈🍉🍊🍋🍌🍍🍎🍑🍒🍓🍔🍕🍖🍗🍘🍚🍛🍜🍝🍞🍟🍠🍣🍥🍦🍩🍪🍫🍬🍭🍯🍰🍱🍲🍳🍴🍶🍽🍿🎂🐝👓🥐🥑🥓🥔🥕🥖🥗🥘🥚🥛🥜🥝🥞🥟🥢🥣🥤🥥🥦🥨🥩🥪🥭🦋🦞🧀🧁🧃🧄🧅🧈🧋🫐🫑🫒🫓", "smile": "🌬🐭🐮🐯🐰🐱🐶🐷🐸🐹🐺🐻🐼👻👾😇😊😕😵🙂🙃🙅🙆🤒🤕🤗🤡🤦🤨🤭🥱🥲🥳🦁🦄🦊🦒🦓🧐🫣🫤🫥", "flower": "🌷🌸🌹🌺🌻🌼🏵💐💮🥀🪷🪻", "angry": "🍤🐳😈😡😤🦐", "gift": "🎁", "party": "🎆🎇🎉🎊", "balloon": "🎈", "trophy": "🎖🏅🏆🥇🥈🥉", "mic": "🎙🎤", "film": "🎞🎥🎬📹📺", "note": "🎟🏷📁📂📄📊📋📒📔📜📝📰🔖🔗🗂🗄🗑🥂🧾", "music": "🎧🎵🎶🎸🎹🎺🎻🎼📣📻🔇🔉🔊🔘🥁", "palette": "🎨", "dice": "🎮🎰🎲🎳🎴🕹🧩", "target": "🎯", "wink": "🐵🕶😉😋😌😎😏😛😜🙈🙊🤑🤓", "eye": "👀👁🔍🔎", "crown": "👑", "coin": "👛💰💳💸🛍🛒🪙", "users": "👥👫💋💑😗😘😚🤝🫂", "sad": "💀😔😞😣🥹🥺", "gem": "💍💎🔮🔷", "bulb": "💡", "chat": "💬💭🗣", "calendar": "📅📆🗓", "pin": "📌📍🧭", "book": "📕📖📚", "phone": "📞📡📱📴📵🔋🖥🖨🚗🪫", "camera": "📷📸🖼", "refresh": "🔁🔄", "lock": "🔏🔐🔒🔓", "key": "🔑🗝", "bell": "🔔🔕", "flame": "🔥🚒", "dotr": "🔴", "dotb": "🔵", "laugh": "😁😂😄😅😆😝😰🤣🤩🤪", "love": "😍🥰", "neutral": "😐😒😶🙄🤔🤫🫠", "cry": "😢😭😿", "wow": "😬😮😱😳🤯", "doto": "🟠", "doty": "🟡", "dotg": "🟢", "dotp": "🟣", "robot": "🤖"};
  var MAP = {};
  Object.keys(G).forEach(function (k) { for (var c of G[k]) MAP[c] = k; });
  ['alert', 'confirm', 'prompt'].forEach(function (f) {
    var o = window[f]; if (!o) return;
    window[f] = function (m) { var a = Array.prototype.slice.call(arguments); if (typeof m === 'string') a[0] = m.replace(RE_ALL, '').replace(/ {2,}/g, ' ').trim(); return o.apply(window, a); };
  });
  var css = '.emo{display:inline-block;position:relative;width:1.12em;height:1.12em;vertical-align:-.2em;line-height:1;flex:none;font-style:normal}' +
    '.emo::before{content:"";position:absolute;inset:0;background:currentColor;-webkit-mask:var(--m) center/contain no-repeat;mask:var(--m) center/contain no-repeat}' +
    '.emo>i{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;font-style:normal;margin:0;padding:0}.emo-x{display:inline-block;width:0;height:0;overflow:hidden;vertical-align:top;font-size:0}' +
    '.emo[data-k^=dot]::before{-webkit-mask:none;mask:none;border-radius:50%;inset:.14em;background:var(--dc)}' +
    '.emo[data-k=dotw]::before{box-shadow:inset 0 0 0 1.5px #c9c4d4}';
  Object.keys(I).forEach(function (k) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + I[k] + '</svg>';
    css += '.emo[data-k="' + k + '"]{--m:url("data:image/svg+xml,' + encodeURIComponent(svg) + '")}';
  });
  Object.keys(DOT).forEach(function (k) { css += '.emo[data-k="' + k + '"]{--dc:' + DOT[k] + '}'; });
  var st = document.createElement('style'); st.id = 'emo-css'; st.textContent = css; (document.head || document.documentElement).appendChild(st);

  var RE = /(?:[\u{1F300}-\u{1FAFF}]|[←-⇿⌀-⏿☀-➿⬀-⯿]️|[✅❌✨⚡⭐⌛⏳❤❓❗])(?:️|‍[\u{1F300}-\u{1FAFF}♀♂❤]️?|[\u{1F3FB}-\u{1F3FF}])*/gu;
  var HAS = new RegExp(RE.source, 'u');
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, OPTION: 1, SELECT: 1, CANVAS: 1, svg: 1, SVG: 1, CODE: 1, NOSCRIPT: 1, TITLE: 1 };
  function skip(el) {
    for (; el && el.nodeType === 1; el = el.parentNode) {
      if (SKIP[el.tagName] || el.isContentEditable || el.hasAttribute('data-emo-keep') || (el.classList && el.classList.contains('emo'))) return true;
    }
    return false;
  }
  function keyOf(m) { return MAP[Array.from(m)[0]] || null; }
  var SOLE = new RegExp('^\\s*(?:' + RE.source + '\\s*)+$', 'u');
  function soleEl(e) { return e.children.length === 0 ? SOLE.test(e.textContent) : (e.children.length === 1 && e.firstElementChild.classList.contains('emo') && SOLE.test(e.textContent)); }
  function unwrapIn(root) {
    root.querySelectorAll('.emo').forEach(function (s) { var i = s.querySelector('i'); s.replaceWith(document.createTextNode(i ? i.textContent : '')); });
    root.querySelectorAll('.emo-x').forEach(function (s) { s.replaceWith(document.createTextNode(s.textContent)); });
    root.normalize();
  }
  // isi pilihan/papan yang emojinya kembar (kartu memory, X/O, dll) → biarin emoji aslinya biar permainan tetap jelas
  function groupOK(el) {
    var par = el.parentNode; if (!par || par.nodeType !== 1) return true;
    if (par.hasAttribute('data-emo-keep')) return false;
    // kisi kartu/papan/stiker: ≥6 sel kembar yang isinya cuma emoji → biarin emojinya
    for (var a = el, d = 0; a && a.parentNode && a.parentNode.nodeType === 1 && d < 3; a = a.parentNode, d++) {
      var same = Array.prototype.filter.call(a.parentNode.children, function (c) { return c.tagName === a.tagName && c.className === a.className; });
      if (same.length >= 6 && a.textContent.replace(RE, '').replace(/\s+/g, '').length <= 3) { a.parentNode.setAttribute('data-emo-keep', ''); unwrapIn(a.parentNode); return false; }
    }
    var sibs = Array.prototype.filter.call(par.children, soleEl);
    if (sibs.length < 2) return true;
    var seen = {};
    for (var i = 0; i < sibs.length; i++) {
      var m = sibs[i].textContent.match(RE); if (!m) continue;
      var k = keyOf(m[0]) || 'spark:' + m[0];
      if (seen[k] && seen[k] !== m.join('')) { par.setAttribute('data-emo-keep', ''); unwrapIn(par); return false; }
      if (seen[k]) { par.setAttribute('data-emo-keep', ''); unwrapIn(par); return false; }
      seen[k] = m.join('');
    }
    return true;
  }
  function node(m, key, hide) {
    var s = document.createElement('span');
    if (hide) { s.className = 'emo-x'; s.textContent = m; return s; }
    s.className = 'emo'; s.setAttribute('data-k', key); s.setAttribute('aria-hidden', 'true');
    var i = document.createElement('i'); i.textContent = m; s.appendChild(i); return s;
  }
  function one(t) {
    var p = t.parentNode; if (!p) return;
    if (p.tagName === 'OPTION') { if (p.hasAttribute('value') && HAS.test(t.nodeValue)) t.nodeValue = t.nodeValue.replace(RE, '').replace(/\s{2,}/g, ' ').trim(); return; }
    if (skip(p)) return;
    var v = t.nodeValue; if (!HAS.test(v)) return;
    var sole = p.childNodes.length === 1 && SOLE.test(v);
    if (sole && !groupOK(p)) return;
    var out = document.createDocumentFragment(), last = 0, m; RE.lastIndex = 0;
    while ((m = RE.exec(v))) {
      if (m.index > last) out.appendChild(document.createTextNode(v.slice(last, m.index)));
      var k = keyOf(m[0]);
      var big = parseFloat(getComputedStyle(p).fontSize) >= 36 && /^(smile|laugh|sad|cry|angry|neutral|love|wow|wink|hand|user|users|spark|paw|cloud)$/.test(k || 'spark');
      out.appendChild(node(m[0], k || 'spark', big || (!k && !sole)));
      last = m.index + m[0].length;
    }
    if (last < v.length) out.appendChild(document.createTextNode(v.slice(last)));
    p.replaceChild(out, t);
  }
  function scan(root) {
    if (root.nodeType === 3) return one(root);
    if (root.nodeType !== 1 || skip(root)) return;
    var w = document.createTreeWalker(root, 4, null), n, list = [];
    while ((n = w.nextNode())) if (HAS.test(n.nodeValue)) list.push(n);
    list.forEach(one);
    var a = root.querySelectorAll ? root.querySelectorAll('[placeholder],[title],[aria-label],[alt]') : [];
    Array.prototype.forEach.call(a, function (e) {
      ['placeholder', 'title', 'aria-label', 'alt'].forEach(function (at) {
        var x = e.getAttribute(at); if (x && HAS.test(x)) e.setAttribute(at, x.replace(RE, '').replace(/\s{2,}/g, ' ').trim());
      });
    });
  }
  // halaman gabungan nyimpen isinya di <iframe srcdoc> → suntik emo.js juga ke dalamnya
  function hook(f) {
    try {
      var d = f.contentDocument; if (!SRC || !d || !d.documentElement || d.__emoHook || !d.head) return;
      d.__emoHook = 1; var s = d.createElement('script'); s.src = SRC; d.head.appendChild(s);
    } catch (e) {}
  }
  function frames(root) {
    var l = root.tagName === 'IFRAME' ? [root] : (root.querySelectorAll ? root.querySelectorAll('iframe') : []);
    Array.prototype.forEach.call(l, function (f) { if (!f.__emoL) { f.__emoL = 1; f.addEventListener('load', function () { hook(f); }); } hook(f); });
  }
  var q = [], raf = 0, obs;
  function flush() { raf = 0; var l = q; q = []; l.forEach(function (n) { if (n.isConnected) { try { scan(n); if (n.nodeType === 1) frames(n); } catch (e) {} } }); }
  function init() {
    if (document.title && HAS.test(document.title)) document.title = document.title.replace(RE, '').replace(/\s{2,}/g, ' ').trim();
    scan(document.body); frames(document.body);
    obs = new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === 'characterData') q.push(m.target);
        else m.addedNodes.forEach(function (n) { if (n.nodeType === 1 || n.nodeType === 3) q.push(n); });
      });
      if (document.readyState === 'loading') flush(); else if (!raf) raf = requestAnimationFrame(flush);
    });
    obs.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  }
  if (document.body) init();
  else {
    obs = new MutationObserver(function (ms) {
      ms.forEach(function (m) { if (m.type === 'characterData') q.push(m.target); else m.addedNodes.forEach(function (n) { if (n.nodeType === 1 || n.nodeType === 3) q.push(n); }); });
      if (document.body) flush();
    });
    obs.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
    document.addEventListener('DOMContentLoaded', function () { obs.disconnect(); init(); });
  }
})();
