/* 夏相《影戏院》美术核心：8 槽位网格、皮影/哑伶/胶片/脸谱等私有组件、道具图标、露点 */
(function (root) {
  'use strict';
  var Art = root.Art, SP = Art.SP;
  var G = Art.G = {};
  G.S = { A: [80, 234, 184, 354], B: [286, 86, 220, 196], C: [286, 304, 220, 282], D: [534, 270, 256, 316], E: [816, 86, 196, 180], F: [834, 286, 170, 300], G: [1034, 230, 172, 358], H: [534, 86, 256, 158] };

  G.base = function (w1, w2, wn, seed) {
    var o = Art.shell({ kind: 'normal', wall1: w1, wall2: w2, wain: wn, seed: seed || 21 });
    o += '<rect x="0" y="52" width="1280" height="14" fill="#5d1b13" stroke="#1f0b07" stroke-width="2"/><rect x="0" y="64" width="1280" height="3" fill="#c99a4b" opacity=".65"/>';
    o += '<ellipse cx="640" cy="612" rx="560" ry="26" fill="#000" opacity=".18"/>';
    return o;
  };
  G.sunbeams = function (x, y, w) {
    return '<polygon points="' + x + ',' + y + ' ' + (x + w) + ',' + y + ' ' + (x + w + 150) + ',588 ' + (x - 90) + ',588" fill="#fff1c2" opacity=".06"/>' +
      '<polygon points="' + (x + 20) + ',' + y + ' ' + (x + w - 30) + ',' + y + ' ' + (x + w + 60) + ',588 ' + (x - 20) + ',588" fill="#ffe9a8" opacity=".05"/>';
  };

  // 与引擎 slock 轮子完全一致的符文图形（中心在 cx,cy）
  G.sym = function (name, cx, cy, size) {
    var s = '';
    if (name === 'sun') s = '<circle r="14" fill="#f0cf7c" stroke="#1c140a" stroke-width="3"/><g stroke="#f0cf7c" stroke-width="4" stroke-linecap="round"><line x1="0" y1="-25" x2="0" y2="-19"/><line x1="0" y1="19" x2="0" y2="25"/><line x1="-25" y1="0" x2="-19" y2="0"/><line x1="19" y1="0" x2="25" y2="0"/><line x1="14" y1="-14" x2="18" y2="-18"/><line x1="-14" y1="14" x2="-18" y2="18"/><line x1="14" y1="14" x2="18" y2="18"/><line x1="-14" y1="-14" x2="-18" y2="-18"/></g>';
    else if (name === 'moon') s = '<path d="M 12 -24 A 25 25 0 1 0 12 24 A 19 19 0 1 1 12 -24 Z" fill="#e8dbb0" stroke="#1c140a" stroke-width="3"/>';
    else if (name === 'wave') s = '<path d="M -24 -10 Q -12 -22 0 -10 T 24 -10 M -24 6 Q -12 -6 0 6 T 24 6" fill="none" stroke="#8fd0dc" stroke-width="5" stroke-linecap="round"/>';
    else if (name === 'tri') s = '<polygon points="0,-24 24,20 -24,20" fill="#c9a24e" stroke="#1c140a" stroke-width="3.5" stroke-linejoin="round"/>';
    else if (name === 'cross') s = '<path d="M -7 -24 L 7 -24 L 7 -7 L 24 -7 L 24 7 L 7 7 L 7 24 L -7 24 L -7 7 L -24 7 L -24 -7 L -7 -7 Z" fill="#d8d2c2" stroke="#1c140a" stroke-width="3"/>';
    else if (name === 'star') s = '<polygon points="0,-26 7,-7 26,0 7,7 0,26 -7,7 -26,0 -7,-7" fill="#f0cf7c" stroke="#1c140a" stroke-width="3"/>';
    else if (name === 'diamond') s = '<polygon points="0,-24 20,0 0,24 -20,0" fill="#d8b46a" stroke="#1c140a" stroke-width="3"/>';
    else s = '<ellipse rx="24" ry="14" fill="#efe5cb" stroke="#1c140a" stroke-width="3"/><circle r="8" fill="#14110d"/>';
    return '<g transform="translate(' + cx + ',' + cy + ') scale(' + ((size || 48) / 64) + ')">' + s + '</g>';
  };

  G.dots = function (cx, cy, n, col, r, perRow) {
    var pr = perRow || 4, o = '', rad = r || 4.5, step = rad * 2.9;
    var rows = Math.ceil(n / pr);
    for (var i = 0; i < n; i++) {
      var rr = Math.floor(i / pr), cc = i % pr, inRow = (rr === rows - 1) ? (n - rr * pr) : pr;
      var x = cx + (cc - (inRow - 1) / 2) * step, y = cy + (rr - (rows - 1) / 2) * step;
      o += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + rad + '" fill="' + (col || '#2b1b0e') + '"/>';
    }
    return o;
  };

  G.cubeGold = function (cx, cy, size, glow) {
    var s = size || 80, w = s * 0.5, h = s * 0.3;
    return '<g transform="translate(' + cx + ',' + cy + ')">' +
      (glow !== false ? '<circle r="' + (s * 0.95).toFixed(1) + '" fill="#e8b44c" opacity=".26" filter="url(#blur14)"/>' : '') +
      '<polygon points="0,' + (-h * 2) + ' ' + (w * 2) + ',' + (-h) + ' 0,0 ' + (-w * 2) + ',' + (-h) + '" fill="#5c5566" stroke="#e8bd62" stroke-width="3" stroke-linejoin="round"/>' +
      '<polygon points="' + (-w * 2) + ',' + (-h) + ' 0,0 0,' + (h * 2) + ' ' + (-w * 2) + ',' + h + '" fill="#2f2a36" stroke="#e8bd62" stroke-width="3" stroke-linejoin="round"/>' +
      '<polygon points="0,0 ' + (w * 2) + ',' + (-h) + ' ' + (w * 2) + ',' + h + ' 0,' + (h * 2) + '" fill="#46404f" stroke="#e8bd62" stroke-width="3" stroke-linejoin="round"/></g>';
  };

  // 皮影偶（中心 cx,cy，sc=1 高约 185）
  G.puppet = function (cx, cy, sc, opt) {
    opt = opt || {}; var kind = opt.kind || 'carved', sx = opt.flip ? -sc : sc, o = '<g transform="translate(' + cx + ',' + cy + ') scale(' + sx + ',' + sc + ')">';
    var col = kind === 'black' ? '#14100d' : (kind === 'ink' ? '#9c7748' : '#c99b63');
    var edge = kind === 'black' ? '#c99a4b' : '#22160c';
    o += '<g stroke="' + edge + '" stroke-width="3" stroke-linejoin="round" fill="' + col + '">';
    o += '<path d="M -13 30 L -25 64 L -20 96 L -8 96 L -4 64 L 2 32 Z"/><path d="M 10 30 L 18 62 L 26 94 L 14 96 L 6 66 L -2 32 Z"/>';
    o += '<path d="M -24 -32 L 24 -32 L 31 28 Q 0 38 -30 28 Z"/>';
    o += '<path d="M -26 -26 L -50 -4 L -56 20 L -45 23 L -37 0 L -19 -14 Z"/><path d="M 25 -26 L 48 -14 L 62 -34 L 70 -29 L 55 -4 L 32 -14 Z"/>';
    o += '</g>';
    // 镂空刻花
    var cut = kind === 'black' ? '#3d2c1c' : '#f0dcb4';
    o += '<g fill="' + cut + '" opacity="' + (kind === 'black' ? 0.35 : 0.65) + '"><circle cx="0" cy="-12" r="6"/><circle cx="-13" cy="6" r="4"/><circle cx="13" cy="6" r="4"/><polygon points="0,8 7,18 0,26 -7,18"/></g>';
    // 关节铆钉
    var pts = [[-13, 30], [-14, 63], [10, 30], [16, 62], [-26, -25], [-48, -4], [-52, 19], [25, -25], [49, -14], [64, -32]];
    pts.forEach(function (p) { o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#e8bd62" stroke="#23160b" stroke-width="1.8"/>'; });
    // 头面
    var hc = kind === 'red' ? '#c93828' : (kind === 'ink' ? '#1e1814' : (kind === 'black' ? '#120e0b' : '#dfb882'));
    o += '<path d="M -10 -34 L -16 -58 C -22 -78 -4 -88 8 -80 L 16 -72 L 30 -68 L 20 -58 L 23 -45 L 10 -34 Z" fill="' + hc + '" stroke="' + edge + '" stroke-width="3"/>';
    o += '<path d="M -14 -76 C -26 -96 -2 -102 4 -86 C 14 -100 26 -88 12 -78 Z" fill="' + (kind === 'black' ? '#2b2016' : '#8a241a') + '" stroke="#1d120a" stroke-width="2.5"/>';
    if (kind === 'red') o += '<path d="M 2 -66 L 14 -70" stroke="#f0cf7c" stroke-width="3"/><circle cx="12" cy="-52" r="4" fill="#e8bd62"/><circle cx="8" cy="-63" r="2.5" fill="#120c08"/>';
    else if (kind === 'ink') o += '<path d="M 0 -68 L 14 -71 M 2 -50 L 16 -50" stroke="#e8dab6" stroke-width="2.6"/><circle cx="9" cy="-63" r="2.5" fill="#e8dab6"/>';
    else o += '<ellipse cx="8" cy="-63" rx="4.5" ry="2.6" fill="' + (kind === 'blank' ? 'none' : '#1b120b') + '" stroke="#4a2e16" stroke-width="1.5"/>';
    // 操纵杆
    o += '<line x1="68" y1="-80" x2="64" y2="-32" stroke="#4a301a" stroke-width="2.5"/><line x1="-4" y1="-112" x2="-52" y2="19" stroke="#3b2a1b" stroke-width="1" opacity=".3"/>';
    return o + '</g>';
  };

  // 哑伶（白瓷面具红腮黑线缝嘴白衣，脚底 footY，sc=1 高约 345）
  G.mime = function (cx, footY, sc, opt) {
    opt = opt || {}; var o = '<g transform="translate(' + cx + ',' + footY + ') scale(' + sc + ')">';
    o += '<ellipse cx="0" cy="3" rx="64" ry="10" fill="#000" opacity=".42"/>';
    o += '<path d="M -36 -272 L 36 -272 C 44 -190 52 -90 58 0 L -58 0 C -52 -90 -44 -190 -36 -272 Z" fill="#e9e3d4" stroke="#2a241d" stroke-width="3.5"/>';
    o += '<path d="M -20 -264 L -10 0 M 18 -264 L 12 0" stroke="#bfb6a4" stroke-width="4" opacity=".7"/>';
    o += '<path d="M -56 -8 L 56 -8 L 58 0 L -58 0 Z" fill="#8a241a"/><rect x="-38" y="-198" width="76" height="16" fill="#8a241a" stroke="#2b1510" stroke-width="2"/><rect x="-9" y="-200" width="18" height="20" rx="3" fill="url(#brassG)" stroke="#24180b" stroke-width="2"/>';
    o += '<path d="M -36 -268 C -64 -240 -74 -196 -68 -154 L -44 -150 L -32 -228 Z M 36 -268 C 64 -240 74 -196 68 -154 L 44 -150 L 32 -228 Z" fill="#ded7c6" stroke="#2a241d" stroke-width="3"/>';
    if (opt.tray) o += '<ellipse cx="0" cy="-152" rx="48" ry="9" fill="#d8d2c4" stroke="#2a241d" stroke-width="3"/><ellipse cx="0" cy="-154" rx="40" ry="5" fill="#b5ad9c"/>';
    else o += '<ellipse cx="-52" cy="-146" rx="10" ry="14" fill="#efe8da" stroke="#2a241d" stroke-width="2.5"/><ellipse cx="52" cy="-146" rx="10" ry="14" fill="#efe8da" stroke="#2a241d" stroke-width="2.5"/>';
    o += '<ellipse cx="0" cy="-286" rx="30" ry="12" fill="#221d18"/>';
    // 白瓷面具 + 红腮 + 黑线缝嘴
    o += '<path d="M -24 -312 C -24 -340 24 -340 24 -312 C 25 -286 14 -272 0 -270 C -14 -272 -25 -286 -24 -312 Z" fill="#f4efe4" stroke="#332c22" stroke-width="3"/>';
    o += '<path d="M -24 -320 C -14 -338 14 -338 24 -320" stroke="#26211c" stroke-width="5" fill="none"/><ellipse cx="0" cy="-332" rx="27" ry="7.5" fill="#1e1a16" stroke="#0d0b09" stroke-width="2"/><circle cx="7" cy="-339" r="3.8" fill="#b33124"/>';
    o += '<ellipse cx="-10" cy="-311" rx="4" ry="6.5" fill="#14110d" transform="rotate(10 -10 -311)"/><ellipse cx="10" cy="-311" rx="4" ry="6.5" fill="#14110d" transform="rotate(-10 10 -311)"/>';
    o += '<circle cx="-14" cy="-297" r="6.5" fill="#c84b3c" opacity=".82"/><circle cx="14" cy="-297" r="6.5" fill="#c84b3c" opacity=".82"/>';
    o += '<path d="M -10 -288 Q 0 -284 10 -288" stroke="#14110d" stroke-width="2.5" fill="none"/>';
    for (var i = -2; i <= 2; i++) o += '<line x1="' + i * 4.5 + '" y1="-292" x2="' + i * 4.5 + '" y2="-283" stroke="#14110d" stroke-width="1.6"/>';
    o += '<path d="M -6 -328 L -2 -320 L -5 -316" stroke="#9d9584" stroke-width="1.3" fill="none"/>';
    return o + '</g>';
  };

  G.reel = function (cx, cy, r, opt) {
    opt = opt || {}; var full = opt.full === undefined ? 0.6 : opt.full, col = opt.col || '#8d9598';
    var o = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#24282a" stroke="#121516" stroke-width="3"/>';
    if (full > 0.05) o += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * (0.45 + 0.42 * full)).toFixed(1) + '" fill="#1c1410" stroke="#4a3422" stroke-width="2"/>';
    o += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.48).toFixed(1) + '" fill="#3a4043" stroke="' + col + '" stroke-width="3"/>';
    for (var i = 0; i < 5; i++) {
      var a = (i * 72 - 90) * Math.PI / 180, x = cx + Math.cos(a) * r * 0.33, y = cy + Math.sin(a) * r * 0.33;
      o += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (r * 0.14).toFixed(1) + '" fill="#111" stroke="' + col + '" stroke-width="1.5"/>';
    }
    o += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.13).toFixed(1) + '" fill="#d8b46a" stroke="#1c140a" stroke-width="2"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + col + '" stroke-width="3.5"/>';
    return o;
  };

  G.filmStrip = function (x, y, w, h, col) {
    var o = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (col || '#2a1e15') + '" stroke="#120c07" stroke-width="2"/>';
    for (var sx = x + 6; sx < x + w - 8; sx += 14) {
      o += '<rect x="' + sx + '" y="' + (y + 3) + '" width="7" height="5" fill="#d8c9a6"/><rect x="' + sx + '" y="' + (y + h - 8) + '" width="7" height="5" fill="#d8c9a6"/>';
    }
    for (var fx = x + 8; fx < x + w - 22; fx += 30) o += '<rect x="' + fx + '" y="' + (y + 12) + '" width="22" height="' + (h - 24) + '" fill="#6e4b2e" opacity=".55" stroke="#140d08" stroke-width="1.5"/>';
    return o;
  };

  G.mask = function (cx, cy, sc, kind) {
    var o = '<g transform="translate(' + cx + ',' + cy + ') scale(' + sc + ')">';
    var bg = kind === 'red' ? '#b33124' : (kind === 'ink' ? '#1d1815' : (kind === 'white' ? '#f2ede2' : '#d9b382'));
    o += '<path d="M 0 -34 C 20 -34 27 -20 26 -4 C 25 14 14 32 0 35 C -14 32 -25 14 -26 -4 C -27 -20 -20 -34 0 -34 Z" fill="' + bg + '" stroke="#1b120c" stroke-width="3.5"/>';
    if (kind === 'red') {
      o += '<path d="M -20 -12 L -5 -18 M 20 -12 L 5 -18" stroke="#18100b" stroke-width="5" stroke-linecap="round"/><ellipse cx="-10" cy="-6" rx="6" ry="3.5" fill="#f5e8c8"/><ellipse cx="10" cy="-6" rx="6" ry="3.5" fill="#f5e8c8"/><circle cx="-10" cy="-6" r="2.5" fill="#111"/><circle cx="10" cy="-6" r="2.5" fill="#111"/>';
      o += '<polygon points="0,-29 6,-20 0,-14 -6,-20" fill="#f0cf7c" stroke="#1b120c" stroke-width="1.5"/><path d="M -12 14 Q 0 24 12 14 M -18 4 Q -14 10 -16 14 M 18 4 Q 14 10 16 14" stroke="#18100b" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
    } else if (kind === 'ink') {
      o += '<path d="M -21 -14 L -4 -8 M 21 -14 L 4 -8" stroke="#efe6d0" stroke-width="4" stroke-linecap="round"/><ellipse cx="-10" cy="-2" rx="6" ry="3" fill="#efe6d0"/><ellipse cx="10" cy="-2" rx="6" ry="3" fill="#efe6d0"/>';
      o += '<path d="M -16 6 L -10 16 M 16 6 L 10 16 M -11 20 L 11 20 M -14 -24 L 14 -24" stroke="#efe6d0" stroke-width="2.6" stroke-linecap="round"/>';
    } else if (kind === 'white') {
      o += '<ellipse cx="-9" cy="-6" rx="3.5" ry="5" fill="#14110d"/><ellipse cx="9" cy="-6" rx="3.5" ry="5" fill="#14110d"/><circle cx="-13" cy="7" r="5" fill="#c84b3c" opacity=".8"/><circle cx="13" cy="7" r="5" fill="#c84b3c" opacity=".8"/><path d="M -8 14 L 8 14" stroke="#14110d" stroke-width="2.5"/>';
    } else o += '<ellipse cx="-9" cy="-5" rx="5" ry="3" fill="#3b2612"/><ellipse cx="9" cy="-5" rx="5" ry="3" fill="#3b2612"/><path d="M -8 16 L 8 16" stroke="#6e4a24" stroke-width="2" stroke-dasharray="3 3"/>';
    return o + '</g>';
  };

  G.poster = function (cx, cy, w, h, variant) {
    var x = cx - w / 2, y = cy - h / 2, o = '<rect x="' + (x + 4) + '" y="' + (y + 5) + '" width="' + w + '" height="' + h + '" fill="#000" opacity=".32"/>';
    o += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#d8c299" stroke="#3a2414" stroke-width="4"/><rect x="' + (x + 7) + '" y="' + (y + 7) + '" width="' + (w - 14) + '" height="' + (h - 14) + '" fill="none" stroke="#8a241a" stroke-width="3"/>';
    o += '<rect x="' + (x + 12) + '" y="' + (y + 12) + '" width="' + (w - 24) + '" height="24" fill="#8a241a"/>';
    o += Art.txt(cx, y + 30, variant === 2 ? '无 脸' : '影 戏', 18, '#f2dfb4', 'font-weight="bold"');
    if (variant === 1) { o += G.mask(cx, cy + 4, Math.min(w, h) / 72, 'ink') + G.reel(cx + w * 0.27, cy + h * 0.2, Math.min(w, h) * 0.14, { full: 0.5 }); }
    else if (variant === 2) { o += G.cubeGold(cx, cy + 6, Math.min(w, h) * 0.42, false); o += '<circle cx="' + cx + '" cy="' + (cy + 6) + '" r="' + (Math.min(w, h) * 0.34) + '" fill="none" stroke="#8a241a" stroke-width="2.5"/>'; }
    else {
      o += '<circle cx="' + cx + '" cy="' + (cy + 4) + '" r="' + (Math.min(w, h) * 0.28) + '" fill="#c8452c" opacity=".85"/>';
      o += G.puppet(cx - 4, cy + 8, Math.min(w, h) / 250, { kind: 'black' });
    }
    return o;
  };

  G.mirrorC = function (cx, cy, w, h, tilt, lensOn) {
    return '<g transform="rotate(' + (tilt || -8) + ' ' + cx + ' ' + cy + ')">' +
      '<ellipse cx="' + (cx + 5) + '" cy="' + (cy + 6) + '" rx="' + w / 2 + '" ry="' + h / 2 + '" fill="#000" opacity=".3"/>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + w / 2 + '" ry="' + h / 2 + '" fill="#6e4f27" stroke="#1e150a" stroke-width="4"/>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (w / 2 - 9) + '" ry="' + (h / 2 - 10) + '" fill="' + (lensOn ? '#1e4f68' : '#3d4a48') + '" stroke="#c99a4b" stroke-width="3"/>' +
      '<path d="M ' + (cx - w * 0.28) + ' ' + (cy + h * 0.22) + ' L ' + (cx + w * 0.16) + ' ' + (cy - h * 0.28) + '" stroke="' + (lensOn ? '#7ce4ff' : '#cfd8ce') + '" stroke-width="6" opacity="' + (lensOn ? 0.5 : 0.22) + '" stroke-linecap="round"/>' +
      '<path d="M ' + (cx - w * 0.1) + ' ' + (cy + h * 0.32) + ' L ' + (cx + w * 0.28) + ' ' + (cy - h * 0.08) + '" stroke="#e8f0e8" stroke-width="3" opacity=".14" stroke-linecap="round"/></g>';
  };

  // Plib 控制台（占满 D 槽位：顶灯 + 斜面 + 专属徽标）
  G.stand = function (cx, accent, iconFn, solved) {
    var o = SP.puzzleStand(cx, 306, 236, 280, accent, solved);
    o += '<rect x="' + (cx - 11) + '" y="280" width="22" height="26" rx="4" fill="#2b2419" stroke="#120e08" stroke-width="2.5"/><circle cx="' + cx + '" cy="288" r="6" fill="' + (solved ? '#8ef0a0' : accent) + '"/>';
    o += '<rect x="' + (cx - 84) + '" y="394" width="168" height="96" rx="6" fill="#1d2621" stroke="' + accent + '" stroke-width="2.5" opacity=".92"/>';
    o += iconFn(cx, 442);
    for (var i = -2; i <= 2; i++) o += '<circle cx="' + (cx + i * 30) + '" cy="356" r="4" fill="' + (solved || i < 0 ? accent : '#3b453f') + '" opacity=".85"/>';
    return o;
  };

  // 64×64 道具图标（全部独立造型）
  var II = Art.ITEM_ICONS;
  II._default = function () { return '<circle cx="32" cy="32" r="20" fill="#c99a4b" stroke="#1a1209" stroke-width="3"/>'; };
  II.blue_glass = function () { return '<polygon points="20,8 52,14 56,42 34,56 10,46 12,20" fill="#3aa8e8" stroke="#1a2630" stroke-width="3"/><polygon points="20,14 40,18 24,42" fill="#a6ecff" opacity=".55"/><path d="M14 36 L38 12" stroke="#e6fbff" stroke-width="3" stroke-linecap="round"/>'; };
  II.brass_rim = function () { return '<circle cx="32" cy="32" r="24" fill="#c99a4b" stroke="#2b1b0c" stroke-width="3"/><circle cx="32" cy="32" r="16" fill="#1b1610" stroke="#f0cf7c" stroke-width="2.5"/><g fill="#5c3d18"><circle cx="32" cy="11" r="2.5"/><circle cx="32" cy="53" r="2.5"/><circle cx="11" cy="32" r="2.5"/><circle cx="53" cy="32" r="2.5"/></g>'; };
  II.blue_lens = function () { return '<g transform="rotate(-25 32 32)"><rect x="28" y="46" width="8" height="16" rx="3" fill="#5a3b1e" stroke="#1c1209" stroke-width="2"/><circle cx="32" cy="28" r="21" fill="#2c8fd6" stroke="#c99a4b" stroke-width="5"/><circle cx="32" cy="28" r="17" fill="#5cc6ff" opacity=".55"/><path d="M22 36 L38 18" stroke="#e8fbff" stroke-width="3.5" stroke-linecap="round"/></g>'; };
  II.knife = function () { return '<g transform="rotate(-38 32 32)"><polygon points="28,6 38,6 36,34 30,38" fill="#cfd8d8" stroke="#1c2224" stroke-width="2.5"/><path d="M33 10 L32 32" stroke="#fff" stroke-width="2"/><rect x="25" y="34" width="14" height="6" fill="#d8b46a" stroke="#2b1b0c" stroke-width="2"/><rect x="27" y="40" width="10" height="20" rx="3" fill="#4a2e18" stroke="#1c1209" stroke-width="2.5"/></g>'; };
  II.puppet_blank = function () { return G.puppet(32, 32, 0.27, { kind: 'blank' }); };
  II.puppet_carved = function () { return G.puppet(32, 32, 0.27, { kind: 'carved' }); };
  II.puppet_red = function () { return G.puppet(32, 32, 0.27, { kind: 'red' }); };
  II.face_red = function () { return G.mask(32, 32, 0.76, 'red'); };
  II.face_ink = function () { return G.mask(32, 32, 0.76, 'ink'); };
  II.pole = function () { return '<g transform="rotate(-32 32 32)"><rect x="28" y="4" width="8" height="56" rx="3" fill="#c9a468" stroke="#2b1d0d" stroke-width="2.5"/><line x1="28" y1="20" x2="36" y2="20" stroke="#6e4f26" stroke-width="2.5"/><line x1="28" y1="42" x2="36" y2="42" stroke="#6e4f26" stroke-width="2.5"/></g>'; };
  II.hook_head = function () { return '<path d="M 22 52 L 26 24 C 28 10 48 10 50 24 C 51 33 43 37 38 33" fill="none" stroke="#1a1e20" stroke-width="11" stroke-linecap="round"/><path d="M 22 52 L 26 24 C 28 10 48 10 50 24 C 51 33 43 37 38 33" fill="none" stroke="#7c8587" stroke-width="6.5" stroke-linecap="round"/><rect x="15" y="48" width="14" height="10" rx="2" fill="#c99a4b" stroke="#24180b" stroke-width="2.5"/>'; };
  II.long_hook = function () { return '<g transform="rotate(-28 32 32)"><rect x="29" y="22" width="7" height="38" fill="#c9a468" stroke="#2b1d0d" stroke-width="2.5"/><path d="M 32 24 L 32 12 C 32 4 46 4 46 13 C 46 19 40 20 38 17" fill="none" stroke="#5b6568" stroke-width="6" stroke-linecap="round"/><rect x="26" y="20" width="13" height="8" fill="#b33124" stroke="#2b1b0c" stroke-width="2"/></g>'; };
  II.key_stair = function () { return '<g transform="rotate(-30 32 32)"><rect x="21" y="6" width="22" height="20" rx="4" fill="#d8b46a" stroke="#2b1b0c" stroke-width="3"/><rect x="27" y="11" width="10" height="9" fill="#1b140c"/><rect x="29" y="26" width="6" height="32" fill="#d8b46a" stroke="#2b1b0c" stroke-width="2.5"/><path d="M35 42 L44 42 L44 47 L35 47 M35 52 L46 52 L46 58 L35 58" fill="#d8b46a" stroke="#2b1b0c" stroke-width="2"/></g>'; };
  II.reel_a = function () { return G.reel(32, 30, 23, { full: 0.25 }) + '<path d="M46 46 Q54 50 56 58" stroke="#241910" stroke-width="5" fill="none"/><circle cx="32" cy="30" r="3" fill="#8a241a"/>'; };
  II.reel_b = function () { return G.reel(32, 30, 23, { full: 0.68, col: '#b8a882' }) + '<path d="M46 44 Q58 46 58 58" stroke="#241910" stroke-width="5" fill="none"/><circle cx="27" cy="30" r="2.5" fill="#2c8fd6"/><circle cx="37" cy="30" r="2.5" fill="#2c8fd6"/>'; };
  II.reel_full = function () { return G.reel(32, 31, 25, { full: 1, col: '#e8bd62' }) + '<path d="M50 44 C62 50 54 58 40 56" stroke="#d8b46a" stroke-width="6" fill="none"/><path d="M50 44 C62 50 54 58 40 56" stroke="#1c1410" stroke-width="4" fill="none"/>'; };
  II.reel_dev = function () { return G.reel(32, 34, 22, { full: 0.92, col: '#7fd8d2' }) + '<path d="M32 2 C37 10 39 13 39 16 A7 7 0 1 1 25 16 C25 13 27 10 32 2Z" fill="#5cc6e8" stroke="#102c38" stroke-width="2"/>'; };
  II.black_box = function () { return '<rect x="8" y="18" width="48" height="36" rx="4" fill="#201c24" stroke="#e0b45c" stroke-width="3"/><rect x="6" y="14" width="52" height="10" rx="2" fill="#2f2a36" stroke="#e0b45c" stroke-width="2.5"/><rect x="28" y="20" width="8" height="12" fill="#d8b46a" stroke="#24180b" stroke-width="2"/><polygon points="32,28 40,33 32,38 24,33" fill="#46404f" stroke="#e8bd62" stroke-width="1.5"/>'; };
  II.true_seal = function () { return '<circle cx="32" cy="32" r="25" fill="#2c8fd6" opacity=".22"/><polygon points="32,5 50,12 57,30 48,50 30,58 12,48 7,28 16,10" fill="#8a241a" stroke="#e8bd62" stroke-width="3"/><polygon points="32,15 44,22 44,36 32,44 20,36 20,22" fill="none" stroke="#7ce4ff" stroke-width="3"/><polygon points="32,21 39,34 25,34" fill="#f0cf7c"/>'; };

  Art.LOOT_SPOTS = {
    hs_f_rings: [662, 492, 0.8, 44],
    hs_f_box: [919, 462, 0.85, 44],
    hs_a_shadow: [662, 492, 0.8, 44],
    hs_a_mime: [919, 500, 0.78, 42],
    hs_a_pit: [396, 502, 0.85, 44],
    hs_p_hexbeam: [662, 492, 0.8, 44],
    hs_c_weight: [662, 492, 0.8, 44],
    hs_u_counter: [662, 492, 0.8, 44],
    hs_u_mask_cab: [662, 498, 0.82, 44],
    hs_m_rule: [662, 498, 0.82, 44],
    hs_m_negative: [919, 484, 0.8, 44]
  };
})(typeof window !== 'undefined' ? window : globalThis);
