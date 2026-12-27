/* 夏相《影戏院》特写版交互 B：镜窖后场 proj 四面（n/e/s/w） */
(function (root) {
  'use strict';
  var RL = root.RL = root.RL || {};
  RL.HANDLERS = RL.HANDLERS || {};
  var H = RL.HANDLERS;
  function say(t) { return RL.evSay(t); }

  // ---------------- proj_n 镜窖后场 · 北 ----------------
  H.proj_n = function (s, id, item) {
    if (id === 'cab_mirror_cab') return RL.zoomCabFallback(s, id, item);
    if (id === 'hs_m_negative') {
      if (item) return say('铁架缝窄，先空手。');
      if (!s.lensOn) return say('黑底片一团漆黑，肉眼看不见夹层。');
      if (!s.flags.negRevealed) {
        s.flags.negRevealed = true;
        RL.revealLoot(s, 'hs_m_negative', ['true_seal']);
        return say('蓝滤光穿透底片，夹层里浮出一枚银蓝秘印！点 ▼ 取。');
      }
      return say('底片夹层敞着蓝光。');
    }
    if (id === 'hs_m_altar') {
      if (item === 'black_box') {
        if (s.flags.blackBoxOnAltar) return say('黑胶片匣已经供在台上了。');
        RL.take(s, 'black_box');
        s.flags.blackBoxOnAltar = true;
        return say('黑胶片匣落上黑丝绒祭台，四壁铜镜同时一亮。');
      }
      if (item === 'true_seal') {
        if (s.flags.sealPlaced) return say('真底秘印已经嵌在祭台上。');
        RL.take(s, 'true_seal');
        s.flags.sealPlaced = true;
        return say('真底秘印嵌进祭台凹槽，蓝金两色光顺着丝绒散开。');
      }
      if (item) return say('祭台供不下这个。');
      return RL.evModal('confirmEnd', 'normal');
    }
    if (id === 'hs_m_rule') {
      if (item) return say('窗花锁台只认线条交点。');
      if (!s.flags.pzDone_su_rule) return RL.evModal('su_rule');
      return say('窗花线影已经闭合，台座暗舱敞着。');
    }
    if (id === 'hs_code_682') {
      return say('铜牌刻着夏相密符，抄下来到终章有用。');
    }
    if (id === 'hs_m_coffer') {
      if (!s.flags.sl_mirror_open) return RL.evModal('slock', 'sl_mirror');
      return say('星符铜柜敞着，残页已收进笔记。');
    }
    return null;
  };

  // ---------------- proj_e 镜窖后场 · 东 ----------------
  H.proj_e = function (s, id, item) {
    if (id === 'hs_p_projector') {
      if (item === 'reel_dev') {
        if (s.flags.filmLoaded) return say('母片已经在片门里了。');
        RL.take(s, 'reel_dev');
        s.flags.filmLoaded = true;
        return say('显影母片咔哒咬进片门。');
      }
      if (item === 'burn_frame') {
        if (s.flags.afterFilmShown) return say('残帧已经穿过光束了。');
        RL.take(s, 'burn_frame');
        s.flags.afterFilmShown = true;
        return say('残帧穿过光束——白幕上放出了被剪掉的那一相！');
      }
      if (item) return say('放映机吞不下这个。');
      if (!s.flags.filmLoaded) return say('片门空着，缺一盘显影好的母片。');
      if (!s.flags.beamAligned) return say('母片装好了，可六方铜镜光路还没校准。');
      if (!s.flags.projOn) {
        s.flags.projOn = true;
        s.flags.stageCurtainOpen = true;
        return say('马达轰鸣！光束穿过铜镜阵把舞台图腾投亮了！');
      }
      return say('放映机转得正稳。');
    }
    if (id === 'cab_film_tin' || id === 'cab_stair_box') return RL.zoomCabFallback(s, id, item);
    if (id === 'hs_c_bath') {
      if (item === 'reel_full') {
        if (s.flags.filmDeveloped) return say('药液已经浑了，泡不出第二张片子。');
        RL.take(s, 'reel_full');
        RL.give(s, 'reel_dev');
        s.flags.filmDeveloped = true;
        return RL.evLines([RL.pickupLine('reel_dev')]);
      }
      if (item === 'ash_reel') {
        if (s.flags.ashSoaked) return say('余烬胶片已经在药液里洗过了。');
        RL.take(s, 'ash_reel');
        s.flags.ashSoaked = true;
        RL.revealLoot(s, 'hs_c_bath', ['burn_frame']);
        return say('余烬胶片在药液里浮出一帧透光残片——点 ▼ 收走。');
      }
      if (item) return say('药液泡不了这个。');
      if (s.flags.ashSoaked) return say('暗红药液上漂着一层银蓝薄膜。');
      return say(s.flags.filmDeveloped ? '显影槽里的暗红药液已经浑了。' : '一槽暗红显影液，正等着泡胶片。');
    }
    if (id === 'hs_p_hexbeam') {
      if (item) return say('校准台只认镜面角度。');
      if (!s.flags.pzDone_su_hexbeam) return RL.evModal('su_hexbeam');
      return say('光路已校准，两色光束在棱镜里交错。');
    }
    if (id === 'hs_p_lamp') {
      return say(s.flags.beamAligned ? '安全红灯在光路通后变成了暖金色。' : '安全红灯一闪一闪，像熬夜的眼睛。');
    }
    return null;
  };

  // ---------------- proj_s 镜窖后场 · 南 ----------------
  H.proj_s = function (s, id, item) {
    if (id === 'hs_c_table') {
      return say(s.lensOn ? '蓝镜下胶片碎条拼出半张白瓷脸的图形。' : '剪辑台上全是剪断的胶片碎条。');
    }
    if (id === 'hs_c_frames') {
      return say('放大胶片帧里，白瓷面具一格比一格站得直。');
    }
    if (id === 'hs_c_splicer') {
      return say('接片刀落下时，会发出很轻的一声咔。');
    }
    if (id === 'hs_c_weight') {
      if (item) return say('砝码盘只认那些铜砝码。');
      if (!s.flags.pzDone_su_weight) return RL.evModal('su_weight');
      return say('双盘天平已经持平了。');
    }
    if (id === 'hs_program_board') {
      return item ? say('场记板钉在墙上。') : RL.evModal('doc', 'program');
    }
    if (id === 'hs_c_barrel') {
      return say('铁桶底沉着厚厚一层废胶片。');
    }
    return null;
  };

  // ---------------- proj_w 镜窖后场 · 西 ----------------
  H.proj_w = function (s, id, item) {
    if (id === 'door_to_foyer') {
      if (item) return say('先空手推门回前厅。');
      return RL.evGoto('foyer', 'foyer_e', ['前厅红幕在望。']);
    }
    if (id === 'hs_p_gauge') {
      return say(s.flags.beamAligned ? '压力表指针稳稳停在绿区。' : '压力表指针抖得厉害，光路没稳。');
    }
    if (id === 'hs_film_archive') {
      return say('铁片盒都没贴标签。');
    }
    if (id === 'hs_p_bench') {
      return say('维修桌上全是擦镜布的碎屑。');
    }
    if (id === 'hs_lens_mural') {
      return say(s.flags.beamAligned ? '六方铜镜纹亮着均匀的冷光。' : '六方铜镜纹暗着，要等光路校准。');
    }
    if (id === 'hs_p_valve') {
      return say('冷却水阀咬死了，铁管冰凉。');
    }
    return null;
  };
})(typeof window !== 'undefined' ? window : globalThis);
