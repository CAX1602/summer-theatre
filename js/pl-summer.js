/* 四相机关库 · 夏相《影戏院》6 机关（纯图形正文、精确求解器、任意可达局面可解） */
(function (root) {
  'use strict';
  var Art = root.Art, Plib = root.Plib, U = root.PCommon;

  function must(cond, msg) { if (!cond) throw new Error('summer assert: ' + msg); }
  function f2(n) { return Math.round(n * 100) / 100; }
  function mod10(n) { return ((n % 10) + 10) % 10; }
  function resetBtnHTML() {
    return '<button class="btn icon-btn" data-act="reset" aria-label="reset">' + Art.viconSVG('reset', 28) + '</button>';
  }
  // 顺/逆时针圆弧箭头（纯矢量，不依赖文字）
  function arcArrow(cx, cy, r, cw, color) {
    var col = color || '#f0cf7c', dir = cw ? 1 : -1;
    var a0 = cw ? -2.35 : -0.8, a1 = a0 + dir * 4.35;
    var x0 = cx + Math.cos(a0) * r, y0 = cy + Math.sin(a0) * r;
    var x1 = cx + Math.cos(a1) * r, y1 = cy + Math.sin(a1) * r;
    var tx = -Math.sin(a1) * dir, ty = Math.cos(a1) * dir, nx = -ty, ny = tx;
    return '<path d="M ' + f2(x0) + ' ' + f2(y0) + ' A ' + r + ' ' + r + ' 0 1 ' + (cw ? 1 : 0) + ' ' + f2(x1) + ' ' + f2(y1) + '" fill="none" stroke="' + col + '" stroke-width="3.2" stroke-linecap="round"/>' +
      '<polygon points="' + f2(x1 + tx * 9) + ',' + f2(y1 + ty * 9) + ' ' + f2(x1 + nx * 5.5) + ',' + f2(y1 + ny * 5.5) + ' ' + f2(x1 - nx * 5.5) + ',' + f2(y1 - ny * 5.5) + '" fill="' + col + '"/>';
  }
  function mirrorGlyph(cx, cy) {
    return '<line x1="' + cx + '" y1="' + (cy - 16) + '" x2="' + cx + '" y2="' + (cy + 16) + '" stroke="#f0dcaa" stroke-width="2" stroke-dasharray="3 3"/>' +
      '<polygon points="' + (cx - 6) + ',' + (cy - 10) + ' ' + (cx - 18) + ',' + (cy - 10) + ' ' + (cx - 18) + ',' + cy + ' ' + (cx - 6) + ',' + (cy + 10) + '" fill="#f0cf7c" stroke="#1a1207" stroke-width="1.5"/>' +
      '<polygon points="' + (cx + 6) + ',' + (cy - 10) + ' ' + (cx + 18) + ',' + (cy - 10) + ' ' + (cx + 18) + ',' + cy + ' ' + (cx + 6) + ',' + (cy + 10) + '" fill="#f0cf7c" stroke="#1a1207" stroke-width="1.5" opacity=".75"/>';
  }

  // ======================================================================
  // 1. su_shadow：皮影叠影（3 张卡 × 8 姿态，28×28 位图 OR 精确拼目标剪影）
  // ======================================================================
  (function () {
    var N = 28;
    var BASE_ART = [
      ["............................","............................","............................","............................","............................","............................","............................","............................",".........#..................","........####................","........#####...............",".......#####................",".......######.#.............",".......########.............","........######..............","........#######.##..........","........###########.........",".........#.#########........","............###...###.......",".............##.............","..............#.............","............................","............................","............................","............................","............................","............................","............................"],
      ["............................","............................","............................","............................","............................","............................","............................","............................","............................",".........######.............",".........#######............",".........########...........",".........######.##..........",".........#####...##.........",".........######.##..........",".........#####..............",".........#.###..............","............#...............","............#...............","............................","............................","............................","............................","............................","............................","............................","............................","............................"],
      ["............................","............................","............................","............................","............................","............................","............................","............................",".......#....................",".......#####................","........#######.............","........#########...........",".........###########........","..........##########........","...........##########.......","............#########.......",".............########.......","..............########......","...............#######......","................######......","...................###......","............................","............................","............................","............................","............................","............................","............................"]
    ];
    var OFFS = [[-6, -4], [3, -6], [-3, 4]];
    var TPOSE = [3, 5, 6]; // r*2+f 目标姿态
    var INIT_C = [4, 6, 1]; // 初态姿态码 r*2+f

    function rotCW(x, y, r) {
      for (var k = 0; k < r; k++) { var nx = N - 1 - y, ny = x; x = nx; y = ny; }
      return [x, y];
    }
    function mapPt(x, y, r, f) { if (f) x = N - 1 - x; return rotCW(x, y, r); }

    var BASE_MAT = BASE_ART.map(function (rows) {
      must(rows.length === N, 'base rows');
      return rows.map(function (s) {
        must(s.length === N, 'base row len');
        var a = new Array(N);
        for (var x = 0; x < N; x++) a[x] = s.charAt(x) === '#' ? 1 : 0;
        return a;
      });
    });
    // LOCAL[c][code] 与 STAGE[c][code]：code = r*2 + f（0..7），每态 28 行 32 位掩码
    var LOCAL = [], STAGE = [];
    for (var c = 0; c < 3; c++) {
      LOCAL.push([]); STAGE.push([]);
      for (var code = 0; code < 8; code++) {
        var r = code >> 1, f = code & 1, m = new Uint8Array(N * N);
        for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) if (BASE_MAT[c][y][x]) {
          var p = mapPt(x, y, r, f);
          m[p[1] * N + p[0]] = 1;
        }
        function packRows(offx, offy) {
          var rows = new Int32Array(N);
          for (var yy = 0; yy < N; yy++) for (var xx = 0; xx < N; xx++) {
            var sx = xx + (offx || 0), sy = yy + (offy || 0);
            if (sx >= 0 && sx < N && sy >= 0 && sy < N && m[yy * N + xx]) rows[sy] |= (1 << sx);
          }
          return rows;
        }
        LOCAL[c].push(packRows(0, 0));
        var st = packRows(OFFS[c][0], OFFS[c][1]);
        STAGE[c].push(st);
      }
    }
    // 验证平移不裁切任何姿态
    for (var cc = 0; cc < 3; cc++) for (var cd = 0; cd < 8; cd++) {
      var cntA = 0, cntB = 0, rowsL = LOCAL[cc][cd], rowsS = STAGE[cc][cd];
      for (var y0 = 0; y0 < N; y0++) {
        var a = rowsL[y0], b = rowsS[y0];
        while (a) { cntA += a & 1; a >>>= 1; }
        while (b) { cntB += b & 1; b >>>= 1; }
      }
      must(cntA === cntB, 'stage clip');
    }
    var TARGET_ROWS = new Int32Array(N);
    for (var yy = 0; yy < N; yy++) TARGET_ROWS[yy] = STAGE[0][TPOSE[0]][yy] | STAGE[1][TPOSE[1]][yy] | STAGE[2][TPOSE[2]][yy];
    var SOLS = [];
    for (var a8 = 0; a8 < 8; a8++) for (var b8 = 0; b8 < 8; b8++) for (var d8 = 0; d8 < 8; d8++) {
      var ok = true;
      for (var y1 = 0; y1 < N; y1++) if ((STAGE[0][a8][y1] | STAGE[1][b8][y1] | STAGE[2][d8][y1]) !== TARGET_ROWS[y1]) { ok = false; break; }
      if (ok) SOLS.push([a8, b8, d8]);
    }
    must(SOLS.length >= 1 && SOLS.length <= 6, 'shadow sol count ' + SOLS.length);

    function orRows(codes) {
      var out = new Int32Array(N);
      for (var y = 0; y < N; y++) out[y] = STAGE[0][codes[0]][y] | STAGE[1][codes[1]][y] | STAGE[2][codes[2]][y];
      return out;
    }
    function codesOf(pz) {
      return pz.cards.map(function (cd) { return ((cd.r % 4 + 4) % 4) * 2 + (cd.f ? 1 : 0); });
    }
    function isWinCodes(codes) {
      for (var y = 0; y < N; y++) if ((STAGE[0][codes[0]][y] | STAGE[1][codes[1]][y] | STAGE[2][codes[2]][y]) !== TARGET_ROWS[y]) return false;
      return true;
    }
    function seqToPose(cIdx, curCode, targetCode) {
      var cr = curCode >> 1, cf = curCode & 1, tr = targetCode >> 1, tf = targetCode & 1, out = [];
      if (cf !== tf) out.push({ action: 'flip', idx: cIdx });
      var k = (tr - cr + 4) % 4;
      for (var i = 0; i < k; i++) out.push({ action: 'rot', idx: cIdx });
      return out;
    }
    function computeSteps(pz) {
      var cur = codesOf(pz), best = null;
      for (var s = 0; s < SOLS.length; s++) {
        var cand = [];
        for (var c = 0; c < 3; c++) cand = cand.concat(seqToPose(c, cur[c], SOLS[s][c]));
        if (!best || cand.length < best.length) best = cand;
      }
      return best || [];
    }
    function rowsPath(rows, x0, y0, cell) {
      var d = '';
      for (var y = 0; y < N; y++) {
        var row = rows[y], x = 0;
        while (x < N) {
          if ((row >>> x) & 1) {
            var x2 = x + 1;
            while (x2 < N && ((row >>> x2) & 1)) x2++;
            var w = (x2 - x) * cell, h = cell;
            d += 'M' + f2(x0 + x * cell) + ' ' + f2(y0 + y * cell) + 'h' + f2(w) + 'v' + f2(h) + 'h' + f2(-w) + 'Z';
            x = x2;
          } else x++;
        }
      }
      return d;
    }
    var tRowsForTarget = TARGET_ROWS;
    U.wrapPuzzle('su_shadow', {
      title: '叠影台',
      init: function () {
        return { cards: INIT_C.map(function (code) { return { r: code >> 1, f: code & 1 }; }) };
      },
      isSolved: function (pz) { return isWinCodes(codesOf(pz)); },
      act: function (pz, action, idx) {
        if (action === 'reset') { pz.cards = INIT_C.map(function (code) { return { r: code >> 1, f: code & 1 }; }); return { ok: true }; }
        idx = parseInt(idx, 10);
        if (idx >= 0 && idx < 3 && pz.cards && pz.cards[idx]) {
          if (action === 'rot') { pz.cards[idx].r = (pz.cards[idx].r + 1) % 4; return { ok: true }; }
          if (action === 'flip') { pz.cards[idx].f = pz.cards[idx].f ? 0 : 1; return { ok: true }; }
        }
        return { ok: false };
      },
      solveSteps: function (pz) { return computeSteps(pz); },
      hint: function (pz, s, tier) {
        if (tier === 1) return '中央米白幕布上是三张镂空虚形卡片当前姿态叠出来的墨色影子。转动或翻面卡片，让大影子和右上框里的目标剪影完全重合。';
        if (tier === 2) return '每张卡有 8 种姿态：转 4 次一圈，翻面后再转 4 次是另一组 4 态。右侧 A、B、C 三行分别是三张卡；每行左边小方框单独显示这张卡当前的形状，方便和右上的大轮廓对应部位。';
        var cur = codesOf(pz), steps = computeSteps(pz), names = ['A', 'B', 'C'], parts = [];
        // 找到 computeSteps 选中的那个目标姿态三元组以生成准确摘要
        var best = null, bestT = null;
        for (var i = 0; i < SOLS.length; i++) {
          var cand = [];
          for (var c = 0; c < 3; c++) cand = cand.concat(seqToPose(c, cur[c], SOLS[i][c]));
          if (!best || cand.length < best.length) { best = cand; bestT = SOLS[i]; }
        }
        for (var k = 0; k < 3; k++) {
          var one = seqToPose(k, cur[k], bestT[k]), fl = 0, rt = 0;
          one.forEach(function (st) { if (st.action === 'flip') fl++; else rt++; });
          var seg = names[k] + ' 卡：';
          if (!fl && !rt) seg += '不动';
          else {
            var pp = [];
            if (fl) pp.push('翻面 1 次');
            if (rt) pp.push('顺时针转 ' + rt + ' 次');
            seg += pp.join('，');
          }
          parts.push(seg);
        }
        return steps.length ? '依次调整（总计 ' + steps.length + ' 步）：' + parts.join('；') + '。' : '影子已重合。';
      },
      render: function (pz) {
        var codes = codesOf(pz), curRows = orRows(codes), o = '';
        // 舞台红绒幕与主幕布
        o += '<rect x="8" y="8" width="444" height="408" rx="14" fill="#18130f" stroke="#8c6b35" stroke-width="3.5"/>';
        o += '<path d="M 12 14 Q 40 70 22 140 T 24 270 T 18 408 L 40 408 L 38 14 Z" fill="#7c231b" opacity=".8"/>';
        o += '<path d="M 448 14 Q 420 80 436 150 T 432 280 T 442 408 L 418 408 L 420 14 Z" fill="#7c231b" opacity=".8"/>';
        o += '<rect x="30" y="24" width="400" height="376" rx="8" fill="#7c231b" stroke="#3b1712" stroke-width="3"/>';
        o += '<rect x="44" y="36" width="372" height="352" rx="5" fill="#efe2c0" stroke="#4b3418" stroke-width="3.5"/>';
        // 淡网格便于观察对齐
        for (var g = 0; g <= N; g += 4) {
          var gx = 76 + g * 11, gy = 58 + g * 11;
          o += '<line x1="' + gx + '" y1="58" x2="' + gx + '" y2="366" stroke="#c9b588" stroke-width="0.8" opacity=".35"/>';
          o += '<line x1="76" y1="' + gy + '" x2="384" y2="' + gy + '" stroke="#c9b588" stroke-width="0.8" opacity=".35"/>';
        }
        var curD = rowsPath(curRows, 76, 58, 11);
        o += '<path d="' + curD + '" fill="#4b3a28" opacity=".2" transform="translate(2,3)" shape-rendering="crispEdges"/>';
        o += '<path d="' + curD + '" fill="#1b1410" shape-rendering="crispEdges"/>';
        // 右上目标幕布
        o += '<rect x="460" y="8" width="292" height="176" rx="10" fill="#1b231f" stroke="#c99a4b" stroke-width="2.5"/>';
        o += '<rect x="474" y="18" width="180" height="156" rx="5" fill="#efe2c0" stroke="#4b3418" stroke-width="3"/>';
        var tD = rowsPath(tRowsForTarget, 500, 32, 4.57);
        o += '<path d="' + tD + '" fill="#1b1410" shape-rendering="crispEdges"/>';
        // 右侧 A/B/C 徽记与当前翻转指示
        var labels = ['A', 'B', 'C'];
        for (var i = 0; i < 3; i++) {
          o += '<circle cx="700" cy="' + (46 + i * 50) + '" r="16" fill="#2b2418" stroke="#c99a4b" stroke-width="2"/>' + Art.txt(700, 52 + i * 50, labels[i], 19, '#f0cf7c', 'font-weight="bold"');
          var isTP = false;
          for (var s2 = 0; s2 < SOLS.length; s2++) if (SOLS[s2][i] === codes[i]) isTP = true;
          o += '<circle cx="726" cy="' + (46 + i * 50) + '" r="6" fill="' + (isTP ? '#8ef0a0' : '#3a3528') + '" stroke="#1a1207" stroke-width="1.5"/>';
        }
        // 三行卡片预览与控制按钮
        var ryList = [192, 266, 340];
        for (var k = 0; k < 3; k++) {
          var ry = ryList[k];
          o += '<rect x="460" y="' + ry + '" width="292" height="66" rx="8" fill="#1b231f" stroke="#8c6b35" stroke-width="2"/>';
          o += '<rect x="468" y="' + (ry + 7) + '" width="52" height="52" fill="#efe2c0" stroke="#3b2a14" stroke-width="2"/>';
          o += '<path d="' + rowsPath(LOCAL[k][codes[k]], 468, ry + 7, 52 / 28) + '" fill="#1b1410" shape-rendering="crispEdges"/>';
          o += Art.txt(536, ry + 25, labels[k], 18, '#f0cf7c', 'font-weight="bold"') + Art.txt(536, ry + 50, (codes[k] >> 1) * 90 + '°', 12, '#cbbd9c');
          // 翻面状态小三角标记
          o += '<polygon points="554,' + (ry + 46) + ' 562,' + (ry + 38) + ' 562,' + (ry + 54) + '" fill="' + ((codes[k] & 1) ? '#f0cf7c' : '#4b4538') + '"/>';
          o += '<g class="pz-tile" data-act="rot" data-idx="' + k + '">' +
            '<rect class="pz-bg" x="568" y="' + (ry + 9) + '" width="82" height="48" rx="7" fill="#28322d" stroke="#c99a4b" stroke-width="2"/>' +
            arcArrow(592, ry + 33, 11, true, '#f0cf7c') + Art.txt(628, ry + 38, '90°', 13, '#f0dcaa') + '</g>';
          o += '<g class="pz-tile" data-act="flip" data-idx="' + k + '">' +
            '<rect class="pz-bg" x="660" y="' + (ry + 9) + '" width="82" height="48" rx="7" fill="#28322d" stroke="#c99a4b" stroke-width="2"/>' +
            mirrorGlyph(701, ry + 33) + '</g>';
        }
        var solved = isWinCodes(codes);
        var st = solved ? Art.vicon('check', 230, 22, 28) : Art.vicon('sun', 202, 22, 30) + Art.txt(246, 29, codes.map(function (c) { return (c >> 1) + 1; }).join(' · '), 20, '#f0dcaa', 'font-weight="bold"');
        return Art.svgWrap('0 0 760 424', o, '', 'pz-svg') + Art.iconStatusBar(Art.statusSvg(st)) + Art.pzBottomIcons(resetBtnHTML(), false);
      }
    });
  })();

  // ======================================================================
  // 2. su_rings：日晷四环（4 环 × 8 扇区，四正方位符号对目标）
  // ======================================================================
  (function () {
    var RING = [
      [0, 3, 5, 1, 7, 2, 6, 4],
      [2, 7, 1, 6, 0, 4, 3, 5],
      [5, 0, 6, 3, 2, 7, 4, 1],
      [1, 4, 7, 2, 5, 0, 6, 3]
    ];
    RING.forEach(function (arr) {
      var s = {}; arr.forEach(function (v) { s[v] = 1; });
      must(Object.keys(s).length === 8, 'ring permutation');
    });
    var TR = [1, 5, 2, 6], INIT = [4, 0, 7, 3];
    var RCOL = ['#f0cf7c', '#f28c6b', '#7fd1c4', '#d8c4f5'];
    var TARGET_SYM = [];
    for (var k = 0; k < 4; k++) {
      TARGET_SYM.push([]);
      for (var q = 0; q < 4; q++) TARGET_SYM[k].push(RING[k][((2 * q - TR[k]) % 8 + 8) % 8]);
    }
    function symAt(k, slot, rot) { return RING[k][((slot - rot) % 8 + 8) % 8]; }
    function isWinRot(rot) {
      for (var k = 0; k < 4; k++) for (var q = 0; q < 4; q++) if (symAt(k, 2 * q, rot[k]) !== TARGET_SYM[k][q]) return false;
      return true;
    }
    // 4096 全枚举核对目标解数
    (function verifyRings() {
      var cnt = 0;
      for (var a = 0; a < 8; a++) for (var b = 0; b < 8; b++) for (var c = 0; c < 8; c++) for (var d = 0; d < 8; d++) {
        if (isWinRot([a, b, c, d])) cnt++;
      }
      must(cnt === 1 && !isWinRot(INIT), 'ring solutions=' + cnt);
    })();

    // 8 种纯矢量符号（正立绘制）
    function symSvg(id, x, y, size, col) {
      var c = col || '#efe2c0', s = (size || 10) / 10, inner = '';
      switch (id) {
        case 0: inner = '<circle r="5.4" fill="' + c + '" stroke="#1b1208" stroke-width="1.5"/>' +
          '<path d="M 0 -9.5 V -7 M 0 9.5 V 7 M -9.5 0 H -7 M 9.5 0 H 7 M -6.7 -6.7 L -5 -5 M 6.7 6.7 L 5 5 M -6.7 6.7 L -5 5 M 6.7 -6.7 L 5 -5" stroke="' + c + '" stroke-width="1.8" stroke-linecap="round"/>'; break;
        case 1: inner = '<path d="M 3.5 -9 C -9 -10 -11 10 3.5 9 C -3.5 5.5 -3.5 -5.5 3.5 -9 Z" fill="' + c + '" stroke="#1b1208" stroke-width="1.3"/>'; break;
        case 2: inner = '<polygon points="0,-9 9,7 -9,7" fill="' + c + '" stroke="#1b1208" stroke-width="1.4" stroke-linejoin="round"/>'; break;
        case 3: inner = '<path d="M -10 -3 Q -5 -9 0 -3 T 10 -3 M -10 4 Q -5 -2 0 4 T 10 4" fill="none" stroke="' + c + '" stroke-width="2.5" stroke-linecap="round"/>'; break;
        case 4: inner = '<polygon points="0,-10 3,-3 10,0 3,3 0,10 -3,3 -10,0 -3,-3" fill="' + c + '" stroke="#1b1208" stroke-width="1.2" stroke-linejoin="round"/>'; break;
        case 5: inner = '<polygon points="0,-9.5 7,0 0,9.5 -7,0" fill="none" stroke="' + c + '" stroke-width="2.6" stroke-linejoin="round"/>'; break;
        case 6: inner = '<path d="M -3 -9 H 3 V -3 H 9 V 3 H 3 V 9 H -3 V 3 H -9 V -3 H -3 Z" fill="' + c + '" stroke="#1b1208" stroke-width="1.1" stroke-linejoin="round"/>'; break;
        default: inner = '<circle r="8.5" fill="none" stroke="' + c + '" stroke-width="2.2"/><circle r="3.4" fill="' + c + '"/>';
      }
      return '<g transform="translate(' + f2(x) + ',' + f2(y) + ') scale(' + f2(s) + ')">' + inner + '</g>';
    }
    function polar(cx, cy, r, degFromTop) {
      var a = degFromTop * Math.PI / 180;
      return [cx + Math.sin(a) * r, cy - Math.cos(a) * r];
    }
    function sectorPath(cx, cy, r1, r2, a0, a1) {
      var p0 = polar(cx, cy, r2, a0), p1 = polar(cx, cy, r2, a1), q1 = polar(cx, cy, r1, a1), q0 = polar(cx, cy, r1, a0);
      return 'M ' + f2(p0[0]) + ' ' + f2(p0[1]) + ' A ' + r2 + ' ' + r2 + ' 0 0 1 ' + f2(p1[0]) + ' ' + f2(p1[1]) +
        ' L ' + f2(q1[0]) + ' ' + f2(q1[1]) + ' A ' + r1 + ' ' + r1 + ' 0 0 0 ' + f2(q0[0]) + ' ' + f2(q0[1]) + ' Z';
    }
    function computeSteps(pz) {
      var out = [];
      for (var k = 0; k < 4; k++) {
        var r = pz.rot[k] % 8, dPlus = (TR[k] - r + 8) % 8;
        if (dPlus <= 4) for (var i = 0; i < dPlus; i++) out.push({ action: 'turn', idx: k });
        else for (var j = 0; j < 8 - dPlus; j++) out.push({ action: 'turnB', idx: k });
      }
      return out;
    }
    U.wrapPuzzle('su_rings', {
      title: '日晷盘',
      init: function () { return { rot: INIT.slice() }; },
      isSolved: function (pz) { return isWinRot(pz.rot); },
      act: function (pz, action, idx) {
        if (action === 'reset') { pz.rot = INIT.slice(); return { ok: true }; }
        idx = parseInt(idx, 10);
        if (idx >= 0 && idx < 4) {
          if (action === 'turn') { pz.rot[idx] = (pz.rot[idx] + 1) % 8; return { ok: true }; }
          if (action === 'turnB') { pz.rot[idx] = (pz.rot[idx] + 7) % 8; return { ok: true }; }
        }
        return { ok: false };
      },
      solveSteps: function (pz) { return computeSteps(pz); },
      hint: function (pz, s, tier) {
        if (tier === 1) return '让四个同心符环在正上、正右、正下、正左四个金色方位框里刻出的符号，与外圈刻印目标和右侧石板完全一致。';
        if (tier === 2) return '外圈四个方位的铜牌上各有 4 个符号，颜色分别对应外到内第 1–4 环；右上石板按「行=环、列=上下左右方位」列出目标。下方每行用 ↺ / ↻ 按钮让对应环逆转或顺转一格（45°），转到四个方位都亮起金点即对齐。';
        var st = computeSteps(pz), counts = [], names = ['外环', '第二环', '第三环', '内环'];
        for (var k = 0; k < 4; k++) {
          var plus = 0, minus = 0;
          st.forEach(function (x) { if (x.idx === k) { if (x.action === 'turn') plus++; else minus++; } });
          if (plus || minus) {
            var t = [];
            if (minus) t.push('逆时针转 ' + minus + ' 次');
            if (plus) t.push('顺时针转 ' + plus + ' 次');
            counts.push(names[k] + '：' + t.join('或'));
          }
        }
        return st.length ? ('最少 ' + st.length + ' 步（按环分组，顺序不限）：' + counts.join('；') + '。每行左边按钮逆时针转、右边按钮顺时针转。') : '四环已全部对齐。';
      },
      render: function (pz) {
        var o = '', CX = 224, CY = 210;
        var RIN = [138, 110, 82, 54], ROUT = [166, 138, 110, 82], RM = [152, 124, 96, 68];
        o += '<rect x="8" y="6" width="432" height="408" rx="16" fill="#18130f" stroke="#6d542c" stroke-width="2.5"/>';
        // 外固定黄铜圈与四个方位目标刻印牌
        o += '<circle cx="' + CX + '" cy="' + CY + '" r="172" fill="none" stroke="#3a2b17" stroke-width="14"/>';
        o += '<circle cx="' + CX + '" cy="' + CY + '" r="178" fill="none" stroke="#c99a4b" stroke-width="2.5"/>';
        o += '<circle cx="' + CX + '" cy="' + CY + '" r="165" fill="none" stroke="#c99a4b" stroke-width="2.5"/>';
        var tplPos = [[CX, 22], [CX + 182, CY], [CX, 398], [CX - 182, CY]];
        for (var q = 0; q < 4; q++) {
          var tx = tplPos[q][0], ty = tplPos[q][1];
          o += '<rect x="' + (tx - 33) + '" y="' + (ty - 14) + '" width="66" height="28" rx="5" fill="#efe2c0" stroke="#c99a4b" stroke-width="2.5"/>';
          for (var k0 = 0; k0 < 4; k0++) o += symSvg(TARGET_SYM[k0][q], tx - 21 + k0 * 14, ty, 5.4, RCOL[k0]);
        }
        // 四环扇区
        for (var k = 0; k < 4; k++) {
          var rot = pz.rot[k];
          for (var j = 0; j < 8; j++) {
            var pos = (j + rot) % 8, a = pos * 45;
            o += '<path d="' + sectorPath(CX, CY, RIN[k], ROUT[k], a - 22.3, a + 22.3) + '" fill="' + (j % 2 ? '#1c2622' : '#24302b') + '" stroke="#4e432b" stroke-width="1.2"/>';
            var sp = polar(CX, CY, RM[k], a);
            o += symSvg(RING[k][j], sp[0], sp[1], 10.2, RCOL[k]);
          }
        }
        // 中心日轮徽记
        o += '<circle cx="' + CX + '" cy="' + CY + '" r="52" fill="url(#brassG)" stroke="#1b1208" stroke-width="4"/><circle cx="' + CX + '" cy="' + CY + '" r="36" fill="#2b1e10" stroke="#f0cf7c" stroke-width="2"/>';
        o += symSvg(0, CX, CY, 22, '#f0cf7c');
        // 四正方位固定金框与匹配指示灯
        for (var q2 = 0; q2 < 4; q2++) {
          var sSlot = q2 * 2;
          for (var k2 = 0; k2 < 4; k2++) {
            var good = symAt(k2, sSlot, pz.rot[k2]) === TARGET_SYM[k2][q2];
            o += '<path d="' + sectorPath(CX, CY, RIN[k2] + 1, ROUT[k2] - 1, sSlot * 45 - 21.5, sSlot * 45 + 21.5) + '" fill="none" stroke="' + (good ? '#8ef0a0' : '#f0cf7c') + '" stroke-width="' + (good ? 3 : 1.8) + '"/>';
            var dotP = polar(CX, CY, ROUT[k2] - 3.5, sSlot * 45 - 16);
            o += '<circle cx="' + f2(dotP[0]) + '" cy="' + f2(dotP[1]) + '" r="3.2" fill="' + (good ? '#8ef0a0' : '#3b3120') + '"/>';
          }
        }
        // 右侧目标石板（4 行 × 4 方位）
        o += '<rect x="454" y="6" width="320" height="182" rx="10" fill="#1b231f" stroke="#c99a4b" stroke-width="2.5"/>';
        o += '<rect x="464" y="16" width="300" height="162" rx="6" fill="#232d28" stroke="#5d4b2b" stroke-width="2"/>';
        var colX = [566, 618, 670, 722];
        for (var q3 = 0; q3 < 4; q3++) {
          // 上/右/下/左方向小箭头
          var deg = q3 * 90;
          o += '<g transform="translate(' + colX[q3] + ',30) rotate(' + deg + ')"><path d="M 0 -8 L 7 2 L 2.5 2 L 2.5 8 L -2.5 8 L -2.5 2 L -7 2 Z" fill="#cbbd9c"/></g>';
        }
        for (var k3 = 0; k3 < 4; k3++) {
          var ry = 58 + k3 * 31;
          o += '<circle cx="490" cy="' + ry + '" r="11" fill="none" stroke="' + RCOL[k3] + '" stroke-width="4"/>' + Art.txt(520, ry + 5, (k3 + 1) + '', 16, '#cbbd9c', 'font-weight="bold"');
          for (var q4 = 0; q4 < 4; q4++) o += symSvg(TARGET_SYM[k3][q4], colX[q4], ry, 10, RCOL[k3]);
        }
        // 四行转向控制
        for (var k4 = 0; k4 < 4; k4++) {
          var by = 198 + k4 * 54;
          o += '<rect x="454" y="' + by + '" width="320" height="48" rx="8" fill="#181f1c" stroke="#6d542c" stroke-width="2"/>';
          o += '<circle cx="480" cy="' + (by + 24) + '" r="13" fill="none" stroke="' + RCOL[k4] + '" stroke-width="5"/>';
          for (var q5 = 0; q5 < 4; q5++) {
            var v = symAt(k4, 2 * q5, pz.rot[k4]), okk = v === TARGET_SYM[k4][q5];
            o += symSvg(v, 514 + q5 * 22, by + 24, 7.2, okk ? RCOL[k4] : '#8d8268');
            if (okk) o += '<circle cx="' + (514 + q5 * 22) + '" cy="' + (by + 8) + '" r="2.5" fill="#8ef0a0"/>';
          }
          o += '<g class="pz-tile" data-act="turnB" data-idx="' + k4 + '">' +
            '<rect class="pz-bg" x="606" y="' + (by + 4) + '" width="74" height="40" rx="7" fill="#28322d" stroke="#c99a4b" stroke-width="2"/>' +
            arcArrow(643, by + 24, 10, false, '#f0cf7c') + '</g>';
          o += '<g class="pz-tile" data-act="turn" data-idx="' + k4 + '">' +
            '<rect class="pz-bg" x="690" y="' + (by + 4) + '" width="76" height="40" rx="7" fill="#28322d" stroke="#c99a4b" stroke-width="2"/>' +
            arcArrow(728, by + 24, 10, true, '#f0cf7c') + '</g>';
        }
        var mCount = 0;
        for (var kk = 0; kk < 4; kk++) for (var qq = 0; qq < 4; qq++) if (symAt(kk, 2 * qq, pz.rot[kk]) === TARGET_SYM[kk][qq]) mCount++;
        var st = mCount === 16 ? Art.vicon('check', 230, 22, 28) : Art.vicon('sun', 188, 22, 30) + Art.txt(244, 30, mCount + ' / 16', 22, '#f0dcaa', 'font-weight="bold"');
        return Art.svgWrap('0 0 780 420', o, '', 'pz-svg') + Art.iconStatusBar(Art.statusSvg(st)) + Art.pzBottomIcons(resetBtnHTML(), false);
      }
    });
  })();

  // ======================================================================
  // 3. su_hexbeam：棱镜分光（19 格六方蜂窝、8 面三态铜镜、红金双色光路）
  // ======================================================================
  (function () {
    var D = [[1, 0], [0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1]];
    // 方向 d 的像素向量角恰为 d*60°（屏幕顺时针坐标系）
    var REFL = [];
    for (var m = 0; m < 3; m++) {
      REFL.push([]);
      var ax = (m * 60 + 30) * Math.PI / 180, nx = -Math.sin(ax), ny = Math.cos(ax);
      for (var dir = 0; dir < 6; dir++) {
        var th = dir * 60 * Math.PI / 180, vx = Math.cos(th), vy = Math.sin(th);
        var dot = vx * nx + vy * ny, rx = vx - 2 * dot * nx, ry = vy - 2 * dot * ny;
        var best = -1, bd = 1e9;
        for (var k = 0; k < 6; k++) {
          var ka = k * 60 * Math.PI / 180, dd = Math.hypot(rx - Math.cos(ka), ry - Math.sin(ka));
          if (dd < bd) { bd = dd; best = k; }
        }
        must(bd < 1e-9 && best >= 0 && best <= 5, 'reflection table');
        REFL[m].push(best);
      }
    }
    for (var m2 = 0; m2 < 3; m2++) for (var d2 = 0; d2 < 6; d2++) must(REFL[m2][REFL[m2][d2]] === d2, 'reflection involution');

    var CELLS = [];
    for (var r = -2; r <= 2; r++) for (var q = Math.max(-2, -r - 2); q <= Math.min(2, -r + 2); q++) CELLS.push({ q: q, r: r });
    must(CELLS.length === 19, 'hex cells 19');
    var IDX = {};
    CELLS.forEach(function (c, i) { IDX[c.q + ',' + c.r] = i; });
    var NB = new Int16Array(19 * 6).fill(-1);
    for (var i = 0; i < 19; i++) for (var d = 0; d < 6; d++) {
      var key = (CELLS[i].q + D[d][0]) + ',' + (CELLS[i].r + D[d][1]);
      if (IDX[key] !== undefined) NB[i * 6 + d] = IDX[key];
    }
    var SRC = [
      { cell: IDX['-2,0'], color: 1, dir: 0, col: '#e84b30' },
      { cell: IDX['-1,2'], color: 2, dir: 5, col: '#ffd24d' }
    ];
    var STONE = IDX['0,-2'];
    var TARGS = [{ cell: IDX['-2,2'], color: 1 }, { cell: IDX['1,0'], color: 2 }, { cell: IDX['0,2'], color: 2 }];
    var MOVABLE = [1, 2, 3, 4, 5, 6, 8, 13];
    MOVABLE.forEach(function (ci) {
      must(ci !== STONE && !SRC.some(function (s) { return s.cell === ci; }) && !TARGS.some(function (t) { return t.cell === ci; }), 'movable fixed overlap');
    });
    var IS_MOV = new Array(19).fill(false);
    MOVABLE.forEach(function (ci) { IS_MOV[ci] = true; });
    var INIT_VEC = [0, 1, 0, 2, 0, 2, 2, 2];

    // 光路逻辑：源格出发，空/源/靶格直行，铜镜格按 m 反射，石柱格或出界终止；80 步上限
    // mArr[i]：可动镜为 0..2，非镜格为 -1，石柱为 -2
    function runBeam(mArr, srcIdx, dir0, vis, pts) {
      var cur = srcIdx, dir = dir0;
      vis[cur] |= (srcIdx === SRC[0].cell ? 1 : 2);
      if (pts) pts.push([CELLS[cur].q, CELLS[cur].r]);
      for (var step = 0; step < 80; step++) {
        var nq = CELLS[cur].q + D[dir][0], nr = CELLS[cur].r + D[dir][1], ni = IDX[nq + ',' + nr];
        if (ni === undefined) {
          if (pts) pts.push([nq, nr]);
          break;
        }
        if (mArr[ni] === -2) {
          if (pts) pts.push([CELLS[cur].q + D[dir][0] * 0.65, CELLS[cur].r + D[dir][1] * 0.65]);
          break;
        }
        cur = ni;
        vis[cur] |= (srcIdx === SRC[0].cell ? 1 : 2);
        if (pts) pts.push([CELLS[cur].q, CELLS[cur].r]);
        if (mArr[cur] >= 0) dir = REFL[mArr[cur]][dir];
      }
    }
    function traceAll(mArr) {
      var visR = new Uint8Array(19), visG = new Uint8Array(19), pR = [], pG = [];
      runBeam(mArr, SRC[0].cell, SRC[0].dir, visR, pR);
      runBeam(mArr, SRC[1].cell, SRC[1].dir, visG, pG);
      return { visR: visR, visG: visG, pR: pR, pG: pG };
    }
    function checkVis(visR, visG) {
      for (var t = 0; t < TARGS.length; t++) {
        var c = TARGS[t].cell;
        if (TARGS[t].color === 1) { if (!(visR[c] & 1) || (visG[c] & 2)) return false; }
        else { if (!(visG[c] & 2) || (visR[c] & 1)) return false; }
      }
      return true;
    }
    function isWinM(mArr) {
      var a = new Uint8Array(19), b = new Uint8Array(19);
      runBeam(mArr, SRC[0].cell, SRC[0].dir, a, null);
      runBeam(mArr, SRC[1].cell, SRC[1].dir, b, null);
      return checkVis(a, b);
    }
    function baseMatrix() { var m = new Array(19).fill(-1); m[STONE] = -2; return m; }

    // 预计算 3^8 = 6561 全态反向 BFS（一次加载完成，之后 solveSteps 为 O(步数)）
    var DIST, NEXT_ACT, NEXT_CODE;
    (function precomputeBFS() {
      var POW = [1, 3, 9, 27, 81, 243, 729, 2187];
      var DIG = new Uint8Array(6561 * 8), PREV = new Int32Array(6561 * 8);
      NEXT_CODE = new Int32Array(6561 * 8);
      for (var code = 0; code < 6561; code++) {
        var x = code;
        for (var k = 0; k < 8; k++) {
          var dg = x % 3; x = (x - dg) / 3;
          DIG[code * 8 + k] = dg;
        }
        for (var k2 = 0; k2 < 8; k2++) {
          var d = DIG[code * 8 + k2];
          NEXT_CODE[code * 8 + k2] = code + (d === 2 ? -2 : 1) * POW[k2];
          PREV[code * 8 + k2] = code + (d === 0 ? 2 : -1) * POW[k2];
        }
      }
      var m = baseMatrix(), visR = new Uint8Array(19), visG = new Uint8Array(19), wins = [];
      for (var c2 = 0; c2 < 6561; c2++) {
        for (var k3 = 0; k3 < 8; k3++) m[MOVABLE[k3]] = DIG[c2 * 8 + k3];
        visR.fill(0); visG.fill(0);
        runBeam(m, SRC[0].cell, SRC[0].dir, visR, null);
        runBeam(m, SRC[1].cell, SRC[1].dir, visG, null);
        if (checkVis(visR, visG)) wins.push(c2);
      }
      must(wins.length === 9, 'hexbeam win count ' + wins.length);
      DIST = new Int16Array(6561).fill(-1);
      NEXT_ACT = new Int8Array(6561).fill(-1);
      var queue = new Int32Array(6561), head = 0, tail = 0;
      for (var w = 0; w < wins.length; w++) { DIST[wins[w]] = 0; queue[tail++] = wins[w]; }
      while (head < tail) {
        var cur = queue[head++];
        for (var k4 = 0; k4 < 8; k4++) {
          var p = PREV[cur * 8 + k4];
          if (DIST[p] !== -1) continue;
          DIST[p] = DIST[cur] + 1;
          NEXT_ACT[p] = k4;
          queue[tail++] = p;
        }
      }
      for (var all = 0; all < 6561; all++) must(DIST[all] >= 0, 'bfs reachable');
      var initCode = 0; for (var k5 = 0; k5 < 8; k5++) initCode += INIT_VEC[k5] * POW[k5];
      must(DIST[initCode] === 11, 'hexbeam init min steps ' + DIST[initCode]);
    })();

    function encodeM(mArr) {
      var POW = [1, 3, 9, 27, 81, 243, 729, 2187], code = 0;
      for (var k = 0; k < 8; k++) code += (mArr[MOVABLE[k]] % 3 + 3) % 3 * POW[k];
      return code;
    }
    function computeSteps(pz) {
      var code = encodeM(pz.m), out = [], guard = 0;
      while (DIST[code] > 0 && guard++ < 80) {
        var slot = NEXT_ACT[code];
        if (slot < 0) break;
        out.push({ action: 'cycle', idx: MOVABLE[slot] });
        code = NEXT_CODE[code * 8 + slot];
      }
      return out;
    }

    function hexPts(px, py, rad) {
      var pts = [];
      for (var i = 0; i < 6; i++) {
        var a = (-90 + i * 60) * Math.PI / 180;
        pts.push(f2(px + Math.cos(a) * rad) + ',' + f2(py + Math.sin(a) * rad));
      }
      return pts.join(' ');
    }
    function targetStatus(ci, tr, tg) {
      var cell = TARGS[ci].cell, col = TARGS[ci].color;
      var rHit = !!(tr[cell] & 1), gHit = !!(tg[cell] & 2);
      return { lit: col === 1 ? (rHit && !gHit) : (gHit && !rHit), wrong: col === 1 ? gHit : rHit, col: col };
    }

    U.wrapPuzzle('su_hexbeam', {
      title: '铜镜阵',
      init: function () {
        var m = baseMatrix();
        for (var k = 0; k < 8; k++) m[MOVABLE[k]] = INIT_VEC[k];
        return { m: m };
      },
      isSolved: function (pz) { return isWinM(pz.m); },
      act: function (pz, action, idx) {
        if (action === 'reset') {
          var m = baseMatrix();
          for (var k = 0; k < 8; k++) m[MOVABLE[k]] = INIT_VEC[k];
          pz.m = m; return { ok: true };
        }
        idx = parseInt(idx, 10);
        if (action === 'cycle' && idx >= 0 && idx < 19 && IS_MOV[idx]) {
          pz.m[idx] = (pz.m[idx] + 1) % 3; return { ok: true };
        }
        return { ok: false };
      },
      solveSteps: function (pz) { return computeSteps(pz); },
      hint: function (pz, s, tier) {
        if (tier === 1) return '红光灯从左侧射入红光，金光灯从下方射入金光。点击带数字角标的铜镜让它顺次改变倾角（共 3 种角度循环），折转光束。让红光点亮所有红靶、金光点亮所有金靶，且任何光都不要穿过异色靶，石柱会挡住光。';
        if (tier === 2) return '光在格心之间沿六个方向直线前进，遇到铜镜按镜面亮杆所在直线反射（镜杆角度依次是 30°、90°、150° 循环）。接收靶本身不挡光也不折光，光路穿过即计入。靶旁的绿勾表示该靶已正确点亮，红色警告三角表示照进了异色光。点 ↻ 可回到初始镜面。';
        var st = computeSteps(pz), cnt = new Array(8).fill(0);
        st.forEach(function (x) { var slot = MOVABLE.indexOf(x.idx); if (slot >= 0) cnt[slot]++; });
        var parts = [];
        for (var i = 0; i < 8; i++) if (cnt[i]) parts.push(i + 1 + ' 号镜点 ' + cnt[i] + ' 次');
        return parts.length ? ('最少 ' + st.length + ' 步（各镜之间顺序不限）：' + parts.join('，') + '。镜面左上角小圆牌标有 1–8 编号。') : '光路已满足条件。';
      },
      render: function (pz) {
        var mArr = pz.m.slice(), tr = traceAll(mArr), o = '', S = 70, CX = 232, CY = 208, RHEX = S / Math.sqrt(3);
        function centerOfQR(qr) { return [CX + S * (qr[0] + qr[1] / 2), CY + S * (Math.sqrt(3) / 2) * qr[1]]; }
        function centerOfCell(ci) { var c = CELLS[ci]; return centerOfQR([c.q, c.r]); }
        o += '<rect x="8" y="8" width="450" height="408" rx="16" fill="#141b18" stroke="#8c6b35" stroke-width="3"/>';
        // 蜂窝底座格
        for (var i = 0; i < 19; i++) {
          var p = centerOfCell(i), ci = i;
          if (IS_MOV[ci]) {
            o += '<polygon points="' + hexPts(p[0], p[1], RHEX - 1.5) + '" fill="#18211d" stroke="#6d542c" stroke-width="2"/>';
          } else if (ci === STONE) {
            o += '<polygon points="' + hexPts(p[0], p[1], RHEX - 1.5) + '" fill="#3f443f" stroke="#171a17" stroke-width="2.5"/>' +
              '<polygon points="' + f2(p[0] - 20) + ',' + f2(p[1] - 8) + ' ' + f2(p[0] - 6) + ',' + f2(p[1] - 22) + ' ' + f2(p[0] + 18) + ',' + f2(p[1] - 10) + ' ' + f2(p[0] + 14) + ',' + f2(p[1] + 18) + ' ' + f2(p[0] - 14) + ',' + f2(p[1] + 20) + '" fill="#595e57" stroke="#2b2e2a" stroke-width="2"/>';
          } else {
            var isSrc = SRC.some(function (s) { return s.cell === ci; });
            var isTg = TARGS.some(function (t) { return t.cell === ci; });
            o += '<polygon points="' + hexPts(p[0], p[1], RHEX - 1.5) + '" fill="' + (isTg ? '#26211a' : (isSrc ? '#25211a' : '#161f1b')) + '" stroke="' + (isTg ? '#8c6b35' : '#33453b') + '" stroke-width="2"/>';
            if (!isTg && !isSrc) o += '<circle cx="' + f2(p[0]) + '" cy="' + f2(p[1]) + '" r="2.5" fill="#3d5046"/>';
          }
        }
        // 光路（外层辉光 + 主光柱 + 亮芯）
        function drawBeam(qrPts, col, coreCol) {
          var pts2 = [];
          for (var k = 0; k < qrPts.length; k++) {
            var qr = qrPts[k], p;
            if (k === qrPts.length - 1 && (IDX[qr[0] + ',' + qr[1]] === undefined)) {
              // 出界终点：沿上一格方向延伸 0.85 格距
              var prev = centerOfQR(qrPts[k - 1]), dx = qr[0] - qrPts[k - 1][0], dy = qr[1] - qrPts[k - 1][1];
              // 轴向位移对应的像素方向直接用差值比例（单位长度恰为 1 格距）
              var dd = Math.hypot(dx + dy / 2, dy * Math.sqrt(3) / 2) || 1;
              var ux = (dx + dy / 2) / dd, uy = (dy * Math.sqrt(3) / 2) / dd;
              p = [prev[0] + ux * S * 0.85, prev[1] + uy * S * 0.85];
            } else if (qr.length === 2 && qr[0] % 1 !== 0) {
              // 石柱终点分数坐标已按轴向比例缩放，直接换算
              p = centerOfQR(qr);
            } else p = centerOfQR(qr);
            pts2.push(p);
          }
          var d = pts2.map(function (pt, idx) { return (idx ? 'L ' : 'M ') + f2(pt[0]) + ' ' + f2(pt[1]); }).join(' ');
          return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" opacity=".2"/>' +
            '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity=".88"/>' +
            '<path d="' + d + '" fill="none" stroke="' + coreCol + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';
        }
        o += drawBeam(tr.pR, '#e84b30', '#ffd2c4');
        o += drawBeam(tr.pG, '#ffd24d', '#fff6cc');
        // 铜镜杆压在光路之上，折转点清晰
        for (var mIdx = 0; mIdx < 8; mIdx++) {
          var cellIdx = MOVABLE[mIdx], mp = centerOfCell(cellIdx), mv = mArr[cellIdx];
          var ang = (mv * 60 + 30) * Math.PI / 180, ux2 = Math.cos(ang) * (S * 0.44), uy2 = Math.sin(ang) * (S * 0.44), bx = mp[0] - RHEX * 0.5, by = mp[1] - RHEX * 0.5;
          o += '<g class="pz-tile" data-act="cycle" data-idx="' + cellIdx + '">' +
            '<rect class="pz-bg" x="' + f2(mp[0] - S * 0.38) + '" y="' + f2(mp[1] - S * 0.38) + '" width="' + f2(S * 0.76) + '" height="' + f2(S * 0.76) + '" rx="10" fill="#24302b" fill-opacity=".38" stroke="#b88b40" stroke-width="2"/>' +
            '<line x1="' + f2(mp[0] - ux2) + '" y1="' + f2(mp[1] - uy2) + '" x2="' + f2(mp[0] + ux2) + '" y2="' + f2(mp[1] + uy2) + '" stroke="#101615" stroke-width="13" stroke-linecap="round"/>' +
            '<line x1="' + f2(mp[0] - ux2) + '" y1="' + f2(mp[1] - uy2) + '" x2="' + f2(mp[0] + ux2) + '" y2="' + f2(mp[1] + uy2) + '" stroke="#e6f0f2" stroke-width="7" stroke-linecap="round"/>' +
            '<line x1="' + f2(mp[0] - ux2 * .7) + '" y1="' + f2(mp[1] - uy2 * .7 - 1.5) + '" x2="' + f2(mp[0] + ux2 * .7) + '" y2="' + f2(mp[1] + uy2 * .7 - 1.5) + '" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>' +
            '<circle cx="' + f2(mp[0]) + '" cy="' + f2(mp[1]) + '" r="4.5" fill="#c99a4b" stroke="#1a1207" stroke-width="1.5"/>' +
            '<circle cx="' + f2(bx) + '" cy="' + f2(by) + '" r="9.5" fill="#18130f" stroke="#c99a4b" stroke-width="1.8"/>' +
            Art.txt(f2(bx), f2(by + 4.2), (mIdx + 1) + '', 13, '#f0cf7c', 'font-weight="bold"') + '</g>';
        }
        // 接收靶
        for (var t = 0; t < TARGS.length; t++) {
          var tp = centerOfCell(TARGS[t].cell), ts = targetStatus(t, tr.visR, tr.visG), tc = ts.col === 1 ? '#e84b30' : '#ffd24d';
          if (ts.lit) o += '<circle cx="' + f2(tp[0]) + '" cy="' + f2(tp[1]) + '" r="27" fill="' + tc + '" opacity=".28" filter="url(#blur6)"/>';
          o += '<circle cx="' + f2(tp[0]) + '" cy="' + f2(tp[1]) + '" r="18" fill="#18130f" stroke="' + (ts.lit ? '#8ef0a0' : tc) + '" stroke-width="4"/>' +
            '<circle cx="' + f2(tp[0]) + '" cy="' + f2(tp[1]) + '" r="10" fill="none" stroke="' + tc + '" stroke-width="2.5"/>' +
            '<circle cx="' + f2(tp[0]) + '" cy="' + f2(tp[1]) + '" r="3.8" fill="' + (ts.lit ? '#8ef0a0' : tc) + '"/>';
          if (ts.lit) o += Art.vicon('check', f2(tp[0] + 19), f2(tp[1] - 19), 22, '#8ef0a0');
          if (ts.wrong) o += Art.vicon('warn', f2(tp[0] + 20), f2(tp[1] - 20), 22, '#eb5b45');
        }
        // 外部光源灯与导管
        for (var s = 0; s < 2; s++) {
          var sc = centerOfCell(SRC[s].cell), d0 = D[SRC[s].dir];
          var vx0 = d0[0] + d0[1] / 2, vy0 = d0[1] * Math.sqrt(3) / 2, vl = Math.hypot(vx0, vy0) || 1;
          vx0 /= vl; vy0 /= vl;
          var lpx = Math.max(30, Math.min(436, sc[0] - vx0 * S * 0.92)), lpy = Math.max(30, Math.min(396, sc[1] - vy0 * S * 0.92)), col = SRC[s].col;
          o += '<line x1="' + f2(lpx) + '" y1="' + f2(lpy) + '" x2="' + f2(sc[0]) + '" y2="' + f2(sc[1]) + '" stroke="' + col + '" stroke-width="6" opacity=".85" stroke-linecap="round"/>' +
            '<circle cx="' + f2(lpx) + '" cy="' + f2(lpy) + '" r="19" fill="url(#brassG)" stroke="#1a1207" stroke-width="3"/>' +
            '<circle cx="' + f2(lpx) + '" cy="' + f2(lpy) + '" r="11.5" fill="' + col + '" stroke="#1a1207" stroke-width="2.5"/>' +
            '<circle cx="' + f2(lpx - 4) + '" cy="' + f2(lpy - 4) + '" r="3.5" fill="#fff3d6" opacity=".85"/>';
        }
        // 右侧规则与反射示意面板
        o += '<rect x="468" y="8" width="304" height="408" rx="14" fill="#1b231f" stroke="#c99a4b" stroke-width="2.5"/>';
        // 上半：3 种镜角对水平入射光的反射示意
        for (var mm = 0; mm < 3; mm++) {
          var yy = 58 + mm * 86;
          o += '<polygon points="' + hexPts(528, yy, 31) + '" fill="#24302b" stroke="#b88b40" stroke-width="2"/>';
          var aa = (mm * 60 + 30) * Math.PI / 180, ddx2 = Math.cos(aa) * 22, ddy2 = Math.sin(aa) * 22;
          o += '<line x1="' + f2(528 - ddx2) + '" y1="' + f2(yy - ddy2) + '" x2="' + f2(528 + ddx2) + '" y2="' + f2(yy + ddy2) + '" stroke="#e6f0f2" stroke-width="5" stroke-linecap="round"/>';
          // 入射水平光从左向右，折转后朝 REFL[mm][0]
          var outD = REFL[mm][0], oa = outD * 60 * Math.PI / 180, ex = 528 + Math.cos(oa) * 30, ey = yy + Math.sin(oa) * 30;
          o += '<path d="M 486 ' + yy + ' L 528 ' + yy + ' L ' + f2(ex) + ' ' + f2(ey) + '" fill="none" stroke="#e84b30" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
          o += Art.txt(528, yy + 45, (mm * 60 + 30) + '°', 15, '#f0cf7c', 'font-weight="bold"');
          // 右侧对应此镜角的靶反馈说明图标
          if (mm === 0) {
            o += '<path d="M 596 ' + yy + ' H 636" stroke="#e84b30" stroke-width="4" stroke-linecap="round"/><circle cx="656" cy="' + yy + '" r="17" fill="#18130f" stroke="#e84b30" stroke-width="4"/><circle cx="656" cy="' + yy + '" r="5" fill="#e84b30"/>' + Art.vicon('check', 720, yy, 28, '#8ef0a0');
          } else if (mm === 1) {
            o += '<path d="M 596 ' + yy + ' H 636" stroke="#e84b30" stroke-width="4" stroke-linecap="round"/><circle cx="656" cy="' + yy + '" r="17" fill="#18130f" stroke="#ffd24d" stroke-width="4"/><circle cx="656" cy="' + yy + '" r="5" fill="#ffd24d"/>' + Art.vicon('cross', 720, yy, 28, '#eb5b45');
          } else {
            o += '<path d="M 596 ' + yy + ' H 632" stroke="#ffd24d" stroke-width="4" stroke-linecap="round"/><polygon points="' + hexPts(654, yy, 20) + '" fill="#595e57" stroke="#1a1d1a" stroke-width="2.5"/>' +
              '<path d="M 630 ' + (yy - 8) + ' L 624 ' + (yy - 14) + ' M 630 ' + (yy + 8) + ' L 624 ' + (yy + 14) + '" stroke="#ffd24d" stroke-width="2.5" stroke-linecap="round"/>';
          }
        }
        // 底部循环三态小图示
        o += '<rect x="486" y="322" width="268" height="78" rx="8" fill="#161f1b" stroke="#6d542c" stroke-width="2"/>';
        for (var v3 = 0; v3 < 3; v3++) {
          var bx = 520 + v3 * 88, by2 = 362;
          var a3 = (v3 * 60 + 30) * Math.PI / 180;
          o += '<rect x="' + (bx - 20) + '" y="' + (by2 - 20) + '" width="40" height="40" rx="8" fill="#24302b" stroke="#b88b40" stroke-width="2"/><line x1="' + f2(bx - Math.cos(a3) * 15) + '" y1="' + f2(by2 - Math.sin(a3) * 15) + '" x2="' + f2(bx + Math.cos(a3) * 15) + '" y2="' + f2(by2 + Math.sin(a3) * 15) + '" stroke="#f0cf7c" stroke-width="4" stroke-linecap="round"/>';
          if (v3 < 2) o += '<path d="M ' + (bx + 28) + ' ' + by2 + ' L ' + (bx + 44) + ' ' + by2 + '" stroke="#f0cf7c" stroke-width="2.5"/><polygon points="' + (bx + 50) + ',' + by2 + ' ' + (bx + 41) + ',' + (by2 - 6) + ' ' + (bx + 41) + ',' + (by2 + 6) + '" fill="#f0cf7c"/>';
        }
        var litN = 0; for (var tt = 0; tt < TARGS.length; tt++) if (targetStatus(tt, tr.visR, tr.visG).lit) litN++;
        var allOk = isWinM(mArr);
        var st = allOk ? Art.vicon('check', 230, 22, 28) : Art.txt(192, 30, litN + ' / ' + TARGS.length, 22, '#f0dcaa', 'font-weight="bold"') + Art.vicon('sun', 238, 22, 26, '#ffd24d');
        return Art.svgWrap('0 0 780 424', o, '', 'pz-svg') + Art.iconStatusBar(Art.statusSvg(st)) + Art.pzBottomIcons(resetBtnHTML(), false);
      }
    });
  })();

  // ======================================================================
  // 4. su_weight：双盘砝码（6 枚砝码三态循环，右盘和 − 左盘和 = N，729 态唯一解）
  // ======================================================================
  (function () {
    var W = [6, 32, 35, 54, 59, 72], NT = 52;
    // pos[i]: 0=桌上，1=右盘，2=左盘
    var SOL = [1, 2, 2, 1, 1, 0], INIT = [2, 1, 0, 2, 2, 1];
    (function verifyWeight() {
      var cnt = 0, which = null;
      for (var code = 0; code < 729; code++) {
        var x = code, s = 0, st = [];
        for (var i = 0; i < 6; i++) { var d = x % 3; x = (x - d) / 3; st.push(d); if (d === 1) s += W[i]; else if (d === 2) s -= W[i]; }
        if (s === NT) { cnt++; which = st; }
      }
      must(cnt === 1 && which.join(',') === SOL.join(','), 'weight unique sol ' + cnt);
      var diffPos = 0; for (var j = 0; j < 6; j++) if (INIT[j] !== SOL[j]) diffPos++;
      must(diffPos >= 3, 'weight init diff');
    })();
    function sums(pos) {
      var R = 0, L = 0;
      for (var i = 0; i < 6; i++) { if (pos[i] === 1) R += W[i]; else if (pos[i] === 2) L += W[i]; }
      return { R: R, L: L, diff: R - L - NT };
    }
    function computeSteps(pz) {
      var out = [];
      for (var i = 0; i < 6; i++) {
        var c = (SOL[i] - pz.pos[i] + 3) % 3;
        for (var k = 0; k < c; k++) out.push({ action: 'place', idx: i });
      }
      return out;
    }
    function quadArrow(x0, y0, cx, cy, x2, y2, col) {
      var tx = x2 - cx, ty = y2 - cy, tl = Math.hypot(tx, ty) || 1, ux = tx / tl, uy = ty / tl, nx = -uy, ny = ux;
      return '<path d="M ' + x0 + ' ' + y0 + ' Q ' + cx + ' ' + cy + ' ' + x2 + ' ' + y2 + '" fill="none" stroke="' + col + '" stroke-width="3" stroke-linecap="round"/>' +
        '<polygon points="' + f2(x2 + ux * 4) + ',' + f2(y2 + uy * 4) + ' ' + f2(x2 - ux * 7 + nx * 5.5) + ',' + f2(y2 - uy * 7 + ny * 5.5) + ' ' + f2(x2 - ux * 7 - nx * 5.5) + ',' + f2(y2 - uy * 7 - ny * 5.5) + '" fill="' + col + '"/>';
    }
    function panIcon(cx, cy) {
      return '<path d="M ' + (cx - 22) + ' ' + (cy - 4) + ' Q ' + cx + ' ' + (cy + 16) + ' ' + (cx + 22) + ' ' + (cy - 4) + ' Z" fill="url(#brassG)" stroke="#1b1208" stroke-width="2"/>' +
        '<line x1="' + (cx - 20) + '" y1="' + (cy - 4) + '" x2="' + cx + '" y2="' + (cy - 24) + '" stroke="#cbbd9c" stroke-width="2"/><line x1="' + (cx + 20) + '" y1="' + (cy - 4) + '" x2="' + cx + '" y2="' + (cy - 24) + '" stroke="#cbbd9c" stroke-width="2"/>';
    }
    U.wrapPuzzle('su_weight', {
      title: '配重台',
      init: function () { return { pos: INIT.slice() }; },
      isSolved: function (pz) { var s = sums(pz.pos); return s.diff === 0; },
      act: function (pz, action, idx) {
        if (action === 'reset') { pz.pos = INIT.slice(); return { ok: true }; }
        idx = parseInt(idx, 10);
        if (action === 'place' && idx >= 0 && idx < 6) { pz.pos[idx] = (pz.pos[idx] + 1) % 3; return { ok: true }; }
        return { ok: false };
      },
      solveSteps: function (pz) { return computeSteps(pz); },
      hint: function (pz, s, tier) {
        if (tier === 1) return '让天平重新水平平衡：右盘砝码总重减去左盘砝码总重，正好等于左盘下挂圣物铜牌上的数字 ' + NT + '。点桌上的砝码或盘里的砝码，它会在「桌上 → 右盘 → 左盘 → 桌上」之间循环移动。';
        if (tier === 2) return '砝码放到右盘相当于加在右盘，放到左盘则和圣物压在一边、抵消它的分量。横梁右端下沉说明右边太重，左端下沉说明左边太重；右上表盘指针在中间绿线就是平衡。右上角小图也画了点击砝码的移动循环顺序。';
        var st = computeSteps(pz), parts = [];
        for (var i = 0; i < 6; i++) {
          var c = (SOL[i] - pz.pos[i] + 3) % 3;
          if (c) parts.push('重 ' + W[i] + ' 的砝码点 ' + c + ' 次（到' + (SOL[i] === 1 ? '右盘' : SOL[i] === 2 ? '左盘' : '桌上') + '）');
        }
        return st.length ? ('共需 ' + st.length + ' 次点击（按砝码分组说明，顺序不限）：' + parts.join('；') + '。') : '天平已平衡。';
      },
      render: function (pz) {
        var sm = sums(pz.pos), o = '';
        var diff = sm.diff, angDeg = diff > 0 ? 10 : (diff < 0 ? -10 : 0), aR = angDeg * Math.PI / 180;
        var PX = 232, PY = 72, HB = 148, SL = 116;
        var lx = PX - Math.cos(aR) * HB, ly = PY - Math.sin(aR) * HB, rx = PX + Math.cos(aR) * HB, ry = PY + Math.sin(aR) * HB;
        var panYL = ly + SL, panYR = ry + SL;
        o += '<rect x="8" y="6" width="448" height="316" rx="14" fill="#18130f" stroke="#6d542c" stroke-width="2.5"/>';
        // 立柱底座
        o += '<polygon points="' + PX + ',76 192,314 272,314" fill="#2b2318" stroke="#8c6b35" stroke-width="3"/>';
        o += '<rect x="158" y="316" width="148" height="14" rx="4" fill="url(#brassG)" stroke="#1b1208" stroke-width="2.5"/>';
        // 吊索（画在砝码下面）
        o += '<g stroke="#cbbd9c" stroke-width="2.2"><line x1="' + f2(lx) + '" y1="' + f2(ly) + '" x2="' + f2(lx - 54) + '" y2="' + f2(panYL) + '"/><line x1="' + f2(lx) + '" y1="' + f2(ly) + '" x2="' + f2(lx + 54) + '" y2="' + f2(panYL) + '"/>' +
          '<line x1="' + f2(rx) + '" y1="' + f2(ry) + '" x2="' + f2(rx - 54) + '" y2="' + f2(panYR) + '"/><line x1="' + f2(rx) + '" y1="' + f2(ry) + '" x2="' + f2(rx + 54) + '" y2="' + f2(panYR) + '"/></g>';
        // 左盘圣物悬挂组件（先画，盘体和砝码不遮铜牌）
        o += '<line x1="' + f2(lx) + '" y1="' + f2(panYL + 10) + '" x2="' + f2(lx) + '" y2="' + f2(panYL + 34) + '" stroke="#f0cf7c" stroke-width="3"/>';
        o += Art.vicon('sun', f2(lx), f2(panYL + 52), 42) + '<circle cx="' + f2(lx) + '" cy="' + f2(panYL + 52) + '" r="9" fill="#f4d878" stroke="#5c4618" stroke-width="2"/>';
        o += '<rect x="' + f2(lx - 34) + '" y="' + f2(panYL + 72) + '" width="68" height="28" rx="4" fill="url(#brassG)" stroke="#1b1208" stroke-width="2.5"/>' +
          Art.txt(f2(lx), f2(panYL + 93), NT + '', 22, '#231708', 'font-weight="bold"');
        // 左右盘碗
        o += '<path d="M ' + f2(lx - 70) + ' ' + f2(panYL - 4) + ' Q ' + f2(lx) + ' ' + f2(panYL + 26) + ' ' + f2(lx + 70) + ' ' + f2(panYL - 4) + ' Z" fill="#4b341c" stroke="#c99a4b" stroke-width="3"/>';
        o += '<path d="M ' + f2(rx - 70) + ' ' + f2(panYR - 4) + ' Q ' + f2(rx) + ' ' + f2(panYR + 26) + ' ' + f2(rx + 70) + ' ' + f2(panYR - 4) + ' Z" fill="#4b341c" stroke="#c99a4b" stroke-width="3"/>';
        // 横梁
        o += '<g transform="translate(' + PX + ',' + PY + ') rotate(' + angDeg + ')">' +
          '<rect x="-154" y="-7" width="308" height="14" rx="5" fill="url(#brassG)" stroke="#1b1208" stroke-width="2.5"/>' +
          '<circle cx="-110" cy="0" r="3" fill="#3b2812"/><circle cx="0" cy="0" r="3" fill="#3b2812"/><circle cx="110" cy="0" r="3" fill="#3b2812"/></g>' +
          '<circle cx="' + PX + '" cy="' + PY + '" r="11" fill="url(#brassG)" stroke="#1b1208" stroke-width="3"/>';
        // 砝码绘制函数（coaster 为 .pz-bg 实填充背景）
        function drawWeight(i, cx, yBottom) {
          var x = f2(cx), yb = f2(yBottom);
          return '<g class="pz-tile" data-act="place" data-idx="' + i + '">' +
            '<rect class="pz-bg" x="' + f2(cx - 22) + '" y="' + f2(yBottom - 45) + '" width="44" height="45" rx="7" fill="#2b2319" stroke="#c99a4b" stroke-width="1.8"/>' +
            '<rect x="' + (x - 7) + '" y="' + (yb - 40) + '" width="14" height="8" rx="3" fill="none" stroke="#f0cf7c" stroke-width="2.8"/>' +
            '<polygon points="' + (x - 15) + ',' + (yb - 5) + ' ' + (x - 11) + ',' + (yb - 31) + ' ' + (x + 11) + ',' + (yb - 31) + ' ' + (x + 15) + ',' + (yb - 5) + '" fill="url(#brassG)" stroke="#1b1208" stroke-width="1.8" stroke-linejoin="round"/>' +
            Art.txt(x, yb - 13, W[i] + '', 13, '#231708', 'font-weight="bold"') + '</g>';
        }
        // 左盘砝码（pos===2）与右盘砝码（pos===1）
        var lList = [], rList = [];
        for (var i = 0; i < 6; i++) { if (pz.pos[i] === 2) lList.push(i); else if (pz.pos[i] === 1) rList.push(i); }
        lList.forEach(function (wi, j) { drawW(wi, lx + (j % 3 - 1) * 45, panYL - 8 - Math.floor(j / 3) * 46); });
        rList.forEach(function (wi, j) { drawW(wi, rx + (j % 3 - 1) * 45, panYR - 8 - Math.floor(j / 3) * 46); });
        function drawW(wi, wx, wy) { o += drawWeight(wi, wx, wy); }
        // 下方桌面与 6 个固定槽位
        o += '<rect x="8" y="330" width="744" height="86" rx="10" fill="#2a1e14" stroke="#8c6b35" stroke-width="3"/>';
        o += '<rect x="12" y="334" width="736" height="8" rx="3" fill="#4b341c"/>';
        for (var s = 0; s < 6; s++) {
          var sx = 62 + s * 126;
          o += '<rect x="' + (sx - 28) + '" y="392" width="56" height="18" rx="4" fill="url(#brassG)" stroke="#1b1208" stroke-width="1.8"/>' + Art.txt(sx, 406, (s + 1) + '', 13, '#231708', 'font-weight="bold"');
        }
        for (var t = 0; t < 6; t++) if (pz.pos[t] === 0) drawW(t, 62 + t * 126, 389);
        // 右侧面板：图形等式 + 实时总重 + 平衡表盘 + 循环顺序图
        o += '<rect x="466" y="6" width="286" height="316" rx="14" fill="#1b231f" stroke="#c99a4b" stroke-width="2.5"/>';
        o += panIcon(506, 52) + Art.txt(506, 52, 'R', 15, '#24190b', 'font-weight="bold"') + Art.txt(548, 57, '−', 28, '#f0dcaa', 'font-weight="bold"') + panIcon(590, 52) + Art.txt(590, 52, 'L', 15, '#24190b', 'font-weight="bold"') + Art.txt(632, 57, '=', 28, '#f0dcaa', 'font-weight="bold"') + Art.txt(690, 58, NT + '', 32, '#f0cf7c', 'font-weight="bold"');
        o += Art.txt(506, 88, sm.R + '', 20, '#efe2c0', 'font-weight="bold"') + Art.txt(590, 88, sm.L + '', 20, '#efe2c0', 'font-weight="bold"');
        // 表盘
        var dialX = 609, dialY = 152;
        o += '<circle cx="' + dialX + '" cy="' + dialY + '" r="44" fill="#141b18" stroke="url(#brassG)" stroke-width="5"/>';
        for (var tk = -4; tk <= 4; tk++) {
          var ta = (tk * 11) * Math.PI / 180, x1 = dialX + Math.sin(ta) * 32, y1 = dialY - Math.cos(ta) * 32, x2 = dialX + Math.sin(ta) * 38, y2 = dialY - Math.cos(ta) * 38;
          o += '<line x1="' + f2(x1) + '" y1="' + f2(y1) + '" x2="' + f2(x2) + '" y2="' + f2(y2) + '" stroke="' + (tk === 0 ? '#8ef0a0' : '#cbbd9c') + '" stroke-width="' + (tk === 0 ? 3.5 : 2) + '"/>';
        }
        var nd = -angDeg * 3.2;
        o += '<g transform="translate(' + dialX + ',' + dialY + ') rotate(' + nd + ')"><polygon points="-4,8 0,-31 4,8" fill="#d8523a" stroke="#1a1207" stroke-width="1.5"/></g>' +
          '<circle cx="' + dialX + '" cy="' + dialY + '" r="6" fill="url(#brassG)" stroke="#1a1207" stroke-width="2"/>';
        // 移动循环示意：上=桌上，右下=右盘，左下=左盘
        var nTop = [609, 226], nR = [694, 284], nL = [524, 284];
        o += quadArrow(nTop[0] + 22, nTop[1] + 12, 674, 232, nR[0] + 6, nR[1] - 26, '#f0cf7c');
        o += quadArrow(nR[0] - 30, nR[1] + 8, 609, 306, nL[0] + 30, nL[1] + 8, '#f0cf7c');
        o += quadArrow(nL[0] - 6, nL[1] - 26, 544, 232, nTop[0] - 22, nTop[1] + 12, '#f0cf7c');
        // 桌上节点（砝码座图标）
        o += '<rect x="' + (nTop[0] - 20) + '" y="' + (nTop[1] + 4) + '" width="40" height="10" rx="2" fill="#4b341c" stroke="#c99a4b" stroke-width="2"/><polygon points="' + (nTop[0] - 10) + ',' + (nTop[1] + 3) + ' ' + (nTop[0] - 7) + ',' + (nTop[1] - 16) + ' ' + (nTop[0] + 7) + ',' + (nTop[1] - 16) + ' ' + (nTop[0] + 10) + ',' + (nTop[1] + 3) + '" fill="#f0cf7c" stroke="#1b1208" stroke-width="2"/>';
        o += panIcon(nR[0], nR[1]) + panIcon(nL[0], nL[1]);
        var st = diff === 0 ? Art.vicon('check', 230, 22, 28) : Art.vicon('warn', 196, 22, 26, diff > 0 ? '#f28c6b' : '#7fd1c4') + Art.txt(246, 30, (diff > 0 ? '+' : '') + diff, 22, '#f0dcaa', 'font-weight="bold"');
        return Art.svgWrap('0 0 760 424', o, '', 'pz-svg') + Art.iconStatusBar(Art.statusSvg(st)) + Art.pzBottomIcons(resetBtnHTML(), false);
      }
    });
  })();

  // ======================================================================
  // 5. su_counter：联动模十计数器（4 杠杆各给 4 轮加固定向量，模 10 可逆矩阵）
  // ======================================================================
  (function () {
    // V[k][wheel]：按下杠杆 k 时第 wheel 轮的变化量（-3..+4 非零整数）
    var V = [
      [-2, 4, -3, -1],
      [1, 3, 3, 3],
      [-1, -3, -2, 3],
      [4, -1, -1, -1]
    ];
    var T = [7, 3, 8, 2], INIT = [0, 0, 0, 0];
    function det3(m) {
      return m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) -
             m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +
             m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
    }
    function det4(M) {
      var s = 0, p = [0, 1, 2, 3];
      function rec(l) {
        if (l === 4) {
          var inv = 0;
          for (var i = 0; i < 4; i++) for (var j = i + 1; j < 4; j++) if (p[i] > p[j]) inv++;
          s += (inv % 2 ? -1 : 1) * M[0][p[0]] * M[1][p[1]] * M[2][p[2]] * M[3][p[3]];
          return;
        }
        for (var k = l; k < 4; k++) { var t = p[l]; p[l] = p[k]; p[k] = t; rec(l + 1); t = p[l]; p[l] = p[k]; p[k] = t; }
      }
      rec(0); return s;
    }
    var M = [], ADJ = [];
    for (var r = 0; r < 4; r++) { M.push([]); for (var k = 0; k < 4; k++) M[r].push(V[k][r]); }
    var DET = det4(M), DET_INV = 0;
    for (var tInv = 1; tInv < 10; tInv++) if (mod10(DET * tInv) === 1) DET_INV = tInv;
    must(DET !== 0 && DET_INV > 0, 'mod10 invertible det=' + DET);
    for (var i = 0; i < 4; i++) {
      ADJ.push([]);
      for (var j = 0; j < 4; j++) {
        var sub = [];
        for (var rr = 0; rr < 4; rr++) if (rr !== j) {
          var row = [];
          for (var cc = 0; cc < 4; cc++) if (cc !== i) row.push(M[rr][cc]);
          sub.push(row);
        }
        ADJ[i].push(((i + j) % 2 ? -1 : 1) * det3(sub)); // adj 第 i 行 j 列 = 余子式 C[j][i]
      }
    }
    for (var r2 = 0; r2 < 4; r2++) for (var c2 = 0; c2 < 4; c2++) {
      var acc = 0;
      for (var k2 = 0; k2 < 4; k2++) acc += M[r2][k2] * ADJ[k2][c2];
      must(acc === (r2 === c2 ? DET : 0), 'adjugate identity');
    }
    function applyLever(d, k, times) {
      for (var n = 0; n < times; n++) for (var w = 0; w < 4; w++) d[w] = mod10(d[w] + V[k][w]);
      return d;
    }
    function solveXFormula(delta) {
      var x = [];
      for (var k = 0; k < 4; k++) {
        var s = 0;
        for (var i = 0; i < 4; i++) s += ADJ[k][i] * delta[i];
        x.push(mod10(s * DET_INV));
      }
      return x;
    }
    // 加载时暴力枚举 10000 个解向量建逆映射，并对全部 10000 个 delta 核对公式
    var BRUTE = new Int32Array(10000).fill(-1);
    (function selfTestMod10() {
      for (var code = 0; code < 10000; code++) {
        var x = code, d = [0, 0, 0, 0];
        for (var k = 0; k < 4; k++) { var dg = x % 10; x = (x - dg) / 10; applyLever(d, k, dg); }
        var key = d[0] + 10 * d[1] + 100 * d[2] + 1000 * d[3];
        must(BRUTE[key] === -1, 'collision in mod10 map');
        BRUTE[key] = code;
      }
      for (var dk = 0; dk < 10000; dk++) {
        var delta = [dk % 10, Math.floor(dk / 10) % 10, Math.floor(dk / 100) % 10, Math.floor(dk / 1000) % 10];
        var xf = solveXFormula(delta), sim = [0, 0, 0, 0];
        for (var k2 = 0; k2 < 4; k2++) applyLever(sim, k2, xf[k2]);
        must(sim[0] === delta[0] && sim[1] === delta[1] && sim[2] === delta[2] && sim[3] === delta[3], 'formula sim mismatch');
      }
      // 目标向量自测若干随机当前滚筒
      for (var seed = 1; seed <= 40; seed++) {
        var cur = [ (seed * 7) % 10, (seed * 13 + 3) % 10, (seed * 19 + 5) % 10, (seed * 23 + 1) % 10 ];
        var delta2 = T.map(function (v, idx) { return mod10(v - cur[idx]); }), xx = solveXFormula(delta2), dd = cur.slice();
        for (var k3 = 0; k3 < 4; k3++) applyLever(dd, k3, xx[k3]);
        must(dd.every(function (v, idx) { return v === T[idx]; }), 'counter self test');
      }
    })();
    function computeX(pz) {
      var delta = T.map(function (v, idx) { return mod10(v - pz.d[idx]); });
      return solveXFormula(delta);
    }
    function computeSteps(pz) {
      var x = computeX(pz), sim = pz.d.slice(), out = [];
      for (var k = 0; k < 4; k++) { applyLever(sim, k, x[k]); for (var j = 0; j < x[k]; j++) out.push({ action: 'lever', idx: k }); }
      must(sim.every(function (v, idx) { return v === T[idx]; }), 'counter solve sim');
      return out;
    }
    U.wrapPuzzle('su_counter', {
      title: '计数轮',
      init: function () { return { d: INIT.slice() }; },
      isSolved: function (pz) { return pz.d.every(function (v, i) { return v === T[i]; }); },
      act: function (pz, action, idx) {
        if (action === 'reset') { pz.d = INIT.slice(); return { ok: true }; }
        idx = parseInt(idx, 10);
        if (action === 'lever' && idx >= 0 && idx < 4) { applyLever(pz.d, idx, 1); return { ok: true }; }
        return { ok: false };
      },
      solveSteps: function (pz) { return computeSteps(pz); },
      hint: function (pz, s, tier) {
        if (tier === 1) return '上面的四根金色点柱标出了四根计数滚筒各自要停到的数字（数圆点个数，上方第一列对应第一根滚筒）。滚筒不能直接拨，只能按下方 L1–L4 四根联动杠杆，把四根滚筒一起调到对应目标。';
        if (tier === 2) return '每根杠杆里的 4 个小牌标着它让第 1–4 号滚筒各加减多少（例如 +4 是加 4，-2 是减 2），超过 9 回到 0、小于 0 回到 9。一根杠杆会同时推动四个轮，所以常常要先用一根推、再用另一根把它带偏的轮修回来（模 10 线性组合，按顺序不影响最终读数）。';
        var x = computeX(pz), parts = [];
        for (var k = 0; k < 4; k++) if (x[k]) parts.push('L' + (k + 1) + ' 按 ' + x[k] + ' 次');
        return parts.length ? ('从当前读数出发：' + parts.join('，') + '（共 ' + computeSteps(pz).length + ' 次，四根杠杆互按顺序不限）。') : '四根滚筒已对准目标点柱。';
      },
      render: function (pz) {
        var o = '', CX = [104, 288, 472, 656];
        o += '<rect x="8" y="6" width="744" height="412" rx="14" fill="#18130f" stroke="#6d542c" stroke-width="2.5"/>';
        for (var k = 0; k < 4; k++) {
          var cx = CX[k], tv = T[k];
          // 目标金点柱卡
          o += '<rect x="' + (cx - 76) + '" y="14" width="152" height="110" rx="10" fill="#1b231f" stroke="#c99a4b" stroke-width="2.5"/>' +
            '<rect x="' + (cx - 66) + '" y="22" width="132" height="94" rx="6" fill="#231d15" stroke="#6d542c" stroke-width="1.5"/>' +
            U.dotsSVG(tv, cx, 69);
          o += '<polygon points="' + (cx - 8) + ',126 ' + (cx + 8) + ',126 ' + cx + ',137" fill="#c99a4b"/>';
          // 当前机械滚筒（不可直接点击，无 pz-tile）
          var d = pz.d[k];
          o += '<rect x="' + (cx - 66) + '" y="146" width="132" height="98" rx="10" fill="#2b2116" stroke="url(#brassG)" stroke-width="4"/>';
          for (var th = 0; th < 6; th++) {
            var gx = cx - 50 + th * 20;
            o += '<rect x="' + gx + '" y="141" width="10" height="7" fill="#c99a4b"/><rect x="' + gx + '" y="242" width="10" height="7" fill="#c99a4b"/>';
          }
          o += '<rect x="' + (cx - 48) + '" y="156" width="96" height="78" rx="6" fill="#efe2c0" stroke="#3b2b14" stroke-width="3"/>' +
            '<line x1="' + (cx - 46) + '" y1="177" x2="' + (cx + 46) + '" y2="177" stroke="#bda980" stroke-width="1"/>' +
            '<line x1="' + (cx - 46) + '" y1="215" x2="' + (cx + 46) + '" y2="215" stroke="#bda980" stroke-width="1"/>' +
            Art.txt(cx, 173, mod10(d + 9) + '', 13, '#8a7a56', 'opacity=".5"') +
            Art.txt(cx, 210, d + '', 34, '#24190b', 'font-weight="bold"') +
            Art.txt(cx, 230, mod10(d + 1) + '', 13, '#8a7a56', 'opacity=".5"') +
            '<circle cx="' + (cx + 50) + '" cy="160" r="11" fill="#c99a4b" stroke="#1a1207" stroke-width="2"/>' + Art.txt(cx + 50, 165, (k + 1) + '', 14, '#1a1207', 'font-weight="bold"');
          // 联动杠杆按钮
          o += '<g class="pz-tile" data-act="lever" data-idx="' + k + '">' +
            '<rect class="pz-bg" x="' + (cx - 76) + '" y="266" width="152" height="140" rx="11" fill="#1e2824" stroke="#c99a4b" stroke-width="2.5"/>' +
            '<line x1="' + (cx - 48) + '" y1="316" x2="' + (cx - 60) + '" y2="286" stroke="#f0cf7c" stroke-width="7" stroke-linecap="round"/>' +
            '<circle cx="' + (cx - 60) + '" cy="285" r="10" fill="#b03327" stroke="#1a1207" stroke-width="2.5"/>' +
            '<circle cx="' + (cx - 48) + '" cy="316" r="8" fill="url(#brassG)" stroke="#1a1207" stroke-width="2"/>' +
            Art.txt(cx + 18, 308, 'L' + (k + 1), 28, '#f0cf7c', 'font-weight="bold"');
          for (var j = 0; j < 4; j++) {
            var bx = cx - 54 + j * 36, val = V[k][j], s = (val > 0 ? '+' : '') + val;
            o += '<rect x="' + (bx - 16) + '" y="328" width="32" height="66" rx="5" fill="#2b2418" stroke="#8c6b35" stroke-width="1.5"/>' +
              Art.txt(bx, 344, (j + 1) + '', 11, '#9fb0a6') +
              Art.txt(bx, 374, s, 13, val > 0 ? '#f0cf7c' : '#f28c6b', 'font-weight="bold"');
          }
          o += '</g>';
        }
        var solved = pz.d.every(function (v, i) { return v === T[i]; });
        var st = solved ? Art.vicon('check', 230, 22, 28) : Art.vicon('turn', 146, 22, 26) + Art.txt(266, 30, pz.d.join('  ·  '), 22, '#f0dcaa', 'font-weight="bold"');
        return Art.svgWrap('0 0 760 424', o, '', 'pz-svg') + Art.iconStatusBar(Art.statusSvg(st)) + Art.pzBottomIcons(resetBtnHTML(), false);
      }
    });
  })();

  // ======================================================================
  // 6. su_rule：线条交叉计数归纳锁（内部精确求交点并做无歧义几何自检）
  // ======================================================================
  (function () {
    function cross2(ax, ay, bx, by) { return ax * by - ay * bx; }
    function ptSegDist(px, py, s) {
      var vx = s[2] - s[0], vy = s[3] - s[1], wx = px - s[0], wy = py - s[1], l2 = vx * vx + vy * vy;
      var t = (wx * vx + wy * vy) / l2; t = Math.max(0, Math.min(1, t));
      return Math.hypot(s[0] + t * vx - px, s[1] + t * vy - py);
    }
    function intersectionData(spec) {
      var segs = spec.segs || [], n = segs.length, pts = [], owners = [];
      for (var i = 0; i < n; i++) {
        var a = segs[i];
        for (var j = i + 1; j < n; j++) {
          var b = segs[j], ux = a[2] - a[0], uy = a[3] - a[1], vx = b[2] - b[0], vy = b[3] - b[1];
          var den = cross2(ux, uy, vx, vy);
          if (Math.abs(den) < 1e-9) continue; // 平行线（共线重叠已由验证函数拒绝）
          var wx = b[0] - a[0], wy = b[1] - a[1], t = cross2(wx, wy, vx, vy) / den, u = cross2(wx, wy, ux, uy) / den;
          if (t > 0 && t < 1 && u > 0 && u < 1) { pts.push([a[0] + t * ux, a[1] + t * uy]); owners.push([i, j, t, u]); }
        }
      }
      return { pts: pts, owners: owners, n: n, segs: segs };
    }
    // 内部私有计数函数：不同交点位置数（本文件所有 spec 保证交点两两远隔）
    function countCrossings(spec) {
      var d = intersectionData(spec), uniq = [];
      for (var i = 0; i < d.pts.length; i++) {
        var p = d.pts[i], dup = false;
        for (var j = 0; j < uniq.length; j++) if (Math.hypot(p[0] - uniq[j][0], p[1] - uniq[j][1]) < 1e-4) { dup = true; break; }
        if (!dup) uniq.push(p);
      }
      return uniq.length;
    }
    function validateSpec(spec) {
      var d = intersectionData(spec), segs = d.segs, n = d.n, pts = d.pts, ow = d.owners;
      for (var i = 0; i < n; i++) {
        var s = segs[i];
        must(s.length === 4 && s.every(function (v) { return Number.isInteger(v) && v >= -30 && v <= 30; }), 'seg bounds');
        must(Math.hypot(s[2] - s[0], s[3] - s[1]) >= 24, 'seg too short');
      }
      // 拒绝共线重叠或端点擦边相交；确保正交感清晰的 X 形穿过
      for (var a = 0; a < n; a++) for (var b = a + 1; b < n; b++) {
        var sa = segs[a], sb = segs[b], ux = sa[2] - sa[0], uy = sa[3] - sa[1], vx = sb[2] - sb[0], vy = sb[3] - sb[1];
        var den = cross2(ux, uy, vx, vy), w = [sb[0] - sa[0], sb[1] - sa[1]];
        if (Math.abs(den) < 1e-9) { must(Math.abs(cross2(w[0], w[1], ux, uy)) > 1e-6, 'collinear overlap'); }
      }
      for (var p = 0; p < pts.length; p++) {
        must(ow[p][2] > 0.12 && ow[p][2] < 0.88 && ow[p][3] > 0.12 && ow[p][3] < 0.88, 'crossing too near endpoint');
        var sa2 = segs[ow[p][0]], sb2 = segs[ow[p][1]];
        var u2 = [sa2[2] - sa2[0], sa2[3] - sa2[1]], v2 = [sb2[2] - sb2[0], sb2[3] - sb2[1]];
        must(Math.abs(cross2(u2[0], u2[1], v2[0], v2[1])) / (Math.hypot(u2[0], u2[1]) * Math.hypot(v2[0], v2[1])) >= 0.49, 'crossing angle shallow');
        for (var q = p + 1; q < pts.length; q++) must(Math.hypot(pts[p][0] - pts[q][0], pts[p][1] - pts[q][1]) > 13.5, 'crossings too close');
        for (var k = 0; k < n; k++) if (ow[p][0] !== k && ow[p][1] !== k) must(ptSegDist(pts[p][0], pts[p][1], segs[k]) > 6.4, 'third line near crossing');
      }
      for (var i2 = 0; i2 < n; i2++) {
        var eA = [segs[i2][0], segs[i2][1]], eB = [segs[i2][2], segs[i2][3]];
        for (var k2 = 0; k2 < n; k2++) if (k2 !== i2) {
          var s2 = segs[k2];
          must(Math.hypot(eA[0] - s2[0], eA[1] - s2[1]) > 6.5 && Math.hypot(eA[0] - s2[2], eA[1] - s2[3]) > 6.5, 'endpoints close A');
          must(Math.hypot(eB[0] - s2[0], eB[1] - s2[1]) > 6.5 && Math.hypot(eB[0] - s2[2], eB[1] - s2[3]) > 6.5, 'endpoints close B');
          must(ptSegDist(eA[0], eA[1], s2) > 6.4 && ptSegDist(eB[0], eB[1], s2) > 6.4, 'endpoint near other line');
        }
      }
      return countCrossings(spec);
    }
    function mk(segs) {
      var spec = { type: 'lines', segs: segs }, val = validateSpec(spec);
      return { spec: spec, val: val };
    }
    var examples = [
      mk([[-27, -20, 17, -20], [-27, -7, 21, -7], [-21, 7, 27, 7], [-21, 20, 21, 20]]),
      mk([[-10, -25, 13, 23], [27, 10, -26, 12], [7, -25, 26, 1], [-17, -22, -18, 21]]),
      mk([[-16, -7, 17, -6], [-7, -27, 14, 24], [26, 3, -23, 12], [-20, 0, 5, 20], [6, -25, -21, -13]])
    ];
    var targets = [
      mk([[29, -11, 15, 27], [28, 11, -20, 22], [5, -27, 0, 27], [-10, -23, -25, 2], [19, -6, -16, 10]]),
      mk([[-29, 18, 18, 29], [25, -13, -28, 1], [-14, -23, 15, -22], [-1, -14, 5, 13]]),
      mk([[-15, -21, 23, -12], [13, -26, 19, 22], [3, -26, -26, 4], [-25, -7, 4, 26], [25, 3, -15, 21]]),
      mk([[17, 1, -13, 11], [-17, 1, 14, 10], [-16, -25, 27, -12], [5, -27, 27, 2]])
    ];
    must(examples.map(function (e) { return e.val; }).join(',') === '0,2,4', 'example vals ' + examples.map(function (e) { return e.val; }).join(','));
    must(targets.map(function (t) { return t.val; }).join(',') === '3,1,5,2', 'target vals ' + targets.map(function (t) { return t.val; }).join(','));
    U.makeRuleLock('su_rule', {
      title: '线影锁',
      examples: examples,
      targets: targets,
      h1: '看上方每张示例卡：左边的线网图案与右边的金圆点数量是一一对应的。先比较三张示例卡，猜猜圆点数在数图案里的什么。',
      h2: '留意线段彼此穿过形成的交点：数数线段之间产生了多少个内部交点，不相交、没碰在一起的线不算；只有一根横穿的线或平行分开的线也可能一个点都没有（对照 0 点示例）。'
    });
  })();
})(typeof window !== 'undefined' ? window : globalThis);
