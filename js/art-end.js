/* 夏相《影戏院》结尾美术：标题主视觉、双结局字幕与 8 帧独立构图、帮助面板、页脚 */
(function (root) {
  'use strict';
  var Art = root.Art, SP = Art.SP, G = Art.G;

  var EXDEFS =
    '<linearGradient id="skySummer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b0706"/><stop offset=".5" stop-color="#5a150e"/><stop offset="1" stop-color="#140706"/></linearGradient>' +
    '<linearGradient id="parchScreen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fae6b0"/><stop offset="1" stop-color="#d9a85c"/></linearGradient>' +
    '<radialGradient id="blueGlass" cx="42%" cy="38%" r="65%"><stop offset="0" stop-color="#7ce4ff" stop-opacity=".78"/><stop offset=".55" stop-color="#1c8fd6" stop-opacity=".72"/><stop offset="1" stop-color="#0a3d68" stop-opacity=".9"/></radialGradient>' +
    '<linearGradient id="lakeSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b0d12"/><stop offset=".55" stop-color="#a83a24"/><stop offset="1" stop-color="#f0b45c"/></linearGradient>' +
    '<linearGradient id="lakeWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b45434"/><stop offset=".35" stop-color="#5a2324"/><stop offset="1" stop-color="#160b12"/></linearGradient>';

  Art.titleBG = function () {
    var o = '<rect width="1280" height="720" fill="url(#skySummer)"/>';
    // 烈日与高檐重楼剪影
    o += '<circle cx="640" cy="128" r="210" fill="#f0b45c" opacity=".2" filter="url(#blur14)"/><circle cx="640" cy="128" r="118" fill="#f8ebc6" opacity=".95"/><circle cx="640" cy="128" r="136" fill="none" stroke="#e8b45c" stroke-width="2" opacity=".5"/>';
    o += '<path d="M 80 260 L 160 236 L 210 196 L 340 168 L 370 138 L 910 138 L 940 168 L 1070 196 L 1120 236 L 1200 260 L 1200 720 L 80 720 Z" fill="#260c08"/>';
    o += '<path d="M 250 150 Q 640 96 1030 150 L 1004 122 Q 640 72 276 122 Z" fill="#140706" stroke="#8a5a24" stroke-width="3"/>';
    // 牌楼金梁与红柱
    o += '<rect x="264" y="132" width="752" height="38" fill="#7a2318" stroke="#1a0806" stroke-width="4"/><rect x="276" y="140" width="728" height="20" fill="url(#brassG)" opacity=".85"/>';
    [450, 575, 705, 830].forEach(function (gx, i) { o += '<circle cx="' + gx + '" cy="150" r="8" fill="' + ['#eef4f2', '#46404f', '#e6b94c', '#3b8fe8'][i] + '" stroke="#1d120a" stroke-width="2"/>'; });
    o += '<rect x="284" y="170" width="46" height="460" fill="#8a241a" stroke="#1d0806" stroke-width="4"/><rect x="950" y="170" width="46" height="460" fill="#8a241a" stroke="#1d0806" stroke-width="4"/>';
    // 中央深绒暗幕与巨大影人背投
    o += '<rect x="386" y="170" width="508" height="448" fill="#100605"/>';
    o += '<g opacity=".34">' + G.puppet(640, 420, 1.95, { kind: 'black' }) + '</g>';
    o += SP.curtain(318, 166, 644, 468, '#8a241a', 0.64);
    // 两侧灯笼串
    [150, 1130].forEach(function (lx) {
      o += '<line x1="' + lx + '" y1="60" x2="' + lx + '" y2="560" stroke="#3b1d12" stroke-width="3"/>';
      for (var k = 0; k < 3; k++) { var ly = 140 + k * 150; o += '<circle cx="' + lx + '" cy="' + ly + '" r="70" fill="url(#redGlow)"/><ellipse cx="' + lx + '" cy="' + ly + '" rx="28" ry="36" fill="#c93824" stroke="#2b0c07" stroke-width="3"/><rect x="' + (lx - 18) + '" y="' + (ly - 42) + '" width="36" height="8" fill="#c99a4b"/><rect x="' + (lx - 18) + '" y="' + (ly + 34) + '" width="36" height="8" fill="#c99a4b"/><line x1="' + lx + '" y1="' + (ly + 42) + '" x2="' + lx + '" y2="' + (ly + 76) + '" stroke="#e8bd62" stroke-width="4"/>'; }
    });
    // 左侧灯箱皮影屏 + 白瓷面具
    o += '<g transform="rotate(-5 142 420)"><rect x="32" y="262" width="218" height="312" rx="6" fill="#4a2c17" stroke="#120a05" stroke-width="5"/><rect x="46" y="276" width="190" height="284" fill="url(#parchScreen)"/></g>';
    o += G.puppet(136, 420, 1.12, { kind: 'red' }) + G.mask(90, 588, 0.95, 'white');
    // 右侧胶片盘与墨皮影人
    o += '<g opacity=".9">' + G.puppet(1146, 426, 1.12, { kind: 'black' }) + '</g>';
    o += G.reel(1092, 572, 58, { full: 0.85, col: '#e0b45c' }) + G.reel(1212, 604, 44, { full: 0.4 }) + G.filmStrip(1000, 650, 260, 30);
    // 前景黑丝绒台阶与悬浮黑方块
    o += '<polygon points="360,720 920,720 830,606 450,606" fill="#1c1318" stroke="#c99a4b" stroke-width="2"/><polygon points="430,606 850,606 792,560 488,560" fill="#241a2c" stroke="#8f6b32" stroke-width="2.5"/><ellipse cx="640" cy="568" rx="96" ry="16" fill="#000" opacity=".55"/>';
    o += '<ellipse cx="640" cy="494" rx="130" ry="96" fill="#e8b44c" opacity=".16" filter="url(#blur14)"/>' + G.cubeGold(640, 498, 52, true);
    // 金尘微粒
    var r = Art.rng(682), dust = '';
    for (var i = 0; i < 60; i++) { var dx = 60 + r() * 1160, dy = 60 + r() * 600, dr = 1 + r() * 2.4; dust += '<circle cx="' + dx.toFixed(1) + '" cy="' + dy.toFixed(1) + '" r="' + dr.toFixed(1) + '" fill="#f6d98c" opacity="' + (0.2 + r() * 0.5).toFixed(2) + '"/>'; }
    o += dust + Art.grain();
    return Art.svgWrap('0 0 1280 720', o, EXDEFS, 'title-svg');
  };

  Art.ENDING_LINES = {
    normal: ['幕落下去，掌声没有来。', '黑方块在匣里，像一枚凉透的心。', '第一排空着，椅背上却多了一道影。', '戏散了，密符留在铜片上。'],
    true: ['蓝玻璃后，底片翻了个面。', '被剪掉的那一相，藏在影子里。', '黑方块升起，照见湖的另一岸。', '皮影站起身，替你走进了光里。']
  };

  function endWrap(inner) { return Art.svgWrap('0 0 960 540', inner + '<rect width="960" height="540" filter="url(#grainF)" opacity=".1"/><rect width="960" height="540" fill="url(#vig)"/>', EXDEFS, ''); }

  // ---- 普通结局 4 帧：四个不同空间与构图 ----
  function normalN0() {
    // 观众席后广角：红幕闭合，空座成海
    var o = '<rect width="960" height="540" fill="#1c0907"/><rect x="0" y="0" width="960" height="330" fill="#3d110c"/><polygon points="0,330 960,330 960,540 0,540" fill="#170b08"/>';
    o += '<rect x="158" y="36" width="644" height="284" fill="#2b120b" stroke="#c99a4b" stroke-width="6"/>';
    o += '<rect x="176" y="54" width="608" height="246" fill="#0c0605"/>' + SP.curtain(176, 52, 608, 250, '#8a241a', 0.02);
    o += '<rect x="146" y="30" width="668" height="24" fill="url(#brassG)" stroke="#1d120a" stroke-width="3"/>';
    for (var fx = 180; fx <= 780; fx += 40) o += '<circle cx="' + fx + '" cy="312" r="5" fill="#6e4f28"/>';
    o += '<polygon points="60,0 170,0 470,304 370,304" fill="#fff0c2" opacity=".1"/>';
    // 前景三排红椅背剪影（近大远小）
    [0, 1, 2].forEach(function (row) {
      var y = 340 + row * 56, h = 52 + row * 18, n = 10 - row, cw = 960 / n;
      for (var i = 0; i < n; i++) o += '<rect x="' + (i * cw + 4) + '" y="' + y + '" width="' + (cw - 8) + '" height="' + h + '" rx="12" fill="' + (row === 2 ? '#4e1510' : '#631b13') + '" stroke="#120605" stroke-width="3"/>';
    });
    return endWrap(o);
  }

  function normalN1() {
    // 镜窖祭台近景：黑匣封口，群镜环绕
    var o = '<rect width="960" height="540" fill="#222628"/><g stroke="#141618" stroke-width="2" opacity=".5"><path d="M0 90 H960 M0 170 H960 M0 250 H960 M0 330 H960"/></g><polygon points="0,420 960,420 960,540 0,540" fill="#151719"/>';
    o += Art.brassPlate(170, 56, 220, 110, '682', 46) + G.dots(110, 146, 6, '#23180b', 3, 3) + G.dots(170, 146, 8, '#23180b', 3, 4) + G.dots(230, 146, 2, '#23180b', 3, 2);
    o += G.mirrorC(130, 282, 150, 260, -13, false) + G.mirrorC(830, 278, 150, 260, 12, false) + G.mirrorC(298, 224, 132, 222, -7, false) + G.mirrorC(662, 224, 132, 222, 8, false);
    o += SP.candles(480, 330, 5, true, 1.15);
    // 祭台与黑丝绒
    o += '<rect x="360" y="368" width="240" height="142" fill="#232527" stroke="#101214" stroke-width="4"/><rect x="342" y="334" width="276" height="64" rx="4" fill="#23192d" stroke="#c99a4b" stroke-width="3"/><path d="M 368 362 L 368 394 M 420 362 L 420 394 M 540 362 L 540 394 M 592 362 L 592 394" stroke="#3a2846" stroke-width="8"/>';
    // 黑胶片匣闭合
    o += '<circle cx="480" cy="304" r="90" fill="#e8b44c" opacity=".12" filter="url(#blur14)"/><rect x="398" y="270" width="164" height="66" rx="6" fill="#1b1722" stroke="#e8bd62" stroke-width="4"/><rect x="392" y="260" width="176" height="16" rx="3" fill="#2c2636" stroke="#e8bd62" stroke-width="3"/><rect x="468" y="272" width="24" height="26" fill="#d8b46a" stroke="#1d140a" stroke-width="2.5"/>';
    o += '<polygon points="0,540 960,540 960,508 0,522" fill="#0b0c0d" opacity=".4"/>';
    return endWrap(o);
  }

  function normalN2() {
    // 观众席过道侧视：空椅上的白瓷面具与墙上的坐姿影
    var o = '<rect width="960" height="540" fill="#4a1510"/><rect x="0" y="390" width="960" height="150" fill="#2c1a12"/><polygon points="180,0 420,0 760,540 480,540" fill="#f5e4b8" opacity=".12"/>';
    // 墙上坐姿人影（头大如方块）
    o += '<g fill="#120b09" opacity=".78"><ellipse cx="330" cy="228" rx="34" ry="38"/><rect x="292" y="258" width="78" height="96" rx="24"/><polygon points="250,350 412,350 430,384 236,384"/><rect x="304" y="186" width="52" height="48" rx="4" fill="#120b09" stroke="#c99a4b" stroke-width="2"/></g>';
    // 右侧红帘边
    o += SP.curtain(828, 20, 124, 500, '#8a241a', 0.1);
    // 五张递退红绒椅（侧向排列）
    for (var i = 4; i >= 0; i--) {
      var x = 90 + i * 118, y = 448 - i * 24, sc = 1 - i * 0.11;
      o += '<g transform="translate(' + x + ',' + y + ') scale(' + sc + ')"><rect x="-72" y="-156" width="144" height="136" rx="22" fill="#a82c20" stroke="#260b08" stroke-width="5"/><rect x="-78" y="-24" width="156" height="38" rx="12" fill="#b33124" stroke="#260b08" stroke-width="5"/><rect x="-64" y="12" width="14" height="72" fill="#2b1b10"/><rect x="50" y="12" width="14" height="72" fill="#2b1b10"/></g>';
    }
    // 最近一张空椅坐垫上放着白瓷面具
    o += G.mask(150, 414, 0.85, 'white');
    o += '<ellipse cx="150" cy="512" rx="120" ry="14" fill="#000" opacity=".35"/>';
    return endWrap(o);
  }

  function normalN3() {
    // 剧场外景正午：惨白烈日、紧闭大门、682 铜牌与长影
    var o = '<rect width="960" height="540" fill="#efe5cc"/><circle cx="210" cy="96" r="64" fill="#fffaf0"/><circle cx="210" cy="96" r="98" fill="#fff6d6" opacity=".45"/><polygon points="0,390 960,390 960,540 0,540" fill="#cbbd9c"/>';
    // 戏院立面与飞檐
    o += '<rect x="160" y="180" width="640" height="250" fill="#6e1f16" stroke="#2b0d08" stroke-width="4"/><path d="M 96 188 Q 480 118 864 188 L 830 142 Q 480 92 130 142 Z" fill="#2b120c" stroke="#8f6b32" stroke-width="4"/><path d="M 250 138 Q 480 86 710 138 L 690 110 Q 480 72 270 110 Z" fill="#1d0c08" stroke="#8f6b32" stroke-width="3"/>';
    o += '<rect x="180" y="196" width="26" height="232" fill="#b33124"/><rect x="754" y="196" width="26" height="232" fill="#b33124"/><rect x="286" y="206" width="388" height="34" fill="url(#brassG)" stroke="#2b1b0c" stroke-width="3"/>' + Art.txt(480, 231, '影 戏 院', 26, '#23180b', 'font-weight="bold"');
    o += '<rect x="382" y="256" width="196" height="174" fill="#241812" stroke="#120b07" stroke-width="4"/><line x1="480" y1="256" x2="480" y2="430" stroke="#120b07" stroke-width="5"/>';
    o += G.cubeGold(480, 278, 20, false) + Art.brassPlate(480, 300, 120, 32, '682', 22);
    o += '<rect x="214" y="246" width="66" height="160" fill="#d8c39a" stroke="#3b2412" stroke-width="3"/>' + Art.txt(247, 330, '影', 30, '#8a241a') + '<rect x="680" y="246" width="66" height="160" fill="#d8c39a" stroke="#3b2412" stroke-width="3"/>' + Art.txt(713, 330, '戏', 30, '#8a241a');
    // 地面长影（向右斜拉）
    o += '<polygon points="160,430 800,430 900,486 260,486" fill="#5a4d3c" opacity=".32"/><polygon points="382,430 578,430 760,504 560,504" fill="#3b3126" opacity=".38"/>';
    o += G.filmStrip(40, 492, 360, 28) + G.filmStrip(610, 498, 310, 26);
    return endWrap(o);
  }

  // ---- 真结局 4 帧：微距 -> 环坛 -> 幕影 -> 湖天 ----
  function trueT0() {
    // 微距：蓝玻璃滤镜下显出底片背字
    var o = '<rect width="960" height="540" fill="#241210"/><circle cx="820" cy="90" r="160" fill="url(#redGlow)"/><circle cx="140" cy="460" r="150" fill="url(#lampGlow)"/>';
    // 斜跨整幅的大底片
    o += '<g transform="rotate(-22 480 270)"><rect x="-80" y="200" width="1120" height="146" fill="#1c130d" stroke="#5a3d22" stroke-width="4"/>';
    for (var sx = -60; sx < 1020; sx += 32) o += '<rect x="' + sx + '" y="208" width="18" height="12" fill="#c9b898"/><rect x="' + sx + '" y="326" width="18" height="12" fill="#c9b898"/>';
    for (var fx = -40; fx < 1000; fx += 120) o += '<rect x="' + fx + '" y="228" width="100" height="90" fill="#5a3a22" opacity=".55" stroke="#2b1b10" stroke-width="2"/>';
    o += '</g>';
    // 蓝镜片外右侧底片内容（模糊暗）已在上方；画镜片裁剪区内荧光背字
    o += '<defs><clipPath id="lensClip"><circle cx="330" cy="270" r="146"/></clipPath></defs>';
    o += '<g clip-path="url(#lensClip)"><circle cx="330" cy="270" r="146" fill="#2c8fd6" opacity=".55"/><g transform="rotate(-22 330 270)"><rect x="120" y="206" width="420" height="134" fill="#0f4f7d" opacity=".65"/>';
    [170, 290, 410].forEach(function (cx, i) {
      o += '<rect x="' + (cx - 46) + '" y="222" width="92" height="102" fill="#1a8ad1" opacity=".45"/>';
      if (i === 0) o += G.puppet(cx, 276, 0.46, { kind: 'black' });
      else if (i === 1) o += Art.txt(cx, 288, '682', 42, '#aef2ff', 'font-weight="bold"');
      else o += G.sym('diamond', cx, 266, 40) + G.sym('wave', cx, 308, 30);
    });
    o += '</g></g>';
    // 黄铜镜圈压在底片之上
    o += '<circle cx="330" cy="270" r="154" fill="none" stroke="#2b1b0c" stroke-width="24"/><circle cx="330" cy="270" r="154" fill="none" stroke="url(#brassG)" stroke-width="17"/><circle cx="330" cy="270" r="145" fill="none" stroke="#7ce4ff" stroke-width="3" opacity=".8"/>';
    o += '<path d="M 220 176 A 146 146 0 0 1 336 124" stroke="#eaffff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".55"/>';
    o += '<g transform="rotate(-22 330 270)"><rect x="476" y="248" width="170" height="14" fill="#b33124" opacity=".8"/><rect x="476" y="284" width="130" height="12" fill="#d8c39a" opacity=".4"/></g>';
    o += Art.vicon('eye', 774, 150, 74, '#7ce4ff');
    return endWrap(o);
  }

  function trueT1() {
    // 镜窖圆坛环视：八面铜镜围成环，青焰环绕，秘印悬空
    var o = '<rect width="960" height="540" fill="#141c22"/><ellipse cx="480" cy="250" rx="430" ry="220" fill="#1e4f68" opacity=".22"/>';
    // 半圆环八面铜镜
    for (var i = 0; i < 8; i++) {
      var a = Math.PI * (1.06 + i * 0.125), mx = 480 + Math.cos(a) * 360, my = 330 + Math.sin(a) * 230;
      var sc = 0.78 + 0.18 * Math.sin(a + Math.PI / 2);
      o += '<g transform="translate(' + mx.toFixed(1) + ',' + (my - 110 * sc).toFixed(1) + ') scale(' + sc.toFixed(2) + ')">' + G.mirrorC(0, 0, 112, 218, (i - 3.5) * 2.5, true) + '<line x1="0" y1="109" x2="0" y2="180" stroke="#8f6b32" stroke-width="8"/><ellipse cx="0" cy="180" rx="36" ry="8" fill="#8f6b32"/>' + G.puppet(0, -4, 0.42, { kind: 'red' }) + '</g>';
    }
    // 中央黑丝绒圆坛
    o += '<ellipse cx="480" cy="462" rx="210" ry="44" fill="#120b18" stroke="#c99a4b" stroke-width="4"/><ellipse cx="480" cy="448" rx="184" ry="34" fill="#2c2038" stroke="#8f6b32" stroke-width="2"/>';
    o += '<rect x="416" y="412" width="128" height="42" rx="4" fill="#1b1722" stroke="#e8bd62" stroke-width="3"/>';
    // 悬空秘印与扩散光环
    [76, 54, 34].forEach(function (r, i) { o += '<ellipse cx="480" cy="' + (346 - i * 10) + '" rx="' + r + '" ry="' + (r * 0.28) + '" fill="none" stroke="#7ce4ff" stroke-width="3" opacity="' + (0.35 + i * 0.25) + '"/>'; });
    o += '<circle cx="480" cy="316" r="80" fill="#3aa8ff" opacity=".26" filter="url(#blur14)"/><polygon points="480,278 508,288 518,316 504,344 476,352 448,336 444,306 458,284" fill="#b33124" stroke="#e8bd62" stroke-width="4"/><polygon points="480,294 498,304 498,326 480,336 462,326 462,304" fill="none" stroke="#7ce4ff" stroke-width="3.5"/><polygon points="480,302 490,322 470,322" fill="#f0cf7c"/>';
    // 地面青焰烛环
    for (var c = 0; c < 7; c++) { var cx = 130 + c * 116, cy = 498 + (c % 2) * 14; o += '<rect x="' + (cx - 5) + '" y="' + (cy - 26) + '" width="10" height="26" fill="#d8ccb0"/><path d="M ' + cx + ' ' + (cy - 52) + ' C ' + (cx + 12) + ' ' + (cy - 34) + ' ' + (cx + 8) + ' ' + (cy - 24) + ' ' + cx + ' ' + (cy - 24) + ' C ' + (cx - 8) + ' ' + (cy - 24) + ' ' + (cx - 12) + ' ' + (cy - 34) + ' ' + cx + ' ' + (cy - 52) + '" fill="#7ce4ff"/>'; }
    return endWrap(o);
  }

  function trueT2() {
    // 幕布正影：红面皮影断线自立，双手高举黑方块
    var o = '<rect width="960" height="540" fill="#120a07"/>';
    // 两侧后台配重与齿轮剪影
    o += G.gear(36, 120, 54, 10, '#2b1e14') + G.gear(924, 140, 56, 10, '#2b1e14') + '<rect x="22" y="180" width="28" height="220" fill="#2b1e14"/><rect x="910" y="200" width="28" height="220" fill="#2b1e14"/><path d="M 40 0 L 40 90 M 920 0 L 920 90" stroke="#5a4028" stroke-width="4"/>';
    // 发光大幕布
    o += '<rect x="64" y="34" width="832" height="442" fill="url(#parchScreen)" stroke="#5a3b1e" stroke-width="10"/><rect x="80" y="50" width="800" height="410" fill="none" stroke="#b33124" stroke-width="3"/>';
    o += '<ellipse cx="480" cy="256" rx="320" ry="200" fill="#fff6d6" opacity=".28" filter="url(#blur14)"/>';
    // 断掉的线头向上飘散
    o += '<g stroke="#3b2412" stroke-width="2" fill="none" opacity=".75"><path d="M 340 196 C 326 160 352 132 336 96 C 326 74 340 62 332 46"/><path d="M 620 196 C 638 158 610 132 628 94 C 638 72 624 60 634 44"/><path d="M 456 170 C 448 136 468 112 458 78"/><path d="M 504 170 C 516 136 496 112 508 80"/></g>';
    // 高举的红面皮影（双手向上托举黑方块）
    o += '<g transform="translate(480,332)"><g stroke="#1d120a" stroke-width="5" stroke-linejoin="round" fill="#c99b63">' +
      '<path d="M -24 36 L -38 96 L -22 100 L -6 42 Z M 20 36 L 34 96 L 18 100 L 6 42 Z"/>' +
      '<path d="M -40 -64 L 40 -64 L 52 36 Q 0 52 -52 36 Z" fill="#b33124"/>' +
      '<path d="M -38 -58 L -82 -124 L -68 -138 L -22 -74 Z M 38 -58 L 82 -124 L 68 -138 L 22 -74 Z" fill="#c99b63"/></g>' +
      '<g fill="#e8bd62" stroke="#1d120a" stroke-width="2.5"><circle cx="-38" cy="-58" r="7"/><circle cx="-76" cy="-128" r="7"/><circle cx="38" cy="-58" r="7"/><circle cx="76" cy="-128" r="7"/><circle cx="-24" cy="38" r="7"/><circle cx="20" cy="38" r="7"/></g>' +
      G.mask(4, -104, 1.45, 'red') + '<circle cx="-72" cy="-142" r="10" fill="#d2a468" stroke="#1d120a" stroke-width="3"/><circle cx="72" cy="-142" r="10" fill="#d2a468" stroke="#1d120a" stroke-width="3"/>' + G.cubeGold(0, -178, 42, true) + '</g>';
    // 幕下第一排空椅小剪影
    for (var i = 0; i < 9; i++) o += '<rect x="' + (100 + i * 88) + '" y="492" width="70" height="48" rx="10" fill="#1b0d09" stroke="#3b1a10" stroke-width="2"/>';
    return endWrap(o);
  }

  function trueT3() {
    // 湖岸远望：四相方块列天，胶片光桥跨湖
    var o = '<rect width="960" height="312" fill="url(#lakeSky)"/><rect y="312" width="960" height="228" fill="url(#lakeWater)"/>';
    o += '<circle cx="700" cy="244" r="140" fill="#ffd98a" opacity=".28" filter="url(#blur14)"/>';
    // 远山与远岸小戏院剪影
    o += '<path d="M 0 312 L 120 264 L 260 288 L 390 254 L 520 294 L 680 272 L 840 296 L 960 280 L 960 312 Z" fill="#3b1a1c" opacity=".8"/>';
    o += '<g fill="#1c0b0c"><rect x="74" y="262" width="150" height="50"/><path d="M 52 266 Q 148 236 246 266 L 228 248 Q 148 226 70 248 Z"/><rect x="122" y="222" width="52" height="40"/></g><rect x="90" y="272" width="22" height="40" fill="#b33124"/><rect x="186" y="272" width="22" height="40" fill="#b33124"/>';
    // 水面波光与倒影
    for (var i = 0; i < 16; i++) { var wy = 322 + i * 13; o += '<line x1="' + (80 + (i % 3) * 40) + '" y1="' + wy + '" x2="' + (880 - (i % 4) * 50) + '" y2="' + wy + '" stroke="#f5c47c" stroke-width="' + (i < 5 ? 2 : 1.4) + '" opacity="' + (0.28 - i * 0.012).toFixed(3) + '"/>'; }
    o += '<g opacity=".22">' + G.cubeGold(640, 388, 30, false) + '</g>';
    // 胶片光桥从前景跨向湖心
    o += '<polygon points="420,540 540,540 590,316 556,316" fill="#f6d98c" opacity=".28"/>';
    for (var k = 0; k < 11; k++) { var t = k / 11, by = 532 - t * 208, bw = 96 - t * 68; o += '<rect x="' + (480 - bw / 2).toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + (bw * 0.18).toFixed(1) + '" height="' + (7 - t * 5).toFixed(1) + '" fill="#ffe8ad" opacity=".8"/><rect x="' + (480 + bw / 2 - bw * 0.18).toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + (bw * 0.18).toFixed(1) + '" height="' + (7 - t * 5).toFixed(1) + '" fill="#ffe8ad" opacity=".8"/>'; }
    // 四相方块悬空成弧，由线相连（夏最近最大，秋在远方前方亮起）
    o += '<path d="M 420 166 L 560 132 L 700 118 L 836 158" fill="none" stroke="#f6d98c" stroke-width="2" stroke-dasharray="6 6" opacity=".65"/>';
    o += Art.cubeSVG(420, 166, 26, '#eef4f2', true);
    o += '<circle cx="560" cy="132" r="48" fill="#e8b44c" opacity=".2"/>' + G.cubeGold(560, 132, 30, true);
    o += '<circle cx="700" cy="118" r="58" fill="#e6b94c" opacity=".25" filter="url(#blur14)"/>' + Art.cubeSVG(700, 118, 34, '#e6b94c', true);
    o += Art.cubeSVG(836, 158, 24, '#3b8fe8', true);
    // 前景岸石与 682 铜牌
    o += '<polygon points="0,540 0,486 160,478 260,540" fill="#231614" stroke="#120a09" stroke-width="3"/>' + Art.brassPlate(98, 492, 132, 40, '682', 24);
    return endWrap(o);
  }

  var SLIDES = {
    normal: [normalN0, normalN1, normalN2, normalN3],
    true: [trueT0, trueT1, trueT2, trueT3]
  };
  Art.endingSlide = function (which, idx) {
    var arr = SLIDES[which] || SLIDES.normal;
    var i = Math.max(0, Math.min(arr.length - 1, idx || 0));
    return arr[i]();
  };

  Art.helpHTML = function (s) {
    return {
      title: '玩法 · 特写版',
      sub: '影戏院',
      html: '<div class="doc-paper" style="text-align:left;line-height:1.62;font-size:13.5px">' +
        '<p style="margin:3px 0">· <b>两房八面</b>：门厅剧场与镜窖后场各四面。点两侧 ‹ ›（或 ← → 键）转身，右上顶栏有罗盘与所在方位；两房之间只有<b>一扇互通门</b>：门厅东墙挂「后场」铜牌的木门通镜窖西墙，镜窖西墙挂「前厅」铜牌的木门回门厅。</p>' +
        '<p style="margin:3px 0">· <b>特写开柜</b>：看见带抽屉拉手的柜子、木箱或铁盒，<b>空手点它拉近镜头</b> → 在抽屉面板上<b>长按约 0.65 秒</b>（或按住往下拉）拉开 → <b>亲手点里面的 ▼ 图标</b>收进背包（拉开后不会自动退出）。拿完点画面下方<b>金色 ↓</b>（或按 Esc / ↓ 键）回房间。全空抽屉拉开是空的，直接 ↓ 退出即可。</p>' +
        '<p style="margin:3px 0">· <b>挂锁柜</b>：特写上方带挂锁的铁盒，先在<b>右侧背包点选铜钥匙</b>，再<b>点柜顶挂锁</b>解锁（也可在房间里拿铜钥匙直接点铁盒解锁并拉近）。解开后再长按拉开抽屉。</p>' +
        '<p style="margin:3px 0">· <b>原地机关与锁</b>：没有抽屉拉手的控制台、圆盘数字/符号锁盒、水池液槽、石龛、放映机等，空手点它原地打开或直接交互；解开后物件上出现金色 <b>▼</b> 徽章，空手点它（点热点本身）收走露出物，露出几件点几下。背包里点一件再点另一件可组合；一次性工具用完自动收纳。</p>' +
        '<p style="margin:3px 0">· <b>右侧竖背包</b>：每列 <b>6 格</b>，装不下会自动排成多列；右下角 <b>←</b> 按钮可折叠：多于 6 件时收成一列并显示 <b>+N</b> 角标，6 件以内时再点一下收起整条背包；再点 ← 展开。</p>' +
        '<p style="margin:3px 0">· <b>蓝滤光镜与灵视</b>：由黄铜镜框和蓝玻璃片合成。拿到后点右上<b>「灵视」</b>开启蓝滤光，可照出门厅隐字墙的蓝荧图形、穿衣镜里的暗示与镜窖底片架夹层的秘印；关掉灵视就看不见这些隐藏线索。</p>' +
        '<p style="margin:3px 0">· <b>双结局规则</b>：空手点镜窖北墙黑丝绒祭台打开结局面板，上方标签可切换<b>「散场」（普通）/「归真」（真结局）</b>两套带名清单。<b>亮绿按钮</b>条件已齐可点开；<b>灰暗按钮</b>未齐，点它只切换清单与提示，<b>不会触发结局、面板也不会跳动</b>。「归真」<b>必须先完成一次普通结局「散场」、在结算卡点「回到门前」</b>，再做完下面的封后仪式才能开启。</p>' +
        '<p style="margin:3px 0">· <b>封后仪式路线</b>：开「散场」→ 结算卡点<b>「回到门前」</b> → 在<b>镜窖北墙黑丝绒祭台</b>点 ▼ 收「余烬胶片」→ 去<b>镜窖东墙显影液槽</b>用余烬胶片泡出「透光残帧」并点 ▼ 收走 → 在<b>同面墙的大盘放映机</b>装入透光残帧放出真相 → 回<b>镜窖北墙祭台</b>开面板切「归真」（另需集齐 5 张残页、真底秘印已供在祭台）。残页提示：海报立柜、引座员高柜、道具木箱三处抽屉各一页，墨脸谱贴门厅西墙石龛得一页，开星符铜柜得一页。</p>' +
        '<p style="margin:3px 0">· 卡住了点右上「提示」连看三级提示；锁与机关弹窗里的 <b>?</b> 也分三级。铜牌上的三位密符 <b>682</b> 请抄下，去下一相要用。</p>' +
        '</div><div class="modal-btns"><button class="btn btn-primary" data-close-modal="1">合上</button></div>'
    };
  };

  Art.titleFootText = function (meta) {
    meta = meta || {};
    var keys = ['spring', 'summer', 'autumn', 'winter'], got = 0;
    keys.forEach(function (k) { if (meta[k] && (meta[k].normal || meta[k].true)) got++; });
    return '湖之四相 第二相 · 2 房 8 面 · 长按开柜 · 双结局 · 星图进度 ' + got + '/4' + (meta.summer && meta.summer.true ? ' · 夏相归真✦' : '');
  };
})(typeof window !== 'undefined' ? window : globalThis);
