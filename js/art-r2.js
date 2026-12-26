/* 夏相《影戏院》美术 r2：放映机房 proj（4 视角）与剪接室 cut（4 视角） */
(function (root) {
  'use strict';
  var Art = root.Art, SP = Art.SP, G = Art.G, S = G.S;
  var hs = function (id, inner, r) { return Art.hs(id, inner, r); };

  G.vfilm = function (x, y, w, h, col) {
    var o = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (col || '#2b1e14') + '" stroke="#120b06" stroke-width="2"/>';
    for (var sy = y + 5; sy < y + h - 8; sy += 13) {
      o += '<rect x="' + (x + 2) + '" y="' + sy + '" width="4" height="6" fill="#d8c9a6"/><rect x="' + (x + w - 6) + '" y="' + sy + '" width="4" height="6" fill="#d8c9a6"/>';
    }
    for (var fy = y + 8; fy < y + h - 20; fy += 26) o += '<rect x="' + (x + 8) + '" y="' + fy + '" width="' + (w - 16) + '" height="18" fill="#7d5432" opacity=".6"/>';
    return o;
  };

  function hexPath(cx, cy, r) {
    var d = '';
    for (var i = 0; i < 6; i++) { var a = (i * 60 - 90) * Math.PI / 180; d += (i ? 'L' : 'M') + (cx + Math.cos(a) * r).toFixed(1) + ' ' + (cy + Math.sin(a) * r).toFixed(1); }
    return d + 'Z';
  }

  // ================= proj 放映机房 =================
  Art.SCENES.proj_n = function (s) {
    var o = G.base('#6b6149', '#534936', '#38291b', 301);
    o += SP.pipes([[108, 66], [108, 262], [248, 262]], '#7a6848', 13) + SP.shelf(86, 274, 168, 'tall', 33) + SP.barrel(118, 506, 104, 80);
    o += SP.window(396, { w: 168, top: 94, sill: 252, view: 'none', glass: '#6e2a1e', bars: true });
    // H 非热点：光路图黑板
    o += '<rect x="540" y="92" width="244" height="144" rx="4" fill="#25312c" stroke="#c99a4b" stroke-width="4"/><path d="M ' + hexPath(662, 164, 34) + '" fill="none" stroke="#e8dcbc" stroke-width="2.5"/>';
    o += '<path d="M 560 164 L 630 164 M 694 164 L 766 136 M 694 164 L 766 192" stroke="#e85b3c" stroke-width="3"/><path d="M 560 176 L 632 168" stroke="#ffd866" stroke-width="3"/>';
    o += '<g fill="none" stroke="#9ab8a8" stroke-width="1.8"><circle cx="584" cy="122" r="10"/><circle cx="740" cy="208" r="10"/><circle cx="740" cy="120" r="10"/></g>';
    o += '<path d="M860 68 L860 114 M916 68 L916 138 M968 68 L968 108" stroke="#c99a4b" stroke-width="3"/>' + G.reel(860, 144, 28, { full: 0.4 }) + G.reel(916, 172, 32, { full: 0.75 }) + G.reel(968, 136, 26, { full: 0.2 });
    o += SP.pipes([[1120, 66], [1120, 330]], '#6e5c40', 14) + SP.crate(1052, 498, 136, 88) + G.reel(1120, 456, 40, { full: 0.7 });

    var cans = '<rect x="292" y="306" width="208" height="22" fill="#3b2c1e" stroke="#1b120a" stroke-width="2"/>' + Art.brassPlate(396, 306, 110, 22, '', 14);
    for (var k = 0; k < 7; k++) cans += '<circle cx="' + (352 + k * 15) + '" cy="317" r="3" fill="#2b1b0c"/>';
    cans += SP.crate(296, 492, 200, 94);
    for (var t = 0; t < 4; t++) {
      var ty = 492 - (t + 1) * 38 + 4, off = (t % 2 ? 6 : -4);
      cans += '<rect x="' + (308 + off) + '" y="' + ty + '" width="176" height="36" rx="5" fill="' + (t % 2 ? '#59605f' : '#6d7270') + '" stroke="#181c1d" stroke-width="2.5"/><ellipse cx="' + (396 + off) + '" cy="' + ty + '" rx="88" ry="7" fill="#868c89" stroke="#181c1d" stroke-width="2.5"/><rect x="' + (372 + off) + '" y="' + (ty + 12) + '" width="48" height="14" fill="#d8c39a" stroke="#3b2b1a" stroke-width="1.5"/>';
    }
    if (!s.flags.pg3) cans += '<polygon points="436,346 472,330 476,352" fill="#efe3c2" stroke="#3b2412" stroke-width="2"/>';
    o += hs('hs_p_cans', cans, S.C);

    var hexIcon = function (x, y) {
      var r = '<path d="' + hexPath(x, y, 38) + '" fill="#182420" stroke="#e0b45c" stroke-width="3"/>';
      for (var i = 0; i < 6; i++) { var a = (i * 60 - 90) * Math.PI / 180; r += '<circle cx="' + (x + Math.cos(a) * 27).toFixed(1) + '" cy="' + (y + Math.sin(a) * 27).toFixed(1) + '" r="6" fill="' + (s.flags.beamAligned ? '#ffd866' : '#4c5c54') + '" stroke="#1a120a" stroke-width="2"/>'; }
      r += '<polygon points="' + x + ',' + (y - 18) + ' ' + (x + 16) + ',' + (y + 10) + ' ' + (x - 16) + ',' + (y + 10) + '" fill="#9ec4bd" opacity=".45" stroke="#e8dcbc" stroke-width="2"/>';
      r += s.flags.beamAligned ? '<line x1="' + (x - 44) + '" y1="' + y + '" x2="' + (x + 44) + '" y2="' + y + '" stroke="#ff5a3c" stroke-width="3"/><line x1="' + x + '" y1="' + (y - 44) + '" x2="' + x + '" y2="' + (y + 44) + '" stroke="#ffd866" stroke-width="3"/>' : '<line x1="' + (x - 44) + '" y1="' + (y - 12) + '" x2="' + (x + 44) + '" y2="' + (y + 14) + '" stroke="#c94832" stroke-width="2.5" stroke-dasharray="6 4"/>';
      return r;
    };
    o += hs('hs_p_hexbeam', G.stand(662, '#e0b45c', hexIcon, s.flags.pzDone_su_hexbeam), S.D);
    o += hs('hs_p_reel_shelf', SP.cabinet(840, 342, 158, 244, { rows: 3, col: '#4c3b28' }) + G.reel(886, 312, 24, { full: 0.5 }) + G.reel(950, 312, 24, { full: 0.85, col: '#d8b46a' }), S.F);
    return o;
  };

  Art.SCENES.proj_e = function (s) {
    var o = G.base('#6b6149', '#524835', '#38291b', 302);
    // B 非热点：透镜聚光图
    o += '<rect x="292" y="92" width="208" height="176" fill="#2b332c" stroke="#c99a4b" stroke-width="4"/><ellipse cx="396" cy="180" rx="16" ry="62" fill="#8ec4bd" opacity=".4" stroke="#e8dcbc" stroke-width="2.5"/>';
    o += '<path d="M310 146 L380 154 L482 176 M310 180 L380 180 L482 180 M310 214 L380 206 L482 184" stroke="#ffd866" stroke-width="2.5" fill="none"/>';
    o += SP.pipes([[172, 66], [172, 586]], '#6e5c40', 14) + '<rect x="140" y="300" width="64" height="90" fill="#3b4240" stroke="#161a19" stroke-width="3"/><circle cx="172" cy="326" r="7" fill="' + (s.flags.projOn ? '#8ef0a0' : '#d8523a') + '"/>';
    o += SP.window(914, { w: 156, top: 94, sill: 252, view: 'none', glass: '#7a261a', bars: true });
    o += '<circle cx="1120" cy="406" r="82" fill="#222827" stroke="#4b5452" stroke-width="8"/><g fill="#4c5855" stroke="#181d1c" stroke-width="3"><polygon points="1120,406 1090,336 1140,328"/><polygon points="1120,406 1190,376 1198,426"/><polygon points="1120,406 1150,476 1100,484"/><polygon points="1120,406 1050,436 1042,386"/></g><circle cx="1120" cy="406" r="18" fill="url(#brassG)" stroke="#18120a" stroke-width="3"/><circle cx="1120" cy="166" r="48" fill="#2b332c" stroke="#c99a4b" stroke-width="5"/><path d="M1080 166 L1160 166 M1120 126 L1120 206" stroke="#8fa89c" stroke-width="2"/>';

    var bench = '<rect x="298" y="310" width="196" height="116" fill="#3b2c1d" stroke="#1b120a" stroke-width="3"/>';
    bench += '<g stroke="#8a9594" stroke-width="7" stroke-linecap="round"><line x1="326" y1="324" x2="326" y2="396"/><line x1="364" y1="324" x2="364" y2="386"/><line x1="460" y1="324" x2="460" y2="392"/></g><circle cx="326" cy="324" r="9" fill="none" stroke="#8a9594" stroke-width="4"/>';
    bench += SP.table(294, 204, 428, { col: '#4a3320', topCol: '#6b4c2e' });
    bench += '<path d="M 336 426 L 342 388 L 368 388 L 376 426 Z" fill="#8a3b2c" stroke="#1d120a" stroke-width="2.5"/><path d="M 358 388 L 386 360" stroke="#c99a4b" stroke-width="5" stroke-linecap="round"/>';
    bench += '<g transform="rotate(18 438 420)"><rect x="433" y="402" width="10" height="30" fill="#7c8587" stroke="#1d2224" stroke-width="2"/><circle cx="438" cy="400" r="10" fill="none" stroke="#7c8587" stroke-width="6"/></g>';
    o += hs('hs_p_bench', bench, S.C);

    var fl = s.flags.filmLoaded || s.flags.projOn;
    var proj = '';
    if (s.flags.projOn) proj += '<polygon points="774,392 1280,272 1280,538 774,420" fill="#ffeab0" opacity=".2"/><circle cx="776" cy="406" r="56" fill="url(#lampGlow)"/>';
    proj += '<rect x="610" y="448" width="104" height="126" fill="#2e3834" stroke="#121816" stroke-width="3.5"/><rect x="622" y="466" width="80" height="88" fill="none" stroke="#c99a4b" stroke-width="2"/><polygon points="590,586 734,586 720,572 604,572" fill="#232b28" stroke="#101513" stroke-width="3"/>';
    proj += '<line x1="600" y1="352" x2="600" y2="368" stroke="#c99a4b" stroke-width="8"/><line x1="722" y1="352" x2="722" y2="368" stroke="#c99a4b" stroke-width="8"/>';
    proj += '<rect x="598" y="364" width="128" height="86" rx="12" fill="url(#ironG)" stroke="#c99a4b" stroke-width="3"/><circle cx="640" cy="406" r="20" fill="#22282a" stroke="#d8b46a" stroke-width="3"/><circle cx="640" cy="406" r="9" fill="#c99a4b"/>';
    proj += '<rect x="570" y="376" width="30" height="62" rx="4" fill="#3b2c1e" stroke="#c99a4b" stroke-width="3"/><rect x="724" y="384" width="48" height="44" rx="4" fill="url(#brassG)" stroke="#24180b" stroke-width="3"/><ellipse cx="774" cy="406" rx="7" ry="22" fill="' + (s.flags.projOn ? '#fff8d8' : '#8fb0aa') + '" stroke="#24180b" stroke-width="2.5"/>';
    proj += '<path d="M 614 358 C 594 380 598 430 632 442 C 662 450 666 396 690 378 C 704 366 712 356 712 352" fill="none" stroke="' + (fl ? '#d8b46a' : '#4a3a2a') + '" stroke-width="4.5"/>';
    proj += G.reel(614, 320, 38, { full: fl ? 0.25 : 0.85 }) + G.reel(712, 316, 36, { full: fl ? 0.92 : 0.45, col: '#e0b45c' });
    o += hs('hs_p_projector', proj, S.D);

    var lmp = '<rect x="911" y="288" width="16" height="36" fill="#3b4240" stroke="#151918" stroke-width="2.5"/><circle cx="919" cy="354" r="88" fill="' + (s.flags.beamAligned ? 'url(#lampGlow)' : 'url(#redGlow)') + '"/>';
    lmp += '<path d="M 883 340 A 36 36 0 0 1 955 340 L 948 372 A 30 24 0 0 1 890 372 Z" fill="' + (s.flags.beamAligned ? '#f2b84c' : '#b33124') + '" stroke="#2b120c" stroke-width="3.5"/>';
    lmp += '<rect x="878" y="332" width="82" height="12" rx="4" fill="#3b4240" stroke="#151918" stroke-width="2.5"/><path d="M 892 342 L 894 376 M 912 342 L 912 382 M 932 342 L 932 382 M 948 342 L 946 376" stroke="#2a302f" stroke-width="4"/>';
    lmp += '<rect x="858" y="414" width="122" height="172" fill="#343c3b" stroke="#151a19" stroke-width="3.5"/><rect x="870" y="426" width="98" height="38" fill="#1d2322" stroke="#c99a4b" stroke-width="2"/>' + Art.vicon('warn', 919, 488, 44);
    for (var i = 0; i < 3; i++) lmp += '<circle cx="' + (886 + i * 33) + '" cy="546" r="8" fill="' + (i === 0 ? (s.flags.beamAligned ? '#8ef0a0' : '#d8523a') : '#d8b46a') + '" stroke="#151a19" stroke-width="2.5"/>';
    o += hs('hs_p_lamp', lmp, S.F);
    return o;
  };

  Art.SCENES.proj_s = function (s) {
    var o = G.base('#6b6149', '#534936', '#38291b', 303);
    o += '<rect x="292" y="94" width="208" height="164" fill="#2e241b" stroke="#c99a4b" stroke-width="4"/><rect x="304" y="106" width="184" height="140" fill="#1e2b28" stroke="#3b2b18" stroke-width="2"/>' +
      '<g fill="none" stroke="#e0b85a" stroke-width="3"><path d="M 316 196 L 364 196 L 396 152 L 456 152"/><path d="M 456 152 L 472 128 M 456 152 L 476 168" stroke="#d8523a"/></g>' +
      '<polygon points="364,182 380,196 364,210" fill="#c99a4b" stroke="#1a1207" stroke-width="2"/><polygon points="396,136 412,152 396,168" fill="#c99a4b" stroke="#1a1207" stroke-width="2"/>' +
      '<circle cx="456" cy="152" r="11" fill="none" stroke="#8fd0dc" stroke-width="3"/><circle cx="322" cy="124" r="4" fill="#f0cf7c"/><circle cx="338" cy="124" r="4" fill="#f0cf7c"/><circle cx="354" cy="124" r="4" fill="#f0cf7c"/>';
    o += SP.crate(294, 494, 204, 90) + SP.crate(312, 410, 164, 84) + SP.jar(366, 410, 44, 76, '#c99a4b', '#8a3b2c') + SP.jar(432, 410, 44, 76, '#8ef0a0', '#4c7a68');
    o += SP.shelf(838, 120, 152, 'short', 55) + SP.pipes([[860, 240], [860, 286], [990, 286]], '#6e5c40', 12) + G.poster(919, 430, 150, 232, 0);
    o += SP.pipes([[1080, 66], [1080, 300]], '#6e5c40', 12) + '<path d="M 1094 354 L 1146 354 L 1138 404 L 1102 404 Z" fill="#a82c20" stroke="#2b120c" stroke-width="3"/><path d="M 1100 354 A 20 22 0 0 1 1140 354" fill="none" stroke="#c99a4b" stroke-width="3"/>';
    o += '<circle cx="662" cy="164" r="54" fill="#e8dcbc" stroke="#c99a4b" stroke-width="8"/><path d="M 626 186 A 42 42 0 0 1 698 186" fill="none" stroke="#b33124" stroke-width="7"/>' + Art.txt(662, 176, s.flags.beamAligned ? '6' : '2', 30, '#23190c', 'font-weight="bold"');

    o += hs('hs_p_to_aud', G.doorArt(172, '观众厅', { color: '#5a3522', roundWin: 'glow' }), S.A);
    var desk = '<rect x="556" y="284" width="212" height="60" fill="#6e5034" stroke="#2b1d11" stroke-width="3"/><rect x="568" y="292" width="48" height="40" fill="#e5d3a7" stroke="#3b2b1a" stroke-width="1.5"/><rect x="636" y="294" width="62" height="38" fill="#d8c39a" stroke="#3b2b1a" stroke-width="1.5"/><rect x="714" y="292" width="40" height="40" fill="#b33124" opacity=".7"/>';
    desk += SP.table(544, 236, 432, { col: '#4a3020', topCol: '#6e4f32' });
    desk += '<path d="M 586 430 L 586 358 L 606 346" stroke="#c99a4b" stroke-width="6" fill="none"/><polygon points="576,356 636,356 624,332 588,332" fill="#3f6b52" stroke="#1b2b22" stroke-width="3"/><circle cx="604" cy="360" r="26" fill="url(#lampGlow)"/>';
    desk += '<polygon points="636,418 722,412 728,428 640,432" fill="#efe3c2" stroke="#2b1b0c" stroke-width="2"/><path d="M648 420 L708 417 M650 425 L704 423" stroke="#5a4630" stroke-width="2"/>';
    desk += '<rect x="742" y="404" width="26" height="28" rx="4" fill="#e8dcbc" stroke="#2b1b0c" stroke-width="2.5"/><circle cx="770" cy="418" r="7" fill="none" stroke="#2b1b0c" stroke-width="3"/>';
    o += hs('hs_p_desk', desk, S.D);
    var man = '<rect x="1064" y="242" width="16" height="344" fill="url(#brassG)" stroke="#24180b" stroke-width="3"/><rect x="1112" y="242" width="16" height="344" fill="url(#ironG)" stroke="#151a19" stroke-width="3"/><rect x="1160" y="242" width="16" height="344" fill="url(#brassG)" stroke="#24180b" stroke-width="3"/>';
    man += '<rect x="1060" y="312" width="120" height="18" fill="url(#brassG)" stroke="#24180b" stroke-width="3"/>' + SP.valve(1072, 428, 25, '#b33124') + SP.valve(1168, 428, 25, '#b33124') + SP.valve(1120, 512, 32, '#c99a4b') + Art.clockFace(1120, 272, 22, 3, 0);
    o += hs('hs_p_valve', man, S.G);
    return o;
  };

  Art.SCENES.proj_w = function (s) {
    var o = G.base('#6b6149', '#534936', '#38291b', 304);
    o += SP.window(396, { w: 168, top: 94, sill: 254, view: 'none', glass: '#7a2218', bars: true, curtain: '#8a241a' });
    o += SP.pipes([[534, 120], [790, 120]], '#6d5a3c', 14) + '<path d="M580 120 L580 168 M662 120 L662 184 M744 120 L744 164" stroke="#c99a4b" stroke-width="3"/>' + G.reel(580, 200, 32, { full: 0.6 }) + G.reel(662, 216, 32, { full: 0.85 }) + G.reel(744, 196, 32, { full: 0.35 });
    o += '<rect x="540" y="94" width="244" height="20" fill="#3b2c1e"/>' + SP.picture(914, 170, 166, 132, 'cube') + SP.pipes([[842, 68], [842, 274]], '#6e5c40', 12);
    o += hs('hs_p_film_rack', '<rect x="292" y="312" width="208" height="226" fill="#1e2422" stroke="#151a18" stroke-width="3.5"/><rect x="292" y="372" width="208" height="8" fill="#6e7774"/><rect x="292" y="450" width="208" height="8" fill="#6e7774"/>' +
      [0, 1, 2].map(function (r) { return [0, 1, 2].map(function (c) { return G.reel(330 + c * 64, 344 + r * 78, 28, { full: 0.35 + ((r + c) % 3) * 0.28, col: (r + c) % 2 ? '#c99a4b' : '#9aa4a2' }); }).join(''); }).join('') +
      '<rect x="290" y="534" width="212" height="52" fill="#4a321f" stroke="#1d120a" stroke-width="3"/>', S.C);
    var gb = '<rect x="842" y="300" width="154" height="286" rx="4" fill="#343c3b" stroke="#151a19" stroke-width="4"/>';
    gb += Art.clockFace(888, 360, 26, 10, s.flags.beamAligned ? 10 : 38, { rim: '#c99a4b' }) + Art.clockFace(950, 360, 26, 4, 0, { rim: '#c99a4b' });
    for (var i = 0; i < 6; i++) { var sx = 866 + i * 20; gb += '<rect x="' + (sx - 6) + '" y="414" width="12" height="28" rx="2" fill="#1d2322" stroke="#c99a4b" stroke-width="1.5"/><rect x="' + (sx - 3) + '" y="' + (s.flags.beamAligned ? 418 : 428) + '" width="6" height="12" fill="#d8b46a"/>'; }
    for (var j = 0; j < 4; j++) gb += '<circle cx="' + (874 + j * 30) + '" cy="474" r="8" fill="' + (s.flags.beamAligned ? '#8ef0a0' : (j === 0 ? '#d8523a' : '#5c5038')) + '" stroke="#151a19" stroke-width="2"/>';
    gb += '<rect x="864" y="510" width="110" height="52" fill="#262e2c" stroke="#c99a4b" stroke-width="2"/><path d="M 880 552 L 954 520" stroke="#c99a4b" stroke-width="8" stroke-linecap="round"/><circle cx="954" cy="520" r="10" fill="#b33124" stroke="#1d120a" stroke-width="2.5"/>';
    o += hs('hs_p_gauge', gb, S.F);

    var ok = s.flags.beamAligned || s.flags.pzDone_su_hexbeam;
    var arch = SP.archDoor(1120, { w: 142, h: 338, stone: ok ? '#5f5848' : '#4a463e', glow: ok ? '#c98a3c' : '#1a1e2c', keyhole: false });
    arch += '<polygon points="' + hexPath(1120, 266, 22) + '" fill="' + (ok ? '#f0cf7c' : '#6b5a3c') + '" stroke="#1d140a" stroke-width="3"/>';
    if (ok) {
      for (var st = 0; st < 4; st++) arch += '<polygon points="' + (1076 + st * 8) + ',' + (586 - st * 26) + ' ' + (1164 - st * 8) + ',' + (586 - st * 26) + ' ' + (1156 - st * 8) + ',' + (574 - st * 26) + ' ' + (1084 + st * 8) + ',' + (574 - st * 26) + '" fill="#5c4930" stroke="#1d140a" stroke-width="2"/>';
      arch += '<circle cx="1120" cy="470" r="46" fill="url(#lampGlow)"/>';
    } else {
      arch += '<circle cx="1120" cy="448" r="22" fill="#3b4240" stroke="#151a19" stroke-width="4"/>';
      for (var k = 0; k < 6; k++) { var a2 = k * Math.PI / 3; arch += '<line x1="1120" y1="448" x2="' + (1120 + Math.cos(a2) * 64).toFixed(1) + '" y2="' + (448 + Math.sin(a2) * 64).toFixed(1) + '" stroke="#2c3231" stroke-width="10" stroke-linecap="round"/>'; }
    }
    o += hs('hs_p_to_mirror', arch, S.G);
    return o;
  };

  // ================= cut 剪接室 =================
  function cutBase(seed) {
    return G.base('#5a1c14', '#43140f', '#2e1b12', seed) + '<rect x="0" y="64" width="1280" height="524" fill="#b33124" opacity=".09"/><circle cx="396" cy="170" r="170" fill="url(#redGlow)"/>';
  }
  Art.SCENES.cut_n = function (s) {
    var o = cutBase(401);
    o += SP.shelf(86, 274, 168, 'tall', 61) + SP.crate(96, 504, 148, 82);
    // B 非热点：暗红安全灯
    o += '<rect x="382" y="90" width="28" height="40" fill="#2c2420" stroke="#120d0a" stroke-width="3"/><path d="M 354 130 L 438 130 L 424 196 L 368 196 Z" fill="#b33124" stroke="#2b0d08" stroke-width="3.5"/><circle cx="396" cy="160" r="18" fill="#ff6a45"/><path d="M 366 144 L 426 144 M 372 178 L 420 178" stroke="#3b1410" stroke-width="4"/>';
    o += '<path d="M 818 120 L 1010 120 M 818 196 L 1010 196" stroke="#8a775c" stroke-width="2.5"/>' + G.vfilm(836, 120, 32, 146) + G.vfilm(892, 120, 32, 126) + G.vfilm(950, 120, 32, 150);
    o += Art.clockFace(662, 164, 46, 4, 40, { face: '#e8cfa0', rim: '#8a3b24' });
    o += SP.barrel(1070, 478, 112, 108) + SP.jar(1126, 476, 54, 96, '#d8b46a', '#9c3b2c') + SP.bottles(1060, 476, ['#b33124', '#c99a4b']);

    var bath = '<rect x="294" y="308" width="204" height="14" fill="#5a3b24" stroke="#1d120a" stroke-width="2.5"/>';
    bath += '<rect x="320" y="322" width="6" height="16" fill="#c99a4b"/><rect x="466" y="322" width="6" height="16" fill="#c99a4b"/>' + G.vfilm(310, 336, 34, 66) + G.vfilm(446, 336, 34, 66, s.flags.filmDeveloped ? '#4a2c1c' : '#2b1e14');
    bath += SP.table(294, 204, 442, { col: '#3d2518', topCol: '#5c3a24' });
    bath += '<rect x="302" y="396" width="188" height="46" rx="5" fill="#d8d2c2" stroke="#2b241c" stroke-width="3"/><ellipse cx="396" cy="398" rx="88" ry="11" fill="' + (s.flags.filmDeveloped ? '#4a0e0a' : '#8f2116') + '" stroke="#3b0b07" stroke-width="2"/>';
    bath += '<path d="M 332 396 Q 360 391 388 396 T 444 396" stroke="#d86a52" stroke-width="2" fill="none" opacity=".6"/><line x1="446" y1="382" x2="484" y2="426" stroke="#7c8587" stroke-width="4" stroke-linecap="round"/><line x1="456" y1="380" x2="492" y2="424" stroke="#7c8587" stroke-width="4" stroke-linecap="round"/>';
    if (s.flags.filmDeveloped) bath += '<circle cx="340" cy="414" r="3" fill="#8f2116"/><circle cx="352" cy="422" r="2.5" fill="#8f2116"/>';
    o += hs('hs_c_bath', bath, S.C);

    var wIcon = function (x, y) {
      var rot = s.flags.weightBalanced ? 0 : -9;
      return '<g transform="rotate(' + rot + ' ' + x + ' ' + y + ')"><line x1="' + (x - 44) + '" y1="' + (y - 18) + '" x2="' + (x + 44) + '" y2="' + (y - 18) + '" stroke="#e8bd62" stroke-width="5" stroke-linecap="round"/><line x1="' + (x - 34) + '" y1="' + (y - 18) + '" x2="' + (x - 34) + '" y2="' + (y + 8) + '" stroke="#d8b46a" stroke-width="2.5"/><line x1="' + (x + 34) + '" y1="' + (y - 18) + '" x2="' + (x + 34) + '" y2="' + (y + 8) + '" stroke="#d8b46a" stroke-width="2.5"/><ellipse cx="' + (x - 34) + '" cy="' + (y + 12) + '" rx="20" ry="6" fill="#c99a4b" stroke="#1d140a" stroke-width="2"/><ellipse cx="' + (x + 34) + '" cy="' + (y + 12) + '" rx="20" ry="6" fill="#c99a4b" stroke="#1d140a" stroke-width="2"/></g><polygon points="' + x + ',' + (y - 30) + ' ' + (x + 8) + ',' + (y + 28) + ' ' + (x - 8) + ',' + (y + 28) + '" fill="#c99a4b" stroke="#1d140a" stroke-width="2"/>';
    };
    o += hs('hs_c_weight', G.stand(662, '#d8b46a', wIcon, s.flags.pzDone_su_weight), S.D);
    o += hs('hs_c_shelf', SP.cabinet(840, 342, 158, 244, { rows: 3, col: '#4c3222' }) + SP.bottles(858, 334, ['#b33124', '#c99a4b', '#6fb7b2']) + SP.jar(956, 334, 34, 48, '#e8dab6', '#8a3b2c'), S.F);
    return o;
  };

  Art.SCENES.cut_e = function (s) {
    var o = cutBase(402);
    o += SP.shelf(88, 290, 166, 'tall', 72) + SP.barrel(122, 518, 110, 68);
    o += SP.window(396, { w: 168, top: 94, sill: 254, view: 'none', glass: '#8a2016', bars: true });
    o += '<path d="M 536 96 L 786 96" stroke="#9a8666" stroke-width="2.5"/>' + G.vfilm(552, 96, 32, 156) + G.vfilm(632, 96, 32, 138) + G.vfilm(712, 96, 32, 156);
    o += SP.lamp(914, 168, true) + Art.brassPlate(914, 248, 136, 26, '剪辑', 15);
    var tb = '<rect x="300" y="310" width="192" height="74" fill="#4e3622" stroke="#1d120a" stroke-width="3"/><rect x="308" y="318" width="176" height="58" fill="#e8b45c" opacity=".9"/>';
    for (var f = 0; f < 3; f++) tb += '<rect x="' + (314 + f * 58) + '" y="323" width="48" height="48" fill="#3a2818" opacity=".28"/>' + G.puppet(338 + f * 58, 348, 0.24, { kind: 'black' });
    tb += SP.table(294, 204, 436, { col: '#4a2d1a', topCol: '#6b472b' });
    tb += '<path d="M 304 434 Q 352 414 390 434 T 484 432" stroke="#241811" stroke-width="7" fill="none"/>';
    tb += '<rect x="342" y="410" width="102" height="22" rx="3" fill="#343c3b" stroke="#151a19" stroke-width="2.5"/><circle cx="358" cy="410" r="12" fill="#c99a4b" stroke="#24180b" stroke-width="2"/><circle cx="426" cy="410" r="12" fill="#c99a4b" stroke="#24180b" stroke-width="2"/><path d="M 386 410 L 402 384" stroke="#7c8587" stroke-width="6" stroke-linecap="round"/>';
    tb += '<circle cx="470" cy="404" r="18" fill="#b8dcd8" fill-opacity=".4" stroke="#c99a4b" stroke-width="4"/><line x1="470" y1="422" x2="470" y2="434" stroke="#c99a4b" stroke-width="5"/>';
    o += hs('hs_c_table', tb, S.C);
    var bins = SP.crate(842, 382, 114, 96) + '<path d="M 856 356 Q 842 380 862 402 T 848 444" stroke="#241811" stroke-width="8" fill="none"/>';
    bins += SP.barrel(890, 452, 108, 134) + '<path d="M 898 456 C 886 420 916 402 906 372 C 900 350 922 332 916 306 M 934 456 C 946 424 922 402 942 374" stroke="#1c130d" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M 898 456 C 886 420 916 402 906 372" stroke="#6e4b2e" stroke-width="3" fill="none"/>';
    o += hs('hs_c_bins', bins, S.F);
    o += hs('hs_c_to_puppet', G.doorArt(1120, '工坊', { color: '#5e3b22', roundWin: true }), S.G);
    return o;
  };

  Art.SCENES.cut_s = function (s) {
    var o = cutBase(403);
    o += SP.lamp(396, 164, true) + SP.picture(396, 242, 168, 64, 'moth');
    o += SP.crate(294, 494, 204, 90) + SP.bottles(318, 492, ['#8a241a', '#c99a4b', '#6e4a28']);
    o += SP.window(914, { w: 150, top: 94, sill: 250, view: 'none', glass: '#8a2016' }) + SP.pipes([[1120, 66], [1120, 330]], '#5d4b38', 14);
    o += Art.clockFace(662, 164, 46, 12, 5, { face: '#e8cfa0', rim: '#8a3b24' });
    o += hs('hs_c_to_foyer', G.doorArt(172, '门厅', { color: '#5a2c1d' }) + '<rect x="206" y="414" width="22" height="10" rx="3" fill="#c99a4b" stroke="#24180b" stroke-width="2"/>', S.A);
    var sp = '<rect x="548" y="286" width="228" height="14" fill="#5a3b24" stroke="#1d120a" stroke-width="2.5"/><rect x="576" y="300" width="8" height="62" fill="#9aa4a2" stroke="#1d2224" stroke-width="1.5"/><rect x="744" y="300" width="8" height="62" fill="#9aa4a2" stroke="#1d2224" stroke-width="1.5"/>';
    sp += SP.table(544, 236, 434, { col: '#4a2d1a', topCol: '#6e4b2e' });
    sp += '<rect x="588" y="408" width="106" height="24" rx="4" fill="#343c3b" stroke="#151a19" stroke-width="3"/><path d="M 626 408 L 636 326" stroke="#7c8587" stroke-width="9" stroke-linecap="round"/><circle cx="638" cy="320" r="13" fill="#8a241a" stroke="#2b0d08" stroke-width="3"/>';
    sp += Art.clockFace(728, 390, 30, 3, 0, { face: '#c99a4b', rim: '#343c3b' }) + SP.jar(570, 432, 26, 42, '#e8dab6', '#b33124');
    o += hs('hs_c_splicer', sp, S.D);
    o += hs('hs_c_barrel', '<rect x="850" y="302" width="138" height="12" fill="#c99a4b" stroke="#24180b" stroke-width="2"/><path d="M 874 314 L 874 338 Q 874 348 884 346 M 920 314 L 920 338 Q 920 348 930 346 M 962 314 L 962 338 Q 962 348 972 346" stroke="#9aa4a2" stroke-width="4" fill="none"/>' + SP.barrel(844, 412, 148, 174) + G.reel(878, 384, 28, { full: 0.7 }) + G.reel(938, 382, 30, { full: 0.45 }) + G.reel(854, 550, 34, { full: 0.85, col: '#d8b46a' }), S.F);
    return o;
  };

  Art.SCENES.cut_w = function (s) {
    var o = cutBase(404);
    o += SP.shelf(86, 280, 168, 'tall', 81) + SP.barrel(112, 510, 120, 76);
    o += '<path d="M 540 104 L 784 104" stroke="#9a8666" stroke-width="2.5"/>' + G.vfilm(552, 104, 30, 160) + G.vfilm(612, 104, 30, 144) + G.vfilm(672, 104, 30, 164) + G.vfilm(732, 104, 30, 150);
    o += SP.lamp(914, 168, true) + '<rect x="862" y="240" width="104" height="36" fill="#3b2418" stroke="#c99a4b" stroke-width="2.5"/>';
    o += SP.pipes([[1120, 66], [1120, 586]], '#5d4b38', 16) + SP.valve(1120, 400, 26, '#b33124') + Art.brassPlate(1120, 280, 108, 30, '暗室', 15);
    var fr = '<rect x="290" y="90" width="212" height="188" rx="4" fill="#231710" stroke="#c99a4b" stroke-width="4"/>';
    for (var i = 0; i < 6; i++) {
      var fx = 304 + (i % 3) * 64, fy = 104 + Math.floor(i / 3) * 82;
      fr += '<rect x="' + fx + '" y="' + fy + '" width="56" height="70" fill="#d89b48" stroke="#3b2412" stroke-width="2"/><rect x="' + (fx + 4) + '" y="' + (fy + 4) + '" width="5" height="62" fill="#231710"/>';
      fr += i === 5 ? G.cubeGold(fx + 32, fy + 36, 26, false) : G.puppet(fx + 32, fy + 38, 0.3, { kind: 'black' });
    }
    o += hs('hs_c_frames', fr, S.B);
    var cab = SP.cabinet(292, 316, 208, 268, { rows: 4, cols: 2, col: '#523422', openRow: s.flags.pzDone_su_weight ? 1 : -1, openCol: 0 });
    for (var r = 0; r < 4; r++) for (var c = 0; c < 2; c++) cab += '<rect x="' + (312 + c * 96) + '" y="' + (352 + r * 62) + '" width="34" height="12" fill="#e5d3a7" stroke="#2b1b0c" stroke-width="1.5"/>';
    o += hs('hs_c_cabinet', cab, S.C);
    var bt = '<rect x="840" y="302" width="158" height="284" fill="#422a1a" stroke="#1b1109" stroke-width="3.5"/>';
    [368, 434, 500, 566].forEach(function (by, idx) {
      bt += SP.bottles(848, by, idx % 2 ? ['#c99a4b', '#b33124', '#6e8f82', '#d86a3c'] : ['#8a241a', '#6fb7b2', '#c99a4b', '#a34b68']) + '<rect x="838" y="' + by + '" width="162" height="10" fill="#5c3d25" stroke="#1b1109" stroke-width="2.5"/>';
    });
    o += hs('hs_c_bottles', bt, S.F);
    return o;
  };
})(typeof window !== 'undefined' ? window : globalThis);
