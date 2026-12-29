/* 《湖之四相》A 手绘底图为主 + B 精细部件层融合的美术外挂（独立文件，不改 shared 引擎；支持 A/B 细节融合与实时状态/灵视叠层） */
(function (root) {
  'use strict';
  var Art = root.Art, RL = root.RL;
  var BGS = (function () { try { return PHASE_BG; } catch (e) { return root.PHASE_BG || {}; } })();
  var CFG = (function () { try { return PHASE_CFG; } catch (e) { return root.PHASE_CFG || {}; } })();

  var BASE_DEFS = '<defs><radialGradient id="phCyG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#7ce8ff" stop-opacity=".5"/><stop offset="1" stop-color="#7ce8ff" stop-opacity="0"/></radialGradient><radialGradient id="phWarmG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe39a" stop-opacity=".55"/><stop offset="1" stop-color="#ffcf6b" stop-opacity="0"/></radialGradient></defs>';

  function symShape(name, cx, cy, r, col) {
    var c = col || '#f0cf7c';
    if (name === 'moon') return '<path d="M ' + (cx + r * 0.4) + ' ' + (cy - r) + ' A ' + r + ' ' + r + ' 0 1 0 ' + (cx + r * 0.4) + ' ' + (cy + r) + ' A ' + (r * 0.78) + ' ' + (r * 0.78) + ' 0 1 1 ' + (cx + r * 0.4) + ' ' + (cy - r) + ' Z" fill="' + c + '"/>';
    if (name === 'wave') return '<path d="M ' + (cx - r) + ' ' + (cy - r * 0.3) + ' Q ' + (cx - r * 0.5) + ' ' + (cy - r * 0.9) + ' ' + cx + ' ' + (cy - r * 0.3) + ' T ' + (cx + r) + ' ' + (cy - r * 0.3) + ' M ' + (cx - r) + ' ' + (cy + r * 0.4) + ' Q ' + (cx - r * 0.5) + ' ' + (cy - r * 0.2) + ' ' + cx + ' ' + (cy + r * 0.4) + ' T ' + (cx + r) + ' ' + (cy + r * 0.4) + '" fill="none" stroke="' + c + '" stroke-width="' + Math.max(2.5, r * 0.24).toFixed(1) + '" stroke-linecap="round"/>';
    if (name === 'sun') { var rays = ''; for (var i = 0; i < 8; i++) rays += '<line x1="0" y1="' + (-r * 1.1).toFixed(1) + '" x2="0" y2="' + (-r * 1.32).toFixed(1) + '" stroke="' + c + '" stroke-width="' + (r * 0.2).toFixed(1) + '" stroke-linecap="round" transform="rotate(' + (i * 45) + ')"/>'; return '<g transform="translate(' + cx + ',' + cy + ')"><circle r="' + (r * 0.58).toFixed(1) + '" fill="' + c + '"/>' + rays + '</g>'; }
    if (name === 'tri') return '<polygon points="' + cx + ',' + (cy - r) + ' ' + (cx + r) + ',' + (cy + r * 0.85) + ' ' + (cx - r) + ',' + (cy + r * 0.85) + '" fill="none" stroke="' + c + '" stroke-width="' + Math.max(2.5, r * 0.24).toFixed(1) + '" stroke-linejoin="round"/>';
    if (name === 'cross') return '<path d="M ' + (cx - r * 0.28) + ' ' + (cy - r) + ' H ' + (cx + r * 0.28) + ' V ' + (cy - r * 0.28) + ' H ' + (cx + r) + ' V ' + (cy + r * 0.28) + ' H ' + (cx + r * 0.28) + ' V ' + (cy + r) + ' H ' + (cx - r * 0.28) + ' V ' + (cy + r * 0.28) + ' H ' + (cx - r) + ' V ' + (cy - r * 0.28) + ' H ' + (cx - r * 0.28) + ' Z" fill="' + c + '"/>';
    if (name === 'star') { var pts = []; for (var k = 0; k < 10; k++) { var a = (k * 36 - 90) * Math.PI / 180, rr = k % 2 ? r * 0.45 : r; pts.push((cx + Math.cos(a) * rr).toFixed(1) + ',' + (cy + Math.sin(a) * rr).toFixed(1)); } return '<polygon points="' + pts.join(' ') + '" fill="' + c + '"/>'; }
    if (name === 'diamond') return '<polygon points="' + cx + ',' + (cy - r) + ' ' + (cx + r * 0.8) + ',' + cy + ' ' + cx + ',' + (cy + r) + ' ' + (cx - r * 0.8) + ',' + cy + '" fill="none" stroke="' + c + '" stroke-width="' + Math.max(2.5, r * 0.24).toFixed(1) + '" stroke-linejoin="round"/>';
    if (name === 'eye') return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r + '" ry="' + (r * 0.58).toFixed(1) + '" fill="none" stroke="' + c + '" stroke-width="' + Math.max(2.5, r * 0.22).toFixed(1) + '"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.32).toFixed(1) + '" fill="' + c + '"/>';
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.7).toFixed(1) + '" fill="' + c + '"/>';
  }

  var H = {
    sym: symShape,
    plate: function (cx, cy, w, h, txt, fs) {
      var o = '<rect x="' + (cx - w / 2 + 2) + '" y="' + (cy - h / 2 + 3) + '" width="' + w + '" height="' + h + '" rx="4" fill="#000" opacity=".38"/>' +
        '<rect x="' + (cx - w / 2) + '" y="' + (cy - h / 2) + '" width="' + w + '" height="' + h + '" rx="4" fill="url(#brassG)" stroke="#2b1d0b" stroke-width="2.5"/>' +
        '<rect x="' + (cx - w / 2 + 3) + '" y="' + (cy - h / 2 + 3) + '" width="' + (w - 6) + '" height="' + (h - 6) + '" rx="2" fill="none" stroke="rgba(255,244,200,.35)" stroke-width="1.2"/>' +
        '<circle cx="' + (cx - w / 2 + 7) + '" cy="' + (cy - h / 2 + 7) + '" r="2" fill="#4d3512"/><circle cx="' + (cx + w / 2 - 7) + '" cy="' + (cy - h / 2 + 7) + '" r="2" fill="#4d3512"/>' +
        '<circle cx="' + (cx - w / 2 + 7) + '" cy="' + (cy + h / 2 - 7) + '" r="2" fill="#4d3512"/><circle cx="' + (cx + w / 2 - 7) + '" cy="' + (cy + h / 2 - 7) + '" r="2" fill="#4d3512"/>';
      if (txt) o += Art.txt(cx, cy + h * 0.24 + 1, txt, fs, 'rgba(255,244,200,.35)', 'font-weight="bold" letter-spacing="2"') + Art.txt(cx, cy + h * 0.24, txt, fs, '#23170a', 'font-weight="bold" letter-spacing="2"');
      return o;
    },
    hatch: function (cx, cy, w, h) {
      return '<rect x="' + (cx - w / 2 - 2) + '" y="' + (cy - h / 2 - 2) + '" width="' + (w + 4) + '" height="' + (h + 4) + '" rx="5" fill="#0e0a06" stroke="#d8a84e" stroke-width="3"/>' +
        '<rect x="' + (cx - w / 2 + 4) + '" y="' + (cy - h / 2 + 4) + '" width="' + (w - 8) + '" height="' + (h - 8) + '" rx="3" fill="#171009"/>' +
        '<line x1="' + (cx - w / 2 + 6) + '" y1="' + (cy + h / 2 - 6) + '" x2="' + (cx + w / 2 - 6) + '" y2="' + (cy + h / 2 - 6) + '" stroke="#5c4428" stroke-width="3"/>' +
        '<line x1="' + (cx - w / 2 + 4) + '" y1="' + (cy - h / 2 + 4) + '" x2="' + (cx + w / 2 - 4) + '" y2="' + (cy - h / 2 + 4) + '" stroke="#fff0c0" stroke-width="1.5" opacity=".35"/>';
    },
    tray: function (cx, cy, w, h) {
      return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (w * 0.6) + '" ry="' + (h * 0.75) + '" fill="url(#phWarmG)" opacity=".45"/>' +
        '<rect x="' + (cx - w / 2) + '" y="' + (cy - h / 2) + '" width="' + w + '" height="' + h + '" rx="8" fill="#17110b" stroke="#d8a84e" stroke-width="2.5"/>' +
        '<rect x="' + (cx - w / 2 + 4) + '" y="' + (cy - h / 2 + 4) + '" width="' + (w - 8) + '" height="' + (h - 8) + '" rx="5" fill="#2a2016" stroke="#6d5230" stroke-width="1.2"/>';
    },
    itemIcon: function (id, cx, cy, sc) {
      return '<g transform="translate(' + cx + ',' + cy + ') scale(' + (sc || 1) + ') translate(-32,-32)">' + Art.itemInner(id) + '</g>';
    },
    glowW: function (cx, cy, r, op) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="url(#phWarmG)" opacity="' + (op || 0.6) + '"/>'; },
    glowC: function (cx, cy, r) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="url(#phCyG)"/>'; },
    dotsPanel: function (counts, cx, cy, w, h, lens) {
      var o = '';
      if (lens) o += '<rect x="' + (cx - w / 2) + '" y="' + (cy - h / 2) + '" width="' + w + '" height="' + h + '" rx="10" fill="rgba(12,24,20,.82)" stroke="#d6b864" stroke-width="2.5"/>' + H.glowC(cx, cy, w * 0.55);
      else o += H.plate(cx, cy, w, h, '', 12);
      var colGap = w / (counts.length + 1);
      for (var c = 0; c < counts.length; c++) {
        var n = counts[c], perR = Math.ceil(n / 2), gx = cx - w / 2 + colGap * (c + 1);
        for (var i = 0; i < n; i++) {
          var row = Math.floor(i / perR), col = i % perR, nRow = row === 0 ? perR : (n - perR);
          var px = gx + (col - (nRow - 1) / 2) * Math.min(18, colGap / 4), py = cy + (row - (n > 1 ? 0.5 : 0)) * Math.min(26, h * 0.28);
          o += lens
            ? '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="5.2" fill="#ffe07a" stroke="#3b2b10" stroke-width="1.5"/>'
            : '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="5.5" fill="#1f1b14" stroke="rgba(255,240,190,.5)" stroke-width="1.2"/>';
        }
      }
      return o;
    },
    medalRow: function (names, cx, cy, w, h, lens) {
      var o = '';
      if (lens) o += '<rect x="' + (cx - w / 2) + '" y="' + (cy - h / 2) + '" width="' + w + '" height="' + h + '" rx="10" fill="rgba(10,26,34,.86)" stroke="#8fe4ff" stroke-width="2.5"/>' + H.glowC(cx, cy, w * 0.55);
      else o += '<rect x="' + (cx - w / 2) + '" y="' + (cy - h / 2) + '" width="' + w + '" height="' + h + '" rx="9" fill="#1c1711" stroke="#c99a4b" stroke-width="2.5"/>';
      var gap = Math.min(56, (w - 24) / names.length), startX = cx - gap * (names.length - 1) / 2, r = Math.min(15, h * 0.28);
      for (var i = 0; i < names.length; i++) {
        var mx = startX + i * gap;
        o += '<circle cx="' + mx + '" cy="' + cy + '" r="' + (r + 5) + '" fill="#121c1e" stroke="' + (lens ? '#8fe4ff' : '#c99a4b') + '" stroke-width="2"/>';
        o += symShape(names[i], mx, cy, r, lens ? '#bdf4ff' : '#f6d778');
        if (i < names.length - 1) o += Art.txt(mx + gap / 2, cy + 5, '→', Math.round(r), lens ? '#8fe4ff' : '#e8c46c', 'font-weight="bold"');
      }
      return o;
    }
  };
  Art.PHASE_H = H;

  function hsRect(view, id) {
    return (CFG.hsRects[view] && CFG.hsRects[view][id]) || [100, 100, 100, 100];
  }

  function customOverlay(view, id, r, s, helpers) {
    /* 夏相自定义部件叠层函数体（在通用叠层之上追加） */
var cx = r[0] + r[2] / 2, top = r[1];
if (id === 'hs_mask_banner') return H.medalRow(['moon', 'eye', 'sun'], cx, top + r[3] / 2, Math.min(198, r[2] - 12), 64, false);
if (id === 'hs_ticket_holes') return H.dotsPanel([4, 8, 1], cx, top + r[3] / 2, Math.min(194, r[2] - 14), 122, false);
if (id === 'hs_blue_clue') {
  return s.lensOn ? H.medalRow(['wave', 'moon', 'star'], cx, top + r[3] / 2, Math.min(198, r[2] - 12), 64, true) : '';
}
if (id === 'hs_m_coffer') {
  return H.medalRow(['diamond', 'tri', 'wave'], cx, top + 38, 158, 48, false);
}
if (id === 'hs_m_altar') {
  var a = '';
  if (s.flags.blackBoxOnAltar) a += H.itemIcon('black_box', cx - (s.flags.sealPlaced ? 28 : 0), top + 66, 0.95);
  if (s.flags.sealPlaced) a += H.glowW(cx + (s.flags.blackBoxOnAltar ? 28 : 0), top + 66, 34, 0.5) + H.itemIcon('true_seal', cx + (s.flags.blackBoxOnAltar ? 28 : 0), top + 66, 0.95);
  return a;
}
if (id === 'hs_p_projector') {
  if (s.flags.afterFilmShown) return H.glowW(cx + 16, top + 36, 58, 0.6) + '<polygon points="' + (cx + 12) + ',' + (top + 26) + ' ' + (cx + 32) + ',' + (top + 44) + ' ' + (cx + 12) + ',' + (top + 62) + '" fill="#ffd966" opacity=".85"/>';
  if (s.flags.projOn) return H.glowW(cx + 20, top + 40, 50, 0.45);
  return '';
}
if (id === 'hs_u_face_door' && s.flags.inkDoorOpen) return H.glowW(cx, top + 98, 40, 0.45) + H.sym('eye', cx, top + 98, 22, '#e8dab6');
if (id === 'hs_m_negative' && s.lensOn && !s.flags.negRevealed) return H.glowC(cx, top + 82, 62) + '<polygon points="' + cx + ',' + (top + 58) + ' ' + (cx + 16) + ',' + (top + 86) + ' ' + cx + ',' + (top + 114) + ' ' + (cx - 16) + ',' + (top + 86) + '" fill="none" stroke="#9beeff" stroke-width="3"/>';
return '';

  }

  function buildScene(view, s) {
    var o = BASE_DEFS + '<image href="' + (BGS[view] || '') + '" x="0" y="0" width="1280" height="720" preserveAspectRatio="none"/>';
    var ids = RL.VIEW_HS[view] || [];
    var handles = CFG.stands || {}, lootK = CFG.lootKeys || {}, locksH = CFG.lockByHs || {}, doors = CFG.doors || {}, codes = CFG.codePlates || {};
    ids.forEach(function (id) {
      var r = hsRect(view, id), cx = r[0] + r[2] / 2;
      var inner = '';
      // 1) Plib 机台：解开后画 B 风格敞开黑铁暗舱，▼ 徽章落点锁死在暗舱正中
      if (handles[id]) {
        var lc = lootCenter(id, r, 0.66);
        Art.LOOT_SPOTS[id] = [lc[0], lc[1], 0.8, 32];
        if (s.flags['pzDone_' + handles[id]]) inner = H.hatch(lc[0], lc[1], lc[2], lc[3]);
      } else if (lootK[id]) {
        // 2) 露出物容器：有露出未收 ▼ 时在落点垫一个深色丝绒铜边托盘，徽章由引擎叠在最上面
        var lc2 = lootCenter(id, r, 0.62);
        Art.LOOT_SPOTS[id] = [lc2[0], lc2[1], 0.8, 32];
        var pending = s.loot && s.loot[id] && s.loot[id].length;
        if (pending) inner = H.tray(lc2[0], lc2[1], lc2[2], Math.min(52, lc2[3] * 0.8));
        else if (locksH[id] && s.flags[locksH[id]]) inner = H.hatch(lc2[0], lc2[1], lc2[2] * 0.85, Math.min(46, lc2[3] * 0.7));
      }
      // 3) 门目的地铜牌（叠在槽位顶部，盖住 AI 任何可能的伪字）
      if (doors[id]) inner = H.plate(cx, r[1] + 25, 108, 25, doors[id], 16);
      // 4) 密符大铜牌
      if (codes[id]) {
        var ch = Math.min(112, r[3] - 16);
        inner = H.plate(cx, r[1] + r[3] / 2, Math.min(200, r[2] - 12), ch, codes[id], Math.min(48, ch * 0.44));
      }
      // 5) 自定义逐墙/逐热点精细部件叠层（追加在通用暗舱/托盘/门牌之上，返回空串则不加）
      var cus = customOverlay(view, id, r, s, H);
      if (cus) inner += cus;
      o += Art.hs(id, inner, r);
    });
    // 非热点装饰叠层（如春相 inner_w E 槽的 417 铜牌、密码旁补充说明图形等）
    (CFG.decoPlates || []).forEach(function (d) {
      if (d.view === view) o += H.plate(d.x, d.y, d.w, d.h, d.text, d.fs);
    });
    return o;
  }

  function lootCenter(id, r, frac) {
    var w = Math.min(150, r[2] - 24), h = Math.min(82, r[3] * 0.3);
    var cy = r[1] + r[3] * (frac || 0.62);
    var minY = r[1] + h / 2 + 38, maxY = r[1] + r[3] - h / 2 - 10;
    if (minY <= maxY) cy = Math.max(minY, Math.min(maxY, cy)); else cy = r[1] + r[3] / 2;
    return [r[0] + r[2] / 2, cy, w, h];
  }

  // 覆盖全部 8 个视角场景（只换绘制，不改 HANDLERS、VIEWS 或 HS rect）
  Object.keys(RL.VIEWS).forEach(function (v) {
    Art.SCENES[v] = function (s) { return buildScene(v, s); };
  });
  // 重算所有 LOOT_SPOTS 一次（确保加载后未渲染前就有值）
  Object.keys(RL.VIEWS).forEach(function (v) {
    var s0 = RL.newState(); s0.view = v; s0.scene = RL.VIEWS[v].room;
    Art.scene(v, s0);
  });

  // 特写镜头：叠一层哑光画布颗粒与暖光釉（pointer-events=none，不改变抽屉与挂锁可点性）
  if (typeof Art.closeUpScene === 'function') {
    var origCU = Art.closeUpScene;
    Art.closeUpScene = function (s, cuId) {
      var svg = origCU(s, cuId);
      var defsAdd = '<filter id="phCuGrain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="7"/><feColorMatrix type="matrix" values="0 0 0 0 0.25 0 0 0 0 0.2 0 0 0 0 0.12 0 0 0 0.22 0"/></filter><radialGradient id="phCuLight" cx=".45" cy=".24" r=".85"><stop offset="0" stop-color="#ffe8b5" stop-opacity=".14"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>';
      svg = svg.replace('<defs>', '<defs>' + defsAdd);
      var ov = '<rect width="1280" height="720" fill="url(#phCuLight)" pointer-events="none"/><rect width="1280" height="720" filter="url(#phCuGrain)" opacity=".55" pointer-events="none"/><rect width="1280" height="720" fill="url(#vig)" opacity=".25" pointer-events="none"/>';
      return svg.replace(/<\/svg>$/, ov + '</svg>');
    };
  }

  // ---------------- 顶栏原生静音图标钮 + 机台弹窗材质釉层 CSS（纯 CSS 伪元素零尺寸零跳动） ----------------
  function muteIcon(muted) {
    var w = muted
      ? '<line x1="43" y1="24" x2="57" y2="40" stroke="#eb9b82" stroke-width="4.5" stroke-linecap="round"/><line x1="57" y1="24" x2="43" y2="40" stroke="#eb9b82" stroke-width="4.5" stroke-linecap="round"/>'
      : '<path d="M 42 23 Q 48 32 42 41 M 49 17 Q 58 32 49 47" fill="none" stroke="#8ef0a0" stroke-width="3.4" stroke-linecap="round"/>';
    return '<svg viewBox="0 0 64 64" width="22" height="22" style="display:block"><polygon points="10,24 22,24 35,13 35,51 22,40 10,40" fill="#f0cf7c" stroke="#2b1d0b" stroke-width="3" stroke-linejoin="round"/>' + w + '</svg>';
  }

  function setupUI() {
    if (typeof document === 'undefined' || document.getElementById('btn-av-mute')) return;
    if (root.AVA) {
      try { var saved = localStorage.getItem('phase_av_muted'); if (saved === '1') root.AVA.setMuted(true); } catch (e) {}
    }
    var host = document.getElementById('top-btns');
    if (host) {
      var btn = document.createElement('button');
      btn.id = 'btn-av-mute'; btn.type = 'button'; btn.className = 'btn btn-small av-mute-btn';
      btn.setAttribute('aria-label', 'toggle sound');
      btn.title = '声音开关';
      host.insertBefore(btn, document.getElementById('btn-journal'));
      function sync() { var m = root.AVA ? root.AVA.getMuted() : false; btn.innerHTML = muteIcon(m); btn.classList.toggle('av-muted', m); }
      sync();
      btn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        if (root.AVA) root.AVA.setMuted(!root.AVA.getMuted());
        try { localStorage.setItem('phase_av_muted', root.AVA && root.AVA.getMuted() ? '1' : '0'); } catch (e) {}
        sync();
      });
      if (root.AVA) root.AVA.setOnMuteChange(sync);
    }
    var st = document.createElement('style');
    st.id = 'phase-av-css';
    st.textContent = [
      '.av-mute-btn { width: 36px; min-width: 36px; padding: 3px 4px !important; display: inline-flex; align-items: center; justify-content: center; }',
      '#top-btns { flex-wrap: nowrap; }',
      '.modal-card [data-pz] { position: relative; }',
      '.modal-card [data-pz]::after { content: ""; position: absolute; left: 0; right: 0; top: 0; bottom: 0; pointer-events: none; border-radius: 12px; background-image: url("data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22180%22 height=%22180%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 seed=%223%22/><feColorMatrix values=%220 0 0 0 0.28 0 0 0 0 0.22 0 0 0 0 0.12 0 0 0 0.35 0%22/></filter><rect width=%22180%22 height=%22180%22 filter=%22url(%23n)%22/></svg>"), radial-gradient(ellipse at 50% 35%, rgba(255,232,170,.05), rgba(20,12,4,.18)); mix-blend-mode: multiply; opacity: .5; }',
      '#stage .hs > rect[pointer-events="all"] { transition: fill .16s ease, stroke .16s ease; }',
      '#stage .hs:hover > rect[pointer-events="all"] { fill: rgba(255, 217, 102, .08); stroke: rgba(255, 217, 102, .38); stroke-width: 2; }'
    ].join('\n');
    document.head.appendChild(st);
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setupUI);
    else setupUI();
  }
})(typeof window !== 'undefined' ? window : globalThis);
