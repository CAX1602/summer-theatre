/* 夏相《影戏院》特写版交互 A：门厅剧场 foyer 四面（n/e/s/w）与特写柜统一兜底 */
(function (root) {
  'use strict';
  var RL = root.RL = root.RL || {};
  RL.HANDLERS = {};
  var H = RL.HANDLERS;
  function say(t) { return RL.evSay(t); }
  function mimeSay(t) { return RL.evLines([{ who: 'mime', text: t }]); }

  // 带道具点特写柜：若是该柜 itemUnlock 的钥匙则直接开锁并拉近；其它道具提示空手拉近
  function zoomCabFallback(s, id, item) {
    if (!item) return null;
    var z = RL.ZOOMABLE && RL.ZOOMABLE[id];
    if (z && z.itemUnlock && item === z.itemUnlock.item) {
      var r = RL.cuUnlockWithItem(s, id, z.itemUnlock.item);
      var ev = r.events || [];
      if (r.ok) ev.push({ t: 'closeup', id: id });
      return ev;
    }
    return say('空手点柜子拉近，在特写里拉开。');
  }
  RL.zoomCabFallback = zoomCabFallback;

  // ---------------- foyer_n 门厅剧场 · 北 ----------------
  H.foyer_n = function (s, id, item) {
    if (id === 'cab_puppet') return zoomCabFallback(s, id, item);
    if (id === 'hs_a_pit') {
      if (item === 'long_hook') {
        if (s.flags.pitHooked) return say('乐池里能勾的已经勾上来了。');
        s.flags.pitHooked = true;
        RL.revealLoot(s, 'hs_a_pit', ['reel_a']);
        return say('长钩吊起沉底的油布包，点 ▼ 收胶片。');
      }
      if (item) return say('这样够不着乐池底。');
      return say(s.flags.pitHooked ? '乐池黑水还在晃，油布包已经吊上来了。' : '乐池深得看不见底，要长柄钩才够得着。');
    }
    if (id === 'hs_mask_banner') {
      if (item) return say('牛皮横幅钉在墙上。');
      return say('横幅上绣着月、眼、日三枚记号。');
    }
    if (id === 'hs_a_shadow') {
      if (item) return say('灯箱玻璃发烫，别乱碰。');
      if (!s.flags.pzDone_su_shadow) return RL.evModal('su_shadow');
      return say('皮影叠成一尊，灯箱亮得很稳。');
    }
    if (id === 'hs_ticket_holes') {
      return say('三排圆孔，从左到右数数看。');
    }
    if (id === 'hs_u_mask_cab') {
      if (!s.flags.sl_mask_open) return RL.evModal('slock', 'sl_mask');
      return say('脸谱符锁铜箱敞着，散着朱砂味。');
    }
    return null;
  };

  // ---------------- foyer_e 门厅剧场 · 东 ----------------
  H.foyer_e = function (s, id, item) {
    if (id === 'door_to_back') {
      if (item) return say('先空手推门去后场。');
      return RL.evGoto('proj', 'proj_w', ['后场冷光渗过来。']);
    }
    if (id === 'hs_f_playbill') {
      return item ? say('戏单框钉在墙上。') : RL.evModal('doc', 'playbill');
    }
    if (id === 'hs_f_box') {
      if (!s.flags.dl_ticket_open) return item ? say('铁盒只认三位数字。') : RL.evModal('dlock', 'dl_ticket');
      return say('收银铁盒敞着，已经空了。');
    }
    if (id === 'cab_poster') return zoomCabFallback(s, id, item);
    if (id === 'hs_f_mirror_e') {
      if (item) return say('镜框镶得很死。');
      return say(s.lensOn ? '蓝镜角浮出底片与放大镜的小图形，人影比刚才更慢。' : '镜里的人影慢半拍才跟着你转头。');
    }
    if (id === 'hs_a_seat') {
      return say('椅垫还温着，像刚有人站起。');
    }
    return null;
  };

  // ---------------- foyer_s 门厅剧场 · 南 ----------------
  H.foyer_s = function (s, id, item) {
    if (id === 'hs_f_drape') {
      return say(s.lensOn ? '幕侧浮起一层淡蓝荧纹样，像旧胶片的齿孔光斑。' : '红绒大幕厚实沉重，垂在舞台边一动不动。');
    }
    if (id === 'hs_f_notice') {
      return item ? say('班规木牌钉得很牢。') : RL.evModal('doc', 'notice');
    }
    if (id === 'cab_prop' || id === 'cab_rope') return zoomCabFallback(s, id, item);
    if (id === 'hs_u_counter') {
      if (item) return say('齿轮台只认杠杆位置。');
      if (!s.flags.pzDone_su_counter) return RL.evModal('su_counter');
      return say('四轮齿轮已经咬合到底，台舱敞着。');
    }
    if (id === 'hs_f_coat') {
      return say(s.lensOn ? '空戏袍袖口掠过一层薄蓝雾，里面什么都没有。' : '空戏袍挂在钩上，下摆空荡荡的。');
    }
    return null;
  };

  // ---------------- foyer_w 门厅剧场 · 西 ----------------
  H.foyer_w = function (s, id, item) {
    if (id === 'cab_usher') return zoomCabFallback(s, id, item);
    if (id === 'hs_a_gramophone') {
      return say('喇叭里只有胶片空转的沙沙声。');
    }
    if (id === 'hs_f_rings') {
      if (item) return say('日晷环只认方位符号。');
      if (!s.flags.pzDone_su_rings) return RL.evModal('su_rings');
      return say('四环已经归位，日晷铜格敞着。');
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
    if (id === 'hs_blue_clue') {
      if (item) return say('墙皮斑驳，用不着这个。');
      if (s.lensOn) return say('蓝荧光下浮出胶片、棱镜与秘印的图形。');
      return say('墙皮泛着层旧蓝灰，看不清纹路。');
    }
    if (id === 'hs_u_face_door') {
      if (item === 'face_ink') {
        if (s.flags.inkDoorOpen) return say('墨脸已经嵌在石龛里了。');
        s.flags.inkDoorOpen = true; // 不手动 take，交给 TOOL_RULES.face_ink 自动收纳
        return say('墨脸谱贴进石龛，暗龛向内弹开。');
      }
      if (item) return say('石龛凹槽只认一张墨脸。');
      if (s.flags.inkDoorOpen && !RL.hasPage(s, 4)) {
        s.flags.pg4 = true;
        var ev = say('从敞开的门龛里取出残页。');
        RL.pushPageNote(s, ev, 4);
        return ev;
      }
      return say(s.flags.inkDoorOpen ? '门龛里已经空了。' : '石龛中央凹着一张墨脸的位置。');
    }
    return null;
  };
})(typeof window !== 'undefined' ? window : globalThis);
