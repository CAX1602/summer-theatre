/* 夏相《影戏院》特写版静态数据表：2 房 × 4 面 = 8 视角、右侧竖背包、8 特写柜、锁、残页与结局元数据 */
(function (root) {
  'use strict';
  var RL = root.RL = root.RL || {};

  RL.GAME_ID = 'summer-theatre';
  RL.SAVE_KEY = 'quad_save_summer_theatre_v2';
  RL.LENS_ITEM = 'blue_lens';
  RL.START_SCENE = 'foyer';
  RL.START_VIEW = 'foyer_n';
  RL.START_ITEMS = [];
  RL.UI_CFG = { verticalInventory: true, invPerCol: 6, closeUp: true, holdMs: 650, compass: true };
  RL.DESIGN_TARGET = { minViews: 8, minRooms: 2 };

  RL.SLOT_RECTS = {
    A: [80, 236, 184, 350],
    B: [286, 90, 210, 172],
    C: [286, 290, 210, 296],
    D: [522, 270, 250, 316],
    E: [798, 90, 222, 164],
    F: [798, 278, 222, 308]
  };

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
    key_stair: { name: '暗梯铜钥', short: '铜钥匙', desc: '开挂锁铁盒铜锁（特写里点锁）', back: '钥匙柄刻着四级台阶。' },
    reel_a: { name: '半盘胶片甲', short: '半片甲', desc: '半盘胶片可与乙盘拼接', back: '断口在第三十六格。' },
    reel_b: { name: '半盘胶片乙', short: '半片乙', desc: '半盘胶片可与甲盘拼接', back: '齿孔上还沾着显影盐。' },
    reel_full: { name: '完整母片', short: '母片', desc: '需到显影液槽浸泡显影', back: '接好了，但画面还没显出来。' },
    reel_dev: { name: '显影母片', short: '显影片', desc: '装进大盘放映机', back: '每一格里都是同一个影子。' },
    black_box: { name: '黑胶片匣', short: '黑漆匣', desc: '供上镜窖黑丝绒祭台', back: '沉得像装了一整段黑夜。' },
    true_seal: { name: '真底秘印', short: '秘印', desc: '嵌上祭台开启归真之路', back: '只在蓝玻璃后睁眼的东西。' },
    ash_reel: { name: '余烬胶片', short: '烬片', desc: '泡进显影液槽洗出残帧' },
    burn_frame: { name: '透光残帧', short: '残帧', desc: '装进大盘放映机放出真相' }
  };

  RL.PERMANENT_TOOLS = [{ id: 'blue_lens', flag: 'lensUnlocked', noteId: 'lens_note' }];

  // 两房：foyer 门厅剧场（暖红丝绒），proj 镜窖后场（冷青机房釉砖）
  var roomSpec = [
    { room: 'foyer', prefix: 'foyer', roomName: '门厅剧场', dot: '#e3a857' },
    { room: 'proj', prefix: 'proj', roomName: '镜窖后场', dot: '#6fd8ea' }
  ];
  var dirCN = { n: '北', e: '东', s: '南', w: '西' };
  var hsTable = {
    foyer_n: ['hs_a_pit', 'hs_mask_banner', 'cab_puppet', 'hs_a_shadow', 'hs_ticket_holes', 'hs_u_mask_cab'],
    foyer_e: ['door_to_back', 'hs_f_playbill', 'hs_f_box', 'cab_poster', 'hs_f_mirror_e', 'hs_a_seat'],
    foyer_s: ['hs_f_drape', 'hs_f_notice', 'cab_prop', 'hs_u_counter', 'hs_f_coat', 'cab_rope'],
    foyer_w: ['cab_usher', 'hs_a_gramophone', 'hs_f_rings', 'hs_a_mime', 'hs_blue_clue', 'hs_u_face_door'],
    proj_n: ['cab_mirror_cab', 'hs_m_negative', 'hs_m_altar', 'hs_m_rule', 'hs_code_682', 'hs_m_coffer'],
    proj_e: ['hs_p_projector', 'cab_film_tin', 'hs_c_bath', 'hs_p_hexbeam', 'hs_p_lamp', 'cab_stair_box'],
    proj_s: ['hs_c_table', 'hs_c_frames', 'hs_c_splicer', 'hs_c_weight', 'hs_program_board', 'hs_c_barrel'],
    proj_w: ['door_to_foyer', 'hs_p_gauge', 'hs_film_archive', 'hs_p_bench', 'hs_lens_mural', 'hs_p_valve']
  };
  RL.VIEWS = {}; RL.VIEW_DEFAULT = { foyer: 'foyer_n', proj: 'proj_w' }; RL.VIEW_HS = {};
  roomSpec.forEach(function (rs) {
    var order = ['n', 'e', 's', 'w'];
    order.forEach(function (d, i) {
      var id = rs.prefix + '_' + d;
      RL.VIEWS[id] = {
        room: rs.room,
        title: rs.roomName + ' · ' + dirCN[d],
        dir: d, roomDot: rs.dot,
        left: rs.prefix + '_' + order[(i + 3) % 4],
        right: rs.prefix + '_' + order[(i + 1) % 4]
      };
      RL.VIEW_HS[id] = hsTable[id].slice();
    });
  });

  function twoDrawers(items0, pages0, items1, pages1) {
    return [
      { key: 'd0', kind: 'drawer', rect: [392, 172, 496, 108], pullDy: 20, items: items0 || [], pages: pages0 || [] },
      { key: 'd1', kind: 'drawer', rect: [392, 342, 496, 108], pullDy: 20, items: items1 || [], pages: pages1 || [] }
    ];
  }
  RL.ZOOMABLE = {
    cab_puppet: {
      label: '皮影道具柜', color: '#7a4b2a', wall: '#4a1712', box: [356, 108, 568, 400],
      parts: twoDrawers(['puppet_blank'], [], [], [])
    },
    cab_poster: {
      label: '海报立柜', color: '#6e2a20', wall: '#4a1712', box: [356, 108, 568, 400],
      parts: twoDrawers([], [1], [], [])
    },
    cab_prop: {
      label: '道具木箱', color: '#5d4128', wall: '#4a1712', box: [356, 108, 568, 400],
      parts: twoDrawers([], [3], [], [])
    },
    cab_rope: {
      label: '缆绳空箱', color: '#4d3824', wall: '#4a1712', box: [356, 108, 568, 400],
      parts: twoDrawers([], [], [], [])
    },
    cab_usher: {
      label: '引座员高柜', color: '#5e2620', wall: '#4a1712', box: [356, 108, 568, 400],
      parts: twoDrawers([], [2], [], [])
    },
    cab_mirror_cab: {
      label: '镜窖高立柜', color: '#3f6c70', wall: '#16383d', box: [356, 108, 568, 400],
      parts: twoDrawers([], [], [], [])
    },
    cab_film_tin: {
      label: '片盒铁皮壁盒', color: '#4e6b6d', wall: '#16383d', box: [386, 152, 508, 250], legH: 34,
      parts: [{ key: 'd0', kind: 'drawer', rect: [424, 212, 432, 108], pullDy: 20, items: [], pages: [] }]
    },
    cab_stair_box: {
      label: '挂锁铁盒', color: '#3d4c4f', wall: '#16383d', box: [356, 108, 568, 400],
      lockFlag: 'stairUnlocked', itemUnlock: { item: 'key_stair', flag: 'stairUnlocked' },
      parts: twoDrawers(['face_ink'], [], [], [])
    }
  };

  RL.LOOT_PLACE = {
    hs_a_pit: '乐池铁栏缺口',
    hs_a_shadow: '皮影叠影灯箱',
    hs_f_box: '票房收银铁盒',
    hs_u_mask_cab: '脸谱符锁铜箱',
    hs_u_counter: '联动计数齿轮台',
    hs_f_rings: '日晷四环铜台',
    hs_a_mime: '哑伶白瓷盘',
    hs_m_rule: '线影窗花锁台',
    hs_m_negative: '镜窖底片铁架',
    hs_m_altar: '黑丝绒祭台',
    hs_c_bath: '剪接显影液槽',
    hs_p_hexbeam: '六方铜镜校准台',
    hs_c_weight: '双盘配重天平'
  };

  RL.TOOL_RULES = {
    knife: function (s) { return !!s.flags.puppetCarved; },
    face_ink: function (s) { return !!s.flags.inkDoorOpen; },
    long_hook: function (s) { return !!s.flags.pitHooked; }
  };

  RL.DLOCKS = {
    dl_ticket: {
      title: '票房铜锁', len: 3, answer: [4, 8, 1], flag: 'dl_ticket_open',
      revealHs: 'hs_f_box', revealItems: ['knife'], initDigits: [0, 0, 0],
      hints: [
        '密码是门厅北墙右上那三排打孔票根的圆孔数。',
        '去门厅北墙右上找三排圆孔，从左到右数每排几个孔。',
        '三排孔数是 4、8、1。'
      ]
    }
  };
  RL.SLOCKS = {
    sl_mask: {
      title: '脸谱符锁', symbols: ['moon', 'eye', 'sun', 'wave'], answer: ['moon', 'eye', 'sun'],
      flag: 'sl_mask_open', revealHs: 'hs_u_mask_cab', revealItems: ['face_red'], initVals: ['wave', 'wave', 'wave'],
      hints: [
        '看门厅北墙那张牛皮横幅上的三枚符号。',
        '横幅从左往右画着月牙、眼睛、太阳。',
        '顺序：月亮、眼睛、太阳。'
      ]
    },
    sl_mirror: {
      title: '星符铜锁', symbols: ['diamond', 'tri', 'wave', 'star'], answer: ['diamond', 'tri', 'wave'],
      flag: 'sl_mirror_open', initVals: ['star', 'star', 'star'],
      hints: [
        '看镜窖北墙右下星符铜柜顶部的小铜牌三符号。',
        '铜柜正上方铜牌刻着菱形、三角、波纹。',
        '依次拨成菱形、三角、波纹。'
      ],
      customSuccess: function (s) {
        s.flags.pg5 = true;
        var ev = RL.evSay('星符铜柜暗格弹开，滑出一页薄纸。');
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
    normalEndDesc: '戏散了，影子还坐在第一排。点「回到门前」回剧院看看。',
    trueEndDesc: '你翻过底片，看见了被剪掉的那一相。',
    normalNote: '归真须先「散场」：回来后祭坛取余烬胶片，泡显影液再放映。',
    trueNote: '下面条件全部打勾后，「归真」即点亮可开。',
    codeLabel: '夏相密符', codeTip: '同站下一相自动继承；离线请记下这组三位密符。',
    otherHint: '归真须先散场一次，点「回到门前」完成散后仪式再来。',
    portalURL: 'https://cax1602.github.io/four-phases-lake/', portalLabel: '湖之四相总入口',
    seriesTag: '湖之四相 · 夏相 影戏院', returnView: 'proj_n',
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
      html: '<p style="margin:6px 0">一、票根孔数即箱码。</p><p style="margin:6px 0">二、白坯刻后配红脸。</p><p style="margin:6px 0">三、蓝镜照影，墨面贴龛。</p>'
    },
    program: {
      title: '后台场记板',
      html: '<div style="font-size:15px;line-height:1.8;text-align:center"><p style="margin:6px 0">日晷出蓝玻，铜镜出框；</p><p style="margin:6px 0">叠影出长竿，天平出半片；</p><p style="margin:6px 0">红偶换铁钩，长钩钓沉片。</p></div>'
    }
  };

  RL.INTRO_LINES = [
    { who: 'narr', text: '夏。日头白得发狠。' },
    { who: 'narr', text: '戏院的红幕自己开了。' },
    { who: 'narr', text: '台上没人，影子已满座。' }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
