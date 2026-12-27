/* 夏相《影戏院》特写版逻辑 C：组合、机关奖励、里程碑、结局条件与封后仪式 */
(function (root) {
  'use strict';
  var RL = root.RL = root.RL || {};

  RL.COMBO_LIST = [
    {
      a: 'brass_rim', b: 'blue_glass',
      run: function (s) {
        RL.take(s, 'brass_rim'); RL.take(s, 'blue_glass');
        RL.give(s, 'blue_lens');
        s.flags.lensUnlocked = true;
        RL.note(s, 'lens_note', '蓝滤光镜', '点右上角「灵视」开关蓝滤光，能显出隐藏蓝纹、图形与底片夹层秘印。');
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

  RL.PZ_REWARDS = {
    su_rings: function (s) {
      s.flags.ringsAligned = true;
      RL.revealLoot(s, 'hs_f_rings', ['blue_glass']);
      return RL.evSay('日晷四环归位，铜格弹开，露出一片蓝玻璃。');
    },
    su_shadow: function (s) {
      s.flags.shadowLit = true;
      RL.revealLoot(s, 'hs_a_shadow', ['pole']);
      return RL.evSay('皮影叠成一尊，灯箱暗舱弹出一根挑影长竿。');
    },
    su_hexbeam: function (s) {
      s.flags.beamAligned = true;
      RL.revealLoot(s, 'hs_p_hexbeam', ['brass_rim']);
      return RL.evSay('双色光束贯通棱镜，外圈铜镜框松脱露出。');
    },
    su_weight: function (s) {
      s.flags.weightBalanced = true;
      RL.revealLoot(s, 'hs_c_weight', ['reel_b']);
      return RL.evSay('双盘天平持平，底座暗舱推出半盘胶片。');
    },
    su_counter: function (s) {
      s.flags.gearsEngaged = true;
      RL.revealLoot(s, 'hs_u_counter', ['key_stair']);
      return RL.evSay('四轮归齿，台心暗舱吐出一把铜钥匙。');
    },
    su_rule: function (s) {
      s.flags.latticeOpen = true;
      RL.revealLoot(s, 'hs_m_rule', ['black_box']);
      return RL.evSay('窗花线影闭合，台座暗舱升起一只黑胶片匣。');
    }
  };

  RL.CLAIM_ITEM_HOOKS = {
    blue_lens: function (s, ev) {
      s.flags.lensUnlocked = true;
      RL.note(s, 'lens_note', '蓝滤光镜', '点右上角「灵视」开关蓝滤光，能显出隐藏蓝纹与底片夹层秘印。');
      if (ev) ev.push({ t: 'say', lines: [{ who: 'narr', text: '蓝玻璃把世界洗成了一片冷色。' }] });
    },
    true_seal: function (s, ev) {
      s.flags.sealFound = true;
      if (ev) ev.push({ t: 'say', lines: [{ who: 'narr', text: '秘印入手微烫，像一小片凝固的光。' }] });
    }
  };

  function m(room, prereq, done, h1, h2, h3) {
    var o = { room: room, done: function (s) { return !!done(s); }, h1: h1, h2: h2, h3: h3 };
    if (prereq) o.prereq = function (s) { return !!prereq(s); };
    return o;
  }
  function flag(k) { return function (s) { return !!s.flags[k]; }; }
  function looted(hs, it) { return function (s) { return !!s.flags['looted_' + hs + '_' + it]; }; }
  function all6(s) {
    var ks = ['su_rings', 'su_shadow', 'su_hexbeam', 'su_weight', 'su_counter', 'su_rule'];
    return ks.every(function (k) { return !!s.flags['pzDone_' + k]; });
  }
  function pzCount(s) {
    var n = 0, ks = ['su_rings', 'su_shadow', 'su_hexbeam', 'su_weight', 'su_counter', 'su_rule'];
    ks.forEach(function (k) { if (s.flags['pzDone_' + k]) n++; });
    return n;
  }

  // 里程碑：全部用持久 flag / pages / looted_ 判断，不用 RL.has；room 仅 foyer / proj / any
  RL.MILESTONES = [
    // ---- foyer 本地提示 ----
    m('foyer', null, function (s) { return !!s.flags.cuCl_cab_puppet_d0_puppet_blank; }, '北墙中间的皮影木柜里压着牛皮白坯。', '空手点门厅北墙的皮影道具柜拉近，长按拉开上抽屉。', '点 cab_puppet 进特写 → 长按 d0 拉开 → 点白坯皮影图标收入背包 → 点下方 ↓ 退出。'),
    m('foyer', null, flag('dl_ticket_open'), '东墙的票房收银铁盒锁着三位数字。', '门厅北墙右上的打孔票根铜牌画着三排圆孔，从左到右数出三位数。', '数门厅北墙右上票根圆孔（从左到右），点门厅东墙票房铁盒输入并点钥匙。'),
    m('foyer', flag('dl_ticket_open'), looted('hs_f_box', 'knife'), '票房铁盒已经开了，里面有刻刀。', '空手点门厅东墙的票房收银铁盒，收下金色 ▼ 露出的刻刀。', '空手再点 hs_f_box 领走皮影刻刀（▼ 在铁盒敞口处）。'),
    m('foyer', null, flag('sl_mask_open'), '门厅北墙右下的脸谱符锁圆盘铜箱可以拨符号。', '看同面墙上方牛皮横幅的三枚记号顺序，再点右下圆盘铜箱拨符。', 'sl_mask 三轮依次拨成月亮、眼睛、太阳，点钥匙钮开锁。'),
    m('foyer', flag('sl_mask_open'), looted('hs_u_mask_cab', 'face_red'), '脸谱铜箱开了，红脸谱还露在里面。', '空手点门厅北墙的脸谱符锁铜箱，收走 ▼ 红脸谱。', '点 hs_u_mask_cab 领走 face_red。'),
    m('foyer', null, flag('pzDone_su_rings'), '门厅西墙的日晷四环铜台还没归位。', '去门厅西墙左侧（左二）控制台解日晷四环方位机关。', '在 foyer_w 点 hs_f_rings 解开 su_rings 日晷四环。'),
    m('foyer', flag('pzDone_su_rings'), looted('hs_f_rings', 'blue_glass'), '日晷铜格弹出了蓝玻璃片。', '空手点门厅西墙日晷台上的金色 ▼ 徽章收下蓝玻璃片。', '空手点 hs_f_rings 收下 blue_glass。'),
    m('foyer', null, flag('pzDone_su_shadow'), '门厅北墙的皮影叠影灯箱是座机关台。', '点门厅北墙中间的皮影叠影控制台，解开叠影机关。', '点 foyer_n 的 hs_a_shadow 解开 su_shadow。'),
    m('foyer', flag('pzDone_su_shadow'), looted('hs_a_shadow', 'pole'), '叠影灯箱里露出了一根挑影长竿。', '空手点门厅北墙叠影灯箱上的 ▼ 徽章收长竿。', '空手点 hs_a_shadow 收走 pole。'),
    m('foyer', null, flag('pzDone_su_counter'), '门厅南墙的联动计数齿轮台能吐出钥匙。', '去门厅南墙中央控制台解开联动计数机关，再点 ▼ 收钥匙。', '在 foyer_s 解开 su_counter 并点 hs_u_counter 收下 key_stair。'),
    m('foyer', looted('hs_u_counter', 'key_stair'), flag('stairUnlocked'), '拿到的铜钥匙能开投影机房东墙的挂锁铁盒。', '从门厅东墙木门去后场，在投影机房东墙找到挂锁铁盒（特写柜）。', '门厅东墙点门进 proj → 去 proj_e 用 key_stair 点挂锁铁盒，或空手进特写选钥匙点柜顶挂锁。'),
    m('foyer', flag('stairUnlocked'), function (s) { return RL.hasPage(s, 4); }, '挂锁铁盒里的墨脸谱能贴进门厅西墙的石龛。', '在特写里拉开挂锁铁盒拿墨脸谱，去门厅西墙右下墨面纹章石龛贴上，再空手点石龛取残页。', '墨脸谱点 hs_u_face_door（墨脸自动收）→ 空手再点 hs_u_face_door 拿残页四。'),
    m('foyer', flag('redPuppetMade'), flag('mimePleased'), '红面皮影要献给门厅西墙的白瓷面具哑伶。', '去门厅西墙中间找端白瓷盘的哑伶，选中红面偶点他。', '用 puppet_red 点 hs_a_mime，再空手点一次收铁钩头。'),
    m('foyer', flag('longHookMade'), flag('pitHooked'), '合好的长柄钩能伸进门厅北墙左下的乐池。', '拿长柄钩点门厅北墙左下的乐池铁栏黑水坑。', '用 long_hook 点 hs_a_pit，再空手点一次收 reel_a。'),

    // ---- proj 本地提示 ----
    m('proj', null, flag('pzDone_su_weight'), '镜窖南墙的双盘配重天平还没配平。', '点镜窖南墙中央控制台解配重砝码机关。', '在 proj_s 点 hs_c_weight 解开 su_weight。'),
    m('proj', flag('pzDone_su_weight'), looted('hs_c_weight', 'reel_b'), '天平底座露出了半盘胶片乙。', '空手点镜窖南墙配重天平底座的 ▼ 徽章。', '空手点 hs_c_weight 收 reel_b。'),
    m('proj', null, flag('pzDone_su_hexbeam'), '镜窖东墙的六方铜镜校准台没调准光路。', '点镜窖东墙中央的铜镜校准控制台解六方铜镜阵。', '在 proj_e 点 hs_p_hexbeam 解开 su_hexbeam。'),
    m('proj', flag('pzDone_su_hexbeam'), looted('hs_p_hexbeam', 'brass_rim'), '铜镜校准台松脱了一只黄铜镜框。', '空手点校准台上的 ▼ 徽章收下黄铜镜框。', '空手点 hs_p_hexbeam 收 brass_rim。'),
    m('proj', flag('reelFullMade'), flag('filmDeveloped'), '拼好的完整母片要泡进显影液槽。', '把完整母片拿给镜窖东墙左侧的暗红显影液长槽。', '在 proj_e 用 reel_full 点 hs_c_bath 得显影母片。'),
    m('proj', flag('filmDeveloped'), flag('filmLoaded'), '显影好的母片该装上大盘放映机了。', '去镜窖东墙左侧大盘放映机，用显影母片点它装入片门。', '用 reel_dev 点 hs_p_projector。'),
    m('proj', flag('filmLoaded'), flag('projOn'), '母片装好了，空手点放映机开机投影。', '确认六方铜镜校准台已解，空手再点一次大盘放映机。', '空手点 hs_p_projector 让光束亮起（projOn）。'),
    m('proj', null, flag('pzDone_su_rule'), '镜窖北墙的线影窗花锁台守着黑胶片匣。', '点镜窖北墙中央偏右控制台解开线影锁。', '在 proj_n 点 hs_m_rule 解开 su_rule。'),
    m('proj', flag('latticeOpen'), looted('hs_m_rule', 'black_box'), '线影台暗舱升起了黑胶片匣。', '空手点线影台座上的 ▼ 徽章收黑胶片匣。', '空手点 hs_m_rule 收 black_box。'),
    m('proj', looted('hs_m_rule', 'black_box'), flag('blackBoxOnAltar'), '黑胶片匣该供上镜窖北墙的黑丝绒祭台。', '去镜窖北墙左侧黑丝绒祭台，用黑胶片匣点它。', '用 black_box 点 hs_m_altar 安放。'),
    m('proj', null, flag('sl_mirror_open'), '镜窖北墙右下的星符铜柜藏着一张残页。', '看铜柜顶部小铜牌上的三枚符号，点开柜身拨成同序。', 'sl_mirror 依次拨菱形、三角、波纹，点钥匙直接得残页五。'),
    m('proj', flag('lensUnlocked'), flag('sealPlaced'), '镜窖北墙底片铁架在灵视下藏着秘印。', '开灵视空手点底片铁架让秘印露出，再空手点 ▼ 收走，拿秘印点黑丝绒祭台。', 'lens on → hs_m_negative（露秘印）→ hs_m_negative（收秘印）→ lens off → 用 true_seal 点 hs_m_altar。'),

    // ---- 贯穿主线 any 主链（按推进顺序） ----
    m('any', null, flag('dl_ticket_open'), '先数票根圆孔，开票房铁盒。', '门厅北墙右上有三排打孔圆孔，从左到右数个数。', '去门厅东墙点票房铁盒（hs_f_box），密码是 4、8、1。'),
    m('any', flag('dl_ticket_open'), looted('hs_f_box', 'knife'), '票房铁盒开了，收走里面的刻刀。', '空手点门厅东墙票房收银铁盒的 ▼ 物件。', '空手点 hs_f_box 收下 knife。'),
    m('any', looted('hs_f_box', 'knife'), flag('puppetCarved'), '白坯皮影在门厅北墙的皮影道具柜里。', '进皮影道具柜特写拿上格白坯，在右侧背包里和刻刀组合。', 'cuEnter cab_puppet → 拉开 d0 拿 puppet_blank → comb(puppet_blank, knife)。'),
    m('any', flag('puppetCarved'), looted('hs_u_mask_cab', 'face_red'), '素刻皮影还缺一张红脸谱。', '按门厅北墙牛皮横幅的月、眼、日顺序开脸谱符锁，再点铜箱收红脸。', 'sl_mask 拨 moon/eye/sun 后，空手点 hs_u_mask_cab 收 face_red。'),
    m('any', looted('hs_u_mask_cab', 'face_red'), flag('redPuppetMade'), '把红脸谱给素刻皮影换上脸。', '在右侧背包点素刻皮影，再点红脸谱组合。', 'comb(puppet_carved, face_red) 得红面偶。'),
    m('any', flag('redPuppetMade'), function (s) { return s.flags.mimePleased && !!s.flags.looted_hs_a_mime_hook_head; }, '红面偶能换哑伶盘下的铁钩头。', '去门厅西墙找白瓷面具哑伶：先用红面偶点他，再空手点 ▼ 收铁钩。', 'hs(hs_a_mime, puppet_red) → hs(hs_a_mime) 收 hook_head。'),
    m('any', looted('hs_a_mime', 'hook_head'), flag('pitHooked'), '长竹竿在门厅北墙的叠影灯箱里。', '解叠影灯箱机关收长竿，和铁钩头合成长柄钩去钓乐池。', '解 su_shadow 收 pole → comb(pole, hook_head) → 用 long_hook 点 hs_a_pit。'),
    m('any', flag('pitHooked'), looted('hs_a_pit', 'reel_a'), '胶片甲已经吊出乐池水面了。', '空手点门厅北墙乐池铁栏缺口处的 ▼ 徽章。', '空手点 hs_a_pit 收 reel_a。'),
    m('any', null, looted('hs_f_rings', 'blue_glass'), '日晷四环台能给出蓝玻璃片。', '去门厅西墙解日晷四环机关并点 ▼ 收蓝玻片。', '在 foyer_w 解 su_rings 再点 hs_f_rings。'),
    m('any', null, looted('hs_c_weight', 'reel_b'), '配重天平里藏着另一半胶片乙。', '穿门去后场（镜窖）南墙解双盘配重天平，再点 ▼ 收胶片乙。', '门厅东墙 door_to_back → 落 proj_w → face proj_s 解 su_weight 并收 reel_b。'),
    m('any', looted('hs_f_rings', 'blue_glass'), flag('lensUnlocked'), '蓝玻璃片还需要一只黄铜镜框。', '黄铜镜框在镜窖东墙的六方铜镜校准台：解开后点 ▼ 收，再与蓝玻片组合。', '去 proj_e 解 su_hexbeam 收 brass_rim → comb(brass_rim, blue_glass) 得蓝滤光镜。'),
    m('any', flag('lensUnlocked'), flag('stairUnlocked'), '门厅南墙计数台给的铜钥能开挂锁铁盒。', '拿计数台铜钥去投影机房东墙开挂锁铁盒（特写里选钥匙点挂锁），拉开拿墨脸谱。', '解 su_counter 收 key_stair → 在 proj_e 用 key_stair 点 cab_stair_box 或特写解锁后拿 face_ink。'),
    m('any', flag('stairUnlocked'), function (s) { return RL.hasPage(s, 4); }, '墨脸谱贴石龛能换出残页四。', '挂锁铁盒里拿墨脸谱，回门厅西墙右下墨面石龛贴上再空手点。', 'face_ink 点 hs_u_face_door → 再空手点一次拿第 4 页。'),
    m('any', function (s) { return s.flags.looted_hs_a_pit_reel_a && s.flags.looted_hs_c_weight_reel_b; }, flag('filmDeveloped'), '胶片甲乙都在手上了，拼起来去显影。', '背包里组合两盘胶片得完整母片，拿去镜窖东墙显影液槽浸泡。', 'comb(reel_a, reel_b) → 用 reel_full 点 hs_c_bath。'),
    m('any', flag('filmDeveloped'), flag('projOn'), '把显影母片装上大盘放映机点亮投影。', '在镜窖东墙先用 reel_dev 点大盘放映机装片，再空手点一次开机（需先解铜镜校准台）。', '先确保 su_hexbeam 已解（beamAligned），再 hs(hs_p_projector, reel_dev) → hs(hs_p_projector)。'),
    m('any', null, looted('hs_m_rule', 'black_box'), '黑胶片匣在镜窖北墙的线影窗花锁台里。', '去镜窖北墙解线影锁台，再点台座 ▼ 收黑匣。', '在 proj_n 解 su_rule 后空手点 hs_m_rule 收 black_box。'),
    m('any', looted('hs_m_rule', 'black_box'), flag('blackBoxOnAltar'), '把黑胶片匣供到黑丝绒祭台上。', '选中黑胶片匣，点镜窖北墙左侧的黑丝绒祭台。', 'hs(hs_m_altar, black_box)。'),
    m('any', null, flag('sl_mirror_open'), '星符铜柜里收着残页五。', '在镜窖北墙右下看铜柜顶牌三符号，开星符铜锁直接拿残页五。', '点 hs_m_coffer 打开 sl_mirror 并解开。'),
    m('any', flag('lensUnlocked'), function (s) { return s.flags.looted_hs_m_negative_true_seal; }, '蓝滤光能照出底片铁架夹层的秘印。', '在镜窖北墙开灵视，空手点底片铁架一次露出秘印，再空手点 ▼ 收走。', 'lens on → hs(hs_m_negative) → hs(hs_m_negative) → lens off。'),
    m('any', looted('hs_m_negative', 'true_seal'), flag('sealPlaced'), '真底秘印该供上祭台。', '选中背包里的真底秘印，点镜窖北墙的黑丝绒祭台。', 'hs(hs_m_altar, true_seal)。'),
    m('any', function (s) { return s.flags.blackBoxOnAltar && s.flags.projOn && all6(s); }, flag('endingSeen_normal'), '六座机关、黑匣、投影都齐了，先点「散场」。', '空手点镜窖北墙黑丝绒祭台打开面板，选普通结局「散场」，结算卡点「回到门前」。', 'hs(hs_m_altar) → confirmEnd normal → 结算卡点「回到门前」（归真必须先散场回来做仪式）。'),
    m('any', flag('afterSeal'), function (s) { return s.flags.looted_hs_m_altar_ash_reel || s.flags.ashSoaked; }, '回来后的祭台台阶上多了一卷余烬胶片。', '空手点镜窖北墙黑丝绒祭台，收走祭台上的 ▼ 余烬胶片。', '当前就在 proj_n 时直接 hs(hs_m_altar) 领走 ash_reel。'),
    m('any', flag('afterSeal'), flag('ashSoaked'), '余烬胶片要泡进显影液槽洗出残帧。', '把余烬胶片拿到镜窖东墙的暗红显影液槽浸泡。', '去 proj_e 用 ash_reel 点 hs_c_bath。'),
    m('any', flag('ashSoaked'), function (s) { return s.flags.looted_hs_c_bath_burn_frame || s.flags.afterFilmShown; }, '药液里浮出了透光的残帧。', '空手点显影液槽的 ▼ 徽章收走透光残帧。', '在 proj_e 空手点 hs_c_bath 收 burn_frame。'),
    m('any', function (s) { return s.flags.ashSoaked && (s.flags.looted_hs_c_bath_burn_frame || s.flags.afterFilmShown); }, flag('afterFilmShown'), '把透光残帧装进大盘放映机放出真相。', '在镜窖东墙用透光残帧点大盘放映机。', '在 proj_e 用 burn_frame 点 hs_p_projector（afterFilmShown=true）。'),
    m('any', function (s) { return s.flags.afterFilmShown && s.flags.afterSeal; }, flag('endingSeen_true'), '封后仪式已完成，核对清单开「归真」。', '回镜窖北墙祭台点开面板切「归真」标签：若秘印或残页未齐按清单补齐，全绿即可开。', '条件：先散场回来 + 残帧放映 + 5 残页 + 真底秘印供台；全齐后点「归真」。')
  ];

  // 普通结局后点「回到门前」才触发：祭台露出余烬胶片
  RL.ON_RETURN_ENDING_GAME = function (s) {
    s.flags.afterSeal = true;
    RL.revealLoot(s, 'hs_m_altar', ['ash_reel']);
  };
  RL.ON_RETURN_ENDING_LINES = function (s) {
    if (s.flags.afterFilmShown) return [{ who: 'narr', text: '幕布上的残影终于完整。' }];
    return [
      { who: 'narr', text: '散场的锣响过了，祭台上却多了一卷胶片。' },
      { who: 'narr', text: '余烬胶片还没烧透。' }
    ];
  };

  RL.ENDING_CHECK = function (s, which) {
    var base = all6(s) && !!s.flags.blackBoxOnAltar && !!s.flags.projOn;
    if (which === 'true') {
      return { ok: !!(base && s.flags.afterSeal && s.flags.afterFilmShown && s.pages.length >= 5 && s.flags.sealPlaced) };
    }
    return { ok: base };
  };

  RL.endingRequirements = function (s, which) {
    function row(ic, lbl, num, ok) {
      return { html: ic + '<span class="end-lbl">' + lbl + '</span>' + (num ? '<span class="end-num">' + num + '</span>' : ''), ok: !!ok };
    }
    var gearIc = '<svg viewBox="0 0 40 40" width="28" height="28" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="20" r="12" fill="#c99a4b" stroke="#1d1407" stroke-width="3"/><circle cx="20" cy="20" r="5" fill="#1d1407"/></svg>';
    var boxIc = '<svg viewBox="0 0 40 40" width="28" height="28" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="13" width="28" height="21" rx="2" fill="#201c24" stroke="#e0b45c" stroke-width="2.5"/><rect x="5" y="9" width="30" height="6" rx="1" fill="#2f2a36" stroke="#e0b45c" stroke-width="2"/></svg>';
    var projIc = '<svg viewBox="0 0 40 40" width="28" height="28" xmlns="http://www.w3.org/2000/svg"><circle cx="15" cy="13" r="7" fill="none" stroke="#e0b45c" stroke-width="2.5"/><rect x="7" y="21" width="19" height="13" rx="2" fill="#2c3732" stroke="#e0b45c" stroke-width="2.5"/><polygon points="26,23 38,18 38,34 26,31" fill="#fff3c4" opacity=".85"/></svg>';
    if (which !== 'true') {
      var n = pzCount(s);
      return [
        row(gearIc, '六座机关', n + '/6', n === 6),
        row(boxIc, '黑胶片匣供台', s.flags.blackBoxOnAltar ? '1/1' : '', !!s.flags.blackBoxOnAltar),
        row(projIc, '舞台投影亮起', '', !!s.flags.projOn)
      ];
    }
    var loopIc = '<svg viewBox="0 0 40 40" width="28" height="28" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="20" r="12" fill="none" stroke="#f0cf7c" stroke-width="3"/><polygon points="33,20 24,14 24,26" fill="#f0cf7c"/></svg>';
    var filmIc = '<svg viewBox="0 0 40 40" width="28" height="28" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="9" width="28" height="22" rx="2" fill="#2a1e15" stroke="#f0cf7c" stroke-width="2.5"/><rect x="12" y="13" width="16" height="14" fill="#fff3c4"/><polygon points="20,15 25,23 15,23" fill="#2c8fd6"/></svg>';
    var pageIc = '<svg viewBox="0 0 40 40" width="28" height="28" xmlns="http://www.w3.org/2000/svg"><rect x="9" y="5" width="22" height="30" rx="2" fill="#efe3c2" stroke="#3b2b14" stroke-width="2.5"/><line x1="14" y1="13" x2="26" y2="13" stroke="#8a241a" stroke-width="2.5"/><line x1="14" y1="20" x2="26" y2="20" stroke="#8a241a" stroke-width="2.5"/></svg>';
    var sealIc = '<svg viewBox="0 0 40 40" width="28" height="28" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="20" r="14" fill="#8a241a" stroke="#e8bd62" stroke-width="3"/><polygon points="20,11 28,25 12,25" fill="#7ce4ff"/></svg>';
    var pN = s.pages.length;
    return [
      row(loopIc, '先散场并回来一次', '', !!s.flags.afterSeal),
      row(filmIc, '显影残帧已放映', '', !!s.flags.afterFilmShown),
      row(pageIc, '五张残页', pN + '/5', pN >= 5),
      row(sealIc, '真底秘印供台', '', !!s.flags.sealPlaced)
    ];
  };

  RL.getObjectiveCustom = function (s) {
    if (s.flags.afterSeal) {
      if (!s.flags.ashSoaked) return '祭坛取烬片泡显影';
      if (!s.flags.afterFilmShown) return '残帧装进放映机';
      if (s.pages.length < 5 || !s.flags.sealPlaced) return '集残页供秘印';
      return '回祭坛点「归真」';
    }
    if (!s.flags.dl_ticket_open) return '数票孔开票房锁';
    if (!s.flags.lensUnlocked) return '制蓝滤光镜';
    if (!s.flags.filmDeveloped) return '拼母片泡显影液';
    if (!s.flags.projOn) return '装母片开投影';
    if (!s.flags.blackBoxOnAltar) return '黑匣供上祭台';
    if (s.pages.length < 5 || !s.flags.sealPlaced) return '集残页供秘印';
    return '去祭坛先「散场」';
  };
})(typeof window !== 'undefined' ? window : globalThis);
