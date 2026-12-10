/* emo.js — emoji → ikon garis Razara (ikut warna teks/tema). Teks emoji asli tetap ada di DOM (disembunyiin),
   jadi logika game yang baca textContent tetap jalan. Isi pilihan/papan permainan yang emojinya kembar sengaja dibiarin. */
(function () {
  if (window.__emo) return; window.__emo = 1;
  var SRC = document.currentScript && document.currentScript.src;
  if (/chat\.html$/.test(location.pathname)) return; // isi pesan = tulisan Dara/Razan sendiri
  var K = '#7a5530';
  var I = {
    heart: '<path d="M24 41S7 31 7 19a9 9 0 0 1 17-4 9 9 0 0 1 17 4c0 12-17 22-17 22z" fill="{R}"/><ellipse cx="15" cy="17" rx="2.6" ry="4.2" fill="#fff" opacity=".45" transform="rotate(-30 15 17)"/>',
    star: '<path d="M24 5l5.6 12 13 1.5-9.7 8.8 2.7 12.9L24 33l-11.6 7.2 2.7-12.9L5.4 18.5l13-1.5z" fill="{G}"/><circle cx="19" cy="17" r="2" fill="#fff" opacity=".55"/>',
    spark: '<path d="M22 6c1.5 9 5 12.5 14 14-9 1.5-12.5 5-14 14-1.5-9-5-12.5-14-14 9-1.5 12.5-5 14-14z" fill="{G}"/><path d="M36 28c.7 4 2 5.3 6 6-4 .7-5.3 2-6 6-.7-4-2-5.3-6-6 4-.7 5.3-2 6-6z" fill="{R}"/>',
    trophy: '<path d="M14 11H7c0 8 3 11 8 12M34 11h7c0 8-3 11-8 12" stroke="{e}" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M13 6h22v13a11 11 0 0 1-22 0z" fill="{G}"/><rect x="21" y="29" width="6" height="8" fill="{e}"/><rect x="14" y="36" width="20" height="6" rx="3" fill="{R}"/><ellipse cx="19" cy="14" rx="2" ry="5" fill="#fff" opacity=".45"/>',
    home: '<rect x="10" y="22" width="28" height="20" rx="3" fill="{B}"/><path d="M4 24L24 7l20 17z" fill="{R}"/><rect x="20" y="29" width="8" height="13" rx="2" fill="#fff"/>',
    flame: '<path d="M24 4c2 8 12 12 12 25a12 12 0 0 1-24 0c0-5 3-8 5-10 0 4 2 6 4 6-1-7-1-14 3-21z" fill="{O}"/><path d="M24 42a6.5 6.5 0 0 1-6.5-6.5c0-4 4-5 6.5-10 2.5 5 6.5 6 6.5 10A6.5 6.5 0 0 1 24 42z" fill="{G}"/>',
    chat: '<path d="M5 12a7 7 0 0 1 7-7h17a7 7 0 0 1 7 7v9a7 7 0 0 1-7 7H17l-8 6v-6.5A7 7 0 0 1 5 21z" fill="{B}"/><path d="M43 26a6 6 0 0 0-6-6h-3v4a8 8 0 0 1-8 8h-4a6 6 0 0 0 6 5h5l6 5v-5a6 6 0 0 0 4-5z" fill="{R}"/><circle cx="14" cy="16.5" r="2" fill="#fff"/><circle cx="20.5" cy="16.5" r="2" fill="#fff"/><circle cx="27" cy="16.5" r="2" fill="#fff"/>',
    users: '<circle cx="17" cy="15" r="7" fill="{B}"/><path d="M4 41c0-8 6-13 13-13s13 5 13 13z" fill="{B}"/><circle cx="33" cy="17" r="6" fill="{R}"/><path d="M27 29c9-2 17 3 17 12H32c0-5-1.5-9-5-12z" fill="{R}"/>',
    user: '<circle cx="24" cy="15" r="8.5" fill="{B}"/><path d="M7 43c0-10 7-16 17-16s17 6 17 16z" fill="{R}"/>',
    mail: '<rect x="5" y="10" width="38" height="28" rx="6" fill="{R}"/><path d="M8 15l16 12 16-12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    gift: '<rect x="6" y="19" width="36" height="23" rx="4" fill="{R}"/><rect x="4" y="13" width="40" height="9" rx="3" fill="{B}"/><rect x="21" y="13" width="6" height="29" fill="#fff" opacity=".85"/><path d="M24 13c-6 0-10-2-10-5s5-4 10 5zM24 13c6 0 10-2 10-5s-5-4-10 5z" fill="{G}"/>',
    camera: '<rect x="5" y="14" width="38" height="27" rx="6" fill="{B}"/><path d="M15 14l3-6h12l3 6z" fill="{P}"/><circle cx="24" cy="27" r="9.5" fill="#fff"/><circle cx="24" cy="27" r="6" fill="{R}"/>',
    moon: '<path d="M35 32A17 17 0 1 1 19 7a14 14 0 0 0 16 25z" fill="{G}"/><path d="M36 8c.6 3.4 1.8 4.6 5.2 5.2-3.4.6-4.6 1.8-5.2 5.2-.6-3.4-1.8-4.6-5.2-5.2 3.400-.6 4.600-1.800 5.200-5.200z" fill="{R}"/>',
    sun: '<circle cx="24" cy="24" r="10" fill="{G}"/><g stroke="#f0b45a" stroke-width="3.4" stroke-linecap="round"><path d="M24 5v5M24 38v5M5 24h5M38 24h5M10.5 10.5l3.500 3.500M34 34l3.500 3.500M37.500 10.500L34 14M14 34l-3.500 3.500"/></g>',
    target: '<circle cx="24" cy="24" r="19" fill="{R}"/><circle cx="24" cy="24" r="13" fill="#fff"/><circle cx="24" cy="24" r="8" fill="{R}"/><circle cx="24" cy="24" r="3" fill="#fff"/>',
    check: '<circle cx="24" cy="24" r="19" fill="{M}"/><path d="M14.500 24.500l7 7L34 17" stroke="#fff" stroke-width="4.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    x: '<circle cx="24" cy="24" r="19" fill="{R}"/><path d="M17 17l14 14M31 17L17 31" stroke="#fff" stroke-width="4.400" stroke-linecap="round"/>',
    plus: '<circle cx="24" cy="24" r="19" fill="{M}"/><path d="M24 14v20M14 24h20" stroke="#fff" stroke-width="4.400" stroke-linecap="round"/>',
    minus: '<circle cx="24" cy="24" r="19" fill="{R}"/><path d="M14 24h20" stroke="#fff" stroke-width="4.400" stroke-linecap="round"/>',
    down: '<circle cx="24" cy="24" r="19" fill="{B}"/><path d="M24 14v19M16 26l8 8 8-8" stroke="#fff" stroke-width="4.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    arrow: '<circle cx="24" cy="24" r="19" fill="{B}"/><path d="M14 24h19M26 16l8 8-8 8" stroke="#fff" stroke-width="4.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    refresh: '<circle cx="24" cy="24" r="19" fill="{M}"/><path d="M33 24a9 9 0 1 1-2.800-6.500M33 13.500V20h-6.500" stroke="#fff" stroke-width="3.800" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    dice: '<rect x="6" y="6" width="36" height="36" rx="9" fill="{P}"/><g fill="#fff"><circle cx="16" cy="16" r="3.300"/><circle cx="32" cy="16" r="3.300"/><circle cx="24" cy="24" r="3.300"/><circle cx="16" cy="32" r="3.300"/><circle cx="32" cy="32" r="3.300"/></g>',
    flower: '<g fill="{R}"><circle cx="24" cy="13" r="7.500"/><circle cx="34.500" cy="20.600" r="7.500"/><circle cx="30.500" cy="33" r="7.500"/><circle cx="17.500" cy="33" r="7.500"/><circle cx="13.500" cy="20.600" r="7.500"/></g><circle cx="24" cy="24" r="6.500" fill="{G}"/>',
    leaf: '<path d="M7 41C7 20 18 8 42 6c0 23-12 35-31 35z" fill="{M}"/><path d="M9 39L29 19" stroke="#fff" stroke-width="2.800" stroke-linecap="round" opacity=".8"/>',
    film: '<rect x="5" y="8" width="38" height="32" rx="6" fill="{P}"/><rect x="15" y="13" width="18" height="22" rx="3" fill="{G}"/><g fill="#fff" opacity=".9"><rect x="8" y="12" width="4" height="4" rx="1"/><rect x="8" y="22" width="4" height="4" rx="1"/><rect x="8" y="32" width="4" height="4" rx="1"/><rect x="36" y="12" width="4" height="4" rx="1"/><rect x="36" y="22" width="4" height="4" rx="1"/><rect x="36" y="32" width="4" height="4" rx="1"/></g>',
    bolt: '<path d="M28 4L10 27h11l-3 17 19-26H26z" fill="{G}"/>',
    lock: '<path d="M15 22v-6a9 9 0 0 1 18 0v6" stroke="{l}" stroke-width="4.400" fill="none" stroke-linecap="round"/><rect x="9" y="21" width="30" height="22" rx="6" fill="{R}"/><circle cx="24" cy="30.500" r="3" fill="#fff"/><rect x="22.700" y="31" width="2.600" height="6" rx="1.300" fill="#fff"/>',
    key: '<path d="M23 23L40 6M34 12l5 5M29 17l4 4" stroke="{e}" stroke-width="4.200" stroke-linecap="round"/><circle cx="16" cy="31" r="11" fill="{G}"/><circle cx="16" cy="31" r="4.500" fill="#fff"/>',
    pen: '<path d="M7 41l2.500-11L31 8l9 9-22 22z" fill="{G}"/><path d="M31 8l9 9 3-3a4.200 4.200 0 0 0 0-6l-3-3a4.200 4.200 0 0 0-6 0z" fill="{R}"/><path d="M7 41l2.500-11 8.500 8.500z" fill="#fff" opacity=".85"/>',
    note: '<path d="M10 5h19l9 9v29H10z" fill="{B}"/><path d="M29 5v9h9z" fill="#fff" opacity=".6"/><path d="M16 24h16M16 31h16M16 38h10" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
    mic: '<path d="M10 24a14 14 0 0 0 28 0M24 38v6" stroke="{l}" stroke-width="3.800" fill="none" stroke-linecap="round"/><rect x="16" y="5" width="16" height="27" rx="8" fill="{R}"/><ellipse cx="21" cy="12" rx="2" ry="4" fill="#fff" opacity=".45"/>',
    book: '<path d="M5 9h15a4 4 0 0 1 4 4v28a4 4 0 0 0-4-4H5z" fill="{B}"/><path d="M43 9H28a4 4 0 0 0-4 4v28a4 4 0 0 1 4-4h15z" fill="{R}"/>',
    music: '<path d="M18 33V10l22-5v23" stroke="{m}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="12" cy="34" rx="7" ry="5.500" fill="{P}"/><ellipse cx="34" cy="29" rx="7" ry="5.500" fill="{R}"/>',
    sword: '<path d="M11 37L36 12" stroke="{l}" stroke-width="5.500" stroke-linecap="round"/><path d="M37 37L12 12" stroke="{q}" stroke-width="5.500" stroke-linecap="round"/><circle cx="24" cy="24" r="4" fill="{G}"/>',
    palette: '<path d="M24 5C13 5 5 13 5 24s8 19 18 19c3 0 4-2.500 3-4.500s0-4.500 3.500-4.500H35c5 0 8-4 8-9C43 12 35 5 24 5z" fill="{G}"/><circle cx="14" cy="24" r="3.600" fill="{R}"/><circle cx="19" cy="14" r="3.600" fill="{B}"/><circle cx="30" cy="13.500" r="3.600" fill="{M}"/><circle cx="37" cy="22" r="3.600" fill="{P}"/>',
    warn: '<path d="M24 5L44 40a2.500 2.500 0 0 1-2.200 3.600H6.200A2.500 2.500 0 0 1 4 40z" fill="{O}"/><path d="M24 17v13" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="24" cy="36" r="2.400" fill="#fff"/>',
    food: '<g stroke="{l}" stroke-width="4" fill="none" stroke-linecap="round"><path d="M12 5v11a5 5 0 0 0 10 0V5M17 21v22"/></g><path d="M36 43V5c-5 3-6 10-6 17h6" stroke="{q}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    bulb: '<path d="M24 4a14 14 0 0 0-8 25.500c1.500 1.200 2 2.500 2 4.500h12c0-2 .5-3.300 2-4.500A14 14 0 0 0 24 4z" fill="{G}"/><rect x="17" y="35" width="14" height="4" rx="2" fill="{e}"/><rect x="19.500" y="40" width="9" height="4" rx="2" fill="{e}"/><ellipse cx="19" cy="14" rx="2.200" ry="4.500" fill="#fff" opacity=".5"/>',
    eye: '<path d="M3 24S11 10 24 10s21 14 21 14-8 14-21 14S3 24 3 24z" fill="{B}"/><circle cx="24" cy="24" r="9.500" fill="#fff"/><circle cx="24" cy="24" r="5.500" fill="{P}"/>',
    calendar: '<rect x="5" y="9" width="38" height="34" rx="7" fill="#fff" stroke="#ecd9e0" stroke-width="2"/><path d="M5 19v-3a7 7 0 0 1 7-7h24a7 7 0 0 1 7 7v3z" fill="{R}"/><rect x="14" y="4" width="4" height="9" rx="2" fill="{P}"/><rect x="30" y="4" width="4" height="9" rx="2" fill="{P}"/><g fill="{B}"><circle cx="16" cy="28" r="2.600"/><circle cx="24" cy="28" r="2.600"/><circle cx="32" cy="28" r="2.600"/><circle cx="16" cy="36" r="2.600"/><circle cx="24" cy="36" r="2.600"/></g>',
    party: '<path d="M6 42L15 15l18 18z" fill="{G}"/><path d="M6 42l5-14 11 11z" fill="{O}"/><circle cx="30" cy="10" r="2.800" fill="{R}"/><circle cx="41" cy="20" r="2.800" fill="{B}"/><circle cx="36" cy="6" r="2" fill="{M}"/><path d="M25 17l4-5M34 26l5-3" stroke="{P}" stroke-width="3" stroke-linecap="round"/>',
    robot: '<rect x="22.500" y="6" width="3" height="9" fill="{a}"/><circle cx="24" cy="6" r="3.200" fill="{R}"/><rect x="8" y="14" width="32" height="27" rx="9" fill="{B}"/><rect x="3" y="23" width="5" height="10" rx="2.500" fill="{P}"/><rect x="40" y="23" width="5" height="10" rx="2.500" fill="{P}"/><circle cx="17" cy="26" r="4" fill="#fff"/><circle cx="31" cy="26" r="4" fill="#fff"/><circle cx="17" cy="26" r="1.800" fill="{d}"/><circle cx="31" cy="26" r="1.800" fill="{d}"/><rect x="18" y="34" width="12" height="2.600" rx="1.300" fill="#fff"/>',
    crown: '<path d="M6 36L4 14l10 8 10-13 10 13 10-8-2 22z" fill="{G}"/><rect x="6" y="37" width="36" height="6" rx="3" fill="{e}"/><circle cx="24" cy="26" r="2.800" fill="{R}"/><circle cx="13" cy="29" r="2.200" fill="{B}"/><circle cx="35" cy="29" r="2.200" fill="{B}"/>',
    paw: '<ellipse cx="24" cy="32" rx="11" ry="9" fill="{R}"/><ellipse cx="10" cy="22" rx="4.500" ry="6" fill="{R}" transform="rotate(-15 10 22)"/><ellipse cx="38" cy="22" rx="4.500" ry="6" fill="{R}" transform="rotate(15 38 22)"/><ellipse cx="18" cy="12" rx="4.500" ry="6.500" fill="{O}"/><ellipse cx="30" cy="12" rx="4.500" ry="6.500" fill="{O}"/>',
    cloud: '<path d="M13 37a9 9 0 0 1-1.500-17.900A12 12 0 0 1 35 21a8 8 0 0 1 1 16z" fill="{B}"/><ellipse cx="19" cy="22" rx="4" ry="2.500" fill="#fff" opacity=".4"/>',
    pin: '<path d="M24 44S9 30 9 19a15 15 0 0 1 30 0c0 11-15 25-15 25z" fill="{R}"/><circle cx="24" cy="19" r="6.500" fill="#fff"/>',
    clock: '<circle cx="24" cy="24" r="19" fill="{P}"/><circle cx="24" cy="24" r="15" fill="#fff"/><path d="M24 14v10l7 4" stroke="{d}" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    coin: '<circle cx="24" cy="24" r="19" fill="{G}"/><circle cx="24" cy="24" r="13.500" fill="none" stroke="#fff" stroke-width="2.600" opacity=".8"/><path d="M24 15v18M19 20.500c0-2.500 2.200-3.500 5-3.500s5 1.200 5 3.500-2.600 3.200-5 3.800-5 1.500-5 4 2.200 3.700 5 3.700 5-1.200 5-3.500" stroke="#fff" stroke-width="2.800" fill="none" stroke-linecap="round"/>',
    phone: '<rect x="12" y="4" width="24" height="40" rx="6" fill="{P}"/><rect x="15" y="9" width="18" height="26" rx="3" fill="{B}"/><circle cx="24" cy="39.500" r="2" fill="#fff"/>',
    bell: '<path d="M24 5c-8 0-12 6-12 14v8l-4 6h32l-4-6v-8c0-8-4-14-12-14z" fill="{G}"/><path d="M19 40a5 5 0 0 0 10 0z" fill="{e}"/><ellipse cx="18" cy="17" rx="2" ry="4.500" fill="#fff" opacity=".45"/>',
    balloon: '<ellipse cx="24" cy="19" rx="13" ry="15" fill="{R}"/><ellipse cx="19" cy="13" rx="3" ry="5" fill="#fff" opacity=".45"/><path d="M21.500 33h5L24 36z" fill="{h}"/><path d="M24 36c-2 4 3 5 1 9" stroke="#c9a0ac" stroke-width="2" fill="none" stroke-linecap="round"/>',
    gem: '<path d="M13 6h22l9 12-20 24L4 18z" fill="{B}"/><path d="M4 18h40M17 6l-5 12 12 24M31 6l5 12-12 24" stroke="#fff" stroke-width="2" opacity=".7" fill="none"/>',
    hand: '<path d="M12 27V13a3 3 0 0 1 6 0v9V9a3 3 0 0 1 6 0v13V11a3 3 0 0 1 6 0v13V17a3 3 0 0 1 6 0v14c0 8-6 13-14 13-6 0-10-3-13-8l-5-8a3 3 0 0 1 5-3z" fill="{O}"/>',
    boom: '<path d="M24 3l4.500 9.500 10-4-3 10.500 9.500 4.500-9.500 4.500 3 10.500-10-4L24 45l-4.500-10.500-10 4 3-10.500L3 24l9.500-4.500-3-10.500 10 4z" fill="{O}"/><path d="M24 14l2.600 6.200 6.400-1.800-2.200 6 5 3.600-6.400 1 .4 6.600L24 35l-5.800 4.600.4-6.600-6.400-1 5-3.600-2.200-6 6.400 1.800z" fill="{G}"/>',
    run: '<path d="M5 31c0-3 2-5 5-5h8l4-9c1-2 3-3 5-2l5 3c2 1 3 3 3 5v3l7 3c2 1 3 3 3 5v2a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z" fill="{R}"/><rect x="4" y="37" width="40" height="5" rx="2.500" fill="{B}"/><path d="M25 22l4 2M23 26l4 2" stroke="#fff" stroke-width="2.400" stroke-linecap="round"/>',
    mirror: '<rect x="21" y="36" width="6" height="7" fill="{e}"/><rect x="14" y="41" width="20" height="4" rx="2" fill="{G}"/><ellipse cx="24" cy="20" rx="14" ry="17" fill="{P}"/><ellipse cx="24" cy="20" rx="10.500" ry="13.500" fill="{B}"/><path d="M18 13c2-3 5-4 7-4" stroke="#fff" stroke-width="2.600" stroke-linecap="round" opacity=".8"/>',
    wind: '<g fill="none" stroke-linecap="round" stroke-width="4.200"><path d="M5 17h22a5 5 0 1 0-5-5" stroke="{l}"/><path d="M5 26h31a5 5 0 1 1-5 5" stroke="{q}"/><path d="M5 35h14" stroke="{l}"/></g>',
    box: '<path d="M24 4l19 9v22L24 44 5 35V13z" fill="{G}"/><path d="M5 13l19 9 19-9M24 22v22" stroke="{e}" stroke-width="2.400" fill="none" stroke-linejoin="round"/><path d="M14.500 8.500l19 9v7" stroke="#fff" stroke-width="3.400" fill="none" stroke-linecap="round" opacity=".7"/>',
    jar: '<rect x="13" y="4" width="22" height="7" rx="3" fill="{P}"/><path d="M14 11h20v4c3 2 5 5 5 9v13a7 7 0 0 1-7 7H16a7 7 0 0 1-7-7V24c0-4 2-7 5-9z" fill="{B}"/><path d="M15 25c0-3 1-5 3-6" stroke="#fff" stroke-width="2.600" stroke-linecap="round" opacity=".7"/><path d="M19 33s-4-2.400-4-5a2.200 2.200 0 0 1 4-1 2.200 2.200 0 0 1 4 1c0 2.600-4 5-4 5z" fill="{R}"/>',
    mosque: '<path d="M10 24a14 14 0 0 1 28 0z" fill="{M}"/><rect x="9" y="23" width="30" height="20" rx="2" fill="{M}"/><rect x="3" y="14" width="5" height="29" rx="2" fill="{B}"/><rect x="40" y="14" width="5" height="29" rx="2" fill="{B}"/><path d="M5.500 8l2.500 6H3zM42.500 8l2.500 6h-5z" fill="{G}"/><path d="M20 43V33a4 4 0 0 1 8 0v10z" fill="#fff"/><path d="M24 4v6" stroke="{e}" stroke-width="2.400" stroke-linecap="round"/><circle cx="24" cy="4" r="2" fill="{G}"/>',
    save: '<path d="M6 9a3 3 0 0 1 3-3h25l8 8v25a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z" fill="{P}"/><rect x="13" y="6" width="18" height="11" rx="1.500" fill="#fff" opacity=".9"/><rect x="25" y="8" width="4" height="7" rx="1" fill="{P}"/><rect x="12" y="25" width="24" height="15" rx="2" fill="{B}"/>',
    health: '<path d="M24 42S7 32 7 20a9 9 0 0 1 17-4 9 9 0 0 1 17 4c0 12-17 22-17 22z" fill="{R}"/><path d="M8 24h9l3-6 5 12 3-6h12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    scooter: '<circle cx="11" cy="36" r="6.500" fill="{P}"/><circle cx="37" cy="36" r="6.500" fill="{P}"/><circle cx="11" cy="36" r="2.600" fill="#fff"/><circle cx="37" cy="36" r="2.600" fill="#fff"/><path d="M8 29c2-5 6-7 12-7h7l3-11h5" stroke="{a}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 30h17c4 0 6 2 6 6H14z" fill="{R}"/>',
    bubbles: '<circle cx="18" cy="28" r="13" fill="{B}" opacity=".9"/><circle cx="34" cy="14" r="8" fill="{R}" opacity=".9"/><circle cx="37" cy="34" r="5" fill="{P}" opacity=".9"/><path d="M11 24a7 7 0 0 1 5-5M30 11a4 4 0 0 1 3-2" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/>',
    wheel: '<path d="M14 44l10-20 10 20" stroke="{e}" stroke-width="3.400" fill="none" stroke-linecap="round"/><circle cx="24" cy="22" r="18" fill="none" stroke="{l}" stroke-width="3.400"/><path d="M24 4v36M6 22h36M11.300 9.300l25.400 25.400M36.700 9.300L11.300 34.700" stroke="{l}" stroke-width="2"/><circle cx="24" cy="4.500" r="3.800" fill="{R}"/><circle cx="41.500" cy="22" r="3.800" fill="{G}"/><circle cx="6.500" cy="22" r="3.800" fill="{M}"/><circle cx="24" cy="22" r="4" fill="{P}"/>',
    ball: '<circle cx="24" cy="24" r="19" fill="{O}"/><path d="M5.500 20c8 2 14 8 16 18.500M42.500 28c-8-2-14-8-16-18.500M10 10c9 4 19 4 28 0M10 38c9-4 19-4 28 0" stroke="#fff" stroke-width="2.400" fill="none" opacity=".8"/>',
    flag: '<rect x="8" y="4" width="4" height="40" rx="2" fill="{d}"/><path d="M12 7h26l-6 9 6 9H12z" fill="{R}"/><path d="M12 7h9v9h-9zM21 16h9v9h-9z" fill="#fff" opacity=".45"/>',
    clean: '<path d="M10 17h28l-3 23a4 4 0 0 1-4 3.500H17a4 4 0 0 1-4-3.500z" fill="{B}"/><rect x="7" y="13" width="34" height="6" rx="3" fill="{P}"/><circle cx="30" cy="9" r="4" fill="{R}" opacity=".85"/><circle cx="37" cy="6" r="2.600" fill="{M}" opacity=".85"/><path d="M17 26v10M24 26v10M31 26v10" stroke="#fff" stroke-width="2.400" stroke-linecap="round" opacity=".7"/>',
    shirt: '<path d="M16 5l-11 7 5 9 4-2v23h20V19l4 2 5-9-11-7c-1 4-4 6-8 6s-7-2-8-6z" fill="{R}"/><path d="M19 5c1 3 3 4.500 5 4.500s4-1.500 5-4.500" stroke="#fff" stroke-width="2.400" fill="none" stroke-linecap="round"/>',
    bag: '<path d="M17 13V9a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4" stroke="{e}" stroke-width="3.400" fill="none"/><rect x="6" y="13" width="36" height="28" rx="6" fill="{G}"/><rect x="6" y="22" width="36" height="4" fill="{e}"/><rect x="21" y="20" width="6" height="8" rx="1.500" fill="{R}"/>',
    drop: '<path d="M24 4C17 15 10 22 10 30a14 14 0 0 0 28 0c0-8-7-15-14-26z" fill="{R}"/><path d="M17 30a7 7 0 0 0 5 7" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>',
    tool: '<path d="M30 6a10 10 0 0 0-9.400 13.400L6 34a5 5 0 0 0 7 7l14.600-14.600A10 10 0 0 0 41 17l-6 6-6-1-1-6 6-6c-1.300-.6-2.600-1-4-1z" fill="{B}"/><circle cx="9.500" cy="37.500" r="2" fill="#fff"/>',
    shell: '<path d="M24 6c11 0 19 9 19 20 0 5-3 8-6 9H11c-3-1-6-4-6-9C5 15 13 6 24 6z" fill="{O}"/><path d="M24 35V8M24 35L14 10M24 35L34 10M24 35L7 18M24 35l17-17" stroke="#fff" stroke-width="2" opacity=".75"/><rect x="17" y="35" width="14" height="6" rx="3" fill="{R}"/>',
    pause: '<circle cx="24" cy="24" r="19" fill="{B}"/><rect x="16.500" y="15" width="5" height="18" rx="2" fill="#fff"/><rect x="26.500" y="15" width="5" height="18" rx="2" fill="#fff"/>',
    play: '<circle cx="24" cy="24" r="19" fill="{M}"/><path d="M19 15l14 9-14 9z" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>',
    smile: '<circle cx="24" cy="24" r="19" fill="{G}"/><circle cx="17" cy="20" r="2.600" fill="' + K + '"/><circle cx="31" cy="20" r="2.600" fill="' + K + '"/><path d="M15 28a10 8 0 0 0 18 0" stroke="' + K + '" stroke-width="3" fill="none" stroke-linecap="round"/>',
    laugh: '<circle cx="24" cy="24" r="19" fill="{G}"/><path d="M12 20l6-3M36 20l-6-3" stroke="' + K + '" stroke-width="3" stroke-linecap="round"/><path d="M13 27h22a11 11 0 0 1-22 0z" fill="' + K + '"/><path d="M18 34a6 4.500 0 0 1 12 0z" fill="{R}"/>',
    sad: '<circle cx="24" cy="24" r="19" fill="{G}"/><circle cx="17" cy="20" r="2.600" fill="' + K + '"/><circle cx="31" cy="20" r="2.600" fill="' + K + '"/><path d="M16 35a9 7 0 0 1 16 0" stroke="' + K + '" stroke-width="3" fill="none" stroke-linecap="round"/>',
    cry: '<circle cx="24" cy="24" r="19" fill="{G}"/><circle cx="17" cy="20" r="2.600" fill="' + K + '"/><circle cx="31" cy="20" r="2.600" fill="' + K + '"/><path d="M16 35a9 7 0 0 1 16 0" stroke="' + K + '" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M35 25c2 3 3 5 3 7a3 3 0 0 1-6 0c0-2 1-4 3-7z" fill="{B}"/>',
    angry: '<circle cx="24" cy="24" r="19" fill="{O}"/><path d="M11 15l11 5M37 15l-11 5" stroke="' + K + '" stroke-width="3.400" stroke-linecap="round"/><circle cx="17" cy="24" r="2.400" fill="' + K + '"/><circle cx="31" cy="24" r="2.400" fill="' + K + '"/><path d="M17 35h14" stroke="' + K + '" stroke-width="3" stroke-linecap="round"/>',
    neutral: '<circle cx="24" cy="24" r="19" fill="{G}"/><circle cx="17" cy="20" r="2.600" fill="' + K + '"/><circle cx="31" cy="20" r="2.600" fill="' + K + '"/><path d="M17 32h14" stroke="' + K + '" stroke-width="3" stroke-linecap="round"/>',
    love: '<circle cx="24" cy="24" r="19" fill="{G}"/><path d="M16 26s-6-3.500-6-8a3.300 3.300 0 0 1 6-1.500 3.300 3.300 0 0 1 6 1.500c0 4.500-6 8-6 8zM32 26s-6-3.500-6-8a3.300 3.300 0 0 1 6-1.500 3.300 3.300 0 0 1 6 1.500c0 4.500-6 8-6 8z" fill="{h}"/><path d="M16 31a9 7 0 0 0 16 0" stroke="' + K + '" stroke-width="3" fill="none" stroke-linecap="round"/>',
    wow: '<circle cx="24" cy="24" r="19" fill="{G}"/><circle cx="17" cy="19" r="2.800" fill="' + K + '"/><circle cx="31" cy="19" r="2.800" fill="' + K + '"/><ellipse cx="24" cy="33" rx="4" ry="5.500" fill="' + K + '"/>',
    wink: '<circle cx="24" cy="24" r="19" fill="{G}"/><circle cx="17" cy="20" r="2.600" fill="' + K + '"/><path d="M27 20h8" stroke="' + K + '" stroke-width="3" stroke-linecap="round"/><path d="M15 28a10 8 0 0 0 18 0" stroke="' + K + '" stroke-width="3" fill="none" stroke-linecap="round"/>'
  };
  var PAL = {
    def: { R: ['#f59bb3', '#d9607f'], B: ['#a3c8f2', '#5a8fcc'], P: ['#9a7fc0', '#5c4478'], G: ['#f7d58a', '#e0a84f'], M: ['#9fe0c3', '#3fa77c'], O: ['#ffc07a', '#ec8a3c'], d: '#5c4478', m: '#5c4478', l: '#8fb3de', q: '#e98ba4', e: '#e0a84f', h: '#d9607f', a: '#5a8fcc' },
    Dara: { R: ['#f8a6c4', '#d4568c'], B: ['#c9b8f5', '#8f67e3'], P: ['#b393ea', '#6a45b5'], G: ['#fadba3', '#eba75f'], M: ['#b8e6d2', '#5fb996'], O: ['#ffb89a', '#ee7b6e'], d: '#6a45b5', m: '#6a45b5', l: '#c9b8f5', q: '#ee8fb4', e: '#eba75f', h: '#d4568c', a: '#8f67e3' },
    Razan: { R: ['#96b6ff', '#4a73d6'], B: ['#a8d4ff', '#5b92e3'], P: ['#8f9be8', '#4a54b0'], G: ['#f9dc96', '#e3ab55'], M: ['#92e2d6', '#2fa3a0'], O: ['#ffcb8f', '#ee9a4a'], d: '#3f4fa3', m: '#3f4fa3', l: '#a8d4ff', q: '#7ea2f5', e: '#e3ab55', h: '#4a73d6', a: '#5b92e3' }
  };
  function palNow() {
    var h = document.documentElement, p = JSON.parse(JSON.stringify(PAL[h.getAttribute('data-user')] || PAL.def));
    if (h.classList.contains('night')) { p.P = ['#b9a2e6', '#8268c4']; p.m = '#e2d4fa'; }
    return p;
  }
  function gradDefs(p) {
    return '<defs>' + 'RBPGMO'.split('').map(function (k) { return '<linearGradient id="' + k + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + p[k][0] + '"/><stop offset="1" stop-color="' + p[k][1] + '"/></linearGradient>'; }).join('') + '</defs>';
  }
  var DOT = { dotr: '#e5484d', doto: '#f08a3c', doty: '#f2c230', dotg: '#3fae6a', dotb: '#4a7de0', dotp: '#8b5cd6', dotn: '#8a6a4f', dotk: '#333', dotw: '#fff' };
  var RE_ALL = /(?:[\u{1F300}-\u{1FAFF}]|[\u2190-\u21FF\u2300-\u23FF\u2600-\u27BF\u2B00-\u2BFF]\uFE0F|[⌚⌛⏩-⏬⏰⏳◽◾☔☕♈-♓♿⚓⚡⚪⚫⚽⚾⛄⛅⛎⛔⛪⛲⛳⛵⛺⛽✅✊✋✨❌❎❓-❕❗❤➕-➗➰➿⬛⬜⭐⭕])(?:\uFE0F|\u200D[\u{1F300}-\u{1FAFF}\u2640\u2642\u2764]\uFE0F?|[\u{1F3FB}-\u{1F3FF}])*/gu;
  var G = {"arrow": "↔↩➡⬅⬆🏹📈📲🔀", "down": "↕⏬⬇👇", "clock": "⌚⌛⏰⏱⏲⏳🕒🕓🕘🕛🕰", "paw": "⌨♟🌭🎣🐈🐉🐊🐌🐍🐑🐔🐕🐘🐙🐛🐜🐞🐟🐠🐡🐢🐣🐤🐥🐦🐧🐨🐪🐬🐭🐮🐯🐰🐱🐵🐶🐷🐸🐹🐺🐻🐼🐾🐿🕊🕷😿🦀🦁🦂🦄🦅🦆🦈🦉🦊🦌🦏🦑🦔🦗🦘🦙🦜🦟🦢🦦🦩🦭🧸🪰🪲🪳🪶🪸🪼", "play": "⏩⏭", "hand": "⏪⏫☝✊✋✌🌽🍵👂👃👆👉👋👍👏👜💆💇💪🙌🙏🤏🤞🤳🦴🦵🦶🦷🫁", "pause": "⏸", "dotk": "⏹◾⚫⬛", "dotw": "◽⚪⬜🔳", "sun": "☀⛅🌅🌤🌦", "cloud": "☁☂☔⛄⛈⛰❄🌈🌊🌋🌍🌐🌧🌨🌫🏖💧🗺", "food": "☕🌌🌮🌯🌰🌶🌾🍅🍆🍇🍈🍉🍊🍋🍌🍍🍎🍑🍒🍓🍔🍕🍖🍗🍘🍚🍛🍜🍝🍞🍟🍠🍡🍢🍣🍥🍦🍩🍪🍫🍬🍭🍯🍰🍱🍲🍳🍴🍶🍹🍽🍿🎂🐝👓🔪🥐🥑🥒🥓🥔🥕🥖🥗🥘🥚🥛🥜🥝🥞🥟🥢🥣🥤🥥🥦🥨🥩🥪🥭🥯🦋🦞🧀🧁🧂🧃🧄🧅🧇🧈🧋🫐🫑🫒🫓🫕🫘🫚", "leaf": "☘🌱🌲🌳🌴🌵🌿🍀🍂🍃🍄🎄🎋🏝🏞🤲🥬🪴🪵", "user": "♀♂♻🏊👒👤👦👧👨👩👰👴👵👶👷👸💁💂💃💈💻🕺🙇🙋🚴🚿🛁🤰🤵🤸🦸🦹🧍🧎🧑🧒🧓🧔🧘🧙🧜🧞🫃", "home": "♨♿⛪⛲⛺🌃🌆🌇🎪🏔🏕🏗🏙🏛🏠🏡🏢🏦🏨🏪🏫🏰🏺👮🖋🗻🗼🗿🚪🛋🛏🧱🪑🪟", "pin": "⚓📌📍🧭", "sword": "⚔🛡", "tool": "⚖⚙✂🎚🎛📏📐🔧🔨🛠🧮🪜", "warn": "⚠❓❔❕❗🚦", "bolt": "⚡🧲", "ball": "⚽⚾⛳🎐🎢🎱🎾🏋🏌🏐🏒🏓🏟🏸🥅", "x": "⛔❌❎🚫", "scooter": "⛴⛵⛽✈🏍🚀🚆🚉🚓🚗🚚🚢🚣🚲🛤🛳🛵🛶", "check": "✅✔", "mail": "✉💌📤📥📨📬📭📮🔠🔤🗳🧧", "pen": "✍✏🖊🖌🖍🪥", "spark": "✨🌟🌠💫🔮🪄", "heart": "❤🎀🎗💓💔💕💖💗💘💙💚💛💜💝💞🖤🤍🤎🧡🩷🪽🫶", "plus": "➕", "minus": "➖", "star": "⭐🍮🪐", "dotr": "⭕🔴", "wind": "🌀🌬💨", "moon": "🌑🌒🌓🌔🌕🌖🌗🌘🌙💤😪😴🛌", "health": "🌡🏥💊🤒🧪🧬🩹🩺", "flower": "🌷🌸🌹🌺🌻🌼🏵💐💮🥀🪷🪻", "angry": "🍤🐳💢😈😡😤🦐", "gift": "🎁🧵🧶🪢", "party": "🎆🎇🎉🎊", "balloon": "🎈", "bag": "🎒💼🧳", "book": "🎓📕📖📚", "trophy": "🎖🏅🏆💯🔢🥇🥈🥉", "mic": "🎙🎤", "film": "🎞🎥🎬🎭📹📺", "note": "🎟🏷📁📂📄📊📋📒📔📜📝📰🔖🔗🔣🗂🗄🥂🧾", "wheel": "🎠🎡", "music": "🎧🎵🎶🎸🎹🎺🎻🎼📣📻🔇🔉🔊🔘🥁🪀🪈", "palette": "🎨", "shirt": "🎩👔👕👖👗💄🧢🧣🧤🧥🩰", "dice": "🎮🎰🎲🎳🎴🕹🧩", "target": "🎯", "flag": "🏁🏳🚩", "run": "🏃👟🚶", "bulb": "🏮💡🕯🧠", "shell": "🐚", "eye": "👀👁🔍🔎🔬🔭🕵🧿", "crown": "👑", "coin": "👛💰💳💵💸🛍🛒🤑🪙", "users": "👥👫💋💑😗😘😚🤝🫂", "smile": "👻👾😇😊😕😵🙂🙃🙅🙆🤕🤗🤡🤨🤭🥱🥲🥳🦒🦓🧐🫣🫤🫥", "sad": "💀😔😞😣🥹🥺", "gem": "💍💎🔷🧊", "boom": "💣💥", "drop": "💦🩸", "chat": "💬💭🗣🗯", "save": "💾", "calendar": "📅📆🗓", "phone": "📞📡📱📳📴📵📶📼🔆🔋🖥🖨🪫", "box": "📦", "camera": "📷📸🖼", "mosque": "📿🕌", "refresh": "🔁🔄", "lock": "🔏🔐🔒🔓", "key": "🔑🗝", "bell": "🔔🔕", "flame": "🔥🚒", "dotb": "🔵🟦", "wink": "🕶😉😋😌😎😏😛😜🙈🙊🤓", "clean": "🗑🧹🧺🧽🪣", "laugh": "😁😂😄😅😆😝😰🤣🤩🤪", "love": "😍🥰", "neutral": "😐😒😶🙄🤔🤦🤫🤷🫠", "cry": "😢😭", "wow": "😬😮😱😳🤯", "doto": "🟠", "doty": "🟡🟨", "dotg": "🟢🟩", "dotp": "🟣🟪", "dotn": "🟫", "robot": "🤖", "mirror": "🪞", "jar": "🫙", "bubbles": "🫧"};
  var MAP = {};
  Object.keys(G).forEach(function (k) { for (var c of G[k]) MAP[c] = k; });
  ['alert', 'confirm', 'prompt'].forEach(function (f) {
    var o = window[f]; if (!o) return;
    window[f] = function (m) { var a = Array.prototype.slice.call(arguments); if (typeof m === 'string') a[0] = m.replace(RE_ALL, '').replace(/ {2,}/g, ' ').trim(); return o.apply(window, a); };
  });
  var css = '.emo{display:inline-block;position:relative;width:1.2em;height:1.2em;vertical-align:-.25em;line-height:1;flex:none;font-style:normal}' +
    '.emo::before{content:"";position:absolute;inset:0;background:var(--m) center/contain no-repeat}' +
    '.emo>i{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;font-style:normal;margin:0;padding:0}.emo-x{display:inline-block;width:0;height:0;overflow:hidden;vertical-align:top;font-size:0}' +
    '.emo[data-k^=dot]::before{border-radius:50%;inset:.14em;background:var(--dc)}' +
    '.emo[data-k=dotw]::before{box-shadow:inset 0 0 0 1.5px #c9c4d4}';
  // aturan CSS ikon dibuat pas ikonnya dipakai (bukan 60 sekaligus) → Beranda lebih ringan
  var iconKey = '', iconSt, iconPal, iconDefs, iconDone = {};
  function iconRule(k) {
    if (iconDone[k] || !I[k]) return; iconDone[k] = 1;
    var p = iconPal, body = I[k].replace(/\{([RBPGMO])\}/g, 'url(#$1)').replace(/\{([dmlqehaK])\}/g, function (_, c) { return p[c]; });
    iconSt.appendChild(document.createTextNode('.emo[data-k="' + k + '"]{--m:url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">' + iconDefs + body + '</svg>') + '")}'));
  }
  function iconCss() {
    var p = palNow(), key = JSON.stringify(p); if (key === iconKey) return; iconKey = key;
    iconPal = p; iconDefs = gradDefs(p);
    if (!iconSt) { iconSt = document.createElement('style'); iconSt.id = 'emo-css-i'; (document.head || document.documentElement).appendChild(iconSt); }
    var used = Object.keys(iconDone); iconDone = {}; iconSt.textContent = '';
    used.forEach(iconRule);
  }
  iconCss();
  new MutationObserver(iconCss).observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-user'] });
  Object.keys(DOT).forEach(function (k) { css += '.emo[data-k="' + k + '"]{--dc:' + DOT[k] + '}'; });
  var st = document.createElement('style'); st.id = 'emo-css'; st.textContent = css; (document.head || document.documentElement).appendChild(st);

  var RE = /(?:[\u{1F300}-\u{1FAFF}]|[←-⇿⌀-⏿☀-➿⬀-⯿]️|[⌚⌛⏩-⏬⏰⏳◽◾☔☕♈-♓♿⚓⚡⚪⚫⚽⚾⛄⛅⛎⛔⛪⛲⛳⛵⛺⛽✅✊✋✨❌❎❓-❕❗❤➕-➗➰➿⬛⬜⭐⭕])(?:️|‍[\u{1F300}-\u{1FAFF}♀♂❤]️?|[\u{1F3FB}-\u{1F3FF}])*/gu;
  var HAS = new RegExp(RE.source, 'u');
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, OPTION: 1, SELECT: 1, CANVAS: 1, svg: 1, SVG: 1, CODE: 1, NOSCRIPT: 1, TITLE: 1 };
  function skip(el) {
    for (; el && el.nodeType === 1; el = el.parentNode) {
      if (SKIP[el.tagName] || (el.hasAttribute('contenteditable') && el.getAttribute('contenteditable') !== 'false') || el.hasAttribute('data-emo-keep') || (el.classList && el.classList.contains('emo'))) return true;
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
    iconRule(key); s.className = 'emo'; s.setAttribute('data-k', key); s.setAttribute('aria-hidden', 'true');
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
      var big = false;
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
