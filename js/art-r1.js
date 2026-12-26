/* 夏相《影戏院》美术 r1：剧院门厅 foyer（4 视角）与观众大厅 aud（4 视角） */
(function (root) {
  'use strict';
  var Art = root.Art, SP = Art.SP, G = Art.G, S = G.S;
  Art.SCENES = Art.SCENES || {};
  var hs = function (id, inner, r) { return Art.hs(id, inner, r); };

  G.doorArt = function (cx, label, opt) {
    opt = opt || {};
    var o = SP.door(cx, { color: opt.color || '#5a2a1d', roundWin: opt.roundWin || '', knobLeft: opt.knobLeft });
    if (label) o += Art.brassPlate(cx, opt.roundWin ? 244 : 262, 112, 26, label, 15);
    return o;
  };
  G.padlock = function (cx, cy) {
    return '<path d="M ' + (cx - 12) + ' ' + (cy - 10) + ' L ' + (cx - 12) + ' ' + (cy - 22) + ' A 12 12 0 0 1 ' + (cx + 12) + ' ' + (cy - 22) + ' L ' + (cx + 12) + ' ' + (cy - 10) + '" fill="none" stroke="#c99a4b" stroke-width="5"/>' +
      '<rect x="' + (cx - 18) + '" y="' + (cy - 12) + '" width="36" height="34" rx="5" fill="url(#brassG)" stroke="#24180b" stroke-width="3"/><circle cx="' + cx + '" cy="' + (cy - 1) + '" r="4" fill="#24180b"/><rect x="' + (cx - 2) + '" y="' + (cy - 1) + '" width="4" height="10" fill="#24180b"/>';
  };

  function seatRow(x, y, n, w, col, legH) {
    var o = '', cw = w / n, lh = legH || 70;
    for (var i = 0; i < n; i++) {
      var sx = x + i * cw + 2, sw = cw - 5;
      o += '<rect x="' + sx + '" y="' + y + '" width="' + sw + '" height="26" rx="5" fill="#5a341c" stroke="#1d1109" stroke-width="2.5"/>';
      o += '<rect x="' + (sx + 2) + '" y="' + (y + 20) + '" width="' + (sw - 4) + '" height="144" rx="12" fill="' + col + '" stroke="#260b08" stroke-width="3"/><rect x="' + (sx + 10) + '" y="' + (y + 32) + '" width="' + (sw - 20) + '" height="112" rx="9" fill="#000" opacity=".12"/>';
      o += '<circle cx="' + (sx + sw / 2) + '" cy="' + (y + 48) + '" r="4.5" fill="#d8b46a" stroke="#2b1b0c" stroke-width="1.5"/>';
      o += '<rect x="' + (sx - 1) + '" y="' + (y + 156) + '" width="' + (sw + 2) + '" height="14" rx="4" fill="#5a341c" stroke="#1d1109" stroke-width="2.5"/>';
      o += '<rect x="' + (sx + 1) + '" y="' + (y + 168) + '" width="' + (sw - 2) + '" height="32" rx="7" fill="' + col + '" stroke="#260b08" stroke-width="3"/>';
      o += '<rect x="' + (sx + 6) + '" y="' + (y + 198) + '" width="8" height="' + lh + '" fill="#2b1d12"/><rect x="' + (sx + sw - 14) + '" y="' + (y + 198) + '" width="8" height="' + lh + '" fill="#2b1d12"/>';
      if (i < n - 1) o += '<rect x="' + (sx + sw - 1) + '" y="' + (y + 146) + '" width="10" height="28" rx="3" fill="#4e301b" stroke="#1d1109" stroke-width="2"/>';
    }
    return o;
  }

  // ================= foyer 剧院门厅 =================
  Art.SCENES.foyer_n = function (s) {
    var o = G.base('#7d6a52', '#66543f', '#3c2318', 101);
    o += SP.rug(640, 624, 310, 28, '#7d2017');
    o += SP.window(914, { w: 156, top: 92, sill: 250, view: 'sun', glass: '#efe6cb', far: '#b59d6e', near: '#9a8254', curtain: '#8a241a' });
    o += G.sunbeams(836, 110, 140);
    o += SP.table(292, 208, 434) + '<rect x="304" y="348" width="184" height="84" fill="none" stroke="#c99a4b" stroke-width="4"/>';
    for (var bx = 320; bx <= 476; bx += 26) o += '<line x1="' + bx + '" y1="348" x2="' + bx + '" y2="432" stroke="#c99a4b" stroke-width="4"/>';
    o += '<path d="M 376 430 A 20 20 0 0 1 416 430 Z" fill="url(#brassG)" stroke="#24180b" stroke-width="2.5"/><rect x="392" y="402" width="8" height="8" fill="#c99a4b"/>';
    o += '<g stroke="#c99a4b" stroke-width="4" opacity=".8">';
    for (var a = 0; a < 12; a++) { var an = a * Math.PI / 6; o += '<line x1="' + (662 + Math.cos(an) * 56).toFixed(1) + '" y1="' + (164 + Math.sin(an) * 56).toFixed(1) + '" x2="' + (662 + Math.cos(an) * 70).toFixed(1) + '" y2="' + (164 + Math.sin(an) * 70).toFixed(1) + '"/>'; }
    o += '</g>' + Art.clockFace(662, 164, 52, 12, 0, { rim: '#8a5a24' });

    o += hs('hs_f_to_aud', G.doorArt(172, '观众厅', { color: '#5e291c' }), S.A);
    o += hs('hs_f_playbill', '<rect x="290" y="90" width="212" height="188" fill="#3c2415" stroke="#1c1109" stroke-width="3"/>' + G.poster(396, 184, 190, 172, 0), S.B);
    var ringsIcon = function (x, y) {
      var r = '';
      [40, 31, 22, 13].forEach(function (rad, i) { r += '<circle cx="' + x + '" cy="' + y + '" r="' + rad + '" fill="' + (s.flags.ringsAligned ? 'rgba(90,200,255,.14)' : 'none') + '" stroke="' + (s.flags.ringsAligned ? '#7ce4ff' : '#e0b45c') + '" stroke-width="' + (4 - i * 0.6) + '"/>'; });
      r += '<polygon points="' + x + ',' + (y - 44) + ' ' + (x + 7) + ',' + (y - 22) + ' ' + (x - 7) + ',' + (y - 22) + '" fill="#f0cf7c" stroke="#1d140a" stroke-width="2"/>' + G.sym('sun', x, y, 22);
      return r;
    };
    o += hs('hs_f_rings', G.stand(662, '#d8a844', ringsIcon, s.flags.pzDone_su_rings), S.D);
    var tubes = '<rect x="840" y="316" width="158" height="270" fill="#3b2516" stroke="#1a1008" stroke-width="3"/><path d="M 840 316 A 79 26 0 0 1 998 316 Z" fill="#4f3320" stroke="#1a1008" stroke-width="3"/>';
    [852, 880, 908, 936, 964].forEach(function (tx, i) {
      var ty = 318 + (i % 3) * 16;
      tubes += '<rect x="' + tx + '" y="' + ty + '" width="24" height="' + (586 - ty) + '" rx="4" fill="' + (i % 2 ? '#8a241a' : '#6e4a28') + '" stroke="#1d120a" stroke-width="2.5"/><ellipse cx="' + (tx + 12) + '" cy="' + ty + '" rx="12" ry="4" fill="#d8c39a" stroke="#1d120a" stroke-width="2"/><line x1="' + tx + '" y1="' + (ty + 30) + '" x2="' + (tx + 24) + '" y2="' + (ty + 30) + '" stroke="#d8b46a" stroke-width="3"/>';
    });
    if (!s.flags.pg1) tubes += '<polygon points="968,318 988,290 996,322" fill="#efe3c2" stroke="#3b2412" stroke-width="2"/><line x1="974" y1="312" x2="988" y2="304" stroke="#8a241a" stroke-width="2"/>';
    o += hs('hs_f_tube', tubes, S.F);
    var cutDoor = G.doorArt(1120, '剪接室', { color: s.flags.dl_cut_open ? '#6e3524' : '#48241a' });
    cutDoor += '<rect x="1084" y="366" width="72" height="42" rx="5" fill="#232a2c" stroke="#c99a4b" stroke-width="3"/>';
    var ds = s.flags.dl_cut_open ? [3, 1, 5] : [0, 0, 0];
    for (var i = 0; i < 3; i++) cutDoor += '<rect x="' + (1089 + i * 22) + '" y="372" width="20" height="30" fill="#e8dcbc" stroke="#1d140b" stroke-width="2"/>' + Art.txt(1099 + i * 22, 394, String(ds[i]), 20, '#23190c', 'font-weight="bold"');
    cutDoor += '<circle cx="1120" cy="354" r="7" fill="' + (s.flags.dl_cut_open ? '#8ef0a0' : '#4c86a8') + '" stroke="#1b140c" stroke-width="2"/>';
    o += hs('hs_f_to_cut', cutDoor, S.G);
    return o;
  };

  Art.SCENES.foyer_e = function (s) {
    var o = G.base('#7d6a52', '#63513d', '#3c2318', 102);
    o += SP.shelf(88, 248, 168, 'tall', 12) + SP.crate(100, 498, 140, 88);
    o += '<path d="M 288 100 Q 396 112 504 100" stroke="#8a241a" stroke-width="5" fill="none"/>';
    [4, 8, 1].forEach(function (n, idx) {
      var tx = 306 + idx * 64, ty = 106;
      o += '<rect x="' + (tx + 3) + '" y="' + (ty + 4) + '" width="56" height="152" fill="#000" opacity=".2"/><rect x="' + tx + '" y="' + ty + '" width="56" height="152" rx="3" fill="#e5d3a7" stroke="#3a2513" stroke-width="2.5"/><rect x="' + tx + '" y="' + ty + '" width="56" height="18" fill="#8a241a"/><circle cx="' + (tx + 28) + '" cy="' + (ty + 9) + '" r="3" fill="#d8c39a"/>';
      o += G.dots(tx + 28, ty + 74, n, '#2b1b0e', 4.6, 2) + Art.txt(tx + 28, ty + 140, String(n), 24, '#8a241a', 'font-weight="bold"');
    });
    o += SP.window(914, { w: 160, top: 92, sill: 254, view: 'sun', glass: '#f3ebd2', curtain: '#8a241a' }) + G.sunbeams(836, 104, 150);
    o += Art.brassPlate(662, 100, 210, 38, '', 16) + G.mask(616, 184, 0.95, 'red') + G.mask(708, 184, 0.95, 'ink');
    o += hs('hs_f_cabinet', SP.cabinet(292, 316, 208, 268, { rows: 3, col: '#5a3b24', top: '#7a5638' }) + '<g transform="rotate(-8 370 310)"><rect x="336" y="302" width="64" height="12" fill="#e5d3a7" stroke="#2b1b0c" stroke-width="2"/></g>' + Art.brassPlate(396, 356, 92, 24, '票柜', 14), S.C);
    var boxOpen = s.flags.dl_ticket_open;
    var bInner = '<rect x="838" y="504" width="162" height="14" fill="#6e4b2e" stroke="#1d120a" stroke-width="2.5"/><rect x="848" y="518" width="16" height="68" fill="#4a2e1a" stroke="#1d120a" stroke-width="2"/><rect x="974" y="518" width="16" height="68" fill="#4a2e1a" stroke="#1d120a" stroke-width="2"/>';
    bInner += Art.brassPlate(919, 300, 144, 34, '票房', 18) + '<rect x="872" y="348" width="94" height="56" rx="4" fill="#3b2616" stroke="#c99a4b" stroke-width="2.5"/>' + Art.vicon('key', 919, 376, 34);
    if (boxOpen) {
      bInner += '<rect x="848" y="392" width="142" height="30" rx="4" fill="#3a4042" stroke="#c99a4b" stroke-width="3"/><rect x="848" y="424" width="142" height="80" rx="4" fill="#241c16" stroke="#c99a4b" stroke-width="3"/><rect x="858" y="432" width="122" height="64" fill="#0d0a07"/>';
    } else {
      bInner += '<rect x="848" y="424" width="142" height="80" rx="5" fill="url(#ironG)" stroke="#c99a4b" stroke-width="3"/><rect x="864" y="438" width="110" height="28" rx="3" fill="#1b1f20" stroke="#c99a4b" stroke-width="2"/>';
      for (var k = 0; k < 3; k++) bInner += '<rect x="' + (870 + k * 34) + '" y="441" width="26" height="22" fill="#e8dcbc" stroke="#111" stroke-width="1.5"/>';
      bInner += G.padlock(919, 486);
    }
    o += hs('hs_f_box', bInner, S.F);
    o += hs('hs_f_mirror_e', G.mirrorC(1120, 410, 142, 340, 2, s.lensOn) + '<circle cx="1120" cy="248" r="14" fill="url(#brassG)" stroke="#1e1409" stroke-width="3"/><path d="M1096 252 L1120 236 L1144 252" fill="url(#brassG)" stroke="#1e1409" stroke-width="2.5"/>', S.G);
    return o;
  };

  Art.SCENES.foyer_s = function (s) {
    var o = G.base('#7d6a52', '#62503c', '#3c2318', 103);
    o += SP.window(396, { w: 168, top: 96, sill: 254, view: 'sun', glass: '#f2e8cd', far: '#bda676', near: '#a68c5c', curtain: '#8a241a' }) + G.sunbeams(316, 106, 150);
    o += SP.lamp(914, 186, true) + SP.picture(914, 252, 150, 76, 'moth') + SP.plant(1120, 520, 0.95, false);
    // H 非热点：灵视蓝字 3 1 5 暗匾
    o += '<rect x="540" y="92" width="244" height="146" rx="5" fill="#2b221a" stroke="#6e4f2a" stroke-width="5"/><rect x="548" y="100" width="228" height="130" fill="none" stroke="#3a2d1e" stroke-width="2"/>';
    if (s.lensOn) {
      o += '<ellipse cx="662" cy="164" rx="120" ry="70" fill="#3aa8ff" opacity=".26" filter="url(#blur14)"/>' + Art.txt(662, 166, '3 1 5', 52, '#8ce8ff', 'font-weight="bold"');
      o += G.dots(600, 210, 3, '#8ce8ff', 4, 3) + G.dots(662, 210, 1, '#8ce8ff', 4, 1) + G.dots(724, 210, 5, '#8ce8ff', 4, 3);
    } else {
      o += '<g stroke="#5b4d3b" stroke-width="3.5" opacity=".6" stroke-linecap="round" fill="none"><path d="M594 130 L616 170 M612 128 L592 168 M652 134 L676 166 M704 128 L738 128 L712 168 L742 168"/></g>';
    }
    o += hs('hs_f_drape', SP.curtain(88, 238, 168, 346, '#8a241a', 0.06) + '<path d="M 92 440 Q 170 468 248 440" stroke="#d8b46a" stroke-width="6" fill="none"/>', S.A);
    var tbl = SP.table(550, 224, 432, { col: '#4e311c', topCol: '#7a5434', apron: true });
    o = o.replace('</svg>', '');
    tbl += SP.candles(662, 430, 3, true, 1.25) + '<rect x="548" y="416" width="70" height="14" transform="rotate(-8 580 420)" fill="#e5d3a7" stroke="#2b1b0c" stroke-width="2"/>';
    tbl += '<polygon points="686,418 744,412 752,428 692,432" fill="#d8c39a" stroke="#2b1b0c" stroke-width="2"/>';
    tbl += '<rect x="652" y="450" width="20" height="138" fill="#4e311c" stroke="#1d120a" stroke-width="3"/><polygon points="600,586 724,586 708,574 616,574" fill="#3b2415" stroke="#1d120a" stroke-width="2.5"/>';
    o += hs('hs_f_table', tbl, S.D);
    var coat = '<rect x="915" y="312" width="8" height="270" fill="#5a3a20" stroke="#1d120a" stroke-width="2"/><ellipse cx="919" cy="584" rx="52" ry="8" fill="#3b2415" stroke="#1d120a" stroke-width="2.5"/><circle cx="919" cy="304" r="11" fill="url(#brassG)" stroke="#1d120a" stroke-width="2.5"/>';
    coat += '<path d="M 876 344 L 962 344" stroke="#c99a4b" stroke-width="6" stroke-linecap="round"/><path d="M 888 344 C 862 360 850 410 854 448 L 876 444 L 874 568 L 964 568 L 962 444 L 984 448 C 988 410 976 360 950 344 Z" fill="#eae3d2" stroke="#2c251c" stroke-width="3"/>';
    coat += '<path d="M 906 348 L 900 560 M 930 348 L 936 560" stroke="#beb5a2" stroke-width="3.5" opacity=".7"/><rect x="874" y="446" width="90" height="12" fill="#8a241a"/>';
    o += hs('hs_f_coat', coat, S.F);
    return o;
  };

  Art.SCENES.foyer_w = function (s) {
    var o = G.base('#7d6a52', '#62503c', '#3c2318', 104);
    o += SP.bench(290, 208, '#7d2319');
    o += G.poster(662, 412, 178, 224, 1) + '<path d="M 586 586 L 612 520 M 738 586 L 712 520 M 662 586 L 662 524" stroke="#3b2415" stroke-width="8" stroke-linecap="round"/>';
    o += SP.clock(662, 100, 11, 50) + SP.lamp(914, 166, true) + SP.picture(914, 236, 150, 76, 'eye') + SP.pipes([[1120, 68], [1120, 586]], '#5d4b38', 16) + SP.valve(1120, 390, 24, '#8a2c1e');
    o += hs('hs_f_niche', SP.archDoor(172, { w: 142, h: 338, keyhole: false }) + '<g transform="rotate(-6 172 386)"><rect x="86" y="372" width="172" height="28" fill="#6b4e31" stroke="#1d140b" stroke-width="3"/></g><g transform="rotate(7 172 468)"><rect x="86" y="454" width="172" height="28" fill="#755737" stroke="#1d140b" stroke-width="3"/></g>' + SP.web(100, 256, 44, false), S.A);
    var nb = '<rect x="294" y="94" width="204" height="180" rx="4" fill="#4a301d" stroke="#c99a4b" stroke-width="4"/>' + Art.brassPlate(396, 104, 96, 24, '班规', 15);
    nb += '<rect x="310" y="140" width="30" height="20" fill="#e5d3a7" stroke="#1d120a" stroke-width="2"/>' + G.dots(325, 150, 4, '#2b1b0e', 2.5, 4) + Art.txt(384, 157, '＝', 20, '#e8dcbc') + Art.vicon('key', 446, 150, 30);
    nb += G.mask(325, 202, 0.36, 'red') + Art.txt(384, 209, '＝', 20, '#e8dcbc') + G.puppet(446, 202, 0.24, { kind: 'carved' });
    nb += '<circle cx="325" cy="250" r="14" fill="#3aa8e8" stroke="#c99a4b" stroke-width="3"/>' + Art.txt(384, 257, '＝', 20, '#e8dcbc') + Art.vicon('eye', 446, 250, 28);
    o += hs('hs_f_notice', nb, S.B);
    o += hs('hs_f_crates', SP.crate(842, 494, 152, 90) + SP.crate(852, 408, 128, 86) + SP.crate(872, 334, 96, 74) + '<g fill="none" stroke="#b89358" stroke-width="4"><ellipse cx="920" cy="312" rx="36" ry="11"/><ellipse cx="920" cy="306" rx="30" ry="9"/></g>', S.F);
    return o;
  };

  // ================= aud 观众大厅 =================
  Art.SCENES.aud_n = function (s) {
    var o = Art.shell({ kind: 'normal', wall1: '#5e1b14', wall2: '#47130e', wain: '#3c2318', seed: 201 });
    o += '<rect x="264" y="528" width="752" height="60" fill="#3b2416" stroke="#1a0f08" stroke-width="3"/>';
    o += '<rect x="310" y="80" width="660" height="184" fill="#3b2612" stroke="#d8b46a" stroke-width="5"/><rect x="322" y="92" width="636" height="160" fill="' + (s.flags.projOn ? '#f6e1a8' : '#c4b088') + '" stroke="#2a1b0e" stroke-width="3"/>';
    if (s.flags.projOn) {
      o += '<ellipse cx="640" cy="172" rx="360" ry="120" fill="#ffe9a8" opacity=".28" filter="url(#blur14)"/>';
      o += G.puppet(548, 166, 0.8, { kind: 'black' }) + G.cubeGold(606, 106, 26, true);
      o += '<rect x="706" y="194" width="228" height="50" rx="4" fill="#5e1b14" stroke="#c99a4b" stroke-width="3"/>';
      o += G.sym('diamond', 746, 219, 30) + G.sym('tri', 820, 219, 30) + G.sym('wave', 894, 219, 30);
      o += '<polygon points="0,140 320,96 320,248 0,380" fill="#fff3c8" opacity=".1"/>';
    } else {
      o += '<ellipse cx="520" cy="160" rx="60" ry="24" fill="#8f7c58" opacity=".22"/>' + SP.web(330, 100, 40, false);
    }
    o += SP.curtain(296, 76, 688, 192, '#8a241a', s.flags.projOn ? 0.85 : (s.flags.shadowLit ? 0.42 : 0.12));
    for (var fx = 300; fx <= 980; fx += 68) o += '<circle cx="' + fx + '" cy="528" r="9" fill="' + (s.flags.projOn ? '#ffe08a' : '#5c4428') + '" stroke="#1d140b" stroke-width="2.5"/>';
    o += SP.rug(640, 626, 300, 26, '#6e1912');

    var stair = SP.archDoor(172, { w: 142, h: 338, glow: s.flags.stairUnlocked ? '#8f6b32' : '#1d1610', keyhole: false });
    if (s.flags.stairUnlocked) {
      for (var st = 0; st < 5; st++) stair += '<rect x="' + (128 + st * 6) + '" y="' + (556 - st * 34) + '" width="' + (88 - st * 12) + '" height="12" fill="#5a4632" stroke="#1d140b" stroke-width="2"/>';
    } else {
      for (var gx = 114; gx <= 230; gx += 19) stair += '<line x1="' + gx + '" y1="332" x2="' + gx + '" y2="586" stroke="#23282a" stroke-width="7"/><line x1="' + gx + '" y1="332" x2="' + gx + '" y2="586" stroke="#5a6466" stroke-width="2"/>';
      stair += '<rect x="108" y="392" width="128" height="12" fill="#23282a" stroke="#111" stroke-width="2"/>' + G.padlock(214, 428);
    }
    stair += Art.brassPlate(172, 254, 92, 26, '暗梯', 15);
    o += hs('hs_a_stage_stair', stair, S.A);

    var pit = '<path d="M 396 306 L 396 430" stroke="#c99a4b" stroke-width="3"/><polygon points="340,346 452,346 440,418 352,418" fill="#2b2118" stroke="#c99a4b" stroke-width="3"/>' + Art.vicon('play', 396, 382, 32, '#d8b46a');
    pit += '<polygon points="290,462 502,462 510,586 282,586" fill="#090807" stroke="#4a3524" stroke-width="6"/><path d="M 304 494 L 488 494" stroke="#5a6466" stroke-width="3" opacity=".35"/><path d="M 324 546 L 358 528 L 372 554 Z M 428 540 L 462 522 L 474 550 Z" fill="#1d1b19"/>';
    pit += '<path d="M 288 446 L 504 446" stroke="#d8b46a" stroke-width="7" stroke-linecap="round"/>';
    for (var px = 296; px <= 500; px += 34) pit += '<line x1="' + px + '" y1="446" x2="' + px + '" y2="474" stroke="#c99a4b" stroke-width="5"/>';
    pit += '<path d="M 286 474 L 506 474 L 510 586 L 282 586 Z" fill="#140d09" opacity=".25"/>';
    if (s.flags.pitHooked) pit += '<line x1="402" y1="446" x2="402" y2="486" stroke="#b8a478" stroke-width="3"/><path d="M402 486 Q414 494 408 504" stroke="#7c8587" stroke-width="5" fill="none"/>';
    o += hs('hs_a_pit', pit, S.C);

    var shIcon = function (x, y) {
      var r = '<rect x="' + (x - 66) + '" y="' + (y - 36) + '" width="132" height="72" rx="5" fill="' + (s.flags.shadowLit ? '#f7dc98' : '#b39760') + '" stroke="#c99a4b" stroke-width="4"/>';
      if (s.flags.pzDone_su_shadow) return r + G.puppet(x, y + 2, 0.33, { kind: 'black' });
      return r + '<g opacity=".8">' + G.puppet(x - 16, y + 3, 0.28, { kind: 'black' }) + G.puppet(x + 18, y - 1, 0.26, { kind: 'black' }) + '</g>';
    };
    o += hs('hs_a_shadow', G.stand(662, '#e0a23c', shIcon, s.flags.pzDone_su_shadow), S.D);
    return o;
  };

  Art.SCENES.aud_e = function (s) {
    var o = Art.shell({ kind: 'normal', wall1: '#5e1b14', wall2: '#47130e', wain: '#3c2318', seed: 202 });
    o += SP.rug(640, 626, 300, 26, '#6e1912') + G.poster(396, 182, 192, 174, 1) + SP.window(914, { w: 156, top: 92, sill: 250, view: 'sun', glass: '#efe4c4', curtain: '#8a241a' }) + SP.pillar(620, 92, 84, 588, '#6b4b28') + SP.lamp(1120, 164, true) + Art.clockFace(1120, 238, 32, 8, 0);
    o += hs('hs_a_bench_e', '<rect x="292" y="314" width="208" height="140" rx="12" fill="#8a241a" stroke="#260b08" stroke-width="3.5"/><rect x="288" y="308" width="216" height="20" rx="5" fill="#5a341c" stroke="#1d1109" stroke-width="3"/><rect x="286" y="452" width="220" height="34" rx="8" fill="#a82c20" stroke="#260b08" stroke-width="3"/><rect x="298" y="486" width="14" height="100" fill="#3b2415"/><rect x="480" y="486" width="14" height="100" fill="#3b2415"/>' + Art.brassPlate(396, 364, 66, 24, '柒排', 14), S.C);
    var ush = '<rect x="850" y="344" width="138" height="242" fill="#4e2f1b" stroke="#1d120a" stroke-width="3.5"/><polygon points="842,346 996,346 984,322 854,322" fill="#6e4b2e" stroke="#1d120a" stroke-width="3"/><rect x="866" y="386" width="106" height="150" fill="rgba(0,0,0,.15)" stroke="#2a1b10" stroke-width="2.5"/>' + Art.brassPlate(919, 410, 88, 26, '引座', 14);
    ush += '<g transform="rotate(-10 916 330)"><rect x="884" y="324" width="52" height="14" rx="3" fill="url(#brassG)" stroke="#24180b" stroke-width="2"/><rect x="932" y="321" width="16" height="20" rx="2" fill="#d8e8e2" stroke="#24180b" stroke-width="2"/></g>';
    ush += '<circle cx="860" cy="470" r="8" fill="url(#brassG)" stroke="#1d120a" stroke-width="2"/><rect x="856" y="470" width="8" height="116" fill="#c99a4b"/><ellipse cx="860" cy="586" rx="20" ry="5" fill="#c99a4b" stroke="#1d120a" stroke-width="2"/><path d="M 860 472 Q 914 528 968 472" stroke="#b33124" stroke-width="7" fill="none"/><circle cx="970" cy="470" r="8" fill="url(#brassG)" stroke="#1d120a" stroke-width="2"/><rect x="966" y="470" width="8" height="116" fill="#c99a4b"/>';
    o += hs('hs_a_usher_e', ush, S.F);
    o += hs('hs_a_to_proj', G.doorArt(1120, '机房', { color: '#4f2c1e', roundWin: 'glow' }), S.G);
    return o;
  };

  Art.SCENES.aud_s = function (s) {
    var o = Art.shell({ kind: 'normal', wall1: '#5e1b14', wall2: '#47130e', wain: '#3c2318', seed: 203 });
    o += SP.bench(290, 212, '#7d2117') + SP.window(914, { w: 160, top: 92, sill: 252, view: 'sun', glass: '#f2e8cc', curtain: '#8a241a' }) + SP.picture(662, 168, 210, 126, 'eye', '#8f622c') + SP.rug(640, 624, 300, 26, '#6e1912');
    o += G.poster(396, 174, 188, 134, 1);
    o += hs('hs_a_to_foyer', G.doorArt(172, '门厅', { color: '#5c2c1d' }), S.A);
    var seats = seatRow(538, 286, 4, 248, '#a82c20', 98);
    if (!s.flags.pg2) seats += '<polygon points="620,456 648,442 656,470 624,476" fill="#efe3c2" stroke="#3b2412" stroke-width="2"/><line x1="626" y1="458" x2="644" y2="452" stroke="#8a241a" stroke-width="2"/>';
    o += hs('hs_a_seat', seats, S.D);
    o += hs('hs_a_mime', G.mime(919, 586, 0.85, { tray: true }) + '<rect x="884" y="502" width="70" height="84" fill="#1c1412" stroke="#c99a4b" stroke-width="2.5"/><rect x="878" y="496" width="82" height="8" fill="#3b2a22" stroke="#c99a4b" stroke-width="2"/>', S.F);
    var tallP = '<rect x="1042" y="242" width="156" height="336" fill="#3c2516" stroke="#c99a4b" stroke-width="4"/><rect x="1054" y="254" width="132" height="312" fill="#e0cda1" stroke="#8a241a" stroke-width="3"/><rect x="1054" y="254" width="132" height="30" fill="#8a241a"/>' + Art.txt(1120, 276, '夜 戏', 20, '#f2dfb4', 'font-weight="bold"');
    tallP += G.puppet(1120, 416, 0.95, { kind: 'black' }) + '<circle cx="1152" cy="532" r="20" fill="#b33124" opacity=".88"/>' + Art.txt(1120, 556, '无 脸', 22, '#8a241a', 'font-weight="bold"');
    o += hs('hs_a_poster_back', tallP, S.G);
    return o;
  };

  Art.SCENES.aud_w = function (s) {
    var o = Art.shell({ kind: 'normal', wall1: '#5e1b14', wall2: '#47130e', wain: '#3c2318', seed: 204 });
    o += SP.pillar(134, 92, 62, 588, '#6b4b28') + SP.window(914, { w: 156, top: 92, sill: 250, view: 'sun', glass: '#efe4c4', curtain: '#8a241a' }) + SP.curtain(1040, 96, 160, 486, '#7d1f16', 0.08) + Art.clockFace(662, 166, 46, 7, 20);
    o += '<circle cx="580" cy="432" r="10" fill="url(#brassG)" stroke="#1d120a" stroke-width="2"/><rect x="575" y="432" width="10" height="152" fill="#c99a4b"/><circle cx="744" cy="432" r="10" fill="url(#brassG)" stroke="#1d120a" stroke-width="2"/><rect x="739" y="432" width="10" height="152" fill="#c99a4b"/><path d="M 580 436 Q 662 494 744 436" stroke="#a82c20" stroke-width="9" fill="none"/>';
    var cb = '<rect x="292" y="104" width="208" height="172" rx="4" fill="#4a301d" stroke="#1d1109" stroke-width="3.5"/><g><rect x="286" y="88" width="220" height="26" fill="#1d1a17" stroke="#c99a4b" stroke-width="2.5"/>';
    for (var k = 0; k < 8; k++) cb += '<polygon points="' + (290 + k * 28) + ',88 ' + (302 + k * 28) + ',88 ' + (294 + k * 28) + ',114 ' + (282 + k * 28) + ',114" fill="#e8dcbc"/>';
    cb += '</g><rect x="304" y="122" width="184" height="140" fill="#d8c39a" stroke="#3b2412" stroke-width="2"/>';
    cb += G.reel(344, 166, 26, { full: 0.7 }) + Art.vicon('tank', 400, 166, 34) + Art.vicon('play', 456, 166, 32) + G.puppet(396, 222, 0.28, { kind: 'black' });
    o += hs('hs_a_program', cb, S.B);
    o += hs('hs_a_bench_w', seatRow(290, 316, 3, 212, '#96261b', 70), S.C);
    var gr = '<rect x="846" y="440" width="146" height="118" fill="#4e2f1b" stroke="#1d120a" stroke-width="3.5"/><rect x="840" y="430" width="158" height="14" rx="3" fill="#6e4b2e" stroke="#1d120a" stroke-width="2.5"/><rect x="856" y="558" width="12" height="28" fill="#2b1d12"/><rect x="970" y="558" width="12" height="28" fill="#2b1d12"/><circle cx="904" cy="428" r="30" fill="#181515" stroke="#3b3330" stroke-width="2"/><circle cx="904" cy="428" r="9" fill="#b33124"/>';
    gr += '<path d="M 924 432 C 948 414 956 388 944 366" stroke="#8f622c" stroke-width="16" fill="none" stroke-linecap="round"/><g transform="rotate(-16 906 344)"><path d="M 906 376 L 866 304 L 966 304 L 920 376 Z" fill="url(#brassG)" stroke="#24180b" stroke-width="3"/><ellipse cx="916" cy="302" rx="54" ry="13" fill="#d8b46a" stroke="#24180b" stroke-width="3"/><ellipse cx="916" cy="303" rx="44" ry="8" fill="#4a2e14"/></g>';
    gr += '<path d="M 992 472 L 1004 472 L 1004 490" stroke="#c99a4b" stroke-width="5" fill="none"/><circle cx="1004" cy="494" r="6" fill="#5a341c"/>';
    o += hs('hs_a_gramophone', gr, S.F);
    return o;
  };
})(typeof window !== 'undefined' ? window : globalThis);
