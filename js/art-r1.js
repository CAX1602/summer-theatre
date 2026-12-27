/* 夏相《影戏院》特写版美术 R1：门厅剧场 foyer 四面（红丝绒暖金 + 木柜抽屉拉手特写柜） */
(function (root) {
  'use strict';
  var Art = root.Art, G = Art.G, SP = Art.SP, S = G.S;
  function hs(id, inner, slot) { return Art.hs(id, inner, S[slot]); }

  // ---------------- foyer_n：乐池坑(A) + 牛皮横幅(B) + 皮影木柜(C) + 叠影台(D) + 票根铜牌(E) + 脸谱符锁铜箱(F) ----------------
  Art.SCENES.foyer_n = function (s) {
    var o = G.baseRoomA(101) + SP.rug(640, 618, 300, 20, '#5e1812');
    // A 乐池铁栏黑水坑：坑口水面在 y≈490
    var pit = '<ellipse cx="172" cy="498" rx="86" ry="38" fill="#2b2824" stroke="#120f0c" stroke-width="4"/>';
    pit += '<ellipse cx="172" cy="492" rx="74" ry="28" fill="#080c0f" stroke="#4a3b28" stroke-width="3"/>';
    pit += '<ellipse cx="166" cy="494" rx="48" ry="14" fill="none" stroke="#24424e" stroke-width="2" opacity=".6"/>';
    for (var i = 0; i < 4; i++) {
      var bx = [102, 126, 218, 242][i];
      pit += '<rect x="' + (bx - 4) + '" y="326" width="8" height="146" rx="2" fill="#3b4242" stroke="#121616" stroke-width="2"/>';
    }
    pit += '<rect x="90" y="316" width="164" height="14" rx="5" fill="url(#brassG)" stroke="#1d1409" stroke-width="3"/>';
    [102, 126, 218, 242].forEach(function (bx) { pit += '<circle cx="' + bx + '" cy="313" r="6" fill="url(#brassG)" stroke="#1d1409" stroke-width="2"/>'; });
    o += hs('hs_a_pit', pit, 'A');

    // B 牛皮横幅：月牙 → 眼睛 → 太阳（sl_mask 肉眼可见线索）
    var bn = '<rect x="292" y="94" width="198" height="12" rx="4" fill="#4a2f18" stroke="#1d1208" stroke-width="3"/>';
    bn += '<path d="M 298 106 L 484 106 L 478 240 L 391 252 L 304 240 Z" fill="#c9a468" stroke="#3b2412" stroke-width="4"/>';
    bn += '<path d="M 308 116 L 474 116 L 469 232 L 391 242 L 313 232 Z" fill="none" stroke="#8a5f2e" stroke-width="2" stroke-dasharray="5 4"/>';
    bn += G.sym('moon', 334, 176, 48) + G.sym('eye', 391, 176, 48) + G.sym('sun', 448, 176, 48);
    o += hs('hs_mask_banner', bn, 'B');

    // C 皮影木柜（特写柜，2 抽屉拉手，闭合态）
    var pc = SP.cabinet(298, 322, 186, 262, { rows: 2, col: '#7a4b2a', top: '#9a643a', openRow: -1 });
    pc += Art.brassPlate(391, 296, 100, 18, '', 12);
    pc += G.puppet(391, 318, 0.15, { kind: 'blank' });
    o += hs('cab_puppet', pc, 'C');

    // D Plib su_shadow 控制台
    o += hs('hs_a_shadow', G.stand(s, 'su_shadow', 'D', '#d4a24e', G.miniPl.su_shadow(!!s.flags.pzDone_su_shadow)), 'D');

    // E 三格打孔票根铜牌：左中右三格圆孔 4、8、1（dl_ticket 肉眼可见线索，纯图形）
    var tk = '<rect x="806" y="100" width="206" height="146" rx="8" fill="url(#brassG)" stroke="#2b1b0c" stroke-width="4"/>';
    tk += '<rect x="814" y="108" width="190" height="130" rx="5" fill="none" stroke="#7d5928" stroke-width="2"/>';
    [846, 909, 972].forEach(function (gx) {
      tk += '<rect x="' + (gx - 29) + '" y="114" width="58" height="118" rx="4" fill="#e3c37c" stroke="#5d431d" stroke-width="2.5"/>';
      tk += '<circle cx="' + gx + '" cy="123" r="2.5" fill="#7d5928"/>';
    });
    function hole(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="5.2" fill="#4a3416"/><circle cx="' + x + '" cy="' + y + '" r="3.8" fill="#1d1409"/>'; }
    [[-11, 158], [11, 158], [-11, 182], [11, 182]].forEach(function (p) { tk += hole(846 + p[0], p[1]); });
    for (var r = 0; r < 2; r++) for (var c = 0; c < 4; c++) tk += hole(909 + (c - 1.5) * 12, 158 + r * 24);
    tk += hole(972, 170);
    o += hs('hs_ticket_holes', tk, 'E');

    // F 脸谱符锁圆盘铜箱（三圆窗拨盘 + 锁孔，无抽屉拉手）
    var mb = '<rect x="810" y="292" width="198" height="290" rx="10" fill="#3b2c1c" stroke="#161008" stroke-width="4"/>';
    mb += '<rect x="820" y="302" width="178" height="270" rx="7" fill="none" stroke="#c99a4b" stroke-width="2.5"/>';
    if (!s.flags.sl_mask_open) {
      mb += '<circle cx="909" cy="424" r="68" fill="#1b140c" stroke="url(#brassG)" stroke-width="9"/>';
      [872, 909, 946].forEach(function (dx) {
        mb += '<circle cx="' + dx + '" cy="416" r="16" fill="#2c2216" stroke="#d4a24e" stroke-width="3"/>';
        for (var k = 0; k < 6; k++) { var a = k * Math.PI / 3; mb += '<line x1="' + (dx + Math.cos(a) * 10).toFixed(1) + '" y1="' + (416 + Math.sin(a) * 10).toFixed(1) + '" x2="' + (dx + Math.cos(a) * 13).toFixed(1) + '" y2="' + (416 + Math.sin(a) * 13).toFixed(1) + '" stroke="#d4a24e" stroke-width="2"/>'; }
      });
      mb += '<circle cx="909" cy="462" r="7" fill="#d4a24e"/><rect x="905" y="462" width="8" height="14" rx="2" fill="#d4a24e"/>';
      mb += Art.brassPlate(909, 528, 110, 22, '', 12);
    } else {
      mb += '<rect x="826" y="356" width="166" height="186" rx="6" fill="#120d08" stroke="#c99a4b" stroke-width="3.5"/>';
      mb += '<polygon points="826,356 802,374 802,558 826,542" fill="#5a3f24" stroke="#1d1409" stroke-width="3"/>';
      mb += Art.brassPlate(909, 312, 120, 24, '', 12);
    }
    o += hs('hs_u_mask_cab', mb, 'F');
    return o + G.lensOverlayCorners(s);
  };

  // ---------------- foyer_e：后场木门(A) + 戏单框(B) + 票房收银铁盒(C) + 海报立柜(D) + 穿衣镜(E) + 红绒座椅(F) ----------------
  Art.SCENES.foyer_e = function (s) {
    var o = G.baseRoomA(102) + SP.rug(640, 620, 280, 20, '#4d1510');
    // A 通后场的木门：暖绿灯窗 + 「后场」铜牌（铜牌画在门顶板、槽 A 热区内）
    var dr = SP.door(172, { color: '#5a3322' });
    dr += '<rect x="108" y="250" width="128" height="34" rx="4" fill="url(#brassG)" stroke="#2b1b0c" stroke-width="3"/>' + Art.txt(172, 273, '后场', 20, '#23190c', 'font-weight="bold"');
    dr += '<circle cx="172" cy="324" r="26" fill="#6fae7c" stroke="#22180e" stroke-width="5"/><circle cx="172" cy="324" r="16" fill="#c8f5be" opacity=".6"/><line x1="146" y1="324" x2="198" y2="324" stroke="#22180e" stroke-width="3"/>';
    o += hs('door_to_back', dr, 'A');

    // B 戏单框
    var pb = '<rect x="306" y="100" width="170" height="152" rx="5" fill="#4a2c17" stroke="#1d1209" stroke-width="4"/>';
    pb += '<rect x="318" y="112" width="146" height="128" fill="#e8d5a8" stroke="#6e4b26" stroke-width="2"/>';
    pb += '<rect x="328" y="120" width="126" height="20" fill="#a82c20"/>';
    pb += G.mask(391, 176, 0.85, 'white');
    pb += '<g stroke="#6e4b26" stroke-width="3" stroke-linecap="round"><line x1="336" y1="214" x2="446" y2="214"/><line x1="346" y1="226" x2="436" y2="226"/></g>';
    o += hs('hs_f_playbill', pb, 'B');

    // C 票房收银圆盘密码铁盒（三位数字窗 + 锁牌，非抽屉柜）
    var fb = '<rect x="296" y="336" width="190" height="246" rx="10" fill="url(#ironG)" stroke="#121617" stroke-width="4"/>';
    fb += '<rect x="288" y="322" width="206" height="20" rx="4" fill="#4a5356" stroke="#121617" stroke-width="3"/>';
    if (!s.flags.dl_ticket_open) {
      fb += '<circle cx="391" cy="428" r="64" fill="none" stroke="#8c6b35" stroke-width="5" opacity=".7"/>';
      fb += '<rect x="322" y="384" width="138" height="48" rx="5" fill="#1b140c" stroke="#c99a4b" stroke-width="3"/>';
      [368, 414].forEach(function (lx) { fb += '<line x1="' + lx + '" y1="386" x2="' + lx + '" y2="430" stroke="#8c6b35" stroke-width="2.5"/>'; });
      fb += Art.txt(345, 417, '0', 28, '#f0cf7c', 'font-weight="bold"') + Art.txt(391, 417, '0', 28, '#f0cf7c', 'font-weight="bold"') + Art.txt(437, 417, '0', 28, '#f0cf7c', 'font-weight="bold"');
      fb += '<path d="M 377 472 A 14 14 0 0 1 405 472 L 405 496 L 377 496 Z" fill="url(#brassG)" stroke="#2b1b0c" stroke-width="2.5"/><circle cx="391" cy="482" r="4" fill="#1d1409"/><rect x="389" y="483" width="4" height="9" fill="#1d1409"/>';
    } else {
      fb += '<rect x="314" y="366" width="154" height="180" rx="6" fill="#120d08" stroke="#c99a4b" stroke-width="3.5"/>';
      fb += '<polygon points="314,366 468,366 482,340 300,340" fill="#5d686b" stroke="#121617" stroke-width="3"/>';
    }
    o += hs('hs_f_box', fb, 'C');

    // D 海报立柜（特写柜）
    var cb = SP.cabinet(548, 312, 198, 272, { rows: 2, col: '#6e2a20', top: '#8e3b2d', openRow: -1 });
    cb += '<rect x="604" y="322" width="86" height="18" rx="3" fill="url(#brassG)" stroke="#2b1b0c" stroke-width="2"/>';
    o += hs('cab_poster', cb, 'D');

    // E 穿衣镜（灵视下镜角画蓝色「底片 + 放大镜」小图形，无文字密码）
    var mr = '<ellipse cx="909" cy="172" rx="88" ry="72" fill="#5a3d1e" stroke="#1d1209" stroke-width="5"/><ellipse cx="909" cy="172" rx="75" ry="60" fill="' + (s.lensOn ? '#173f56' : '#3d4c4b') + '" stroke="#c99a4b" stroke-width="3"/>';
    mr += '<path d="M 862 198 L 900 128" stroke="#e8f4f0" stroke-width="8" opacity=".16" stroke-linecap="round"/>';
    mr += '<ellipse cx="884" cy="166" rx="17" ry="25" fill="#152021" opacity=".55"/><circle cx="884" cy="140" r="11" fill="#152021" opacity=".55"/>';
    if (s.lensOn) {
      mr += '<circle cx="944" cy="176" r="34" fill="#0d2a3c" opacity=".75"/>';
      mr += '<rect x="920" y="148" width="38" height="20" fill="#103c56" stroke="#7ce4ff" stroke-width="2.5"/><line x1="926" y1="152" x2="952" y2="152" stroke="#7ce4ff" stroke-width="2" stroke-dasharray="3 3"/>';
      mr += '<circle cx="952" cy="178" r="12" fill="none" stroke="#7ce4ff" stroke-width="4"/><line x1="961" y1="187" x2="972" y2="198" stroke="#7ce4ff" stroke-width="4.5" stroke-linecap="round"/>';
    }
    o += hs('hs_f_mirror_e', mr, 'E');

    // F 第一排红绒座椅
    var st = '<rect x="836" y="318" width="146" height="164" rx="22" fill="#8a241a" stroke="#260b08" stroke-width="4"/>';
    st += '<rect x="850" y="332" width="118" height="134" rx="16" fill="#b33124" stroke="#4a120c" stroke-width="3"/>';
    [[878, 372], [940, 372], [878, 418], [940, 418]].forEach(function (p) { st += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.5" fill="#5e1710"/>'; });
    st += '<rect x="816" y="428" width="26" height="84" rx="10" fill="#6e1b13" stroke="#260b08" stroke-width="3.5"/><rect x="976" y="428" width="26" height="84" rx="10" fill="#6e1b13" stroke="#260b08" stroke-width="3.5"/>';
    st += '<rect x="824" y="466" width="170" height="44" rx="12" fill="#b33124" stroke="#260b08" stroke-width="4"/>';
    st += '<rect x="834" y="510" width="16" height="72" fill="#3b2414" stroke="#140b05" stroke-width="2.5"/><rect x="958" y="510" width="16" height="72" fill="#3b2414" stroke="#140b05" stroke-width="2.5"/>';
    o += hs('hs_a_seat', st, 'F');
    return o + G.lensOverlayCorners(s);
  };

  // ---------------- foyer_s：红绒大幕(A) + 班规木牌(B) + 道具木箱(C) + 计数台(D) + 空戏袍挂钩(E) + 缆绳空箱(F) ----------------
  Art.SCENES.foyer_s = function (s) {
    var o = G.baseRoomA(103);
    o += '<rect x="0" y="52" width="1280" height="26" fill="#6e1b13" stroke="#260b08" stroke-width="3"/><line x1="0" y1="78" x2="1280" y2="78" stroke="#d4a24e" stroke-width="3"/>';
    for (var lx = 60; lx < 1240; lx += 80) o += '<circle cx="' + lx + '" cy="604" r="6" fill="#f0c86a" opacity=".75"/><circle cx="' + lx + '" cy="604" r="16" fill="#f0b45c" opacity=".12"/>';

    // A 红绒大幕（灵视下幕侧浮蓝光纹样，不写数字）
    var dr = SP.curtain(92, 244, 160, 334, '#9c281d', 0.12);
    if (s.lensOn) {
      dr += '<g fill="none" stroke="#7ce4ff" stroke-width="3" opacity=".85"><circle cx="236" cy="344" r="9"/><polygon points="236,372 246,384 236,396 226,384"/><circle cx="236" cy="424" r="7"/><path d="M 228 456 Q 236 446 244 456 T 236 474"/></g>';
      dr += '<circle cx="236" cy="410" r="42" fill="#7ce4ff" opacity=".12"/>';
    }
    o += hs('hs_f_drape', dr, 'A');

    // B 班规木牌
    var nt = '<rect x="302" y="104" width="178" height="144" rx="6" fill="#5d3f24" stroke="#1f140a" stroke-width="4"/>';
    nt += '<rect x="312" y="114" width="158" height="124" rx="3" fill="#7a5734" stroke="#3b2614" stroke-width="2"/>';
    [138, 166, 194].forEach(function (ry, idx) {
      nt += '<circle cx="332" cy="' + ry + '" r="4" fill="url(#brassG)" stroke="#2b1b0c" stroke-width="1.5"/>';
      nt += '<rect x="346" y="' + (ry - 4) + '" width="' + (110 - idx * 14) + '" height="8" rx="3" fill="#3b2614" opacity=".8"/>';
    });
    nt += '<rect x="436" y="210" width="24" height="20" fill="#a82c20" stroke="#4a120c" stroke-width="2" transform="rotate(-8 448 220)"/>';
    o += hs('hs_f_notice', nt, 'B');

    // C 道具木箱（特写柜，2 抽屉拉手）
    var cp = SP.cabinet(298, 348, 186, 236, { rows: 2, col: '#5d4128', top: '#7d5d3b', openRow: -1 });
    cp += Art.brassPlate(391, 322, 96, 18, '', 12);
    o += hs('cab_prop', cp, 'C');

    // D Plib su_counter 控制台
    o += hs('hs_u_counter', G.stand(s, 'su_counter', 'D', '#b33124', G.miniPl.su_counter(!!s.flags.pzDone_su_counter)), 'D');

    // E 空戏袍挂钩
    var ct = '<rect x="814" y="102" width="190" height="18" rx="4" fill="#5a3b1e" stroke="#1d1208" stroke-width="3"/>';
    [850, 909, 968].forEach(function (hx) { ct += '<path d="M ' + hx + ' 120 L ' + hx + ' 130 Q ' + hx + ' 138 ' + (hx + 7) + ' 134" fill="none" stroke="#d4a24e" stroke-width="4" stroke-linecap="round"/>'; });
    ct += '<path d="M 891 128 L 927 128 L 954 152 L 942 178 L 933 168 L 939 248 L 879 248 L 885 168 L 876 178 L 864 152 Z" fill="#e8dcc4" stroke="#3b2b1a" stroke-width="3"/>';
    ct += '<rect x="883" y="188" width="52" height="10" fill="#a82c20" stroke="#4a120c" stroke-width="1.5"/>';
    o += hs('hs_f_coat', ct, 'E');

    // F 缆绳空木箱（特写柜，全空）
    var cr = SP.cabinet(810, 360, 198, 224, { rows: 2, col: '#4d3824', top: '#6e5336', openRow: -1 });
    cr += '<ellipse cx="909" cy="342" rx="40" ry="10" fill="none" stroke="#b99a62" stroke-width="7"/><ellipse cx="909" cy="340" rx="28" ry="7" fill="none" stroke="#8f7344" stroke-width="4"/>';
    o += hs('cab_rope', cr, 'F');
    return o + G.lensOverlayCorners(s);
  };

  // ---------------- foyer_w：引座员高柜(A) + 留声机(B) + 日晷台(C) + 哑伶(D) + 蓝隐墙(E) + 墨面石龛(F) ----------------
  Art.SCENES.foyer_w = function (s) {
    var o = G.baseRoomA(104) + SP.rug(420, 620, 240, 18, '#5e1812');

    // A 引座员高立柜（特写柜，2 抽屉拉手）
    var uc = SP.cabinet(92, 256, 160, 328, { rows: 2, col: '#5e2620', top: '#7e372c', openRow: -1 });
    uc += '<rect x="100" y="264" width="8" height="310" fill="#d4a24e" opacity=".35"/><rect x="236" y="264" width="8" height="310" fill="#d4a24e" opacity=".35"/>';
    o += hs('cab_usher', uc, 'A');

    // B 铜喇叭留声机
    var gr = '<path d="M 386 210 C 376 178 348 166 326 134 C 350 112 412 110 444 128 C 424 160 408 184 402 210 Z" fill="url(#brassG)" stroke="#3b2710" stroke-width="3.5"/>';
    gr += '<ellipse cx="385" cy="128" rx="58" ry="19" fill="#6e4c20" stroke="#3b2710" stroke-width="3"/><ellipse cx="385" cy="129" rx="38" ry="11" fill="#3b2710" opacity=".65"/>';
    gr += '<rect x="338" y="214" width="106" height="42" rx="4" fill="#5d3b22" stroke="#1f140a" stroke-width="3.5"/><ellipse cx="391" cy="214" rx="44" ry="8" fill="#1e1a17" stroke="#c99a4b" stroke-width="2.5"/>';
    gr += '<rect x="352" y="230" width="78" height="16" rx="2" fill="url(#brassG)" stroke="#2b1b0c" stroke-width="2"/>';
    o += hs('hs_a_gramophone', gr, 'B');

    // C Plib su_rings 控制台（在 C 槽，cx=391，▼ 落点 391,422）
    o += hs('hs_f_rings', G.stand(s, 'su_rings', 'C', '#6fd8ea', G.miniPl.su_rings(!!s.flags.pzDone_su_rings)), 'C');

    // D 白瓷面具哑伶（脚 586、sc 0.92 → 面顶 ~273、托盘 ~446；白瓷盘画在 y=448）
    var mm = G.mime(647, 586, 0.92, { tray: true });
    mm += '<ellipse cx="647" cy="448" rx="46" ry="8" fill="#f7f3ea" stroke="#3a3226" stroke-width="2.5"/>';
    if (s.flags.mimePleased) mm += '<circle cx="647" cy="430" r="24" fill="#e8d5a8" opacity=".12"/>';
    o += hs('hs_a_mime', mm, 'D');

    // E 蓝色隐字墙：仅灵视下画蓝荧光「胶片 → 三角棱镜 → 五角秘印」图形；平时只画普通墙斑
    var bc = '<rect x="804" y="96" width="210" height="152" rx="6" fill="' + (s.lensOn ? '#15252e' : '#6a251d') + '" stroke="' + (s.lensOn ? '#3b8cb0' : '#8a3a2c') + '" stroke-width="2.5"/>';
    if (!s.lensOn) {
      bc += '<g fill="#4d1a14" opacity=".5"><circle cx="838" cy="132" r="7"/><circle cx="904" cy="196" r="9"/><circle cx="968" cy="146" r="6"/><circle cx="874" cy="222" r="5"/><ellipse cx="944" cy="222" rx="14" ry="5"/></g>';
    } else {
      bc += '<circle cx="838" cy="172" r="26" fill="#3aa8ff" opacity=".16"/><circle cx="909" cy="172" r="30" fill="#3aa8ff" opacity=".16"/><circle cx="980" cy="172" r="28" fill="#3aa8ff" opacity=".16"/>';
      bc += '<circle cx="836" cy="170" r="19" fill="#123a52" stroke="#7ce4ff" stroke-width="3.5"/><circle cx="836" cy="170" r="5" fill="#7ce4ff"/>';
      bc += '<g fill="#7ce4ff"><circle cx="836" cy="158" r="2.6"/><circle cx="848" cy="170" r="2.6"/><circle cx="836" cy="182" r="2.6"/><circle cx="824" cy="170" r="2.6"/></g>';
      bc += '<path d="M 855 176 Q 862 186 868 174" fill="none" stroke="#7ce4ff" stroke-width="3.5"/>';
      bc += '<path d="M 868 172 L 882 172 M 877 166 L 883 172 L 877 178" stroke="#9ef0ff" stroke-width="3" fill="none" stroke-linecap="round"/>';
      bc += '<polygon points="909,146 931,188 887,188" fill="#1d6d96" fill-opacity=".7" stroke="#9ef0ff" stroke-width="3.5" stroke-linejoin="round"/><line x1="894" y1="180" x2="922" y2="162" stroke="#d8fbff" stroke-width="2.5"/>';
      bc += '<path d="M 935 172 L 949 172 M 944 166 L 950 172 L 944 178" stroke="#9ef0ff" stroke-width="3" fill="none" stroke-linecap="round"/>';
      bc += G.star5(982, 172, 21, '#7ce4ff', '#0e3a52');
    }
    o += hs('hs_blue_clue', bc, 'E');

    // F 墨面纹章石龛（石柱壁龛造型，非柜；顶部钥匙石画墨脸小图标提示缺什么）
    var nd = '<path d="M 812 584 L 812 350 A 97 72 0 0 1 1006 350 L 1006 584 Z" fill="#4d4c46" stroke="#1c1b18" stroke-width="4"/>';
    nd += '<path d="M 834 584 L 834 358 A 75 56 0 0 1 984 358 L 984 584 Z" fill="' + (s.flags.inkDoorOpen ? '#0d1214' : '#24221e') + '" stroke="#c99a4b" stroke-width="2.5"/>';
    nd += '<polygon points="892,284 926,284 930,322 888,322" fill="#625f57" stroke="#1c1b18" stroke-width="2.5"/>' + G.mask(909, 304, 0.42, 'ink');
    if (!s.flags.inkDoorOpen) {
      nd += '<ellipse cx="909" cy="434" rx="38" ry="50" fill="#13100e" stroke="#6e5a36" stroke-width="3.5"/>';
      nd += '<ellipse cx="896" cy="426" rx="6" ry="9" fill="#3b342a"/><ellipse cx="922" cy="426" rx="6" ry="9" fill="#3b342a"/><path d="M 894 452 L 924 452" stroke="#3b342a" stroke-width="4" stroke-linecap="round"/>';
    } else {
      nd += '<polygon points="984,358 1000,368 1000,584 984,584" fill="#383731" stroke="#161513" stroke-width="2.5"/>';
      if (!RLhasPage4(s)) {
        nd += '<rect x="883" y="406" width="52" height="64" rx="3" fill="#efe3c2" stroke="#8c6b35" stroke-width="3"/><line x1="892" y1="422" x2="926" y2="422" stroke="#8a241a" stroke-width="3"/><line x1="892" y1="434" x2="926" y2="434" stroke="#8c6b35" stroke-width="2.5"/><line x1="892" y1="446" x2="918" y2="446" stroke="#8c6b35" stroke-width="2.5"/>';
      }
      nd += '<rect x="854" y="546" width="110" height="16" rx="3" fill="#3b3932" stroke="#1c1b18" stroke-width="2"/>';
    }
    o += hs('hs_u_face_door', nd, 'F');
    return o + G.lensOverlayCorners(s);
  };

  function RLhasPage4(s) { return s.pages && s.pages.indexOf(4) >= 0; }
})(typeof window !== 'undefined' ? window : globalThis);
