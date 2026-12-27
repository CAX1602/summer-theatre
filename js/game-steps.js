/* 夏相《影戏院》特写版声明式通关：普通结局（先验证归真被拦）→ 回门前 → 封后仪式 → 归真 */
(function (root) {
  'use strict';
  var RL = root.RL = root.RL || {};
  var S = [];
  function face(v) { S.push({ op: 'face', view: v }); }
  function hs(id, item) { S.push(item ? { op: 'hs', id: id, item: item } : { op: 'hs', id: id }); }
  function solve(k) { S.push({ op: 'solve', id: k }); }
  function comb(a, b) { S.push({ op: 'comb', a: a, b: b }); }
  function cuE(id) { S.push({ op: 'cuEnter', id: id }); }
  function pull(key, expLock) { S.push(expLock ? { op: 'cuPull', key: key, expectLocked: true } : { op: 'cuPull', key: key }); }
  function take(key, id) { S.push(id !== undefined ? { op: 'cuTake', key: key, id: id } : { op: 'cuTake', key: key }); }
  function unlock(item) { S.push({ op: 'cuUnlock', item: item }); }
  function exit() { S.push({ op: 'cuExit' }); }
  function dm(w) { S.push({ op: 'dlock', which: w }); }
  function sm(w) { S.push({ op: 'slock', which: w }); }
  function cm() { S.push({ op: 'closeModal' }); }
  function lens(b) { S.push({ op: 'lens', on: b }); }
  function fold() { S.push({ op: 'invFold' }); }
  function sv() { S.push({ op: 'saveLoad' }); }
  function shot(n) { S.push({ op: 'shot', name: n }); }
  function chk(o) { S.push(Object.assign({ op: 'check' }, o)); }

  // 1. 门厅剧场北墙：横幅、票根孔、皮影道具柜（上格白坯 + 空下格）、叠影台长竿、脸谱符锁红脸
  hs('hs_mask_banner');
  hs('hs_ticket_holes');
  cuE('cab_puppet'); pull('d0'); take('d0', 'puppet_blank'); pull('d1'); exit();
  hs('hs_a_shadow'); solve('su_shadow'); hs('hs_a_shadow');
  hs('hs_u_mask_cab'); sm('sl_mask'); hs('hs_u_mask_cab');

  // 2. 门厅西墙：引座员高柜残页 2 + 日晷四环拿蓝玻璃片
  face('foyer_w');
  cuE('cab_usher'); pull('d0'); take('d0'); exit();
  hs('hs_f_rings'); solve('su_rings'); hs('hs_f_rings');

  // 3. 门厅东墙：戏单文档、票根孔密码开票房铁盒拿刻刀、海报立柜残页 1
  face('foyer_e');
  hs('hs_f_playbill'); cm();
  hs('hs_f_box'); dm('dl_ticket'); hs('hs_f_box');
  cuE('cab_poster'); pull('d0'); take('d0'); exit();

  // 4. 门厅南墙：计数齿轮台拿铜钥（包内 6 件）、道具木箱残页 3、缆绳全空箱
  face('foyer_s');
  hs('hs_u_counter'); solve('su_counter'); hs('hs_u_counter');
  cuE('cab_prop'); pull('d0'); take('d0'); exit();
  cuE('cab_rope'); pull('d0'); shot('cu-empty-rope-box'); exit();

  // 5. 穿唯一互通门去后场（落 proj_w），南墙配重天平收胶片乙 → 包内 7 件测 >6 折叠与读档
  face('foyer_e'); hs('door_to_back');
  chk({ view: 'proj_w' });
  face('proj_s');
  hs('hs_c_weight'); solve('su_weight'); hs('hs_c_weight');
  fold(); shot('inv-folded-6plus1'); fold();
  sv();

  // 6. 镜窖东墙：六方铜镜台拿铜镜框、片盒单抽全空铁盒、挂锁铁盒特写解锁全流程拿墨脸谱
  face('proj_e');
  hs('hs_p_hexbeam'); solve('su_hexbeam'); hs('hs_p_hexbeam');
  cuE('cab_film_tin'); pull('d0'); shot('cu-film-tin-empty'); exit();
  cuE('cab_stair_box');
  pull('d0', true);
  shot('cu-locked-stair-box');
  unlock('key_stair');
  pull('d0');
  take('d0', 'face_ink');
  shot('cu-stair-box-open');
  exit();

  // 7. 组合蓝滤光镜与皮影红面偶
  comb('brass_rim', 'blue_glass');
  comb('knife', 'puppet_blank');
  comb('puppet_carved', 'face_red');
  chk({ item: 'puppet_red', flag: 'lensUnlocked' });

  // 8. 穿门回门厅：献哑伶换铁钩、合长钩钓乐池胶片甲、灵视看隐字墙、墨脸贴石龛取残页 4
  face('proj_w'); hs('door_to_foyer');
  face('foyer_w');
  hs('hs_a_mime', 'puppet_red');
  hs('hs_a_mime');
  comb('pole', 'hook_head');
  face('foyer_n');
  hs('hs_a_pit', 'long_hook');
  hs('hs_a_pit');
  face('foyer_w');
  lens(true);
  hs('hs_blue_clue');
  shot('lens-blue-clue-on');
  lens(false);
  hs('hs_blue_clue');
  hs('hs_u_face_door', 'face_ink');
  hs('hs_u_face_door');
  chk({ pages: 4 });

  // 9. 拼母片、显影、装机开投影
  face('foyer_e'); hs('door_to_back');
  comb('reel_a', 'reel_b');
  face('proj_e');
  hs('hs_c_bath', 'reel_full');
  hs('hs_p_projector', 'reel_dev');
  hs('hs_p_projector');
  chk({ flag: 'projOn' });

  // 10. 镜窖北墙：黑匣、星符柜残页 5、灵视底片秘印供台、看空柜、读档与 ≤6 件背包折叠
  face('proj_n');
  hs('hs_m_rule'); solve('su_rule'); hs('hs_m_rule');
  hs('hs_m_coffer'); sm('sl_mirror');
  lens(true);
  hs('hs_m_negative');
  hs('hs_m_negative');
  lens(false);
  hs('hs_m_altar', 'black_box');
  hs('hs_m_altar', 'true_seal');
  cuE('cab_mirror_cab'); pull('d0'); exit();
  chk({ pages: 5, flag: 'blackBoxOnAltar' });
  sv();
  fold(); fold();

  // 11. 普通结局：面板亮暗检查 → 归真被拦且不跳动 → 散场 → 结算卡
  hs('hs_m_altar');
  shot('confirm-normal-lit-true-dim');
  S.push({ op: 'tryEndBlocked', which: 'true' });
  shot('confirm-true-blocked-list');
  S.push({ op: 'confirmEnd', which: 'normal' }, { op: 'cinemaSkip' });
  RL.STEPS = S;

  // 封后仪式（测试器已自动 cinemaBack 落到 returnView = proj_n）
  var T = [];
  function tHs(id, item) { T.push(item ? { op: 'hs', id: id, item: item } : { op: 'hs', id: id }); }
  tHs('hs_m_altar');                                  // 收祭台台阶上的 ▼ 余烬胶片
  T.push({ op: 'check', item: 'ash_reel' });
  tHs('hs_m_altar');                                  // 空手点开结局面板
  T.push({ op: 'tryEndBlocked', which: 'true' });      // 光回来不泡洗残帧仍开不了归真
  T.push({ op: 'closeModal' });
  T.push({ op: 'face', view: 'proj_e' });
  tHs('hs_c_bath', 'ash_reel');                        // 余烬胶片泡显影液
  T.push({ op: 'check', flag: 'ashSoaked' });
  tHs('hs_c_bath');                                    // 亲手点 ▼ 收透光残帧
  T.push({ op: 'check', item: 'burn_frame' });
  tHs('hs_p_projector', 'burn_frame');                 // 残帧装进大盘放映机
  T.push({ op: 'check', flag: 'afterFilmShown' });
  T.push({ op: 'shot', name: 'afterfilm-projector' });
  T.push({ op: 'face', view: 'proj_n' });
  tHs('hs_m_altar');
  T.push({ op: 'shot', name: 'confirm-true-lit-both' });
  T.push({ op: 'confirmEnd', which: 'true' });
  T.push({ op: 'cinemaSkip' });
  RL.STEPS_TRUE = T;
})(typeof window !== 'undefined' ? window : globalThis);
