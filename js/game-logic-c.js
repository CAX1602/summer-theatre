/* 夏相《影戏院》逻辑 C：组合、机关奖励、里程碑、结局条件、透镜钩子、开局字幕 */
(function (root) {
  'use strict';
  var RL = root.RL;

  RL.COMBO_LIST = [
    {
      a: 'brass_rim', b: 'blue_glass',
      run: function (s) {
        RL.take(s, 'brass_rim'); RL.take(s, 'blue_glass');
        RL.give(s, 'blue_lens');
        s.flags.lensUnlocked = true;
        RL.note(s, 'lens_note', '蓝滤光镜', '点右上角「灵视」开关蓝滤光，能显出隐藏底字与底片秘印。');
        return RL.evLines([RL.pickupLine('blue_lens')]);
      }
    },
    {
      a: 'puppet_blank', b: 'knife',
      run: function (s) {
        RL.take(s, 'puppet_blank');
        s.flags.puppetCarved = true;
        RL.give(s, 'puppet_carved');
        return RL.evLines([RL.pickupLine('puppet_carved')]);
      }
    },
    {
      a: 'puppet_carved', b: 'face_red',
      run: function (s) {
        RL.take(s, 'puppet_carved'); RL.take(s, 'face_red');
        RL.give(s, 'puppet_red');
        s.flags.redPuppetMade = true;
        return RL.evLines([RL.pickupLine('puppet_red')]);
      }
    },
    {
      a: 'pole', b: 'hook_head',
      run: function (s) {
        RL.take(s, 'pole'); RL.take(s, 'hook_head');
        RL.give(s, 'long_hook');
        s.flags.longHookMade = true;
        return RL.evLines([RL.pickupLine('long_hook')]);
      }
    },
    {
      a: 'reel_a', b: 'reel_b',
      run: function (s) {
        RL.take(s, 'reel_a'); RL.take(s, 'reel_b');
        RL.give(s, 'reel_full');
        s.flags.reelFullMade = true;
        return RL.evLines([RL.pickupLine('reel_full')]);
      }
    }
  ];

  // 6 个 Plib 奖励：一律 revealLoot 露出 + 持久推进 flag（绝不直接 give 谜题奖励）
  RL.PZ_REWARDS = {
    su_rings: function (s) {
      s.flags.ringsAligned = true;
      RL.revealLoot(s, 'hs_f_rings', ['blue_glass']);
      return RL.evSay('日晷四环归位，天窗铜格弹开，落出一片蓝玻璃。');
    },
    su_shadow: function (s) {
      s.flags.shadowLit = true;
      RL.revealLoot(s, 'hs_a_shadow', ['pole']);
      return RL.evSay('皮影叠成一尊，灯箱侧架弹出一根挑影长竿。');
    },
    su_hexbeam: function (s) {
      s.flags.beamAligned = true;
      RL.revealLoot(s, 'hs_p_hexbeam', ['brass_rim']);
      return RL.evSay('双色光束贯通棱镜，外圈铜镜框松脱，西侧暗道门也开了。');
    },
    su_weight: function (s) {
      s.flags.weightBalanced = true;
      RL.revealLoot(s, 'hs_c_weight', ['reel_b']);
      return RL.evSay('双盘天平持平，底座暗屉推出半盘胶片。');
    },
    su_counter: function (s) {
      s.flags.gearsEngaged = true;
      RL.revealLoot(s, 'hs_u_counter', ['key_stair']);
      return RL.evSay('四轮归齿，柜心吐出一把暗梯铜钥，西侧小门也开了。');
    },
    su_rule: function (s) {
      s.flags.latticeOpen = true;
      RL.revealLoot(s, 'hs_m_rule', ['black_box']);
      return RL.evSay('窗花线影闭合，台座缓缓升起一只黑胶片匣。');
    }
  };

  RL.CLAIM_ITEM_HOOKS = {
    blue_lens: function (s, ev) {
      s.flags.lensUnlocked = true;
      RL.note(s, 'lens_note', '蓝滤光镜', '点右上角「灵视」开关蓝滤光，能显出隐藏底字与底片秘印。');
      if (ev) ev.push({ t: 'say', lines: [{ who: 'narr', text: '蓝玻璃把世界洗成了一片冷色。' }] });
    },
    true_seal: function (s, ev) {
      s.flags.sealFound = true;
      if (ev) ev.push({ t: 'say', lines: [{ who: 'narr', text: '秘印入手微烫，像一小片凝固的光。' }] });
    }
  };

  function m(room, prereq, done, h1, h2, h3) {
    var o = { room: room, done: done, h1: h1, h2: h2, h3: h3 };
    if (prereq) o.prereq = prereq;
    return o;
  }
  var T = function (s) { return !!s.flags.pzDone_su_rings; };
  RL.MILESTONES = [
    m('foyer', null, function (s) { return !!s.flags.pg1; }, '前台边立着一只装海报的铁筒。', '北墙右侧的红铜海报筒（带铜箍）可以点。', '点门厅北墙的海报筒拿残页一。'),
    m('foyer', null, function (s) { return !!s.flags.dl_ticket_open; }, '东墙收银铁盒锁着三位数字，旁边挂着打孔票根。', '数墙上三格票根的圆孔数（4、8、1），去开票房铁盒。', '票房铁盒在门厅东墙右下柜子上，密码 4、8、1。'),
    m('foyer', null, function (s) { return T(s); }, '门厅北墙中央的铜制日晷盘可以拨动。', '点门厅北墙中间的绿色铜边控制台解日晷四环。', '解开门厅 su_rings 日晷四环机关，会出现蓝玻璃片。'),
    m('foyer', function (s) { return !!s.flags.lensUnlocked; }, function (s) { return !!s.flags.dl_cut_open; }, '门厅最右那扇去剪接室的门有密码盘，密码要用蓝镜照出来。', '开灵视（蓝滤光镜）看门厅南墙（背墙），浮出蓝字 315。', '门厅北墙最右门剪接室密码是 3、1、5。'),
    m('aud', null, function (s) { return !!s.flags.pzDone_su_shadow; }, '舞台前沿摆着一台皮影戏灯箱（叠影台）。', '去观众大厅北侧舞台视角，点中央控制台解皮影叠影。', '解开观众大厅 su_shadow 机关可拿到长竹竿。'),
    m('aud', function (s) { return !!s.flags.pzDone_su_shadow; }, function (s) { return !!s.flags.mimePleased; }, '后排过道站着一个戴白瓷面具的白衣演员。', '把红面皮影（素偶+红脸谱）交给后排右侧的哑伶。', '把红面皮影献给观众厅南墙右侧的哑伶，他会给你铁钩头。'),
    m('aud', function (s) { return !!s.flags.mimePleased; }, function (s) { return !!s.flags.pitHooked; }, '舞台左前方有个黑漆漆的乐池，底下沉着东西。', '把竹竿与铁钩合成长柄钩，用它点乐池缺口。', '在舞台视角点左侧乐池并用长柄钩勾出胶片甲。'),
    m('proj', null, function (s) { return !!s.flags.pzDone_su_hexbeam; }, '放映机房北墙中央的分光棱镜校准台还没调平。', '去放映机房北墙点中央铜镜台解六方铜镜阵。', '解开 su_hexbeam 铜镜阵，会掉出黄铜镜框并打开西暗道。'),
    m('proj', function (s) { return !!s.flags.filmDeveloped; }, function (s) { return !!s.flags.filmLoaded; }, '显影好的母片该装进放映机了。', '放映机大盘机在放映机房东墙中央高台上。', '拿显影母片点放映机房东墙中央的大盘放映机。'),
    m('proj', function (s) { return !!s.flags.filmLoaded; }, function (s) { return !!s.flags.projOn; }, '母片装好了，还差点亮投影。', '确认铜镜阵已解后，空手再点一次大盘放映机。', '空手再点一次放映机即可投出舞台图腾（projOn）。'),
    m('cut', null, function (s) { return !!s.flags.pzDone_su_weight; }, '剪接室北墙的双盘配重天平还没配平。', '点剪接室北墙中央控制台解 su_weight 配重台。', '解开剪接室 su_weight 机关，底座会露出半盘胶片乙。'),
    m('cut', function (s) { return !!s.flags.pzDone_su_weight; }, function (s) { return !!s.flags.filmDeveloped; }, '完整的母片要泡在显影液里才能显出影像。', '把拼好的完整母片放进剪接室北墙左侧的显影液槽。', '用 reel_full 点北墙左侧显影槽（hs_c_bath）得到显影母片。'),
    m('puppet', null, function (s) { return !!s.flags.puppetCarved; }, '工坊北墙案板上放着没刻的白坯皮影，刻刀在票箱里。', '拿案板上的白坯皮影，和背包里的刻刀组合。', '白坯皮影+刻刀组合成素刻皮影（刻刀随后自动收起）。'),
    m('puppet', null, function (s) { return !!s.flags.sl_mask_open; }, '工坊西墙面具柜的三符锁，答案挂在同面墙上方的牛皮横幅上。', '看横幅上的三个符号顺序：月牙、眼睛、太阳。', '西墙脸谱符锁拨成 月亮、眼睛、太阳。'),
    m('puppet', null, function (s) { return !!s.flags.inkDoorOpen; }, '工坊东墙中央那扇墨面纹章门，门龛里空着一张脸的位置。', '从工坊东墙左侧脸谱架取下墨脸谱，贴进纹章门。', '先点东墙左侧脸谱架拿墨脸谱，再用墨脸谱点中间纹章门。'),
    m('puppet', null, function (s) { return !!s.flags.pzDone_su_counter; }, '工坊北墙右侧的联动计数齿轮柜还没咬合。', '点北墙中央偏右的绿色控制台解计数轮机关。', '解开 su_counter 计数轮，会得到暗梯铜钥并开启西侧小门。'),
    m('mirror', null, function (s) { return !!s.flags.pzDone_su_rule; }, '镜窖北墙中央的皮影窗花规律锁守着终局之物。', '点镜窖北墙中央控制台解开线影锁。', '解开 su_rule 线影锁，台座上会升起黑胶片匣。'),
    m('mirror', function (s) { return !!s.flags.looted_hs_m_rule_black_box; }, function (s) { return !!s.flags.blackBoxOnAltar; }, '黑胶片匣该供在祭台上。', '把黑胶片匣放到镜窖北墙左侧的黑丝绒祭台上。', '在镜窖北墙用 black_box 点左侧黑丝绒祭台。'),
    m('mirror', null, function (s) { return !!s.flags.sl_mirror_open; }, '镜窖东墙右侧铜镜柜的星符锁，上方铜牌刻着顺序。', '看镜柜正上方铜牌：菱形、三角、波纹；投影幕布上也能看到。', '东墙星符铜锁拨成 菱形、三角、波纹，可得残页五。'),
    m('mirror', function (s) { return !!s.flags.endingSeen_normal; }, function (s) { return !!s.flags.sealPlaced; }, '祭台旁的铁片架在蓝滤光下似乎夹着别的东西。', '开灵视点北墙右侧底片铁架，收秘印后放到祭台上。', '蓝镜开启时点 hs_m_negative 两次拿秘印，再用秘印点祭台。'),

    // 贯穿主线 any 链（覆盖全流程每一步，全部持久 flag 判断）
    m('any', null, function (s) { return !!s.flags.dl_ticket_open; }, '先在门厅找找能开铁盒的线索。', '门厅东墙有打孔票根（圆点数即数字）。', '门厅东墙收银铁盒密码是 4、8、1，点开锁。'),
    m('any', function (s) { return !!s.flags.dl_ticket_open; }, function (s) { return !!s.flags.looted_hs_f_box_knife; }, '票房铁盒开了，里面有工具。', '空手点门厅东墙的票房铁盒，收走刻刀。', '空手点 hs_f_box 收下皮影刻刀。'),
    m('any', function (s) { return !!s.flags.looted_hs_f_box_knife; }, function (s) { return T(s); }, '门厅北墙中央的日晷机关可以解了。', '转身到门厅北墙，点中间的日晷控制台。', '解开门厅北墙 su_rings 机关。'),
    m('any', function (s) { return T(s); }, function (s) { return !!s.flags.looted_hs_f_rings_blue_glass; }, '日晷机关弹出了一片蓝色物件。', '空手点日晷控制台上的金色 ▼ 徽章。', '点 hs_f_rings 收走蓝玻璃片。'),
    m('any', function (s) { return !!s.flags.looted_hs_f_rings_blue_glass; }, function (s) { return !!s.flags.pzDone_su_shadow; }, '门厅北墙左侧大门通向观众大厅。', '从门厅北墙左门进观众厅，走到北墙舞台侧解开皮影叠影台。', '点门厅 hs_f_to_aud 进观众厅，解 aud_n 的 su_shadow。'),
    m('any', function (s) { return !!s.flags.pzDone_su_shadow; }, function (s) { return !!s.flags.looted_hs_a_shadow_pole; }, '叠影灯箱弹出了一根长竿。', '点叠影灯箱上的金色 ▼ 徽章收下长竹竿。', '点 hs_a_shadow 收下挑影长竿。'),
    m('any', function (s) { return !!s.flags.looted_hs_a_shadow_pole; }, function (s) { return !!s.flags.pzDone_su_hexbeam; }, '观众厅东侧门（东墙最右）能上放映机房。', '去放映机房北墙解开铜镜分光阵。', '在 aud_e 点 hs_a_to_proj 去放映机房，解 su_hexbeam。'),
    m('any', function (s) { return !!s.flags.pzDone_su_hexbeam; }, function (s) { return !!s.flags.looted_hs_p_hexbeam_brass_rim; }, '铜镜阵松脱下一圈黄铜镜框。', '空手点铜镜校准台收走黄铜镜框。', '点 hs_p_hexbeam 收下黄铜镜框。'),
    m('any', function (s) { return !!s.flags.looted_hs_p_hexbeam_brass_rim; }, function (s) { return !!s.flags.lensUnlocked; }, '黄铜镜框和蓝玻璃片正好能拼成一副滤光镜。', '背包里点黄铜镜框，再点蓝玻璃片组合。', 'comb brass_rim + blue_glass 做出蓝滤光镜。'),
    m('any', function (s) { return !!s.flags.lensUnlocked; }, function (s) { return !!s.flags.dl_cut_open; }, '蓝滤光镜能显出剪接室门的密码。', '开灵视看门厅南墙蓝字，再回北墙最右门输入密码。', '门厅剪接室门锁 dl_cut 密码 3、1、5。'),
    m('any', function (s) { return !!s.flags.dl_cut_open; }, function (s) { return !!s.flags.pzDone_su_weight; }, '门开了，进剪接室去配平胶片天平。', '进门厅北墙最右剪接室门，点中央控制台解配重天平。', '进 cut_n 解开 su_weight。'),
    m('any', function (s) { return !!s.flags.pzDone_su_weight; }, function (s) { return !!s.flags.looted_hs_c_weight_reel_b; }, '天平底座露出了半盘胶片乙。', '空手点配重天平底座上的 ▼ 徽章。', '点 hs_c_weight 收下 reel_b。'),
    m('any', function (s) { return !!s.flags.looted_hs_c_weight_reel_b; }, function (s) { return !!s.flags.puppetCarved; }, '去皮影工坊刻一个皮影偶：先从剪接室东墙门过去。', '在工坊北墙案板拿白坯皮影，再与背包刻刀组合。', 'puppet_n 拿 puppet_blank，与 knife 组合成 puppet_carved。'),
    m('any', function (s) { return !!s.flags.puppetCarved; }, function (s) { return !!s.flags.sl_mask_open; }, '工坊西墙脸谱柜藏着红脸谱。', '看西墙上方横幅符号（月、眼、日），点下方柜开锁。', 'sl_mask 答案：月亮、眼睛、太阳。'),
    m('any', function (s) { return !!s.flags.sl_mask_open; }, function (s) { return !!s.flags.looted_hs_u_mask_cab_face_red; }, '脸谱抽屉弹开了，红脸谱就在里面。', '空手点西墙脸谱柜收红脸谱。', '点 hs_u_mask_cab 收走 face_red。'),
    m('any', function (s) { return !!s.flags.looted_hs_u_mask_cab_face_red; }, function (s) { return !!s.flags.redPuppetMade; }, '红脸谱可以给素刻皮影换脸了。', '背包里组合素刻皮影与红脸谱。', 'comb puppet_carved + face_red 得红面皮影。'),
    m('any', function (s) { return !!s.flags.redPuppetMade; }, function (s) { return s.flags.mimePleased && !!s.flags.looted_hs_a_mime_hook_head; }, '红面皮影要献给观众厅后排的哑伶。', '回观众厅南墙右侧找白瓷面具哑伶，用红面偶点他再点白瓷盘。', '在 aud_s 用 puppet_red 点 hs_a_mime，再空手点一次收铁钩。'),
    m('any', function (s) { return !!s.flags.looted_hs_a_mime_hook_head; }, function (s) { return s.flags.pitHooked && !!s.flags.looted_hs_a_pit_reel_a; }, '有了铁钩头，还缺一根长杆伸进乐池。', '组合长竹竿与铁钩头成长柄钩，去舞台乐池勾出胶片甲并收走。', 'comb pole+hook_head，在 aud_n 用 long_hook 点 hs_a_pit 再收 reel_a。'),
    m('any', function (s) { return !!s.flags.pitHooked; }, function (s) { return !!s.flags.looted_hs_u_counter_key_stair; }, '工坊的联动计数齿轮柜能吐出暗梯铜钥。', '去工坊北墙解计数轮机关并收下暗梯铜钥。', '解 puppet_n 的 su_counter，再点 hs_u_counter 收 key_stair。'),
    m('any', function (s) { return !!s.flags.looted_hs_a_pit_reel_a && !!s.flags.looted_hs_c_weight_reel_b; }, function (s) { return !!s.flags.filmDeveloped; }, '两盘半胶片都到手了，可以拼合显影。', '组合甲乙胶片成完整母片，拿到剪接室显影液槽浸泡。', 'comb reel_a+reel_b，在 cut_n 用 reel_full 点 hs_c_bath。'),
    m('any', function (s) { return !!s.flags.filmDeveloped; }, function (s) { return !!s.flags.projOn; }, '显影母片该上放映机了。', '去放映机房东墙中央把显影母片装进去，再空手点一次开机。', '在 proj_e 用 reel_dev 点 hs_p_projector，再空手点一次。'),
    m('any', function (s) { return !!s.flags.projOn; }, function (s) { return !!s.flags.looted_hs_m_rule_black_box; }, '放映开了，该去镜窖取终局黑匣。', '从放映机房西墙暗道进镜窖，解线影锁拿黑胶片匣。', '去 mirror_n 解 su_rule 并点 hs_m_rule 收 black_box。'),
    m('any', function (s) { return !!s.flags.looted_hs_m_rule_black_box; }, function (s) { return !!s.flags.blackBoxOnAltar; }, '黑胶片匣要供上镜窖祭台。', '在镜窖北墙把黑胶片匣放到黑丝绒祭台上。', '在 mirror_n 用 black_box 点 hs_m_altar。'),
    m('any', function (s) { return s.flags.blackBoxOnAltar && s.flags.projOn; }, function (s) { return !!s.flags.endingSeen_normal; }, '六个机关与祭台都已就位，可以散场了。', '点镜窖北墙最右侧四相凹槽石门，选「散场」。', '点 hs_m_gate 打开结局面板，选普通结局（散场）。'),
    m('any', function (s) { return !!s.flags.endingSeen_normal; }, function (s) { return s.pages.length >= 5; }, '回门前还差几张相印残页，去把五页集齐。', '五页位置：门厅海报筒、观众厅南墙红椅、放映机房片盒堆、工坊墨面门龛（先贴墨脸谱）、镜窖东墙星符铜柜。', '按顺序补齐残页 1–5：hs_f_tube / hs_a_seat / hs_p_cans / 墨脸贴 hs_u_face_door 后点它 / 开 sl_mirror。'),
    m('any', function (s) { return s.pages.length >= 5; }, function (s) { return !!s.flags.sealPlaced; }, '真结局需要蓝滤光下的真底秘印。', '在镜窖北墙开灵视点底片铁架两次拿秘印，再把秘印供到祭台。', 'lens on → hs_m_negative → hs_m_negative → lens off → 用 true_seal 点 hs_m_altar。'),
    m('any', function (s) { return !!s.flags.sealPlaced; }, function (s) { return !!s.flags.endingSeen_true; }, '秘印归位，可以启真结局了。', '点镜窖北墙四相凹槽石门，选「归真」。', '点 hs_m_gate，选择「归真」（true）。')
  ];

  var PZ_KEYS = ['su_rings', 'su_shadow', 'su_hexbeam', 'su_weight', 'su_counter', 'su_rule'];
  function pzCount(s) {
    var n = 0;
    PZ_KEYS.forEach(function (k) { if (s.flags['pzDone_' + k]) n++; });
    return n;
  }
  RL.ENDING_CHECK = function (s, which) {
    var allPz = pzCount(s) === 6;
    var base = allPz && !!s.flags.blackBoxOnAltar && !!s.flags.projOn;
    if (which === 'true') return { ok: !!(base && s.pages.length >= 5 && s.flags.sealPlaced) };
    return { ok: base };
  };

  function ic(paths, num) {
    return '<span style="display:inline-flex;align-items:center;gap:10px"><svg viewBox="0 0 40 40" width="30" height="30" xmlns="http://www.w3.org/2000/svg">' + paths + '</svg><span style="font-family:Georgia,serif;font-size:19px;color:#f0dcaa">' + num + '</span></span>';
  }
  RL.endingRequirements = function (s, which) {
    var pz = pzCount(s), all6 = pz === 6;
    var r1 = ic('<rect x="6" y="14" width="28" height="20" rx="3" fill="#2c3732" stroke="#c99a4b" stroke-width="2.5"/><circle cx="14" cy="11" r="4" fill="#d4a24e"/><circle cx="26" cy="11" r="4" fill="#d4a24e"/>', pz + '/6');
    var r2 = ic('<rect x="6" y="14" width="28" height="20" rx="2" fill="#1f1b22" stroke="#e0b45c" stroke-width="2.5"/><path d="M6 20 L34 20" stroke="#e0b45c" stroke-width="2"/>', s.flags.blackBoxOnAltar ? '1/1' : '0/1');
    var r3 = ic('<polygon points="8,10 32,10 28,32 12,32" fill="#b33124" stroke="#f0cf7c" stroke-width="2.5"/><polygon points="20,15 27,26 13,26" fill="#1a1209"/>', s.flags.projOn ? '1/1' : '0/1');
    if (which === 'true') {
      var r4 = ic('<rect x="8" y="5" width="24" height="30" rx="2" fill="#e8dab6" stroke="#c99a4b" stroke-width="2"/><line x1="13" y1="13" x2="27" y2="13" stroke="#8a241a" stroke-width="2.5"/><line x1="13" y1="20" x2="27" y2="20" stroke="#8a241a" stroke-width="2.5"/>', s.pages.length + '/5');
      var r5 = ic('<circle cx="20" cy="20" r="13" fill="#2c8fd6" fill-opacity=".5" stroke="#7ce4ff" stroke-width="3"/><polygon points="20,12 28,26 12,26" fill="#e0b45c"/>', s.flags.sealPlaced ? '1/1' : '0/1');
      var rAlt = ic('<rect x="5" y="16" width="14" height="16" rx="2" fill="#1f1b22" stroke="#e0b45c" stroke-width="2"/><polygon points="30,12 36,24 24,24" fill="#b33124" stroke="#f0cf7c" stroke-width="1.8"/>', ((s.flags.blackBoxOnAltar ? 1 : 0) + (s.flags.projOn ? 1 : 0)) + '/2');
      return [
        { html: r1, ok: all6 },
        { html: rAlt, ok: !!(s.flags.blackBoxOnAltar && s.flags.projOn) },
        { html: r4, ok: s.pages.length >= 5 },
        { html: r5, ok: !!s.flags.sealPlaced }
      ];
    }
    return [
      { html: r1, ok: all6 },
      { html: r2, ok: !!s.flags.blackBoxOnAltar },
      { html: r3, ok: !!s.flags.projOn }
    ];
  };

  RL.getObjectiveCustom = function (s) {
    if (!s.flags.dl_ticket_open) return '查票根，开票房铁盒';
    if (!s.flags.lensUnlocked) return '解日晷与铜镜，制蓝滤光镜';
    if (!s.flags.dl_cut_open) return '蓝镜照南墙，开剪接室门';
    if (!s.flags.projOn) return '拼母片、显影、装放映机';
    if (!s.flags.blackBoxOnAltar) return '解线影锁，黑匣供上祭台';
    if (s.pages.length < 5 || !s.flags.sealPlaced) return '可启普通结局；或寻真底秘印';
    return '四相石门已开，去开启结局';
  };

  RL.INTRO_LINES = [
    { who: 'narr', text: '夏。日头白得发狠。' },
    { who: 'narr', text: '戏院的红幕自己开了。' },
    { who: 'narr', text: '台上没人，影子已满座。' }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
