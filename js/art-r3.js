/* 夏相《影戏院》美术 r3：皮影工坊 puppet（4 视角）与镜窖祭台 mirror（4 视角） */
(function (root) {
  'use strict';
  var Art = root.Art, SP = Art.SP, G = Art.G, S = G.S;
  var hs = function (id, inner, r) { return Art.hs(id, inner, r); };

  G.gear = function (cx, cy, r, teeth, col) {
    var n = teeth || 10, d = '';
    for (var i = 0; i < n; i++) {
      for (var k = 0; k < 4; k++) {
        var a = ((i + k * 0.25) * 2 * Math.PI / n) - Math.PI / 2, rad = (k === 1 || k === 2) ? r : r * 0.78;
        d += (d ? 'L' : 'M') + (cx + Math.cos(a) * rad).toFixed(1) + ' ' + (cy + Math.sin(a) * rad).toFixed(1);
      }
    }
    d += 'Z';
    return '<path d="' + d + '" fill="' + (col || '#c99a4b') + '" stroke="#1d140a" stroke-width="2.5"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.52).toFixed(1) + '" fill="#2c241a" stroke="#1d140a" stroke-width="2"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.2).toFixed(1) + '" fill="#e8bd62" stroke="#1d140a" stroke-width="2"/>';
  };

  function tangMirror(cx, cy, r) {
    var o = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="url(#brassG)" stroke="#24180b" stroke-width="3.5"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 9) + '" fill="#7e5e2e" stroke="#3b2812" stroke-width="2"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 16) + '" fill="#9c7840" stroke="#d8b46a" stroke-width="1.5"/>';
    for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; o += '<circle cx="' + (cx + Math.cos(a) * (r - 12)).toFixed(1) + '" cy="' + (cy + Math.sin(a) * (r - 12)).toFixed(1) + '" r="2.5" fill="#3b2812"/>'; }
    return o + '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.22) + '" fill="url(#brassG)" stroke="#24180b" stroke-width="2.5"/><path d="M ' + (cx - r * 0.5) + ' ' + (cy + r * 0.4) + ' L ' + (cx + r * 0.3) + ' ' + (cy - r * 0.5) + '" stroke="#f5e2a8" stroke-width="4" opacity=".3" stroke-linecap="round"/>';
  }

  // ================= puppet 皮影工坊 =================
  Art.SCENES.puppet_n = function (s) {
    var o = G.base('#8a6f47', '#6e5637', '#3c2616', 501);
    // B 非热点：背光皮影陈列屏
    o += '<rect x="288" y="88" width="216" height="190" fill="#5a3b1e" stroke="#1d120a" stroke-width="3.5"/><rect x="298" y="98" width="196" height="170" fill="#ecd3a0"/>' + G.puppet(346, 184, 0.68, { kind: 'red' }) + G.puppet(446, 184, 0.68, { kind: 'ink' });
    if (s.lensOn) o += G.sym('eye', 396, 182, 56);
    // A 非热点：晾晒牛皮
    o += '<line x1="86" y1="112" x2="258" y2="112" stroke="#4a301b" stroke-width="8"/>';
    [104, 156, 208].forEach(function (hx, i) {
      o += '<line x1="' + (hx + 18) + '" y1="112" x2="' + (hx + 18) + '" y2="130" stroke="#c99a4b" stroke-width="3"/><path d="M ' + (hx - 2) + ' 132 Q ' + (hx + 18) + ' 124 ' + (hx + 38) + ' 132 L ' + (hx + 44) + ' 210 L ' + (hx + 36) + ' 296 L ' + (hx + 4) + ' 300 L ' + (hx - 6) + ' 214 Z" fill="' + (i === 1 ? '#d2aa72' : '#c29458') + '" stroke="#3b2512" stroke-width="2.5"/><circle cx="' + (hx + 6) + '" cy="142" r="2.5" fill="#3b2512"/><circle cx="' + (hx + 30) + '" cy="142" r="2.5" fill="#3b2512"/>';
    });
    o += SP.window(914, { w: 156, top: 94, sill: 250, view: 'sun', glass: '#f3e3bc', curtain: '#8a241a' }) + G.sunbeams(836, 104, 150);
    o += G.gear(1120, 306, 58, 12, '#c99a4b') + G.gear(1074, 404, 40, 10, '#8d9598') + G.gear(1168, 404, 42, 10, '#b33124') + SP.pipes([[1120, 66], [1120, 246]], '#6e5c40', 14);
    o += SP.lamp(662, 164, true) + Art.brassPlate(662, 228, 160, 28, '刻 坊', 15);

    var blk = SP.table(294, 204, 434, { col: '#5c3d22', topCol: '#8a633c' });
    blk += '<path d="M 396 306 L 396 314" stroke="#c99a4b" stroke-width="3"/>' + G.puppet(396, 358, 0.44, { kind: 'blank' });
    if (!s.flags.blankTaken && !s.flags.puppetCarved) {
      blk += '<g transform="rotate(-4 396 424)"><rect x="312" y="410" width="168" height="26" rx="3" fill="#ecd2a6" stroke="#3b2512" stroke-width="2.5"/><rect x="342" y="415" width="24" height="16" fill="none" stroke="#8a6a42" stroke-width="1.5"/><circle cx="392" cy="423" r="6" fill="none" stroke="#8a6a42" stroke-width="1.5"/><rect x="408" y="416" width="38" height="14" fill="none" stroke="#8a6a42" stroke-width="1.5"/></g>';
    } else {
      blk += '<path d="M 326 424 q 10 -8 18 0 t 18 0 M 432 426 q 8 -7 16 0" stroke="#d2aa72" stroke-width="3" fill="none"/>';
    }
    blk += '<rect x="466" y="416" width="24" height="14" fill="#4a301b" stroke="#1d120a" stroke-width="2"/>';
    o += hs('hs_u_blank', blk, S.C);

    var cntIcon = function (x, y) {
      return G.gear(x - 24, y - 10, 22, 8, '#c99a4b') + G.gear(x + 24, y - 10, 22, 8, '#d8b46a') + G.gear(x, y + 14, 20, 8, '#b33124') +
        '<rect x="' + (x - 44) + '" y="' + (y + 24) + '" width="88" height="14" rx="3" fill="#18211d" stroke="#e0b45c" stroke-width="2"/>';
    };
    o += hs('hs_u_counter', G.stand(662, '#d8a844', cntIcon, s.flags.pzDone_su_counter) + G.gear(584, 528, 20, 8, '#c99a4b') + G.gear(740, 528, 20, 8, '#c99a4b'), S.D);
    var cab = '<rect x="840" y="300" width="158" height="286" fill="#4a2e1a" stroke="#1b1109" stroke-width="3.5"/><rect x="850" y="312" width="138" height="252" fill="#e3c68e"/>';
    cab += '<path d="M 850 424 L 988 424 M 850 532 L 988 532" stroke="#4a2e1a" stroke-width="5"/>' + G.puppet(884, 372, 0.36, { kind: 'ink' }) + G.puppet(954, 372, 0.36, { kind: 'red' }) + G.puppet(884, 482, 0.36, { kind: 'carved' }) + G.puppet(954, 482, 0.36, { kind: 'red' });
    cab += '<rect x="850" y="312" width="138" height="252" fill="url(#glassG)" opacity=".35"/>';
    o += hs('hs_u_wall_puppets', cab, S.F);
    return o;
  };

  Art.SCENES.puppet_e = function (s) {
    var o = G.base('#8a6f47', '#6e5637', '#3c2616', 502);
    o += '<line x1="86" y1="118" x2="258" y2="118" stroke="#4a301b" stroke-width="8"/><path d="M 104 120 L 130 290 L 170 290 L 164 120 Z M 184 120 L 196 276 L 240 270 L 238 120 Z" fill="#cfa168" stroke="#3b2512" stroke-width="3"/>';
    o += G.poster(396, 182, 192, 172, 1);
    o += '<path d="M 622 68 L 622 124 M 702 68 L 702 124" stroke="#2b1b0e" stroke-width="2.5"/><circle cx="622" cy="154" r="26" fill="#b33124" stroke="#3b120c" stroke-width="3"/><circle cx="702" cy="154" r="26" fill="#b33124" stroke="#3b120c" stroke-width="3"/><path d="M 604 142 L 640 142 M 604 166 L 640 166 M 684 142 L 720 142 M 684 166 L 720 166" stroke="#e8bd62" stroke-width="3"/>';
    o += SP.window(914, { w: 156, top: 94, sill: 250, view: 'sun', glass: '#f0deb6', curtain: '#8a241a' }) + SP.shelf(1044, 300, 152, 'tall', 91) + SP.crate(1054, 530, 132, 56);

    var st = '<rect x="388" y="322" width="16" height="264" fill="#5a3b20" stroke="#1d120a" stroke-width="2.5"/><rect x="302" y="330" width="188" height="14" rx="4" fill="#7a5230" stroke="#1d120a" stroke-width="2.5"/><polygon points="330,586 462,586 444,574 348,574" fill="#4a2e1a" stroke="#1d120a" stroke-width="2.5"/>';
    st += G.mask(338, 388, 0.8, 'red') + G.mask(466, 388, 0.8, 'white');
    if (!s.flags.inkFaceTaken) st += '<circle cx="404" cy="394" r="46" fill="#f0cf7c" opacity=".16" filter="url(#blur6)"/>' + G.mask(404, 394, 1.12, 'ink');
    else st += '<ellipse cx="404" cy="390" rx="26" ry="34" fill="none" stroke="#8a6a42" stroke-width="2" stroke-dasharray="4 4"/>';
    st += '<rect x="304" y="528" width="184" height="12" fill="#6e4a28" stroke="#1d120a" stroke-width="2.5"/>';
    [336, 396, 456].forEach(function (bx, i) { st += '<path d="M ' + (bx - 18) + ' 526 L ' + (bx + 18) + ' 526 L ' + (bx + 12) + ' 512 L ' + (bx - 12) + ' 512 Z" fill="#c99a4b" stroke="#2b1b0c" stroke-width="2"/><ellipse cx="' + bx + '" cy="512" rx="12" ry="3" fill="' + (i === 0 ? '#b33124' : (i === 1 ? '#1c1714' : '#e8bd62')) + '"/>'; });
    o += hs('hs_u_ink_face', st, S.C);

    var fd = '<rect x="542" y="276" width="240" height="310" fill="#3b2415" stroke="#c99a4b" stroke-width="4"/><rect x="554" y="288" width="216" height="292" fill="none" stroke="#8a241a" stroke-width="4"/>';
    if (!s.flags.inkDoorOpen) {
      fd += '<rect x="562" y="296" width="200" height="284" fill="#1e1713" stroke="#5a1b12" stroke-width="3"/><circle cx="662" cy="428" r="58" fill="#0f0b08" stroke="#c99a4b" stroke-width="4"/><circle cx="662" cy="428" r="46" fill="none" stroke="#6e532e" stroke-width="2" stroke-dasharray="5 5"/>' + G.mask(662, 428, 0.85, 'blank');
      [580, 744].forEach(function (nx) { [314, 560].forEach(function (ny) { fd += '<circle cx="' + nx + '" cy="' + ny + '" r="6" fill="#c99a4b"/>'; }); });
    } else {
      fd += '<rect x="562" y="296" width="200" height="284" fill="#0d0907" stroke="#5a1b12" stroke-width="3"/><circle cx="662" cy="432" r="88" fill="' + (s.flags.pg4 ? '#6e4a28' : '#c99a4b') + '" opacity=".22" filter="url(#blur14)"/>';
      fd += '<polygon points="562,296 590,316 590,562 562,580" fill="#2a1d16" stroke="#c99a4b" stroke-width="2"/>' + G.mask(576, 430, 0.36, 'ink');
      if (!s.flags.pg4) fd += '<rect x="626" y="386" width="74" height="96" fill="#f4e8c8" stroke="#8a241a" stroke-width="3"/><line x1="638" y1="406" x2="688" y2="406" stroke="#8a241a" stroke-width="2.5"/><line x1="638" y1="420" x2="684" y2="420" stroke="#8a241a" stroke-width="2"/><circle cx="676" cy="456" r="11" fill="#b33124"/>';
      else fd += '<rect x="632" y="392" width="62" height="84" fill="none" stroke="#4a3524" stroke-width="2" stroke-dasharray="4 4"/>';
    }
    o += hs('hs_u_face_door', fd, S.D);

    var tl = '<rect x="840" y="302" width="158" height="284" fill="#4a301d" stroke="#1b1109" stroke-width="3.5"/><rect x="852" y="314" width="134" height="258" fill="#2c2219"/>';
    for (var r = 0; r < 2; r++) for (var c = 0; c < 4; c++) {
      var kx = 868 + c * 30, ky = 328 + r * 104;
      tl += '<rect x="' + (kx - 6) + '" y="' + ky + '" width="12" height="34" rx="3" fill="#6e4726" stroke="#180f08" stroke-width="2"/><polygon points="' + (kx - 5) + ',' + (ky + 34) + ' ' + (kx + 5) + ',' + (ky + 34) + ' ' + (kx + (c % 2 ? 2 : -3)) + ',' + (ky + 76) + '" fill="#cfd8d8" stroke="#1c2224" stroke-width="2"/><rect x="' + (kx - 14) + '" y="' + (ky - 6) + '" width="28" height="5" fill="#c99a4b"/>';
    }
    tl += '<rect x="850" y="526" width="138" height="12" fill="#6e4a28" stroke="#1b1109" stroke-width="2.5"/><rect x="878" y="506" width="46" height="18" rx="3" fill="#8a9594" stroke="#1d2224" stroke-width="2"/><rect x="944" y="504" width="26" height="20" fill="#7a5230" stroke="#1b1109" stroke-width="2"/><line x1="957" y1="524" x2="957" y2="526" stroke="#4a301b" stroke-width="6"/>';
    o += hs('hs_u_tools', tl, S.F);
    return o;
  };

  Art.SCENES.puppet_s = function (s) {
    var o = G.base('#8a6f47', '#6e5637', '#3c2616', 503);
    o += '<rect x="290" y="150" width="212" height="10" fill="#5a3b20" stroke="#1d120a" stroke-width="2"/>' + SP.bottles(304, 150, ['#b33124', '#1c1714', '#c99a4b']) + '<rect x="290" y="228" width="212" height="10" fill="#5a3b20" stroke="#1d120a" stroke-width="2"/>' + SP.bottles(310, 228, ['#d8a844', '#8a241a', '#3c2616']);
    o += SP.jar(334, 586, 78, 132, '#b33124', '#8a241a') + SP.jar(456, 586, 78, 132, '#1c1714', '#2b241d');
    o += SP.window(914, { w: 156, top: 94, sill: 250, view: 'sun', glass: '#f2e2ba', curtain: '#8a241a' });
    o += '<line x1="1082" y1="90" x2="1082" y2="320" stroke="#3b2512" stroke-width="2"/><line x1="1154" y1="90" x2="1154" y2="320" stroke="#3b2512" stroke-width="2"/>' + G.puppet(1084, 424, 0.82, { kind: 'red' }) + G.puppet(1154, 430, 0.8, { kind: 'ink' });
    o += G.mask(596, 166, 0.64, 'red') + G.mask(662, 166, 0.64, 'ink') + G.mask(728, 166, 0.64, 'white');
    o += hs('hs_u_to_cut', G.doorArt(172, '剪接室', { color: '#5a351f' }), S.A);

    var dy = '<rect x="556" y="286" width="148" height="122" fill="#5a3b20" stroke="#1d120a" stroke-width="3.5"/><path d="M 568 296 L 692 294 L 698 392 L 564 398 Z" fill="#d2a66a" stroke="#7d5a32" stroke-width="2"/>';
    for (var i = 0; i < 5; i++) dy += '<circle cx="' + (576 + i * 28) + '" cy="298" r="2.5" fill="#3b2512"/><circle cx="' + (576 + i * 28) + '" cy="392" r="2.5" fill="#3b2512"/>';
    dy += SP.table(544, 236, 436, { col: '#5c3d22', topCol: '#8a633c' });
    [596, 662, 728].forEach(function (vx, j) {
      dy += '<path d="M ' + (vx - 30) + ' 412 L ' + (vx + 30) + ' 412 L ' + (vx + 22) + ' 436 L ' + (vx - 22) + ' 436 Z" fill="#d8ccb0" stroke="#2b2114" stroke-width="2.5"/><ellipse cx="' + vx + '" cy="412" rx="30" ry="7" fill="' + (j === 0 ? '#b33124' : (j === 1 ? '#1c1714' : '#d8a844')) + '" stroke="#2b2114" stroke-width="2"/>';
    });
    o += hs('hs_u_dye_bench', dy, S.D);

    var box = '<rect x="854" y="318" width="130" height="26" rx="3" fill="#b33124" stroke="#2b120c" stroke-width="2.5"/><rect x="864" y="344" width="110" height="20" rx="3" fill="#e5d3a7" stroke="#3b2512" stroke-width="2"/>';
    box += '<path d="M 840 392 Q 919 344 998 392 Z" fill="#7d3322" stroke="#2b120c" stroke-width="3.5"/><rect x="840" y="392" width="158" height="192" fill="#6e2c1e" stroke="#2b120c" stroke-width="3.5"/><path d="M 848 408 L 848 574 M 990 408 L 990 574" stroke="#c99a4b" stroke-width="5"/>' + Art.brassPlate(919, 466, 96, 30, '皮影', 16);
    o += hs('hs_u_fan', box, S.F);
    return o;
  };

  Art.SCENES.puppet_w = function (s) {
    var o = G.base('#8a6f47', '#6e5637', '#3c2616', 504);
    o += '<rect x="90" y="350" width="164" height="236" fill="#4a301b" stroke="#1b1109" stroke-width="3"/>';
    for (var k = 0; k < 6; k++) { var lx = 96 + k * 26; o += '<rect x="' + lx + '" y="' + (306 + (k % 2) * 22) + '" width="22" height="' + (350 - (306 + (k % 2) * 22)) + '" fill="#c99b63" stroke="#3b2512" stroke-width="2"/>' + '<ellipse cx="' + (lx + 11) + '" cy="' + (306 + (k % 2) * 22) + '" rx="11" ry="4" fill="#e8c996" stroke="#3b2512" stroke-width="2"/>'; }
    // B 非热点：sl_mask 线索横幅（月 -> 眼 -> 日）
    o += '<rect x="282" y="88" width="228" height="10" fill="#5a3b20" stroke="#1d120a" stroke-width="2.5"/><rect x="292" y="98" width="208" height="180" fill="#d8b784" stroke="#5c3d22" stroke-width="3.5"/><rect x="300" y="106" width="192" height="164" fill="none" stroke="#8a241a" stroke-width="2.5" stroke-dasharray="8 4"/>';
    o += G.sym('moon', 336, 172, 52) + G.sym('eye', 396, 172, 52) + G.sym('sun', 456, 172, 52) + G.dots(336, 232, 1, '#5c2418', 4, 1) + G.dots(396, 232, 2, '#5c2418', 4, 2) + G.dots(456, 232, 3, '#5c2418', 4, 3);
    o += SP.window(914, { w: 156, top: 94, sill: 250, view: 'sun', glass: '#f2e2ba', curtain: '#8a241a' });
    o += SP.cabinet(842, 424, 152, 162, { rows: 2, col: '#5a3b22' }) + G.mask(880, 390, 0.62, 'red') + G.mask(954, 390, 0.62, 'ink');
    o += Art.brassPlate(662, 104, 148, 32, '皮影工坊', 15) + '<g stroke="#e8dcbc" stroke-width="3" stroke-linecap="round"><line x1="616" y1="156" x2="616" y2="224"/><line x1="640" y1="156" x2="640" y2="238"/><line x1="664" y1="156" x2="664" y2="218"/><line x1="688" y1="156" x2="688" y2="232"/><line x1="712" y1="156" x2="712" y2="222"/></g>';

    var lr = '<path d="M 298 444 L 494 444 L 482 586 L 310 586 Z" fill="#6e4a28" stroke="#1d120a" stroke-width="3.5"/><path d="M 304 488 L 488 488 M 308 544 L 484 544" stroke="#343c3b" stroke-width="10"/>';
    [312, 338, 366, 394, 422, 450, 472].forEach(function (rx, i) {
      var ty = 316 + (i % 3) * 20;
      lr += '<g transform="rotate(' + ((i - 3) * 3) + ' ' + (rx + 11) + ' 444)"><rect x="' + rx + '" y="' + ty + '" width="22" height="' + (444 - ty) + '" fill="' + (i % 2 ? '#d2aa72' : '#c29258') + '" stroke="#3b2512" stroke-width="2"/><ellipse cx="' + (rx + 11) + '" cy="' + ty + '" rx="11" ry="5" fill="#ecd2a6" stroke="#3b2512" stroke-width="2"/></g>';
    });
    o += hs('hs_u_leather', lr, S.C);

    var mc = '<rect x="548" y="278" width="228" height="52" rx="5" fill="#2b1e16" stroke="#c99a4b" stroke-width="3"/>';
    var shs = s.flags.sl_mask_open ? ['moon', 'eye', 'sun'] : ['sun', 'wave', 'moon'];
    shs.forEach(function (nm, i) { mc += '<circle cx="' + (590 + i * 72) + '" cy="304" r="20" fill="#15100c" stroke="#c99a4b" stroke-width="2.5"/>' + G.sym(nm, 590 + i * 72, 304, 28); });
    mc += SP.cabinet(544, 342, 236, 244, { rows: 2, col: '#5a3620', openRow: s.flags.sl_mask_open ? 1 : -1 });
    mc += '<rect x="566" y="364" width="192" height="38" rx="4" fill="#241810" stroke="#c99a4b" stroke-width="2.5"/>' + G.sym('moon', 606, 383, 26) + G.sym('eye', 662, 383, 26) + G.sym('sun', 718, 383, 26);
    o += hs('hs_u_mask_cab', mc, S.D);

    var md = G.doorArt(1120, '镜窖', { color: s.flags.gearsEngaged ? '#5c3a22' : '#3b2718' });
    md += G.gear(1078, 366, 26, 8, '#c99a4b') + G.gear(1164, 366, 26, 8, '#c99a4b') + '<rect x="1072" y="' + (s.flags.gearsEngaged ? 402 : 362) + '" width="96" height="12" fill="#343c3b" stroke="#151a19" stroke-width="2"/>';
    if (s.flags.gearsEngaged) md += '<polygon points="1042,232 1056,240 1056,586 1042,588" fill="#0e0b09"/>';
    o += hs('hs_u_to_mirror', md, S.G);
    return o;
  };

  // ================= mirror 镜窖与终场祭台 =================
  function mirrorBase(seed) {
    var o = Art.shell({ kind: 'stone', wall1: '#4c4f50', wall2: '#343739', mortar: '#202325', floorCol: '#1e1d1c', seed: seed });
    o += '<rect x="0" y="52" width="1280" height="12" fill="#2b2e30" stroke="#141618" stroke-width="2"/><ellipse cx="640" cy="606" rx="560" ry="26" fill="#7ce4ff" opacity=".04"/>';
    return o;
  }

  Art.SCENES.mirror_n = function (s) {
    var o = mirrorBase(601);
    o += G.mirrorC(350, 176, 92, 158, -12, s.lensOn) + G.mirrorC(446, 184, 80, 146, 10, s.lensOn);
    o += G.mirrorC(172, 412, 146, 326, -5, s.lensOn);
    o += G.mirrorC(914, 176, 126, 150, 8, s.lensOn);
    if (s.lensOn) o += '<g opacity=".85"><circle cx="914" cy="176" r="42" fill="none" stroke="#7ce4ff" stroke-width="2.5"/>' + G.sym('diamond', 914, 176, 40) + '</g>';
    // H 非热点：密符 682 铜牌与点阵
    o += '<rect x="538" y="90" width="248" height="150" rx="8" fill="url(#brassG)" stroke="#2b1e0e" stroke-width="4"/><rect x="546" y="98" width="232" height="134" rx="4" fill="none" stroke="#7d5928" stroke-width="2"/>' + Art.txt(662, 152, '682', 52, '#23180b', 'font-weight="bold"');
    o += G.dots(592, 198, 6, '#23180b', 3.6, 3) + G.dots(662, 198, 8, '#23180b', 3.4, 4) + G.dots(734, 198, 2, '#23180b', 3.6, 2) + '<path d="M 628 180 L 628 216 M 698 180 L 698 216" stroke="#7d5928" stroke-width="2"/>';
    [552, 772].forEach(function (rx) { [104, 226].forEach(function (ry) { o += '<circle cx="' + rx + '" cy="' + ry + '" r="4" fill="#3b2812"/>'; }); });

    // C 黑丝绒祭台
    var al = '<rect x="308" y="456" width="176" height="130" fill="#26282a" stroke="#121416" stroke-width="3"/>';
    al += '<rect x="298" y="446" width="196" height="114" fill="#241a2c" stroke="#120b18" stroke-width="2"/><rect x="292" y="424" width="208" height="26" rx="4" fill="#1d1524" stroke="#c99a4b" stroke-width="3"/><path d="M 328 448 L 328 556 M 368 448 L 368 556 M 408 448 L 408 556 M 448 448 L 448 556" stroke="#3a2846" stroke-width="6" opacity=".7"/>';
    o += '<g>' + SP.candles(318, 422, 1, true, 0.95) + SP.candles(474, 422, 1, true, 0.95) + '</g>';
    al += '<path d="M 298 560 L 494 560" stroke="#d8b46a" stroke-width="4"/>';
    for (var fx = 302; fx <= 488; fx += 12) al += '<polygon points="' + fx + ',562 ' + (fx + 12) + ',562 ' + (fx + 6) + ',574" fill="#d8b46a"/>';
    if (s.flags.blackBoxOnAltar) al += '<rect x="344" y="388" width="104" height="38" rx="4" fill="#1d1824" stroke="#e8bd62" stroke-width="3"/><rect x="340" y="384" width="112" height="8" fill="#2e2638" stroke="#e8bd62" stroke-width="2"/>';
    else al += '<rect x="352" y="414" width="88" height="12" fill="none" stroke="#c99a4b" stroke-width="2" stroke-dasharray="4 4" opacity=".5"/>';
    if (s.flags.sealPlaced) al += '<circle cx="396" cy="504" r="24" fill="#3aa8ff" opacity=".28"/><circle cx="396" cy="504" r="20" fill="#8a241a" stroke="#7ce4ff" stroke-width="3"/><polygon points="396,494 405,511 387,511" fill="#f0cf7c"/>';
    o += hs('hs_m_altar', al, S.C);

    var ruleIcon = function (x, y) {
      var r = '<rect x="' + (x - 36) + '" y="' + (y - 36) + '" width="72" height="72" fill="#efe0bd" stroke="#8a241a" stroke-width="3"/>';
      r += '<g stroke="#b33124" stroke-width="2.5" fill="none"><path d="M ' + (x - 36) + ' ' + y + ' L ' + (x + 36) + ' ' + y + ' M ' + x + ' ' + (y - 36) + ' L ' + x + ' ' + (y + 36) + '/><path d="M ' + (x - 36) + ' ' + (y - 20) + ' L ' + (x + 36) + ' ' + (y + 20) + ' M ' + (x - 24) + ' ' + (y + 36) + ' L ' + (x + 36) + ' ' + (y - 26) + '"/></g>';
      if (s.flags.latticeOpen) r += '<circle cx="' + x + '" cy="' + y + '" r="12" fill="none" stroke="#ffd866" stroke-width="3"/>';
      return r;
    };
    o += hs('hs_m_rule', G.stand(662, '#e0b45c', ruleIcon, s.flags.pzDone_su_rule), S.D);

    var nf = '<rect x="846" y="294" width="146" height="292" fill="none" stroke="#2c3234" stroke-width="10"/><rect x="846" y="294" width="146" height="292" fill="none" stroke="#6e5a3c" stroke-width="2"/>';
    [858, 892, 928, 962].forEach(function (nx, i) {
      nf += G.vfilm(nx, 310, 22, 214, i === 1 && s.flags.negRevealed ? '#1d2c34' : '#241a12');
    });
    if (s.lensOn) nf += '<circle cx="910" cy="420" r="46" fill="#3aa8ff" opacity=".25" filter="url(#blur14)"/><polygon points="910,392 934,434 886,434" fill="none" stroke="#7ce4ff" stroke-width="3.5"/><circle cx="910" cy="420" r="30" fill="none" stroke="#7ce4ff" stroke-width="2"/>';
    nf += '<rect x="842" y="542" width="154" height="44" fill="#26292b" stroke="#121415" stroke-width="3"/><rect x="854" y="552" width="130" height="24" fill="#15181a"/>';
    o += hs('hs_m_negative', nf, S.F);

    var ready = s.flags.blackBoxOnAltar && s.flags.projOn && s.pages.length >= 5 && s.flags.sealPlaced;
    var gt = '<rect x="1038" y="234" width="164" height="352" fill="#24272a" stroke="#111315" stroke-width="4"/><rect x="1050" y="262" width="140" height="324" fill="#3b3f42" stroke="#1b1e20" stroke-width="3"/><rect x="1100" y="236" width="40" height="28" fill="#4a4f52" stroke="#1b1e20" stroke-width="2"/>';
    var cols = ['#eef4f2', '#46404f', '#e6b94c', '#3b8fe8'];
    for (var i = 0; i < 4; i++) {
      var gx = i % 2 ? 1154 : 1086, gy = i < 2 ? 332 : 422;
      gt += '<rect x="' + (gx - 28) + '" y="' + (gy - 28) + '" width="56" height="56" rx="4" fill="#141618" stroke="#6e5a3c" stroke-width="2.5"/>';
      gt += i === 1 ? G.cubeGold(gx, gy, 20, ready) : Art.cubeSVG(gx, gy, 20, cols[i], ready);
    }
    gt += '<circle cx="1120" cy="512" r="34" fill="none" stroke="url(#brassG)" stroke-width="7"/>' + G.cubeGold(1120, 512, 18, true);
    o += hs('hs_m_gate', gt, S.G);
    return o;
  };

  Art.SCENES.mirror_e = function (s) {
    var o = mirrorBase(602);
    o += G.mirrorC(396, 180, 158, 168, 9, s.lensOn);
    // E 非热点：sl_mirror 三符铜牌（菱形、三角、波纹）
    o += Art.brassPlate(919, 114, 176, 106, '', 16);
    o += G.sym('diamond', 869, 168, 36) + G.sym('tri', 919, 168, 36) + G.sym('wave', 969, 168, 36);
    o += '<path d="M 886 168 L 898 168 M 936 168 L 948 168" stroke="#23180b" stroke-width="3"/>';
    o += G.mirrorC(662, 436, 176, 296, -6, s.lensOn);
    o += SP.pillar(1084, 280, 72, 588, '#43484a') + SP.candles(1120, 498, 3, true, 0.85);
    o += '<rect x="584" y="222" width="156" height="12" fill="#3b3f42" stroke="#141618" stroke-width="2"/>' + SP.candles(662, 220, 3, true, 0.85);

    o += hs('hs_m_to_puppet', SP.archDoor(172, { w: 142, h: 338, glow: '#6b4a28' }) + Art.brassPlate(172, 256, 108, 26, '工坊', 15), S.A);
    o += hs('hs_m_mirror_e', G.mirrorC(330, 446, 76, 236, -11, s.lensOn) + G.mirrorC(464, 448, 76, 232, 13, s.lensOn) + G.mirrorC(397, 438, 86, 260, 4, s.lensOn) + '<path d="M 316 584 L 336 564 M 476 584 L 458 564" stroke="#5a3f20" stroke-width="6"/>', S.C);

    var cf = SP.cabinet(840, 342, 158, 244, { rows: 2, col: '#5e4426', openRow: s.flags.sl_mirror_open ? 0 : -1 });
    cf += '<rect x="852" y="290" width="134" height="44" rx="4" fill="#2b1e14" stroke="#c99a4b" stroke-width="3"/>';
    var svs = s.flags.sl_mirror_open ? ['diamond', 'tri', 'wave'] : ['star', 'wave', 'tri'];
    svs.forEach(function (nm, i) { cf += G.sym(nm, 874 + i * 45, 312, 26); });
    cf += tangMirror(919, 494, 36);
    o += hs('hs_m_coffer', cf, S.F);
    return o;
  };

  Art.SCENES.mirror_s = function (s) {
    var o = mirrorBase(603);
    o += G.mirrorC(346, 180, 96, 158, -9, s.lensOn) + G.mirrorC(448, 182, 86, 150, 11, s.lensOn);
    o += G.mirrorC(914, 180, 140, 166, -6, s.lensOn) + SP.candles(914, 266, 2, true, 0.7);
    o += '<rect x="846" y="498" width="146" height="88" fill="#3b3f42" stroke="#141618" stroke-width="3"/>' + SP.candles(884, 496, 2, true, 0.85) + SP.candles(946, 496, 3, true, 0.85);
    o += G.mirrorC(1120, 454, 136, 240, 12, s.lensOn) + G.mirrorC(1094, 488, 110, 190, -8, s.lensOn);
    o += Art.clockFace(662, 166, 50, 6, 30, { face: '#4a4f52', rim: '#8f6b32' }) + G.sym('sun', 662, 166, 40);

    o += hs('hs_m_to_proj', SP.archDoor(172, { w: 142, h: 338, glow: '#3b4c48' }) + Art.brassPlate(172, 256, 108, 26, '机房', 15), S.A);
    var scr = '<rect x="292" y="314" width="208" height="272" fill="#2e1f14" stroke="#120c07" stroke-width="3.5"/><g stroke="#5a3d24" stroke-width="3"><path d="M 344 314 L 344 586 M 396 314 L 396 586 M 448 314 L 448 586 M 292 404 L 500 404 M 292 496 L 500 496"/></g>';
    scr += tangMirror(344, 360, 38) + tangMirror(448, 360, 38) + tangMirror(396, 470, 44) + tangMirror(344, 548, 28) + tangMirror(448, 548, 28);
    o += hs('hs_m_mirror_s', scr, S.C);

    var bs = '<path d="M 564 412 L 564 304 A 98 42 0 0 1 760 304 L 760 412 Z" fill="#202325" stroke="#4f5558" stroke-width="6"/>' + G.mirrorC(662, 346, 92, 92, 5, s.lensOn);
    bs += '<polygon points="608,586 716,586 702,466 622,466" fill="#3a3d3f" stroke="#141618" stroke-width="3"/><path d="M 548 416 L 776 416 L 748 468 L 576 468 Z" fill="#5a5f62" stroke="#1b1e20" stroke-width="3.5"/><ellipse cx="662" cy="416" rx="108" ry="17" fill="#0b0d10" stroke="#2c3236" stroke-width="2"/>' + G.cubeGold(662, 410, 28, s.flags.blackBoxOnAltar);
    o += hs('hs_m_basin', bs, S.D);
    return o;
  };

  Art.SCENES.mirror_w = function (s) {
    var o = mirrorBase(604);
    o += G.mirrorC(172, 430, 140, 300, 6, s.lensOn);
    o += SP.pillar(612, 100, 96, 588, '#43484a') + '<path d="M 584 120 L 584 300 M 740 120 L 740 300" stroke="#6e5a3c" stroke-width="4" stroke-dasharray="8 5"/>';
    o += G.mirrorC(880, 172, 104, 158, -10, s.lensOn) + G.mirrorC(962, 182, 86, 146, 12, s.lensOn);
    o += SP.cage(1120, 130, 92, 140, false) + '<circle cx="1120" cy="212" r="22" fill="#f0cf7c" opacity=".65"/>' + SP.candles(1120, 576, 3, true, 0.9);
    o += hs('hs_m_mirror_b', '<rect x="290" y="90" width="212" height="188" fill="#23272a" stroke="#121416" stroke-width="3"/>' + G.mirrorC(340, 182, 84, 148, -14, s.lensOn) + G.mirrorC(452, 184, 84, 148, 12, s.lensOn) + G.mirrorC(396, 184, 92, 164, 2, s.lensOn), S.B);

    var wm = function (cx, rot) {
      return '<g transform="rotate(' + rot + ' ' + cx + ' 450)"><rect x="' + (cx - 46) + '" y="324" width="92" height="256" fill="#6e4f27" stroke="#1b140a" stroke-width="4"/><rect x="' + (cx - 36) + '" y="334" width="72" height="236" fill="' + (s.lensOn ? '#1e4f68' : '#3d4a48') + '" stroke="#c99a4b" stroke-width="2.5"/><path d="M ' + (cx - 26) + ' 540 L ' + (cx + 20) + ' 360" stroke="#e8f0e8" stroke-width="5" opacity=".18"/></g>';
    };
    o += hs('hs_m_mirror_w', wm(346, -8) + wm(448, 7) + '<polygon points="300,586 492,586 476,572 314,572" fill="#3b2818"/>', S.C);

    var up = SP.archDoor(1120, { w: 142, h: 338, glow: s.flags.stairUnlocked ? '#d8a858' : '#2b2218', keyhole: false });
    for (var i = 0; i < 6; i++) up += '<polygon points="' + (1074 + i * 5) + ',' + (578 - i * 34) + ' ' + (1166 - i * 5) + ',' + (578 - i * 34) + ' ' + (1160 - i * 5) + ',' + (566 - i * 34) + ' ' + (1080 + i * 5) + ',' + (566 - i * 34) + '" fill="' + (s.flags.stairUnlocked ? '#6e5636' : '#3b332a') + '" stroke="#1d140b" stroke-width="2"/>';
    up += Art.brassPlate(1120, 256, 100, 26, '舞台', 15);
    o += hs('hs_m_to_aud', up, S.G);
    return o;
  };
})(typeof window !== 'undefined' ? window : globalThis);
