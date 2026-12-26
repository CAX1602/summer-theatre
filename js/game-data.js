/* 夏相《影戏院》静态数据表：道具、视角环、热点表、锁、残页、结局元数据 */
(function (root) {
  'use strict';
  var RL = root.RL;

  RL.GAME_ID = 'summer-theatre';
  RL.SAVE_KEY = 'quad_save_summer_theatre_v1';
  RL.LENS_ITEM = 'blue_lens';
  RL.START_SCENE = 'foyer';
  RL.START_VIEW = 'foyer_n';

  RL.ITEMS = {
    blue_glass: { name: '蓝玻璃片', short: '蓝玻片', desc: '与黄铜镜框合成滤光镜', back: '像把湖水冻成了一块冰。' },
    brass_rim: { name: '黄铜镜框', short: '铜镜框', desc: '可镶蓝玻璃的空镜框', back: '内圈有细细的卡槽。' },
    blue_lens: { name: '蓝滤光镜', short: '蓝透镜', desc: '点右上灵视显出隐藏底字', back: '隔着它看，影子比人清楚。' },
    knife: { name: '皮影刻刀', short: '刻刀', desc: '雕空白坯皮影的刻刀', back: '刃口薄得像一片纸。' },
    puppet_blank: { name: '白坯皮影', short: '白坯偶', desc: '未刻花的牛皮皮影坯', back: '对着光看是暖黄色。' },
    puppet_carved: { name: '素刻皮影', short: '素皮影', desc: '刻好关节还缺一张脸', back: '没有脸，演不了戏。' },
    face_red: { name: '红脸谱', short: '红脸谱', desc: '朱砂红脸可与素偶组合', back: '朱砂红得发亮。' },
    puppet_red: { name: '红面皮影', short: '红面偶', desc: '献给哑伶换取铁钩', back: '红面一笑，台下无声。' },
    face_ink: { name: '墨脸谱', short: '墨脸谱', desc: '墨勾脸谱可贴纹章门', back: '黑墨里藏着白线。' },
    pole: { name: '挑影长竿', short: '长竹竿', desc: '可与铁钩头合成钩杆', back: '操偶师挑灯影用的老竹竿。' },
    hook_head: { name: '铁钩头', short: '铁钩头', desc: '能与长竹竿绑成长钩', back: '钩尖磨得很亮。' },
    long_hook: { name: '长柄钩', short: '长柄钩', desc: '伸进乐池勾出沉底物', back: '够得着深坑底下的东西。' },
    key_stair: { name: '暗梯铜钥', short: '铜钥匙', desc: '开舞台侧暗梯铜锁', back: '钥匙柄刻着四级台阶。' },
    reel_a: { name: '半盘胶片甲', short: '半片甲', desc: '半盘胶片可与乙盘拼接', back: '断口在第三十六格。' },
    reel_b: { name: '半盘胶片乙', short: '半片乙', desc: '半盘胶片可与甲盘拼接', back: '齿孔上还沾着显影盐。' },
    reel_full: { name: '完整母片', short: '母片', desc: '需到剪接室显影液浸泡', back: '接好了，但画面还没显出来。' },
    reel_dev: { name: '显影母片', short: '显影片', desc: '装进放映机房大盘机', back: '每一格里都是同一个影子。' },
    black_box: { name: '黑胶片匣', short: '黑漆匣', desc: '供上镜窖黑丝绒祭台', back: '沉得像装了一整段黑夜。' },
    true_seal: { name: '真底秘印', short: '秘印', desc: '嵌上祭台开启真结局', back: '只在蓝玻璃后睁眼的东西。' }
  };

  RL.PERMANENT_TOOLS = [{ id: RL.LENS_ITEM, flag: 'lensUnlocked', noteId: 'lens_note' }];

  var rooms = [
    ['foyer', '剧院门厅'], ['aud', '观众大厅'], ['proj', '放映机房'],
    ['cut', '剪接室'], ['puppet', '皮影工坊'], ['mirror', '镜窖祭台']
  ];
  var dirs = [['n', '·北'], ['e', '·东'], ['s', '·南'], ['w', '·西']];
  RL.VIEWS = {}; RL.VIEW_DEFAULT = {};
  rooms.forEach(function (r) {
    RL.VIEW_DEFAULT[r[0]] = r[0] + '_n';
    dirs.forEach(function (d, i) {
      var prev = dirs[(i + 3) % 4][0], next = dirs[(i + 1) % 4][0];
      RL.VIEWS[r[0] + '_' + d[0]] = {
        room: r[0], title: r[1] + d[1],
        left: r[0] + '_' + prev, right: r[0] + '_' + next
      };
    });
  });

  RL.VIEW_HS = {
    foyer_n: ['hs_f_to_aud', 'hs_f_playbill', 'hs_f_rings', 'hs_f_tube', 'hs_f_to_cut'],
    foyer_e: ['hs_f_cabinet', 'hs_f_box', 'hs_f_mirror_e'],
    foyer_s: ['hs_f_drape', 'hs_f_table', 'hs_f_coat'],
    foyer_w: ['hs_f_niche', 'hs_f_notice', 'hs_f_crates'],
    aud_n: ['hs_a_stage_stair', 'hs_a_pit', 'hs_a_shadow'],
    aud_e: ['hs_a_bench_e', 'hs_a_usher_e', 'hs_a_to_proj'],
    aud_s: ['hs_a_to_foyer', 'hs_a_seat', 'hs_a_mime', 'hs_a_poster_back'],
    aud_w: ['hs_a_program', 'hs_a_bench_w', 'hs_a_gramophone'],
    proj_n: ['hs_p_cans', 'hs_p_hexbeam', 'hs_p_reel_shelf'],
    proj_e: ['hs_p_bench', 'hs_p_projector', 'hs_p_lamp'],
    proj_s: ['hs_p_to_aud', 'hs_p_desk', 'hs_p_valve'],
    proj_w: ['hs_p_film_rack', 'hs_p_gauge', 'hs_p_to_mirror'],
    cut_n: ['hs_c_bath', 'hs_c_weight', 'hs_c_shelf'],
    cut_e: ['hs_c_table', 'hs_c_bins', 'hs_c_to_puppet'],
    cut_s: ['hs_c_to_foyer', 'hs_c_splicer', 'hs_c_barrel'],
    cut_w: ['hs_c_frames', 'hs_c_cabinet', 'hs_c_bottles'],
    puppet_n: ['hs_u_blank', 'hs_u_counter', 'hs_u_wall_puppets'],
    puppet_e: ['hs_u_ink_face', 'hs_u_face_door', 'hs_u_tools'],
    puppet_s: ['hs_u_to_cut', 'hs_u_dye_bench', 'hs_u_fan'],
    puppet_w: ['hs_u_leather', 'hs_u_mask_cab', 'hs_u_to_mirror'],
    mirror_n: ['hs_m_altar', 'hs_m_rule', 'hs_m_negative', 'hs_m_gate'],
    mirror_e: ['hs_m_to_puppet', 'hs_m_mirror_e', 'hs_m_coffer'],
    mirror_s: ['hs_m_to_proj', 'hs_m_mirror_s', 'hs_m_basin'],
    mirror_w: ['hs_m_mirror_b', 'hs_m_mirror_w', 'hs_m_to_aud']
  };

  RL.LOOT_PLACE = {
    hs_f_rings: '日晷天窗铜盘',
    hs_f_box: '票房收银铁盒',
    hs_a_shadow: '皮影叠影灯箱',
    hs_a_mime: '哑伶的白瓷盘',
    hs_a_pit: '乐池铁栏杆缺口',
    hs_p_hexbeam: '铜镜分光校准台',
    hs_c_weight: '配重天平底座',
    hs_u_counter: '联动计数齿轮柜',
    hs_u_mask_cab: '脸谱符印抽屉柜',
    hs_m_rule: '线影窗花锁台座',
    hs_m_negative: '祭台侧底片铁架'
  };

  RL.TOOL_RULES = {
    knife: function (s) { return !!s.flags.puppetCarved; },
    face_ink: function (s) { return !!s.flags.inkDoorOpen; },
    long_hook: function (s) { return !!s.flags.pitHooked; },
    key_stair: function (s) { return !!s.flags.stairUnlocked; }
  };

  RL.DLOCKS = {
    dl_ticket: {
      title: '票房铜锁', len: 3, answer: [4, 8, 1], flag: 'dl_ticket_open',
      revealHs: 'hs_f_box', revealItems: ['knife'], initDigits: [0, 0, 0],
      hints: ['票箱旁的墙上挂着一排打孔票根。', '数票根上三格圆孔的个数，从左到右。', '圆孔数是 4、8、1。']
    },
    dl_cut: {
      title: '剪接门锁', len: 3, answer: [3, 1, 5], flag: 'dl_cut_open',
      initDigits: [0, 0, 0],
      hints: ['锁盘上有蓝色镀层，普通光下看不清字。', '戴上蓝滤光镜开灵视，看门厅南墙（背墙）浮出的荧光数。', '蓝荧光写的是 3、1、5。']
    }
  };

  RL.SLOCKS = {
    sl_mask: {
      title: '脸谱符锁', symbols: ['moon', 'eye', 'sun', 'wave'], answer: ['moon', 'eye', 'sun'],
      flag: 'sl_mask_open', revealHs: 'hs_u_mask_cab', revealItems: ['face_red'], initVals: ['wave', 'wave', 'wave'],
      hints: ['工坊西墙挂着一条牛皮横幅，画着三个记号。', '从左往右看横幅：先是月牙，再是眼睛，最后太阳。', '顺序：月亮、眼睛、太阳。']
    },
    sl_mirror: {
      title: '星符铜锁', symbols: ['diamond', 'tri', 'wave', 'star'], answer: ['diamond', 'tri', 'wave'],
      flag: 'sl_mirror_open', initVals: ['star', 'star', 'star'],
      hints: ['镜柜上方铜牌刻着三个纹章；舞台投影亮起时幕布上也有。', '依次是菱形、三角、波纹。', '顺序：菱形、三角、波纹。'],
      customSuccess: function (s) {
        s.flags.pg5 = true;
        var ev = RL.evSay('镜柜暗格弹开，滑出一页薄纸。');
        RL.pushPageNote(s, ev, 5);
        return ev;
      }
    }
  };

  function iconSvg(inner) {
    return '<svg viewBox="0 0 260 48" width="260" height="48" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  var joint = '<g fill="#c99b63" stroke="#2b1b0e" stroke-width="2.5"><circle cx="30" cy="24" r="13"/><circle cx="66" cy="24" r="13"/><circle cx="102" cy="24" r="13"/><circle cx="30" cy="24" r="3" fill="#2b1b0e"/><circle cx="66" cy="24" r="3" fill="#2b1b0e"/><circle cx="102" cy="24" r="3" fill="#2b1b0e"/><path d="M30 11 L66 11 M30 37 L102 37" stroke="#8a241a" stroke-width="3"/></g>';
  var sprocket = '<g fill="#e8dab6"><rect x="134" y="6" width="8" height="6"/><rect x="150" y="6" width="8" height="6"/><rect x="166" y="6" width="8" height="6"/><rect x="182" y="6" width="8" height="6"/><rect x="198" y="6" width="8" height="6"/><rect x="214" y="6" width="8" height="6"/><rect x="134" y="36" width="8" height="6"/><rect x="150" y="36" width="8" height="6"/><rect x="166" y="36" width="8" height="6"/><rect x="182" y="36" width="8" height="6"/><rect x="198" y="36" width="8" height="6"/><rect x="214" y="36" width="8" height="6"/></g><rect x="130" y="13" width="96" height="22" fill="#8a241a" stroke="#2b1b0e" stroke-width="2"/>';

  RL.PAGE_TOTAL = 5;
  RL.PAGES = {
    1: { title: '残页一', iconsHTML: function () { return iconSvg(joint + '<circle cx="196" cy="24" r="15" fill="#b33124" stroke="#2b1b0e" stroke-width="3"/>'); }, text: '红脸入偶，献与哑伶。' },
    2: { title: '残页二', iconsHTML: function () { return iconSvg(sprocket + '<circle cx="196" cy="24" r="7" fill="#6fd8ea"/>'); }, text: '双半合片，入液显影。' },
    3: { title: '残页三', iconsHTML: function () { return iconSvg('<circle cx="40" cy="24" r="17" fill="#3aa8e8" stroke="#c99a4b" stroke-width="5"/><text x="140" y="34" font-size="28" fill="#7ce4ff" font-family="Georgia">315</text>'); }, text: '蓝玻入铜，方见背字。' },
    4: { title: '残页四', iconsHTML: function () { return iconSvg('<ellipse cx="36" cy="24" rx="15" ry="19" fill="#1c1714" stroke="#c99a4b" stroke-width="3"/><path d="M28 18 L34 22 M44 18 L38 22" stroke="#e8dab6" stroke-width="3"/><rect x="160" y="6" width="44" height="36" fill="none" stroke="#c99a4b" stroke-width="3"/>'); }, text: '墨面贴门，门后藏页。' },
    5: { title: '残页五', iconsHTML: function () { return iconSvg('<polygon points="40,8 56,36 24,36" fill="#d4a24e"/><polygon points="130,10 148,24 130,38 112,24" fill="#7ce4ff"/><path d="M 196 18 Q 206 8 216 18 T 236 18" stroke="#e8dab6" stroke-width="4" fill="none"/>'); }, text: '秘印归坛，影戏归真。' }
  };

  RL.pageMergeHTML = function (s) {
    return '<div style="text-align:center;padding:6px 0">' +
      '<svg viewBox="0 0 320 90" width="320" height="90" xmlns="http://www.w3.org/2000/svg">' +
      '<circle cx="56" cy="45" r="30" fill="#2c8fd6" fill-opacity=".55" stroke="#f0cf7c" stroke-width="5"/>' +
      '<text x="170" y="58" font-size="40" font-weight="bold" fill="#7ce4ff" font-family="Georgia">682</text>' +
      '<polygon points="272,22 294,34 272,46 250,34" fill="#5c5566" stroke="#e0b45c" stroke-width="2"/>' +
      '</svg><p style="margin:4px 0;font-size:14px;color:#e8dab6">五页合一：蓝滤光下取真底秘印，供于镜窖祭台。</p></div>';
  };
  RL.ON_ALL_PAGES = function (s, ev) {
    s.flags.pagesMerged = true;
    ev.push({ t: 'say', lines: [{ who: 'narr', text: '五页拼拢，纸背透出蓝光。' }] });
  };

  RL.WHO_NAMES = { mime: '哑伶' };
  RL.ENDING_META = {
    gameKey: 'summer', code: '682', cubeColor: '#46404f', cubeName: '黑方块',
    confirmTitle: '影戏之门', normalLabel: '散场', trueLabel: '归真', backLabel: '再看',
    normalEndTitle: '散场之后', trueEndTitle: '底片背面',
    normalEndDesc: '戏散了，影子还坐在第一排。', trueEndDesc: '你翻过底片，看见了被剪掉的那一相。',
    codeLabel: '夏相密符', codeTip: '同站下一相自动继承；离线请记下这组三位密符。',
    otherHint: '集齐五页残页，在蓝滤光下寻得真底秘印，再回祭台可启真结局。',
    portalURL: 'https://cax1602.github.io/four-phases-lake/', portalLabel: '湖之四相总入口',
    seriesTag: '湖之四相 · 夏相 影戏院', returnView: 'mirror_n',
    nextURL: 'https://cax1602.github.io/autumn-abbey/', nextLabel: '下一相 · 沉钟院 ›'
  };

  RL.DOCS = {
    playbill: {
      title: '残破戏单',
      html: '<div style="text-align:center">' +
        '<svg viewBox="0 0 420 96" width="420" height="96" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="46" cy="48" r="28" fill="#3b2a1e" stroke="#c99a4b" stroke-width="4"/><circle cx="46" cy="48" r="9" fill="#c99a4b"/>' +
        '<path d="M88 48 L128 48 M118 38 L130 48 L118 58" stroke="#c99a4b" stroke-width="4" fill="none"/>' +
        '<path d="M150 24 L214 24 L206 70 L158 70 Z" fill="#3b2a1e" stroke="#c99a4b" stroke-width="3"/><path d="M154 38 Q166 30 178 38 T202 38" stroke="#6fd8ea" stroke-width="4" fill="none"/>' +
        '<path d="M228 48 L268 48 M258 38 L270 48 L258 58" stroke="#c99a4b" stroke-width="4" fill="none"/>' +
        '<rect x="290" y="24" width="52" height="48" fill="#2a2622" stroke="#c99a4b" stroke-width="3"/><polygon points="316,34 334,58 298,58" fill="#c99a4b"/>' +
        '<circle cx="386" cy="48" r="24" fill="#8a241a" stroke="#c99a4b" stroke-width="4"/><path d="M378 38 Q386 46 394 38" stroke="#f0cf7c" stroke-width="3" fill="none"/>' +
        '</svg><p style="font-size:14px;margin:4px 0">合片、显影、上机、幕亮。</p></div>'
    },
    notice: {
      title: '班规木牌',
      html: '<p style="margin:6px 0">一、票根孔数即箱码。</p><p style="margin:6px 0">二、白坯刻后配红脸。</p><p style="margin:6px 0">三、蓝镜照门，墨面贴龛。</p>'
    },
    program: {
      title: '后台场记板',
      html: '<p style="margin:6px 0">日晷出玻片，铜镜出框。</p><p style="margin:6px 0">叠影出长竿，天平出半片。</p><p style="margin:6px 0">红偶换铁钩，长钩钓胶片。</p>'
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
