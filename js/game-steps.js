/* 夏相《影戏院》声明式通关步骤：RL.STEPS（普通结局）与 RL.STEPS_TRUE（真结局） */
(function (root) {
  'use strict';
  var RL = root.RL;
  function f(v) { return { op: 'face', view: v }; }
  function h(id, item) { return item ? { op: 'hs', id: id, item: item } : { op: 'hs', id: id }; }
  function cb(a, b) { return { op: 'comb', a: a, b: b }; }
  function sol(pl, hsId) { return [h(hsId), { op: 'solve', id: pl }]; }
  function dl(w, hsId) { return [h(hsId), { op: 'dlock', which: w }]; }
  function sl(w, hsId) { return [h(hsId), { op: 'slock', which: w }]; }

  RL.STEPS = [].concat(
    // 1. 门厅：海报筒残页一、日晷四环 -> 蓝玻璃片、票房铜锁 -> 刻刀
    [h('hs_f_playbill'), { op: 'closeModal' }],
    [h('hs_f_tube')],
    sol('su_rings', 'hs_f_rings'),
    [h('hs_f_rings'), f('foyer_e')],
    dl('dl_ticket', 'hs_f_box'),
    [h('hs_f_box'), f('foyer_n')],

    // 2. 门厅 -> 观众厅：残页二、哑伶第一句、叠影台 -> 挑影长竿
    [h('hs_f_to_aud')],
    [h('hs_a_seat'), h('hs_a_mime'), f('aud_n')],
    sol('su_shadow', 'hs_a_shadow'),
    [h('hs_a_shadow'), f('aud_e'), h('hs_a_to_proj')],

    // 3. 放映机房：残页三、铜镜阵 -> 黄铜镜框 -> 合蓝滤光镜、首次读档
    [h('hs_p_cans')],
    sol('su_hexbeam', 'hs_p_hexbeam'),
    [h('hs_p_hexbeam'), cb('brass_rim', 'blue_glass')],
    [{ op: 'lens', on: true }, { op: 'lens', on: false }, { op: 'saveLoad' }],

    // 4. 回门厅：蓝滤光看南墙 315，开剪接室门密码锁
    [f('proj_s'), h('hs_p_to_aud'), f('aud_s'), h('hs_a_to_foyer')],
    [{ op: 'lens', on: true }, f('foyer_s'), { op: 'lens', on: false }, f('foyer_n')],
    dl('dl_cut', 'hs_f_to_cut'),
    [h('hs_f_to_cut')],

    // 5. 剪接室：配重天平 -> 半盘胶片乙、第二次场景读档，进皮影工坊
    sol('su_weight', 'hs_c_weight'),
    [h('hs_c_weight'), { op: 'saveLoad' }],
    [f('cut_e'), h('hs_c_to_puppet')],

    // 6. 皮影工坊：白坯、计数轮铜钥、脸谱符锁红脸谱、刻偶换红脸
    [h('hs_u_blank')],
    sol('su_counter', 'hs_u_counter'),
    [h('hs_u_counter'), f('puppet_w')],
    sl('sl_mask', 'hs_u_mask_cab'),
    [h('hs_u_mask_cab'), cb('puppet_blank', 'knife'), cb('puppet_carved', 'face_red')],
    [f('puppet_e'), h('hs_u_ink_face'), h('hs_u_face_door', 'face_ink'), h('hs_u_face_door')],
    [{ op: 'check', pages: 4 }],

    // 7. 回观众厅：红面偶献哑伶 -> 铁钩头 -> 合长柄钩 -> 乐池勾胶片甲、铜钥开暗梯
    [f('puppet_s'), h('hs_u_to_cut'), f('cut_s'), h('hs_c_to_foyer'), h('hs_f_to_aud')],
    [h('hs_a_mime', 'puppet_red'), h('hs_a_mime'), h('hs_a_mime')],
    [cb('pole', 'hook_head'), f('aud_n')],
    [h('hs_a_pit', 'long_hook'), h('hs_a_pit')],
    [h('hs_a_stage_stair', 'key_stair'), cb('reel_a', 'reel_b')],

    // 8. 剪接室显影 -> 放映机房装片并点亮投影
    [f('aud_s'), h('hs_a_to_foyer'), h('hs_f_to_cut'), h('hs_c_bath', 'reel_full')],
    [f('cut_s'), h('hs_c_to_foyer'), h('hs_f_to_aud'), f('aud_e'), h('hs_a_to_proj'), f('proj_e')],
    [h('hs_p_projector', 'reel_dev'), h('hs_p_projector')],

    // 9. 镜窖：线影锁 -> 黑胶片匣供祭台、星符铜锁 -> 残页五，开普通结局
    [f('proj_w'), h('hs_p_to_mirror')],
    sol('su_rule', 'hs_m_rule'),
    [h('hs_m_rule'), h('hs_m_altar', 'black_box'), f('mirror_e')],
    sl('sl_mirror', 'hs_m_coffer'),
    [{ op: 'check', pages: 5 }, f('mirror_n')],
    [{ op: 'check', flag: 'projOn' }, { op: 'check', flag: 'blackBoxOnAltar' }],
    [h('hs_m_gate'), { op: 'confirmEnd', which: 'normal' }, { op: 'cinemaSkip' }]
  );

  // 从普通结局「回到门前」后：returnView = mirror_n，背包与全部 flag 保留
  RL.STEPS_TRUE = [
    { op: 'lens', on: true },
    h('hs_m_negative'),
    h('hs_m_negative'),
    { op: 'lens', on: false },
    h('hs_m_altar', 'true_seal'),
    { op: 'check', pages: 5, flag: 'sealPlaced' },
    h('hs_m_gate'),
    { op: 'confirmEnd', which: 'true' },
    { op: 'cinemaSkip' }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
