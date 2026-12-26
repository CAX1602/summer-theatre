/* 夏相《影戏院》交互逻辑 A：剧院门厅 foyer / 观众大厅 aud / 放映机房 proj */
(function (root) {
  'use strict';
  var RL = root.RL;
  RL.HANDLERS = RL.HANDLERS || {};
  var H = RL.HANDLERS;
  function say(t) { return RL.evSay(t); }
  function mimeSay(t) { return RL.evLines([{ who: 'mime', text: t }]); }

  // ---------------- foyer 剧院门厅 ----------------
  H.foyer_n = function (s, id, item) {
    if (id === 'hs_f_to_aud') {
      if (item) return say('手里东西挡着门，空手推门吧。');
      return RL.evGoto('aud', 'aud_s', ['掀帘进了观众厅。']);
    }
    if (id === 'hs_f_playbill') {
      return item ? say('戏单框钉在墙上。') : RL.evModal('doc', 'playbill');
    }
    if (id === 'hs_f_rings') {
      if (item) return say('日晷环只认方位符号。');
      if (!s.flags.pzDone_su_rings) return RL.evModal('su_rings');
      return say('四环已经归位，天窗铜格敞着。');
    }
    if (id === 'hs_f_tube') {
      if (item) return say('海报筒里塞不下这个。');
      if (!s.flags.pg1) {
        s.flags.pg1 = true;
        var ev = say('海报筒底卷着一页薄纸。');
        RL.pushPageNote(s, ev, 1);
        return ev;
      }
      return say('海报筒已经空了。');
    }
    if (id === 'hs_f_to_cut') {
      if (item) return say('剪接室门上是三位数字盘。');
      if (s.flags.dl_cut_open) return RL.evGoto('cut', 'cut_n', ['推门进了剪接室。']);
      return RL.evModal('dlock', 'dl_cut');
    }
    return null;
  };

  H.foyer_e = function (s, id, item) {
    if (id === 'hs_f_cabinet') return item ? say('柜门锈死了。') : say('木柜锁死了，墙上挂着打孔票根。');
    if (id === 'hs_f_box') {
      if (s.flags.dl_ticket_open) return say('收银铁盒敞着，已经空了。');
      return item ? say('铁盒只认三位数字。') : RL.evModal('dlock', 'dl_ticket');
    }
    if (id === 'hs_f_mirror_e') {
      if (item) return say('镜框镶得很死。');
      return say(s.lensOn ? '蓝镜里浮出一行字：红脸献伶，墨脸贴门。' : '镜里的人慢半拍才跟着你转头。');
    }
    return null;
  };

  H.foyer_s = function (s, id, item) {
    if (id === 'hs_f_drape') return say(s.lensOn ? '蓝荧光在幕侧墙上写出三个数。' : '红绒垂幕厚实沉重，后面是实墙。');
    if (id === 'hs_f_table') return say(s.lensOn ? '桌面蓝荧光指着墙：三、一、五。' : '桌上摊着潮软的戏单，字迹全晕开了。');
    if (id === 'hs_f_coat') return say(s.lensOn ? '白衣袖口浮出蓝色细线。' : '白衣戏袍空荡荡的，下摆沾着干泥。');
    return null;
  };

  H.foyer_w = function (s, id, item) {
    if (id === 'hs_f_niche') return say('旧侧门钉死了木板，进不去。');
    if (id === 'hs_f_notice') return item ? say('班规木牌钉得很牢。') : RL.evModal('doc', 'notice');
    if (id === 'hs_f_crates') return say('几只空木箱，一股桐油味。');
    return null;
  };

  // ---------------- aud 观众大厅 ----------------
  H.aud_n = function (s, id, item) {
    if (id === 'hs_a_stage_stair') {
      if (item === 'key_stair') {
        if (s.flags.stairUnlocked) return say('暗梯铁栅已经升起来了。');
        s.flags.stairUnlocked = true;
        return say('铜钥转到底，舞台侧暗梯的铁栅缓缓升起。');
      }
      if (item) return say('铁栅挂锁要一把铜钥匙。');
      if (s.flags.stairUnlocked) return RL.evGoto('mirror', 'mirror_n', ['顺暗梯下到镜窖。']);
      return say('暗梯铁栅锁着，需要一把铜钥匙。');
    }
    if (id === 'hs_a_pit') {
      if (item === 'long_hook') {
        if (s.flags.pitHooked) return say('乐池里能勾的已经勾上来了。');
        s.flags.pitHooked = true;
        RL.revealLoot(s, 'hs_a_pit', ['reel_a']);
        return say('长钩勾住沉底的油布包，慢慢从黑水里吊了上来。');
      }
      if (item) return say('这样够不着乐池底。');
      return say(s.flags.pitHooked ? '乐池黑水还在晃，铁栏旁露着吊上来的东西。' : '乐池深得看不见底，黑水里像沉着什么。');
    }
    if (id === 'hs_a_shadow') {
      if (item) return say('灯箱玻璃发烫，别乱碰。');
      if (!s.flags.pzDone_su_shadow) return RL.evModal('su_shadow');
      return say('皮影叠成一尊，灯箱亮得很稳。');
    }
    return null;
  };

  H.aud_e = function (s, id, item) {
    if (id === 'hs_a_bench_e') return say(s.lensOn ? '椅背上浮出一排蓝手印。' : '红绒椅空着，坐垫像刚被人压过。');
    if (id === 'hs_a_usher_e') return say('引座员的铜手电早没电了，玻璃罩发黄。');
    if (id === 'hs_a_to_proj') {
      if (item) return say('侧门窄，先收起东西。');
      return RL.evGoto('proj', 'proj_n', ['沿侧梯上放映机房。']);
    }
    return null;
  };

  H.aud_s = function (s, id, item) {
    if (id === 'hs_a_to_foyer') {
      if (item) return say('先空手出门。');
      return RL.evGoto('foyer', 'foyer_n', ['回门厅去。']);
    }
    if (id === 'hs_a_seat') {
      if (item) return say('椅缝里卡着纸角。');
      if (!s.flags.pg2) {
        s.flags.pg2 = true;
        var ev = say('从椅垫缝里抽出一张折起的残页。');
        RL.pushPageNote(s, ev, 2);
        return ev;
      }
      return say('这排座椅已经翻遍了。');
    }
    if (id === 'hs_a_mime') {
      if (item === 'puppet_red') {
        if (s.flags.mimePleased) return mimeSay('影子先坐下。');
        s.flags.mimePleased = true;
        RL.take(s, 'puppet_red');
        RL.revealLoot(s, 'hs_a_mime', ['hook_head']);
        return say('哑伶双手接过红面偶，从白瓷盘下推出一枚铁钩。');
      }
      if (item) return say('哑伶垂着眼，像没看见这件东西。');
      return mimeSay(s.flags.mimePleased ? '影子先坐下。' : '别看台下。');
    }
    if (id === 'hs_a_poster_back') return say('海报上的戏名叫《无脸》，没有画演员。');
    return null;
  };

  H.aud_w = function (s, id, item) {
    if (id === 'hs_a_program') return item ? say('场记板钉在墙上。') : RL.evModal('doc', 'program');
    if (id === 'hs_a_bench_w') return say(s.lensOn ? '椅背在蓝镜下连成一片暗纹。' : '一排排红椅朝着舞台，没人来坐。');
    if (id === 'hs_a_gramophone') return say('留声机喇叭里只有胶片空转的沙沙声。');
    return null;
  };

  // ---------------- proj 放映机房 ----------------
  H.proj_n = function (s, id, item) {
    if (id === 'hs_p_cans') {
      if (item) return say('铁片盒盖不上这个。');
      if (!s.flags.pg3) {
        s.flags.pg3 = true;
        var ev = say('摞着的片盒底下压着一页薄纸。');
        RL.pushPageNote(s, ev, 3);
        return ev;
      }
      return say('片盒堆里再没有纸页。');
    }
    if (id === 'hs_p_hexbeam') {
      if (item) return say('校准台只认镜面角度。');
      if (!s.flags.pzDone_su_hexbeam) return RL.evModal('su_hexbeam');
      return say('光路已校准，两色光束在棱镜里交错。');
    }
    if (id === 'hs_p_reel_shelf') return say('铁架上的片盒全都没有标签。');
    return null;
  };

  H.proj_e = function (s, id, item) {
    if (id === 'hs_p_bench') return say('工作台上全是擦镜布的碎屑。');
    if (id === 'hs_p_projector') {
      if (item === 'reel_dev') {
        if (s.flags.filmLoaded) return say('母片已经在片门里了。');
        s.flags.filmLoaded = true;
        RL.take(s, 'reel_dev');
        return say('显影母片穿进片门，齿孔咔哒一声咬住。');
      }
      if (item) return say('放映机吞不下这个。');
      if (s.flags.projOn) return say('放映机正转着，光束直投观众厅。');
      if (s.flags.filmLoaded && s.flags.beamAligned) {
        s.flags.projOn = true;
        s.flags.stageCurtainOpen = true;
        return say('马达轰鸣！光束穿过铜镜阵，把大幕与图腾投亮了！');
      }
      if (!s.flags.filmLoaded) return say('片门空着，缺一盘显影好的母片。');
      return say('母片装好了，可铜镜光路还没校准。');
    }
    if (id === 'hs_p_lamp') return say(s.flags.beamAligned ? '红灯在光路通后变成了暖金色。' : '安全红灯一闪一闪，像熬夜的眼睛。');
    return null;
  };

  H.proj_s = function (s, id, item) {
    if (id === 'hs_p_to_aud') {
      if (item) return say('先空手下楼。');
      return RL.evGoto('aud', 'aud_e', ['下楼回观众厅。']);
    }
    if (id === 'hs_p_desk') return say('场记单写着：别在蓝玻璃后看台下。');
    if (id === 'hs_p_valve') return say('冷却水阀咬死了，铁管烫手。');
    return null;
  };

  H.proj_w = function (s, id, item) {
    if (id === 'hs_p_film_rack') return say('片盘碰在一起，像牙齿打颤。');
    if (id === 'hs_p_gauge') return say(s.flags.beamAligned ? '压力表指针稳稳停在绿区。' : '压力表指针抖得厉害，光路没稳。');
    if (id === 'hs_p_to_mirror') {
      if (item) return say('拱门上只刻着六方镜纹。');
      if (s.flags.beamAligned || s.flags.pzDone_su_hexbeam) return RL.evGoto('mirror', 'mirror_n', ['穿过暗道进镜窖。']);
      return say('暗道石门紧闭，门楣六方镜纹没有光。');
    }
    return null;
  };
})(typeof window !== 'undefined' ? window : globalThis);
