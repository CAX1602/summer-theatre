/* 夏相《影戏院》交互逻辑 B：剪接室 cut / 皮影工坊 puppet / 镜窖祭台 mirror */
(function (root) {
  'use strict';
  var RL = root.RL;
  RL.HANDLERS = RL.HANDLERS || {};
  var H = RL.HANDLERS;
  function say(t) { return RL.evSay(t); }

  // ---------------- cut 剪接室 ----------------
  H.cut_n = function (s, id, item) {
    if (id === 'hs_c_bath') {
      if (item === 'reel_full') {
        if (s.flags.filmDeveloped) return say('药液已经浑了，漂不出第二张片子。');
        s.flags.filmDeveloped = true;
        RL.take(s, 'reel_full');
        RL.give(s, 'reel_dev');
        return RL.evLines([RL.pickupLine('reel_dev')]);
      }
      if (item) return say('药液泡不了这个。');
      return say(s.flags.filmDeveloped ? '显影槽里的暗红药液已经浑了。' : '一槽暗红显影液，正等着泡完整的母片。');
    }
    if (id === 'hs_c_weight') {
      if (item) return say('砝码盘只认那些铜砝码。');
      if (!s.flags.pzDone_su_weight) return RL.evModal('su_weight');
      return say('双盘天平已经持平了。');
    }
    if (id === 'hs_c_shelf') return say('显影粉、醋酸、定影盐，瓶签都泛了黄。');
    return null;
  };

  H.cut_e = function (s, id, item) {
    if (id === 'hs_c_table') return say(s.lensOn ? '胶片碎条在蓝镜下拼出半张脸。' : '剪辑台上全是剪断的胶片，每一格都是白瓷面具。');
    if (id === 'hs_c_bins') return say('片屑桶满了，废片卷成一团。');
    if (id === 'hs_c_to_puppet') {
      if (item) return say('先空手过门。');
      return RL.evGoto('puppet', 'puppet_n', ['拐进皮影工坊。']);
    }
    return null;
  };

  H.cut_s = function (s, id, item) {
    if (id === 'hs_c_to_foyer') {
      if (item) return say('先空手推门。');
      return RL.evGoto('foyer', 'foyer_n', ['从内侧推门回门厅。']);
    }
    if (id === 'hs_c_splicer') return say('接片刀落下时，会发出很轻的一声咔。');
    if (id === 'hs_c_barrel') return say('铁桶底沉着厚厚一层废胶片。');
    return null;
  };

  H.cut_w = function (s, id, item) {
    if (id === 'hs_c_frames') return say('放大的胶片帧上，人影一帧比一帧站得直。');
    if (id === 'hs_c_cabinet') return say('抽屉里全是断掉的胶片接头。');
    if (id === 'hs_c_bottles') return say('三排药水，颜色像血、浓茶和铁锈。');
    return null;
  };

  // ---------------- puppet 皮影工坊 ----------------
  H.puppet_n = function (s, id, item) {
    if (id === 'hs_u_blank') {
      if (item) return say('案板上只放得下牛皮坯子。');
      if (!s.flags.blankTaken && !s.flags.puppetCarved) {
        s.flags.blankTaken = true;
        RL.give(s, 'puppet_blank');
        return RL.evLines([RL.pickupLine('puppet_blank')]);
      }
      return say('案板上只剩牛皮碎屑。');
    }
    if (id === 'hs_u_counter') {
      if (item) return say('齿轮柜只认杠杆位置。');
      if (!s.flags.pzDone_su_counter) return RL.evModal('su_counter');
      return say('四轮齿轮已经咬合到底，连杆带动西墙小门开了。');
    }
    if (id === 'hs_u_wall_puppets') return say('满墙皮影都少了一截影子，关节钉却擦得发亮。');
    return null;
  };

  H.puppet_e = function (s, id, item) {
    if (id === 'hs_u_ink_face') {
      if (item) return say('脸谱架挂得很稳。');
      if (!s.flags.inkFaceTaken) {
        s.flags.inkFaceTaken = true;
        RL.give(s, 'face_ink');
        return RL.evLines([RL.pickupLine('face_ink')]);
      }
      return say('架上只剩红脸的挂钩了。');
    }
    if (id === 'hs_u_face_door') {
      if (item === 'face_ink') {
        if (s.flags.inkDoorOpen) return say('墨面已经嵌进门龛了。');
        s.flags.inkDoorOpen = true;
        return say('墨脸谱严丝合缝贴进门龛，暗门向内弹开。');
      }
      if (item) return say('门龛凹槽是一张墨脸谱的形状。');
      if (s.flags.inkDoorOpen && !s.flags.pg4) {
        s.flags.pg4 = true;
        var ev = say('从敞开的门龛里取出藏着的残页。');
        RL.pushPageNote(s, ev, 4);
        return ev;
      }
      return say(s.flags.inkDoorOpen ? '门龛里已经空了。' : '门龛中央凹着一张墨脸的位置。');
    }
    if (id === 'hs_u_tools') return say('一排刻刀斜插在木槽里，刃口薄得像纸。');
    return null;
  };

  H.puppet_s = function (s, id, item) {
    if (id === 'hs_u_to_cut') {
      if (item) return say('先空手回剪接室。');
      return RL.evGoto('cut', 'cut_e', ['回剪接室去。']);
    }
    if (id === 'hs_u_dye_bench') return say('朱砂与浓墨分缸泡着，牛皮薄得透光。');
    if (id === 'hs_u_fan') return say('戏箱底压着一摞戏单，戏名全叫《无脸》。');
    return null;
  };

  H.puppet_w = function (s, id, item) {
    if (id === 'hs_u_leather') return say('成卷的牛皮，切口带着细密的齿孔。');
    if (id === 'hs_u_mask_cab') {
      if (item) return say('抽屉拨盘只认符号顺序。');
      if (!s.flags.sl_mask_open) return RL.evModal('slock', 'sl_mask');
      return say('脸谱抽屉敞着，散着朱砂味。');
    }
    if (id === 'hs_u_to_mirror') {
      if (item) return say('小门被齿轮连杆卡着。');
      if (s.flags.gearsEngaged || s.flags.pzDone_su_counter) return RL.evGoto('mirror', 'mirror_n', ['钻过齿柜小门进镜窖。']);
      return say('小门被齿轮连杆卡死了，齿轮柜没解开。');
    }
    return null;
  };

  // ---------------- mirror 镜窖与终场祭台 ----------------
  H.mirror_n = function (s, id, item) {
    if (id === 'hs_m_altar') {
      if (item === 'black_box') {
        if (s.flags.blackBoxOnAltar) return say('黑胶片匣已经供在祭台上了。');
        RL.take(s, 'black_box');
        s.flags.blackBoxOnAltar = true;
        return say('黑胶片匣落上黑丝绒祭台，四壁铜镜同时一亮。');
      }
      if (item === 'true_seal') {
        if (s.flags.sealPlaced) return say('真底秘印已经嵌在祭台中央。');
        RL.take(s, 'true_seal');
        s.flags.sealPlaced = true;
        return say('真底秘印嵌进祭台凹槽，蓝金两色光顺着丝绒纹路散开。');
      }
      if (item) return say('祭台供不下这个。');
      if (s.flags.sealPlaced) return say('黑匣与秘印都在祭台上，只等石门开启。');
      if (s.flags.blackBoxOnAltar) return say('黑胶片匣静静供在祭台中央。');
      return say('黑丝绒祭台空着，台面正中留着一方匣形凹痕。');
    }
    if (id === 'hs_m_rule') {
      if (item) return say('窗花锁台只认线条交点。');
      if (!s.flags.pzDone_su_rule) return RL.evModal('su_rule');
      return say('窗花线影已经闭合，台座暗格升起过黑匣。');
    }
    if (id === 'hs_m_negative') {
      if (item) return say('铁架缝窄，伸不进这个。');
      if (s.flags.negRevealed) return say(s.flags.sealPlaced ? '底片夹层已经空了。' : '底片夹层敞着蓝光。');
      if (!s.lensOn) return say('铁架上夹着一盘黑底片，肉眼只看见一团漆黑。');
      s.flags.negRevealed = true;
      RL.revealLoot(s, 'hs_m_negative', ['true_seal']);
      return say('蓝滤光穿透底片，一层隐藏的银蓝秘印浮在夹层里！');
    }
    if (id === 'hs_m_gate') {
      if (item) return say('四相凹槽不收这个，去看祭台。');
      return RL.evModal('confirmEnd', 'normal');
    }
    return null;
  };

  H.mirror_e = function (s, id, item) {
    if (id === 'hs_m_to_puppet') {
      if (item) return say('先空手过拱。');
      return RL.evGoto('puppet', 'puppet_w', ['回到皮影工坊。']);
    }
    if (id === 'hs_m_mirror_e') return say(s.lensOn ? '铜镜里映出一行蓝字：秘印在底片背面。' : '铜镜里的人影比你慢了一拍才眨眼。');
    if (id === 'hs_m_coffer') {
      if (item) return say('镜柜上三枚星符轮盘还没拨对。');
      if (!s.flags.sl_mirror_open) return RL.evModal('slock', 'sl_mirror');
      return say('镜柜敞着，暗格里已经没有东西了。');
    }
    return null;
  };

  H.mirror_s = function (s, id, item) {
    if (id === 'hs_m_to_proj') {
      if (item) return say('先空手钻暗道。');
      return RL.evGoto('proj', 'proj_w', ['钻出暗道回放映机房。']);
    }
    if (id === 'hs_m_mirror_s') return say('每面歪斜铜镜里，都点着一盏不一样的灯。');
    if (id === 'hs_m_basin') return say('石盆里盛着黑水，水面沉着一方黑方块倒影。');
    return null;
  };

  H.mirror_w = function (s, id, item) {
    if (id === 'hs_m_mirror_b' || id === 'hs_m_mirror_w') {
      return say(s.lensOn ? '镜背浮出蓝纹：影比人先到家。' : '镜面后的黑暗像幕布一样厚。');
    }
    if (id === 'hs_m_to_aud') {
      if (item) return say('石梯铁栅卡得死紧。');
      if (s.flags.stairUnlocked) return RL.evGoto('aud', 'aud_n', ['沿暗梯爬回舞台侧。']);
      return say('石梯上方的铁栅锁着，得用观众厅那把铜钥。');
    }
    return null;
  };
})(typeof window !== 'undefined' ? window : globalThis);
