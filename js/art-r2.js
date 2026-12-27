/* 夏相《影戏院》特写版美术 R2：镜窖后场 proj 四面（冷青釉砖机房 + 铁壁蓝光，与门厅暖红强反差） */
(function (root) {
  'use strict';
  var Art = root.Art, G = Art.G, SP = Art.SP, S = G.S;
  function hs(id, inner, slot) { return Art.hs(id, inner, S[slot]); }
  function hexPts(cx, cy, r) {
    var p = [];
    for (var i = 0; i < 6; i++) { var a = (i * 60 - 90) * Math.PI / 180; p.push((cx + Math.cos(a) * r).toFixed(1) + ',' + (cy + Math.sin(a) * r).toFixed(1)); }
    return p.join(' ');
  }

  // ---------------- proj_n：镜窖立柜(A) + 底片铁架(B) + 黑丝绒祭台(C) + 线影台(D) + 682 铜牌(E) + 星符铜柜(F) ----------------
  Art.SCENES.proj_n = function (s) {
    var o = G.baseRoomB(201) + '<ellipse cx="391" cy="616" rx="130" ry="14" fill="#7ce4ff" opacity=".05"/>';

    // A 镜窖高立柜（特写全空柜，2 抽屉拉手）
    var mc = SP.cabinet(92, 256, 160, 328, { rows: 2, col: '#3f6c70', top: '#5d9296', openRow: -1 });
    mc += '<line x1="106" y1="268" x2="106" y2="572" stroke="#8fd0d4" stroke-width="3" opacity=".3"/>';
    o += hs('cab_mirror_cab', mc, 'A');

    // B 底片铁架：斜插黑底片 + 中央暗夹层袋（▼ 落点 391,176 在夹层袋内）
    var ng = '<rect x="296" y="102" width="190" height="152" rx="4" fill="#15272b" stroke="#5d7d80" stroke-width="8"/>';
    ng += '<rect x="304" y="112" width="174" height="132" fill="#0d161a" stroke="#35575d" stroke-width="2.5"/>';
    function negStrip(x, rot, glow) {
      var s2 = '<g transform="rotate(' + rot + ' ' + (x + 15) + ' 176)"><rect x="' + x + '" y="120" width="30" height="112" fill="#100e0c" stroke="' + (glow ? '#7ce4ff' : '#3d352c') + '" stroke-width="2"/>';
      for (var yy = 126; yy < 228; yy += 14) s2 += '<rect x="' + (x + 3) + '" y="' + yy + '" width="4" height="6" fill="#8a7c66" opacity=".6"/><rect x="' + (x + 23) + '" y="' + yy + '" width="4" height="6" fill="#8a7c66" opacity=".6"/>';
      s2 += '<rect x="' + (x + 8) + '" y="136" width="14" height="34" fill="#2b241d" opacity=".7"/><rect x="' + (x + 8) + '" y="180" width="14" height="34" fill="#2b241d" opacity=".7"/></g>';
      return s2;
    }
    ng += negStrip(312, -10, s.lensOn) + negStrip(338, -7, s.lensOn) + negStrip(418, 7, s.lensOn) + negStrip(442, 10, s.lensOn);
    ng += '<rect x="364" y="124" width="54" height="104" rx="3" fill="#070b0e" stroke="' + (s.lensOn ? '#7ce4ff' : '#2b4a52') + '" stroke-width="2.5"/>';
    if (s.lensOn) ng += '<rect x="368" y="128" width="46" height="96" fill="#1d8fd6" opacity=".2"/>';
    ng += '<rect x="292" y="242" width="198" height="10" rx="3" fill="#5d7d80" stroke="#142224" stroke-width="2.5"/>';
    o += hs('hs_m_negative', ng, 'B');

    // C 黑丝绒祭台：台面 y≈408，黑匣供在台面上，▼ 徽章落点 (391,495) 在台阶前石面
    var al = '<rect x="304" y="416" width="174" height="146" fill="#242628" stroke="#101214" stroke-width="4"/>';
    al += '<rect x="294" y="562" width="194" height="22" rx="2" fill="#1b1c1e" stroke="#0c0d0e" stroke-width="3"/>';
    al += '<path d="M 304 420 L 478 420 L 472 466 Q 391 476 310 466 Z" fill="#23192d" stroke="#3b284c" stroke-width="2"/>';
    if (s.flags.sealPlaced) {
      al += '<circle cx="391" cy="340" r="44" fill="#3aa8ff" opacity=".2"/><circle cx="391" cy="340" r="36" fill="none" stroke="#7ce4ff" stroke-width="3" opacity=".85"/>';
      al += '<circle cx="391" cy="340" r="26" fill="none" stroke="#e8bd62" stroke-width="2" stroke-dasharray="4 3"/>';
      if (!s.flags.blackBoxOnAltar) al += G.star5(391, 340, 20, '#7ce4ff', '#e8bd62');
    }
    al += '<rect x="294" y="398" width="194" height="20" rx="4" fill="#2c1f3a" stroke="#c99a4b" stroke-width="3"/>';
    if (s.flags.blackBoxOnAltar) {
      al += '<rect x="347" y="354" width="88" height="44" rx="4" fill="#1b1722" stroke="#e8bd62" stroke-width="3"/>';
      al += '<rect x="342" y="346" width="98" height="12" rx="3" fill="#2c2636" stroke="#e8bd62" stroke-width="2.5"/><rect x="383" y="358" width="16" height="18" fill="#d8b46a" stroke="#1d1409" stroke-width="2"/>';
    }
    o += hs('hs_m_altar', al, 'C');

    // D Plib su_rule 控制台
    o += hs('hs_m_rule', G.stand(s, 'su_rule', 'D', '#7ce4ff', G.miniPl.su_rule(!!s.flags.pzDone_su_rule)), 'D');

    // E 夏相密符大铜牌：大号 682 + 三排点 6、8、2（密符允许直接展示）
    var cd = '<rect x="808" y="100" width="202" height="144" rx="8" fill="url(#brassG)" stroke="#2b1b0c" stroke-width="4.5"/>';
    cd += '<rect x="816" y="108" width="186" height="128" rx="5" fill="none" stroke="#7d5928" stroke-width="2.5"/>';
    cd += Art.txt(909, 162, '682', 48, '#23180b', 'font-weight="bold"');
    cd += G.dots(850, 214, 6, '#23180b', 3.2, 3) + G.dots(909, 214, 8, '#23180b', 3.2, 4) + G.dots(970, 214, 2, '#23180b', 3.2, 2);
    o += hs('hs_code_682', cd, 'E');

    // F 星符铜柜（圆盘三符锁铜箱，无抽屉拉手；顶部铜牌 菱形→三角→波纹；下方三转盘）
    var cf = '<rect x="810" y="282" width="198" height="300" rx="8" fill="#3c5052" stroke="#152224" stroke-width="4"/>';
    cf += '<rect x="820" y="338" width="178" height="234" rx="5" fill="none" stroke="#c99a4b" stroke-width="2.5" opacity=".55"/>';
    cf += '<rect x="822" y="292" width="174" height="46" rx="4" fill="url(#brassG)" stroke="#2b1b0c" stroke-width="3"/>';
    [850, 909, 968].forEach(function (mx) { cf += '<circle cx="' + mx + '" cy="315" r="18" fill="#2b241a" stroke="#1c140a" stroke-width="2"/>'; });
    cf += G.sym('diamond', 850, 315, 30) + G.sym('tri', 909, 315, 30) + G.sym('wave', 968, 315, 30);
    if (!s.flags.sl_mirror_open) {
      cf += '<rect x="826" y="350" width="166" height="180" rx="8" fill="#223234" stroke="#c99a4b" stroke-width="3"/>';
      [858, 909, 960].forEach(function (dx) {
        cf += '<circle cx="' + dx + '" cy="426" r="23" fill="url(#brassG)" stroke="#1d1409" stroke-width="3"/><circle cx="' + dx + '" cy="426" r="17" fill="#1e2c2e" stroke="#8c6b35" stroke-width="2"/>';
        cf += G.sym('star', dx, 426, 22);
      });
      cf += '<rect x="885" y="476" width="48" height="34" rx="4" fill="url(#brassG)" stroke="#1d1409" stroke-width="2.5"/><circle cx="909" cy="488" r="4" fill="#1d1409"/><rect x="907" y="489" width="4" height="10" fill="#1d1409"/>';
    } else {
      cf += '<rect x="826" y="352" width="166" height="198" rx="5" fill="#0e1719" stroke="#c99a4b" stroke-width="3"/>';
      cf += '<polygon points="826,352 802,370 802,568 826,550" fill="#2f4547" stroke="#142022" stroke-width="3"/>';
      cf += '<rect x="846" y="520" width="126" height="12" rx="3" fill="#1d2d2f" stroke="#3b5c60" stroke-width="2"/>';
    }
    o += hs('hs_m_coffer', cf, 'F');
    return o + G.lensOverlayCorners(s);
  };

  // ---------------- proj_e：大盘放映机(A) + 片盒壁盒(B) + 显影液槽(C) + 铜镜台(D) + 安全灯(E) + 挂锁铁盒(F) ----------------
  Art.SCENES.proj_e = function (s) {
    var o = G.baseRoomB(202);
    // 投影光束画在家具后景，不压任何机台本体；残帧放映后光束里浮出金色四相方块光斑
    if (s.flags.projOn) {
      o += '<polygon points="252,390 586,118 586,202 252,430" fill="#fffbe6" opacity=".2"/>';
      o += '<polygon points="252,402 586,146 586,174 252,418" fill="#ffffff" opacity=".28"/>';
      if (s.flags.afterFilmShown) o += '<circle cx="582" cy="160" r="64" fill="#ffd966" opacity=".2"/><g opacity=".95">' + G.cubeGold(582, 162, 44, true) + '</g>';
    }

    // A 大盘放映机（双胶片圆盘 + 机身片门；filmLoaded 穿片、projOn 镜头亮）
    var pj = '<rect x="158" y="468" width="28" height="112" fill="#2b3538" stroke="#101618" stroke-width="3"/>';
    pj += '<rect x="116" y="572" width="112" height="14" rx="3" fill="#2b3538" stroke="#101618" stroke-width="3"/>';
    pj += '<rect x="116" y="362" width="112" height="108" rx="8" fill="url(#ironG)" stroke="#101618" stroke-width="4"/>';
    pj += '<rect x="128" y="376" width="88" height="34" rx="4" fill="#263033" stroke="#101618" stroke-width="2.5"/><circle cx="146" cy="393" r="9" fill="' + (s.flags.projOn ? '#8ef0a0' : '#7ce4ff') + '" opacity=".85"/><circle cx="192" cy="393" r="7" fill="#d4a24e"/>';
    pj += '<rect x="220" y="396" width="26" height="28" rx="3" fill="#3b4649" stroke="#101618" stroke-width="3"/><circle cx="250" cy="410" r="11" fill="' + (s.flags.projOn ? '#fffbe0' : '#4a6e78') + '" stroke="#101618" stroke-width="3"/>';
    if (s.flags.filmLoaded) {
      pj += '<path d="M 148 342 C 166 350 166 366 156 384 L 214 384 C 204 366 204 350 198 342" fill="none" stroke="#c9a468" stroke-width="5"/><rect x="146" y="380" width="78" height="10" fill="#3b2a1a" stroke="#1d140c" stroke-width="2"/>';
    }
    pj += G.reel(128, 316, 40, { full: 0.85, col: '#9fb8ba' }) + G.reel(216, 316, 40, { full: s.flags.filmLoaded || s.flags.afterFilmShown ? 0.85 : 0.35, col: '#9fb8ba' });
    if (s.flags.projOn) pj += '<circle cx="252" cy="410" r="28" fill="#fffbe0" opacity=".28"/>';
    o += hs('hs_p_projector', pj, 'A');

    // B 片盒铁皮壁盒（单抽小铁盒特写，1 个拉手对应 1 个 part）
    var ft = SP.cabinet(308, 116, 166, 132, { rows: 1, col: '#4e6b6d', top: '#6d8d8f', openRow: -1 });
    ft += '<circle cx="344" cy="152" r="14" fill="none" stroke="#8fb4b6" stroke-width="3" opacity=".55"/>';
    o += hs('cab_film_tin', ft, 'B');

    // C 显影液长槽：暗红药液面 y≈455（▼ 落点 391,455 在液面正中）
    var bt = '<rect x="306" y="484" width="18" height="100" fill="#2b3538" stroke="#101618" stroke-width="3"/><rect x="458" y="484" width="18" height="100" fill="#2b3538" stroke="#101618" stroke-width="3"/>';
    bt += SP.pipes([[314, 366], [314, 428], [336, 428]], '#7d8c80', 8);
    bt += '<path d="M 294 442 L 488 442 L 474 490 L 308 490 Z" fill="#3d4c50" stroke="#121a1c" stroke-width="4"/>';
    bt += '<ellipse cx="391" cy="455" rx="90" ry="13" fill="#6e1a16" stroke="#2b0b09" stroke-width="2.5"/>';
    bt += '<ellipse cx="391" cy="454" rx="74" ry="8" fill="' + (s.flags.ashSoaked ? '#5a2420' : '#9c2a20') + '" opacity=".8"/>';
    if (s.flags.ashSoaked || s.flags.filmDeveloped) bt += '<ellipse cx="391" cy="455" rx="42" ry="5" fill="none" stroke="' + (s.flags.ashSoaked ? '#7ce4ff' : '#d46a4a') + '" stroke-width="2" opacity=".7"/>';
    o += hs('hs_c_bath', bt, 'C');

    // D Plib su_hexbeam 控制台
    o += hs('hs_p_hexbeam', G.stand(s, 'su_hexbeam', 'D', '#6fd8ea', G.miniPl.su_hexbeam(!!s.flags.pzDone_su_hexbeam)), 'D');

    // E 安全红灯与压力表（beamAligned 后变金色）
    var lp = '<rect x="808" y="100" width="202" height="144" rx="8" fill="#1c2f33" stroke="#6b542c" stroke-width="3"/>';
    lp += '<circle cx="858" cy="154" r="56" fill="' + (s.flags.beamAligned ? 'url(#lampGlow)' : 'url(#redGlow)') + '"/>';
    lp += '<path d="M 830 164 A 28 28 0 0 1 886 164 Z" fill="' + (s.flags.beamAligned ? '#f0c85a' : '#d63826') + '" stroke="#1d120a" stroke-width="3.5"/><rect x="824" y="164" width="68" height="12" rx="3" fill="#3b2b18" stroke="#14100a" stroke-width="2.5"/>';
    lp += Art.clockFace(950, 156, 38, s.flags.beamAligned ? 10 : 3, s.flags.beamAligned ? 10 : 42, { rim: '#8c6b35' });
    o += hs('hs_p_lamp', lp, 'E');

    // F 挂锁铁盒（特写带锁柜，2 抽屉拉手 + 挂锁铜牌提示）
    var sb = SP.cabinet(812, 326, 194, 258, { rows: 2, col: '#3d4c4f', top: '#586d70', openRow: -1 });
    if (!s.flags.stairUnlocked) {
      sb += '<rect x="886" y="318" width="46" height="30" rx="4" fill="url(#brassG)" stroke="#1d1409" stroke-width="3"/><path d="M 896 318 L 896 308 A 13 13 0 0 1 922 308 L 922 318" fill="none" stroke="#d4a24e" stroke-width="5"/><circle cx="909" cy="330" r="4" fill="#1d1409"/>';
    } else {
      sb += '<rect x="890" y="318" width="38" height="22" rx="3" fill="#8a7a50" stroke="#1d1409" stroke-width="2.5"/>';
    }
    o += hs('cab_stair_box', sb, 'F');
    return o + G.lensOverlayCorners(s);
  };

  // ---------------- proj_s：剪辑台(A) + 放大胶片帧(B) + 接片刀台(C) + 配重天平(D) + 场记板(E) + 废片桶(F) ----------------
  Art.SCENES.proj_s = function (s) {
    var o = G.baseRoomB(203);

    // A 剪辑工作台（四条腿工作台，非抽屉柜）
    var tb = '<rect x="106" y="462" width="12" height="120" fill="#3b2b1b"/><rect x="238" y="462" width="12" height="120" fill="#3b2b1b"/>' + SP.table(90, 164, 446, { col: '#4d3824', topCol: '#6e5135' });
    tb += '<g transform="rotate(-6 168 436)">' + G.filmStrip(108, 430, 120, 14) + '</g>';
    tb += '<g transform="rotate(7 175 436)">' + G.filmStrip(110, 434, 130, 12) + '</g>';
    tb += '<path d="M 128 446 Q 168 424 212 444 T 248 438" fill="none" stroke="#2a1e15" stroke-width="7" stroke-linecap="round"/>';
    o += hs('hs_c_table', tb, 'A');

    // B 放大胶片帧条：三垂条白瓷面具格
    var fr = '<rect x="296" y="98" width="190" height="10" rx="3" fill="#5d7d80" stroke="#142224" stroke-width="3"/>';
    [336, 391, 446].forEach(function (gx, k) {
      fr += '<rect x="' + (gx - 19) + '" y="108" width="38" height="144" fill="#1c1713" stroke="#0e0b09" stroke-width="2"/>';
      for (var yy = 114; yy < 248; yy += 14) fr += '<rect x="' + (gx - 16) + '" y="' + yy + '" width="4" height="7" fill="#d8c9a6"/><rect x="' + (gx + 12) + '" y="' + yy + '" width="4" height="7" fill="#d8c9a6"/>';
      [144, 210].forEach(function (cy) {
        fr += '<rect x="' + (gx - 11) + '" y="' + (cy - 20) + '" width="22" height="40" fill="#4a3b2c"/><ellipse cx="' + gx + '" cy="' + cy + '" rx="9" ry="13" fill="#f2ede2" stroke="#3b3226" stroke-width="1.8"/><circle cx="' + (gx - 3) + '" cy="' + (cy - 2) + '" r="1.8" fill="#14110d"/><circle cx="' + (gx + 3) + '" cy="' + (cy - 2) + '" r="1.8" fill="#14110d"/>';
      });
    });
    o += hs('hs_c_frames', fr, 'B');

    // C 接片刀台（小铁台 + 斜刃 + 压杆）
    var sp = '<rect x="318" y="486" width="146" height="96" fill="#2c3a3d" stroke="#101618" stroke-width="4"/><rect x="302" y="466" width="178" height="22" rx="4" fill="#556c70" stroke="#142022" stroke-width="3.5"/>';
    sp += '<rect x="344" y="388" width="94" height="76" rx="6" fill="url(#ironG)" stroke="#101618" stroke-width="3.5"/>';
    sp += '<rect x="332" y="446" width="118" height="12" fill="#1c1410" stroke="#c99a4b" stroke-width="2"/>';
    sp += '<polygon points="366,404 412,404 404,426 374,426" fill="#d8e4e4" stroke="#1c2224" stroke-width="2.5"/><path d="M 370 408 L 406 408" stroke="#ffffff" stroke-width="2"/>';
    sp += '<path d="M 430 388 L 454 330 L 466 336 L 444 392 Z" fill="#c99a4b" stroke="#2b1b0c" stroke-width="3"/><circle cx="461" cy="330" r="11" fill="#a82c20" stroke="#2b0b08" stroke-width="3"/>';
    o += hs('hs_c_splicer', sp, 'C');

    // D Plib su_weight 控制台
    o += hs('hs_c_weight', G.stand(s, 'su_weight', 'D', '#e3b35c', G.miniPl.su_weight(!!s.flags.pzDone_su_weight)), 'D');

    // E 场记板（木框黑板 + 粉笔几何线，无汉字）
    var bd = '<rect x="806" y="106" width="206" height="140" rx="6" fill="#5a3d22" stroke="#1d1209" stroke-width="4"/><rect x="818" y="118" width="182" height="116" fill="#1c2628" stroke="#0e1415" stroke-width="3"/>';
    bd += '<rect x="808" y="92" width="202" height="16" rx="3" fill="#2b241c" stroke="#120e0a" stroke-width="2.5"/>';
    for (var bx = 816; bx < 1000; bx += 28) bd += '<polygon points="' + bx + ',93 ' + (bx + 12) + ',93 ' + (bx + 4) + ',107 ' + (bx - 8) + ',107" fill="#e8e2d4"/>';
    bd += '<g fill="none" stroke="#dce8e4" stroke-width="2.5" stroke-linecap="round" opacity=".85"><circle cx="858" cy="166" r="20"/><polygon points="920,146 938,182 902,182"/><polygon points="968,148 980,155 980,169 968,176 956,169 956,155"/></g>';
    bd += '<g stroke="#dce8e4" stroke-width="2.2" stroke-dasharray="6 5" opacity=".7"><line x1="838" y1="208" x2="980" y2="208"/><line x1="856" y1="222" x2="962" y2="222"/></g>';
    o += hs('hs_program_board', bd, 'E');

    // F 废片铁桶（SP.barrel + 桶口卷出废胶片）
    var br = '<path d="M 912 420 C 940 392 962 404 968 372 C 972 356 954 350 948 366" fill="none" stroke="#2a1e15" stroke-width="11" stroke-linecap="round"/><path d="M 912 420 C 940 392 962 404 968 372" fill="none" stroke="#c9b898" stroke-width="2" stroke-dasharray="3 5"/>';
    br += '<ellipse cx="876" cy="420" rx="44" ry="13" fill="#1c1410" stroke="#0c0806" stroke-width="3"/><ellipse cx="876" cy="419" rx="28" ry="8" fill="none" stroke="#4a3422" stroke-width="3"/>' + SP.barrel(824, 424, 170, 158);
    o += hs('hs_c_barrel', br, 'F');
    return o + G.lensOverlayCorners(s);
  };

  // ---------------- proj_w：回前厅门(A) + 压力表(B) + 片盒档案架(C) + 维修长桌(D) + 铜镜纹墙饰(E) + 冷却阀(F) ----------------
  Art.SCENES.proj_w = function (s) {
    var o = G.baseRoomB(204);

    // A 回门厅剧场的木门：暖红窗光 + 「前厅」铜牌（槽 A 热区内）
    var dr = SP.door(172, { color: '#5a2c22' });
    dr += '<rect x="108" y="250" width="128" height="34" rx="4" fill="url(#brassG)" stroke="#2b1b0c" stroke-width="3"/>' + Art.txt(172, 273, '前厅', 20, '#23190c', 'font-weight="bold"');
    dr += '<circle cx="172" cy="324" r="26" fill="#b33124" stroke="#22180e" stroke-width="5"/><circle cx="172" cy="324" r="15" fill="#ffab8c" opacity=".6"/><line x1="146" y1="324" x2="198" y2="324" stroke="#22180e" stroke-width="3"/>';
    o += hs('door_to_foyer', dr, 'A');

    // B 压力表盘
    var gg = '<rect x="302" y="100" width="178" height="152" rx="8" fill="#233a3f" stroke="#6b542c" stroke-width="3.5"/>';
    gg += Art.clockFace(391, 176, 62, s.flags.beamAligned ? 10 : 4, s.flags.beamAligned ? 10 : 40, { rim: '#c99a4b', face: s.flags.beamAligned ? '#e6f4de' : '#e8dcbc' });
    gg += '<path d="M 418 134 A 44 44 0 0 1 433 156" fill="none" stroke="#4ca85c" stroke-width="7"/>';
    o += hs('hs_p_gauge', gg, 'B');

    // C 片盒档案架（SP 风格开放层板架摆圆铁片盒，不是抽屉柜）
    var ar = '<rect x="296" y="302" width="12" height="280" fill="#3d5357" stroke="#121e20" stroke-width="2.5"/><rect x="476" y="302" width="12" height="280" fill="#3d5357" stroke="#121e20" stroke-width="2.5"/>';
    [364, 434, 504, 574].forEach(function (sy, ti) {
      [330, 391, 452].forEach(function (cx, ci) {
        var col = (ti + ci) % 3 === 0 ? '#5c7376' : ((ti + ci) % 3 === 1 ? '#6d8386' : '#4e6669');
        ar += '<circle cx="' + cx + '" cy="' + (sy - 26) + '" r="23" fill="' + col + '" stroke="#182426" stroke-width="3"/><circle cx="' + cx + '" cy="' + (sy - 26) + '" r="15" fill="none" stroke="#9cb4b6" stroke-width="2"/><circle cx="' + cx + '" cy="' + (sy - 26) + '" r="4" fill="#223336"/>';
      });
      ar += '<rect x="292" y="' + sy + '" width="196" height="9" rx="2" fill="#5d7d80" stroke="#142224" stroke-width="2.5"/>';
    });
    o += hs('hs_film_archive', ar, 'C');

    // D 维修长桌（四条腿工作台 + 擦镜布碎屑与铜圈）
    var wk = '<rect x="550" y="462" width="12" height="120" fill="#3b2b1b"/><rect x="736" y="462" width="12" height="120" fill="#3b2b1b"/>' + SP.table(532, 230, 446, { col: '#4d3824', topCol: '#6e5135' });
    wk += '<path d="M 556 444 L 570 426 L 606 428 L 620 444 Z" fill="#c9d8d4" stroke="#4a5e5a" stroke-width="2.5"/><path d="M 566 438 L 604 436" stroke="#8fb4b0" stroke-width="2.5"/>';
    wk += '<rect x="654" y="436" width="44" height="8" rx="3" fill="#9aa6a6" stroke="#232c2c" stroke-width="2" transform="rotate(-10 676 440)"/>';
    wk += '<circle cx="726" cy="436" r="12" fill="none" stroke="#d4a24e" stroke-width="4"/><circle cx="738" cy="442" r="7" fill="none" stroke="#c99a4b" stroke-width="3"/>';
    o += hs('hs_p_bench', wk, 'D');

    // E 六方铜镜纹墙饰（六边形环纹，beamAligned 后冷光发亮）
    var lm = '<circle cx="909" cy="172" r="72" fill="#1b3338" stroke="#6b542c" stroke-width="4"/>';
    var hc = s.flags.beamAligned ? '#7ce4ff' : '#c99a4b';
    lm += '<polygon points="' + hexPts(909, 172, 60) + '" fill="none" stroke="' + hc + '" stroke-width="2.5"/>';
    for (var i = 0; i < 6; i++) {
      var a = (i * 60 - 90) * Math.PI / 180, mx = 909 + Math.cos(a) * 42, my = 172 + Math.sin(a) * 42;
      lm += '<polygon points="' + hexPts(mx, my, 14) + '" fill="' + (s.flags.beamAligned ? '#2c7d96' : '#5d4b2b') + '" stroke="' + hc + '" stroke-width="2.5"/>';
      lm += '<line x1="' + (909 + Math.cos(a) * 26).toFixed(1) + '" y1="' + (172 + Math.sin(a) * 26).toFixed(1) + '" x2="' + mx.toFixed(1) + '" y2="' + my.toFixed(1) + '" stroke="' + hc + '" stroke-width="1.5" opacity=".5"/>';
    }
    lm += '<polygon points="' + hexPts(909, 172, 22) + '" fill="' + (s.flags.beamAligned ? '#173f52' : '#2c2418') + '" stroke="' + hc + '" stroke-width="3"/>' + Art.cubeSVG(909, 172, 24, hc, s.flags.beamAligned);
    o += hs('hs_lens_mural', lm, 'E');

    // F 冷却阀轮与铜管（包在 F 槽内）
    var vl = SP.pipes([[822, 584], [822, 316], [996, 316], [996, 584]], '#7d8c80', 14);
    vl += '<rect x="809" y="380" width="26" height="12" rx="2" fill="#5d7d80" stroke="#142224" stroke-width="2.5"/><rect x="983" y="380" width="26" height="12" rx="2" fill="#5d7d80" stroke="#142224" stroke-width="2.5"/>';
    vl += '<rect x="889" y="410" width="40" height="76" rx="6" fill="#5d6e70" stroke="#182224" stroke-width="3"/>';
    vl += SP.valve(909, 448, 52, '#a8422e');
    o += hs('hs_p_valve', vl, 'F');
    return o + G.lensOverlayCorners(s);
  };
})(typeof window !== 'undefined' ? window : globalThis);
