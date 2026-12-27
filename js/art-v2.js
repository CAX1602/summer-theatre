/* 夏相《影戏院》特写版美术扩展：槽位、两房强反差背景、机关台、微缩徽记、▼ 落点与封后道具图标（追加到旧 G 上） */
(function (root) {
  'use strict';
  var Art = root.Art, RL = root.RL, SP = Art.SP, G = Art.G;
  G.S = RL.SLOT_RECTS;

  // 从旧 art-r3.js 原样抄入（art-end.js 结局插画依赖）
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

  // 两房强反差背景：A 红丝绒暖金门厅剧场，B 冷青机房釉砖镜窖后场
  G.baseRoomA = function (seed) {
    var o = Art.shell({ kind: 'normal', wall1: '#7a221b', wall2: '#5e1812', wain: '#4a1510', floorCol: '#2b1410', seed: seed || 11 });
    var stripes = '<g stroke="#9c2f24" stroke-width="12" opacity=".22" pointer-events="none">';
    for (var x = 32; x < 1280; x += 64) stripes += '<line x1="' + x + '" y1="82" x2="' + x + '" y2="458"/>';
    o += stripes + '</g>';
    o += '<rect x="0" y="460" width="1280" height="7" fill="#c99a4b" opacity=".65"/>';
    o += '<rect x="0" y="84" width="1280" height="3" fill="#d4a24e" opacity=".4"/>';
    o += '<circle cx="640" cy="130" r="560" fill="url(#redGlow)" opacity=".7" pointer-events="none"/>';
    o += SP.pipes([[0, 72], [1278, 72]], '#b0823c', 10);
    o += SP.web(54, 54, 50, false) + SP.web(1226, 54, 50, true);
    return o;
  };

  G.baseRoomB = function (seed) {
    var o = Art.shell({ kind: 'stone', wall1: '#234c52', wall2: '#18363b', mortar: '#10282c', floorCol: '#12262a', seed: seed || 23 });
    var tiles = '<g stroke="#3b7c84" stroke-width="1.4" opacity=".32" pointer-events="none">';
    for (var y = 84, row = 0; y < 466; y += 28, row++) {
      tiles += '<line x1="0" y1="' + y + '" x2="1280" y2="' + y + '"/>';
      for (var x = (row % 2 ? 22 : 0); x < 1280; x += 44) tiles += '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y + 28) + '"/>';
    }
    o += tiles + '</g>';
    o += '<ellipse cx="640" cy="98" rx="560" ry="250" fill="#5cd6ec" opacity=".08" pointer-events="none"/>';
    o += '<rect x="0" y="576" width="1280" height="4" fill="#5a8c90" opacity=".4"/>';
    o += SP.pipes([[0, 72], [1278, 72]], '#5d7d80', 12);
    o += SP.web(54, 54, 48, false);
    return o;
  };

  // 机关控制台：台面小徽记 (cx,330)，敞黑洞 y=374..478 给 (cx,422) 的 ▼ 徽章留足位置
  G.stand = function (s, plKey, slotKey, accent, miniSVG) {
    var slot = G.S[slotKey], cx = slot[0] + slot[2] / 2, w = Math.min(slot[2] - 12, 230);
    var done = !!(s && s.flags && s.flags['pzDone_' + plKey]);
    var o = SP.puzzleStand(cx, 316, w, 270, accent, done);
    o += '<g transform="translate(' + cx + ',330)">' + (miniSVG || '') + '</g>';
    var hx = cx - (w * 0.5 - 24), hw = w - 48;
    o += '<rect x="' + (cx - w / 2 + 18) + '" y="366" width="' + (w - 36) + '" height="120" rx="5" fill="#1e2b27" stroke="#0e1613" stroke-width="2.5"/>';
    if (done) {
      o += '<rect x="' + hx + '" y="374" width="' + hw + '" height="104" rx="4" fill="#0d0a06" stroke="' + accent + '" stroke-width="3"/>' +
        '<rect x="' + (hx + 5) + '" y="379" width="' + (hw - 10) + '" height="94" rx="2" fill="#16110b"/>';
    } else {
      o += '<rect x="' + hx + '" y="374" width="' + hw + '" height="104" rx="4" fill="#2b3a34" stroke="#101815" stroke-width="3.5"/>' +
        '<rect x="' + (hx + 10) + '" y="384" width="' + (hw - 20) + '" height="84" rx="3" fill="none" stroke="#1d2b25" stroke-width="2.5"/>' +
        Art.brassPlate(cx, 412, 42, 26, '', 12);
    }
    // 散热格栅放底部两侧，不占暗舱中心
    var vxL = cx - w / 2 + 26, vxR = cx + w / 2 - 82;
    for (var i = 0; i < 4; i++) {
      o += '<rect x="' + (vxL + i * 14) + '" y="532" width="8" height="34" rx="2" fill="#141f1b" stroke="#0a100e" stroke-width="1.5"/>';
      o += '<rect x="' + (vxR + i * 14) + '" y="532" width="8" height="34" rx="2" fill="#141f1b" stroke="#0a100e" stroke-width="1.5"/>';
    }
    return o;
  };

  // 6 个 Plib 键各自的台面微缩符号（画在 0,0 周围 ~35px 内）
  G.miniPl = {
    su_rings: function (done) {
      var c = done ? '#8ef0c8' : '#6fd8ea';
      return '<circle cx="0" cy="0" r="21" fill="none" stroke="#d4a24e" stroke-width="3.5"/><circle cx="0" cy="0" r="13" fill="none" stroke="' + c + '" stroke-width="3"/><circle cx="0" cy="0" r="5" fill="' + c + '"/><circle cx="0" cy="-21" r="3.5" fill="#fff3c4"/>';
    },
    su_shadow: function (done) {
      return '<circle cx="4" cy="-2" r="18" fill="#f5d58a" opacity=".3"/><polygon points="-8,-18 4,-22 10,-10 18,14 -22,14 -12,-8" fill="' + (done ? '#e8bd62' : '#8a4b32') + '" stroke="#1b1109" stroke-width="2.5"/><circle cx="-1" cy="-13" r="6" fill="#1c140c"/>';
    },
    su_hexbeam: function (done) {
      var c = done ? '#8ef0ff' : '#6fd8ea';
      return '<polygon points="0,-22 20,-11 20,11 0,22 -20,11 -20,-11" fill="none" stroke="' + c + '" stroke-width="3"/><path d="M -28 -8 L 28 8 M -28 8 L 28 -8" stroke="#d84b36" stroke-width="3"/><circle cx="0" cy="0" r="5" fill="#ffe08a"/>';
    },
    su_weight: function (done) {
      var tilt = done ? 0 : 7;
      return '<g transform="rotate(' + tilt + ')"><line x1="-26" y1="0" x2="26" y2="0" stroke="#e3b35c" stroke-width="4"/><line x1="-22" y1="0" x2="-22" y2="14" stroke="#c99a4b" stroke-width="2"/><line x1="22" y1="0" x2="22" y2="14" stroke="#c99a4b" stroke-width="2"/><path d="M -32 14 L -12 14 L -17 23 L -27 23 Z" fill="#d4a24e" stroke="#1d140a" stroke-width="2"/><path d="M 12 14 L 32 14 L 27 23 L 17 23 Z" fill="#d4a24e" stroke="#1d140a" stroke-width="2"/></g><rect x="-3" y="-4" width="6" height="28" fill="#8a6b35"/>';
    },
    su_counter: function (done) {
      var col = done ? '#8ef0a0' : '#e3b35c';
      return '<circle cx="-20" cy="2" r="10" fill="#5c4326" stroke="' + col + '" stroke-width="3"/><circle cx="0" cy="-8" r="11" fill="#5c4326" stroke="' + col + '" stroke-width="3"/><circle cx="20" cy="2" r="10" fill="#5c4326" stroke="' + col + '" stroke-width="3"/><circle cx="-20" cy="2" r="3" fill="' + col + '"/><circle cx="0" cy="-8" r="3.5" fill="' + col + '"/><circle cx="20" cy="2" r="3" fill="' + col + '"/>';
    },
    su_rule: function (done) {
      var c = done ? '#9ef2ff' : '#7ce4ff';
      return '<line x1="-26" y1="-16" x2="26" y2="18" stroke="' + c + '" stroke-width="3.5"/><line x1="-26" y1="16" x2="26" y2="-14" stroke="' + c + '" stroke-width="3.5"/><line x1="0" y1="-24" x2="0" y2="24" stroke="#e3b35c" stroke-width="3"/><circle cx="-3" cy="3" r="4" fill="#fff3c4"/><circle cx="3" cy="-3" r="4" fill="#fff3c4"/>';
    }
  };

  G.star5 = function (cx, cy, r, fill, stroke) {
    var pts = [];
    for (var i = 0; i < 10; i++) {
      var a = (i * 36 - 90) * Math.PI / 180, rad = i % 2 === 0 ? r : r * 0.44;
      pts.push((cx + Math.cos(a) * rad).toFixed(1) + ',' + (cy + Math.sin(a) * rad).toFixed(1));
    }
    return '<polygon points="' + pts.join(' ') + '" fill="' + (fill || '#7ce4ff') + '" stroke="' + (stroke || '#0e3a52') + '" stroke-width="2" stroke-linejoin="round"/>';
  };

  G.lensOverlayCorners = function (s) {
    if (!s || !s.lensOn) return '';
    return '<g pointer-events="none"><rect width="1280" height="720" fill="url(#lensGlow)" opacity=".55"/></g>';
  };

  // 13 个 ▼ 落点：全部严格在各自热点槽 rect 与容器/暗舱/水面内
  Art.LOOT_SPOTS = {
    hs_a_pit: [172, 490, 0.85, 34],
    hs_a_shadow: [647, 422, 0.85, 38],
    hs_f_box: [391, 440, 0.85, 34],
    hs_u_mask_cab: [909, 445, 0.8, 34],
    hs_u_counter: [647, 422, 0.85, 38],
    hs_f_rings: [391, 422, 0.85, 38],
    hs_a_mime: [647, 448, 0.8, 34],
    hs_m_rule: [647, 422, 0.85, 38],
    hs_m_negative: [391, 176, 0.8, 34],
    hs_m_altar: [391, 495, 0.85, 34],
    hs_c_bath: [391, 455, 0.85, 34],
    hs_p_hexbeam: [647, 422, 0.85, 38],
    hs_c_weight: [647, 422, 0.85, 38]
  };

  // 2 个封后道具专属图标（64×64，中心 32,32，深描边 + 高光，返回纯 SVG 字符串）
  Art.ITEM_ICONS.ash_reel = function () {
    return '<circle cx="31" cy="32" r="28" fill="#e86a2c" opacity=".18"/>' +
      '<path d="M 42 48 C 55 47 58 57 45 60 L 22 60" fill="none" stroke="#170f0a" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M 42 48 C 55 47 58 57 45 60 L 22 60" fill="none" stroke="#6e4b2e" stroke-width="4.5" stroke-dasharray="3 3"/>' +
      '<circle cx="30" cy="31" r="22" fill="#2b2320" stroke="#160f0b" stroke-width="3.5"/>' +
      '<circle cx="30" cy="31" r="10" fill="#5d432c" stroke="#e07a38" stroke-width="2.5"/>' +
      '<circle cx="30" cy="31" r="3.5" fill="#1a120c"/>' +
      '<circle cx="30" cy="16" r="4" fill="#120d0a"/><circle cx="45" cy="31" r="4" fill="#120d0a"/><circle cx="30" cy="46" r="4" fill="#120d0a"/><circle cx="15" cy="31" r="4" fill="#120d0a"/>' +
      '<path d="M 46 14 A 22 22 0 0 1 51 38" fill="none" stroke="#ff9c3a" stroke-width="4.5" stroke-linecap="round"/>' +
      '<polygon points="46,11 56,15 52,25 45,21" fill="#e85824" stroke="#2b0f06" stroke-width="2"/>' +
      '<circle cx="53" cy="11" r="3" fill="#ffd15c"/><circle cx="58" cy="21" r="2.4" fill="#ffb347"/>' +
      '<path d="M 48 8 C 44 2 52 1 49 -4" fill="none" stroke="#b8b2a8" stroke-width="2.5" opacity=".6" stroke-linecap="round" transform="translate(0,8)"/>';
  };
  Art.ITEM_ICONS.burn_frame = function () {
    var s = '<circle cx="32" cy="32" r="29" fill="#7ce4ff" opacity=".18"/>';
    s += '<rect x="5" y="13" width="54" height="38" rx="4" fill="#1e1915" stroke="#0e0a07" stroke-width="3"/>';
    for (var x = 10; x <= 50; x += 8) s += '<rect x="' + x + '" y="16" width="5" height="4" fill="#f6d98c"/><rect x="' + x + '" y="44" width="5" height="4" fill="#f6d98c"/>';
    s += '<rect x="14" y="21" width="36" height="22" rx="1.5" fill="#fff3c4" stroke="#e8bd62" stroke-width="2.5"/>';
    s += '<polygon points="32,22 42,27 32,32 22,27" fill="#7ce4ff" stroke="#123a52" stroke-width="1.8"/>';
    s += '<polygon points="22,27 32,32 32,41 22,36" fill="#2c8fd6" stroke="#123a52" stroke-width="1.8"/>';
    s += '<polygon points="32,32 42,27 42,36 32,41" fill="#1a5f96" stroke="#123a52" stroke-width="1.8"/>';
    s += '<path d="M 8 8 L 56 56" stroke="#7ce4ff" stroke-width="2" opacity=".35"/>';
    return s;
  };
})(typeof window !== 'undefined' ? window : globalThis);
