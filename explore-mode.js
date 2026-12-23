/**
 * explore-mode.js ── 探索模式（獨立檔案，放在與遊戲 html 同一層）
 * 使用主程式的：state、save()、syncUI()、syncAchDot()、toast()、currentHeroSkin()、ACH_CHAINS。
 * 存檔放在 state.explore，跟主程式一起儲存。
 */
(function () {
  'use strict';

  /* ══════════ 關卡表：[地圖名稱, [小怪×3], 首領]，順序就是關卡編號 ══════════ */
  const PHASES = ['第一階段：凡塵與初入道途', '第二階段：靈脈宗門與秘境試煉', '第三階段：荒古禁地與渡劫飛昇路', '第四階段：初入仙界・天庭外域', '第五階段：仙域秘境與神將試煉', '第六階段：聖人道場與三十三重天']; // 每 10 關一個階段
  const STAGES = [
    ['青牛村後山', ['採藥野猴', '斑斕毒蛛', '狂躁山豬'], '山君・赤目虎'], // 1
    ['落霞竹林', ['青竹蛇', '迷霧山魈', '落葉妖童'], '竹林劍客・柳無痕'], // 2
    ['黑風寨', ['持刀山賊', '放哨獵犬', '淬毒弓手'], '黑風寨主・獨眼龍'], // 3
    ['亂葬崗', ['遊蕩孤魂', '腐屍行者', '食腐烏鴉'], '百鬼夜行・白骨精怪'], // 4
    ['碧水寒潭', ['鐵甲河蟹', '噬血水蛭', '幻形水鬼'], '潭底蛟龍・墨鱗'], // 5
    ['百草藥谷', ['噬靈蟲', '荊棘藤妖', '迷幻花靈'], '藥王谷叛徒・毒手藥師'], // 6
    ['荒廢古剎', ['破敗木偶', '邪化武僧', '誦經怨靈'], '魔化羅漢・金剛怒目'], // 7
    ['赤鐵礦洞', ['嗜血蝙蝠', '岩甲穿山甲', '爆裂火蜥'], '地底炎魔・熔岩巨獸'], // 8
    ['斷魂崖', ['疾風獵鷹', '懸崖石怪', '墮落劍修'], '崖底劍魂・無名氏'], // 9
    ['雲霧外門試煉場', ['機關木人', '試煉靈傀', '護陣石獅'], '外門執事・鐵面判官'], // 10
    ['紫竹靈園', ['靈氣仙鶴', '護園道童', '噬靈竹鼠'], '靈園守衛・青鸞妖將'], // 11
    ['千機傀儡坊', ['自爆機關鳥', '銅甲力士', '連弩木偶'], '千機老人・玄鐵神傀'], // 12
    ['烈焰焚天谷', ['火焰精靈', '炙熱炎狼', '熔火鴉王'], '三足金烏殘魂・炎陽'], // 13
    ['極北玄冰窟', ['冰晶雪怪', '寒霜冰蠶', '冰魄幽魂'], '萬年冰魄・雪女妖后'], // 14
    ['萬毒沼澤', ['五彩毒蟾', '瘴氣腐尸', '嗜血蚊群'], '五毒教主・萬蠱之王'], // 15
    ['古劍塚', ['殘破飛劍', '劍意幽靈', '護塚石俑'], '萬劍歸宗・劍魔獨孤'], // 16
    ['幻音迷林', ['魅惑狐妖', '攝魂樹精', '音律花妖'], '九尾天狐・蘇妲己（幻影）'], // 17
    ['天雷淬體峰', ['雷電雲獸', '引雷銅人', '紫電飛廉'], '雷劫化身・九天神雷將'], // 18
    ['血煞魔淵', ['嗜血魔修', '白骨戰士', '怨念血靈'], '血海魔君・冥河老祖'], // 19
    ['太古藏經閣', ['墨汁書靈', '護法金甲', '陣法幻象'], '掃地神僧・無相尊者'], // 20
    ['龍骨荒原', ['亡靈骨龍', '荒原沙蟲', '墮落龍裔'], '太古龍魂・燭九陰（分身）'], // 21
    ['無盡沙海', ['流沙巨人', '黃金聖甲蟲', '幻影沙盜'], '樓蘭古國・不朽法老王'], // 22
    ['九幽黃泉路', ['勾魂無常', '忘川水鬼', '彼岸花妖'], '幽冥鬼帝・酆都大帝（投影）'], // 23
    ['星辰隕落谷', ['星光元素', '隕鐵魔像', '虛空行者'], '星辰守護者・天罡星君'], // 24
    ['涅槃鳳凰巢', ['浴火神鳥', '梧桐樹靈', '烈焰護法'], '不死神凰・焚天聖女'], // 25
    ['空間裂縫', ['虛空掠食者', '扭曲影魔', '混亂法則體'], '空間領主・虛無吞炎'], // 26
    ['上古神魔戰場', ['不滅戰魂', '殘缺神兵', '墮落天使'], '戰神殘念・刑天（無首戰魂）'], // 27
    ['時間長河支流', ['歲月蠕蟲', '過去幻影', '未來鏡像'], '時光守衛・歲月輪迴使'], // 28
    ['登仙階', ['心魔幻象', '護道天兵', '雷劫靈獸'], '守門天將・二郎顯聖真君（法相）'], // 29
    ['南天門（下界終點）', ['巡天力士', '仙界律令使', '雲端神獸'], '鎮守天王・托塔李天王（分靈）'], // 30
    ['洗仙池', ['淨塵水靈', '仙露錦鯉', '護池仙娥'], '洗仙池使・凈水仙子'], // 31
    ['天河水軍營', ['巡河蝦兵', '披甲蟹將', '弱水精靈'], '天河統帥・捲簾大將（化身）'], // 32
    ['御馬監', ['踏雲天馬', '烈焰赤兔', '牧馬仙官'], '齊天大聖・弼馬溫（殘影）'], // 33
    ['蟠桃園', ['偷桃靈猴', '仙桃樹精', '巡園力士'], '蟠桃園主・王母侍女（青鳥）'], // 34
    ['廣寒月宮', ['搗藥玉兔', '桂花花靈', '月華冰衛'], '月宮仙子・嫦娥（幻相）'], // 35
    ['兜率宮丹房', ['扇火童子', '炸爐丹靈', '葫蘆精怪'], '煉丹仙官・金角大王（分靈）'], // 36
    ['披香殿', ['香火願靈', '焚香銅鶴', '琉璃燈奴'], '司香星君・太白金星（化身）'], // 37
    ['凌霄寶殿外廊', ['黃金力士', '玉階石龍', '執戟天兵'], '殿前護法・王靈官'], // 38
    ['斬仙台', ['執法天將', '劫雷鎖鏈', '隕仙怨魂'], '監斬神官・巨靈神'], // 39
    ['瑤池仙境', ['瓊漿玉靈', '仙鶴舞者', '瑞獸麒麟'], '瑤池聖母・西王母（法相）'], // 40
    ['太陽星宮', ['金烏火鴉', '日冕精靈', '焚陽神衛'], '太陽星君・東皇太一（殘魂）'], // 41
    ['二十八宿星陣', ['奎木狼魂', '亢金龍影', '畢月烏靈'], '紫微大帝・北極星君'], // 42
    ['雷部正神殿', ['雷公力士', '電母幻影', '霹靂雷獸'], '九天應元・雷聲普化天尊'], // 43
    ['瘟部行宮', ['散瘟童子', '毒瘴仙蟲', '疫病怨靈'], '瘟部正神・呂岳（分身）'], // 44
    ['蓬萊仙島', ['滄海巨龜', '扶桑樹妖', '蓬萊劍仙'], '東華帝君・純陽祖師（化身）'], // 45
    ['方丈仙山', ['幻海蜃龍', '雲霧仙鶴', '棋盤石傀'], '仙山隱士・南極仙翁'], // 46
    ['瀛洲丹海', ['弱水蛟龍', '珊瑚晶怪', '蓬萊藥靈'], '丹道宗師・赤腳大仙'], // 47
    ['灌江口神廟', ['哮天犬靈', '梅山六聖影', '草頭神兵'], '清源妙道・二郎真君（本尊投影）'], // 48
    ['四大天王殿', ['魔禮青劍魂', '魔禮紅傘靈', '魔禮海琵琶音'], '多聞天王・魔禮壽（花狐貂合體）'], // 49
    ['天庭武曲庫', ['神兵劍靈', '戰甲傀儡', '破軍戰魂'], '武曲星君・關聖帝君（仙魂）'], // 50
    ['碧遊宮外陣', ['截教劍仙', '萬仙陣旗', '異獸坐騎'], '截教門徒・多寶道人'], // 51
    ['玉虛宮雲海', ['闡教金仙影', '杏黃旗靈', '白鶴童子'], '闡教副教主・燃燈道人'], // 52
    ['八景宮玄關', ['太極陰陽魚', '紫氣道童', '金剛琢影'], '玄都大法師・太清傳人'], // 53
    ['西方極樂蓮池', ['八部天龍影', '金剛護法', '功德金蓮'], '佛門尊者・如來法相（化身）'], // 54
    ['五莊觀人參園', ['清風明月影', '地書殘頁', '鎮元石靈'], '地仙之祖・鎮元大仙'], // 55
    ['火雲洞三皇殿', ['上古人族戰魂', '八卦陣靈', '神農百草靈'], '人皇法相・軒轅黃帝（劍意）'], // 56
    ['媧皇宮補天台', ['五彩神石靈', '煉石火靈', '造化泥偶'], '造化聖母・女媧娘娘（一縷神念）'], // 57
    ['誅仙劍陣', ['戮仙劍氣', '陷仙幻魔', '絕仙雷光'], '誅仙劍靈・通天教主（劍意化身）'], // 58
    ['紫霄宮外圍', ['鴻蒙紫氣靈', '蒲團道韻', '混沌頑石'], '道祖童子・昊天上帝（年輕法相）'], // 59
    ['三十三重天・天門關', ['天道執法者', '因果線靈', '劫運魔像'], '天道化身・鴻鈞（一絲投影）'], // 60
  ];

  /* ══════════ 設定區：名稱與數值都在這裡改 ══════════ */
  const CFG = {
    areaCount: STAGES.length,
    mapName: n => STAGES[n - 1][0],
    areaName: n => `第${n}關・${STAGES[n - 1][0]}`,
    phaseName: n => PHASES[Math.floor((n - 1) / 10)],
    monsterName: (area, i) => STAGES[area - 1][1][i], // i＝0～2
    bossName: area => STAGES[area - 1][2],
    defaultHeroName: '主角',

    hero: { hp: 100, atk: 10, crit: 0, cdmg: 100, def: 5, spd: 10 }, // crit、cdmg 單位是 %
    perPoint: { hp: 10, atk: 1, crit: 0.2, cdmg: 1, def: 1, spd: 0.3 },
    critCap: 75, // 爆擊率上限 %；一般模式神器「嗜血匕首」每級再 +1%（滿級 85%）
    cdmgCap: 1000, // 爆擊傷害上限 %
    spdCap: 100,
    pointsPerLevel: 5,
    expToNext: level => 50 * level,

    monster: { hp: 30, atk: 8, def: 4, spd: 8 }, // 第 1 關
    growth: { hp: 1.55, atk: 1.43, def: 1.48 },    // 每關血、攻、防各自的倍率
    boss: { hp: 5, atk: 1.5, def: 1.5 },          // 王＝同關小怪的倍數
    exp: 15, expGrowth: 1.33,                     // 第 1 關小怪經驗、每關倍率
    bossExpMul: area => 10 + area,

    attackInterval: spd => 30 / spd,              // 秒
    countRate: [[1, 0.53], [2, 0.43], [3, 0.04]], // 小怪隻數機率
    exploreGain: [3, 10],                         // 每隻小怪 +0.3%～1%（單位 0.1%）

    drop: {
      stone: area => [1, Math.max(1, Math.floor(area / 2))], runeChance: 0.1, gemChance: 0.1,
      foodChance: 0.4, food: [1, 3], // 只有小怪掉糧食、草藥；同一隻怪只會掉其中一種（糧食 40%、草藥 40%、都沒有 20%）
      herbChance: 0.4, herb: area => { const k = Math.floor((area - 1) / 10); return [1 + k, 3 + k]; }, // 草藥數量：每 10 關上下限各 +1（第 11 關 2～4）
      bossAgain: 0.005, // 已打過王的區域，每場遭遇王的機率
      bossStone: 20, bossGem: 50, bossRune: area => 10 + 10 * area,
    },
    achGem: area => 60 + 40 * area,
    caveAchGem: lv => 100 + 50 * lv, // 洞府成就：每升 1 級一項
    caveAchMax: 500,
    enhAchStep: 3, // 強化成就：生命、攻擊、防禦各自每 3 級一項
    enhAchGem: lv => 100 + 10 * lv,

    cave: {
      baseRegen: 5, regenPerLv: 5, statMul: 1.1, // 每級 ×1.1（累乘）
     
      regenHpPerLv: 0.001, // 每級每秒再回復生命上限的 0.1%
      cost: n => ({ stone: 50 + 20 * n, rune: 14 * n, wood: 20 * n, steel: 10 * n, gem: 200 + 20 * n }), // n＝要升到的等級
    },
    // 洞府強化：每級 ×1.02（累乘），與洞府加成連乘。cost 的 n＝要升到的等級
    enhanceMul: 1.02,
    enhance: {
      hp: n => ({ gem: 25 + 5 * n, wood: 4 * n }),
      def: n => ({ gem: 45 + 5 * n, steel: 2 * n }),
      atk: n => ({ gem: 45 + 5 * n, rune: n }),
    },
    worker: { max: 12, cost: n => 100 * n, cycle: 10, food: 10, wood: 2, steel: 1, rune: 1, stone: 2, herb: 3, runeWood: 1, eat: 1 }, // 每人每輪產量；runeWood＝做 1 次符文消耗的靈材；eat＝每人每輪吃的糧食

    // 煉丹：熟練度 0→1 級需 expFirst，之後每級多 expStep；成功率＝rate＋rateLv×煉丹等級（上限 100）
    alch: {
      expFirst: 50, expStep: 25,
      pills: [ // lv＝煉丹等級限制；auto＝回洞府時生命比例低於此值自動使用；failExp、winExp＝失敗／成功獲得的熟練度範圍
        { id: 'heal', name: '回血丹', lv: 0, herb: 5, heal: 0.1, rate: 80, rateLv: 1, auto: 0.9, failExp: [1, 3], winExp: [3, 5] },
        { id: 'spring', name: '回春丹', lv: 1, herb: 10, heal: 0.3, rate: 70, rateLv: 1, auto: 0.7, failExp: [2, 4], winExp: [5, 9] },
        { id: 'yuan', name: '歸元丹', lv: 3, herb: 30, base: 'def', rate: 50, rateLv: 3, failExp: [4, 8], winExp: [9, 15] },
        { id: 'marrow', name: '洗髓丹', lv: 3, herb: 30, base: 'atk', rate: 50, rateLv: 3, failExp: [4, 8], winExp: [9, 15] },
      ],
    },

    // 商店：cost 付出、get 獲得（鑽石與探索資源都可以當成本）
    shop: [
      { cost: { gem: 50 }, get: { stone: 1000 } },
      { cost: { stone: 1000 }, get: { rune: 30 } },
      { cost: { stone: 1000 }, get: { steel: 40 } },
      { cost: { stone: 1000 }, get: { herb: 60 } },
      { cost: { stone: 1000 }, get: { wood: 80 } },
      { cost: { stone: 1000 }, get: { food: 160 } },
    ],

    // 戰鬥移動：radius＝方框中心的碰撞半徑（兩個中心至少相距 2 倍）、speed＝每秒像素、pause＝到點後停留秒數
    move: { radius: 50, speed: [45, 80], pause: [0.1, 0.6] },

    moveTime: 0.4, winTime: 1.4, loseTime: 1.4, // winTime、loseTime：打完停留秒數，讓傷害數字看得清楚
    bgm: { fight: ['BGM-explore.mp3', 'BGM-battle.mp3'], boss: ['BGM-boss.mp3', 'BGM-demon.mp3'], cave: ['BGM-cave.mp3', 'BGM-explore.mp3', 'BGM-battle.mp3'] },
  };
  const RES_NAME = { food: '糧食', herb: '草藥', stone: '靈石', rune: '符文', wood: '靈材', steel: '鋼鐵', gem: '鑽石' };
  const STAT_NAME = { hp: '生命', atk: '攻擊', crit: '爆擊率', cdmg: '爆擊傷害', def: '防禦', spd: '速度' };
  const STATS = Object.keys(STAT_NAME);
  const JOBS = ['food', 'herb', 'stone', 'wood', 'steel', 'rune']; // 採集工作（畫面順序）
  const RES_ORDER = ['food', 'herb', 'stone', 'rune', 'wood', 'steel']; // 採集分頁的資源順序
  const svg = body => `<svg class="ex-ico" viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
  const ENHANCE = ['hp', 'atk', 'def']; // 強化項目（畫面順序）
  const JOB_ICON = {
    stone: svg('<path d="M12 2l5 6-2 13H9L7 8z" fill="#38bdf8" stroke="#0369a1" stroke-width="1"/><path d="M7 11l-4 4 2 6h4zM17 11l4 4-2 6h-4z" fill="#7dd3fc" stroke="#0369a1" stroke-width="1"/><path d="M12 2v19M7 8l5 3 5-3" stroke="#e0f2fe" stroke-width=".9" fill="none"/>'),
    food: svg('<path d="M12 22V9" stroke="#a3a13a" stroke-width="1.8"/><g fill="#f5c542" stroke="#a87f14" stroke-width=".8"><ellipse cx="12" cy="5" rx="2.2" ry="3.5"/><ellipse cx="8" cy="10" rx="2.2" ry="3.5" transform="rotate(-35 8 10)"/><ellipse cx="16" cy="10" rx="2.2" ry="3.5" transform="rotate(35 16 10)"/><ellipse cx="8" cy="16" rx="2.2" ry="3.5" transform="rotate(-35 8 16)"/><ellipse cx="16" cy="16" rx="2.2" ry="3.5" transform="rotate(35 16 16)"/></g>'),
    herb: svg('<path d="M12 22V10" stroke="#3f7d2a" stroke-width="1.8" fill="none"/><path d="M12 14C6 14 3 10 3 5c6 0 9 3 9 9z" fill="#4ade80" stroke="#166534" stroke-width="1"/><path d="M12 11c0-5 3-8 9-8 0 5-3 8-9 8z" fill="#86efac" stroke="#166534" stroke-width="1"/>'),
    gem: svg('<path d="M6 3h12l4 6-10 12L2 9z" fill="#22d3ee" stroke="#0e7490" stroke-width="1"/><path d="M2 9h20M9 3l-2 6 5 12 5-12-2-6" stroke="#cffafe" stroke-width=".9" fill="none"/>'),
    wood: svg('<path d="M7 6h11a4 6 0 0 1 0 12H7z" fill="#8b5a2b"/><path d="M10 10h8M9 14h7" stroke="#5c3a1a" stroke-width="1.3" fill="none"/><ellipse cx="7" cy="12" rx="4.5" ry="6" fill="#e0b277" stroke="#8b5a2b" stroke-width="1.5"/><ellipse cx="7" cy="12" rx="2" ry="3" fill="none" stroke="#8b5a2b"/>'),
    steel: svg('<path d="M7 7h10l2 5H5z" fill="#f1f5f9"/><path d="M5 12h14l3 7H2z" fill="#aab4c0"/><path d="M8 8.5h5" stroke="#fff" stroke-width="1.3"/>'),
    rune: svg('<path d="M12 2l8 5v10l-8 5-8-5V7z" fill="#7c3aed" stroke="#c4b5fd" stroke-width="1.5"/><path d="M10 7v10M10 8l5 3-5 3" stroke="#fff" stroke-width="1.6" fill="none"/>'),
  };
  const workerTotal = w => w.idle + JOBS.reduce((t, k) => t + w[k], 0);

  /* ══════════ 存檔 ══════════ */
  const num = (v, d) => (Number.isFinite(v) && v >= 0 ? v : d);
  const checked = new WeakSet();
  const completed = a => a.boss && a.p >= 1000;
  function data() {
    let e = state.explore;
    if (e && checked.has(e)) return e;
    e = state.explore = Object.assign({ level: 1, exp: 0, auto: false, name: CFG.defaultHeroName, area: 1, unlocked: 1, cave: 0, gather: 0, retreat: null, autoPill: true }, e);
    e.alloc = Object.assign({ hp: 0, atk: 0, crit: 0, cdmg: 0, def: 0, spd: 0 }, e.alloc);
    if (e.alloc.cdmg > cdmgMaxPoints()) e.alloc.cdmg = 0; // 舊存檔爆擊傷害超過上限：重置該項，點數退回可分配
    e.res = Object.assign({ food: 0, herb: 0, stone: 0, rune: 0, wood: 0, steel: 0 }, e.res);
    e.workers = Object.assign({ food: 0, herb: 0, stone: 0, wood: 0, steel: 0, rune: 0, idle: 0 }, e.workers);
    e.enh = Object.assign({ hp: 0, atk: 0, def: 0 }, e.enh);
    e.alch = Object.assign({ lv: 0, exp: 0 }, e.alch);
    e.stock = Object.assign({ heal: 0, spring: 0 }, e.stock); // 煉好的回血丹、回春丹庫存
    e.pill = Object.assign({ atk: 0, def: 0 }, e.pill); // 丹藥永久增加的基礎值
    e.areas = Array.isArray(e.areas) ? e.areas : [];
    for (let i = 0; i < CFG.areaCount; i++) e.areas[i] = Object.assign({ p: 0, boss: false }, e.areas[i]); // p：探索度（0～1000＝0%～100%）
    // done：這一關是否已自動前進過（舊存檔裡已完成的關卡視為前進過，回頭刷不會被帶走）
    e.areas.forEach(a => { if (a.done === undefined) a.done = completed(a); });
    e.level = Math.max(1, Math.round(num(e.level, 1)));
    e.unlocked = Math.min(CFG.areaCount, Math.max(1, Math.round(num(e.unlocked, 1))));
    e.area = Math.min(e.unlocked, Math.max(1, Math.round(num(e.area, 1))));
    // 王已打敗、下一關還沒開（例如舊版只有 10 關的存檔）→ 直接開放；探索滿 100% 才跟著前進
    while (e.unlocked < CFG.areaCount && e.areas[e.unlocked - 1].boss) {
      if (e.area === e.unlocked && completed(e.areas[e.area - 1])) { e.area++; e.retreat = null; }
      e.unlocked++;
    }
    checked.add(e);
    return e;
  }

  /* ══════════ 能力值 ══════════ */
  const totalPoints = () => CFG.pointsPerLevel * (data().level - 1) + Math.max(0, Math.round(state.ach.points || 0));
  const spentPoints = () => STATS.reduce((t, k) => t + data().alloc[k], 0);
  const freePoints = () => totalPoints() - spentPoints();
  const spdMaxPoints = () => Math.ceil((CFG.spdCap - CFG.hero.spd) / CFG.perPoint.spd);
  const cdmgMaxPoints = () => Math.ceil((CFG.cdmgCap - CFG.hero.cdmg) / CFG.perPoint.cdmg);
  const critMaxPoints = () => Math.ceil((critCap() - CFG.hero.crit) / CFG.perPoint.crit - 1e-9);
  // 某能力最多能投幾點；爆擊率 0 時爆擊傷害不能再加
  function maxPoints(k) {
    if (k === 'spd') return spdMaxPoints();
    if (k === 'crit') return critMaxPoints();
    if (k === 'cdmg') return data().alloc.crit ? cdmgMaxPoints() : data().alloc.cdmg;
    return Infinity;
  }
  // 神器「伏魔劍」：基礎攻擊 + 神器總等級 × 伏魔劍等級 × 0.5%（200 級時＝神器總等級）；視為基礎值，會一起乘洞府與強化
  const relicAtk = () => (typeof relicLv === 'function' ? relicTotalLevel() * relicLv('fumo') * 0.5 / 100 : 0);
  // 神器「不朽玄甲令」：基礎防禦 + 累計答對 × 神器等級 × 0.5%（200 級時＝累計答對數）；視為基礎值，會一起乘洞府與強化
  // relicImmortalReduce 在主程式，已是 0.5% 的算法
  const relicDef = () => (typeof relicImmortalReduce === 'function' ? relicImmortalReduce() : 0);
  const relicBase = k => (k === 'atk' ? relicAtk() : k === 'def' ? relicDef() : 0);
  // 神器「嗜血匕首」（代號 blood）：爆擊率上限＋神器等級 %
  const critCap = () => CFG.critCap + (typeof relicLv === 'function' ? relicLv('blood') : 0);
  const round1 = v => Math.round(v * 10) / 10;
  function heroStats() {
    const e = data(), m = Math.pow(CFG.cave.statMul, e.cave);
    const raw = k => CFG.hero[k] + CFG.perPoint[k] * e.alloc[k] + (e.pill[k] || 0) + relicBase(k); // 丹藥、神器是基礎值，會一起乘洞府與強化
    const boosted = k => Math.round(raw(k) * m * Math.pow(CFG.enhanceMul, e.enh[k])); // 連乘後才四捨五入
    return {
      hp: boosted('hp'), atk: boosted('atk'), def: boosted('def'),
      spd: Math.min(CFG.spdCap, round1(raw('spd'))),
      crit: round1(Math.min(critCap(), raw('crit'))), // 不受洞府加成
      cdmg: Math.min(CFG.cdmgCap, raw('cdmg')),
    };
  }
  const regen = () => CFG.cave.baseRegen + CFG.cave.regenPerLv * data().cave + heroStats().hp * data().cave * CFG.cave.regenHpPerLv;
  function addPoint(k, n) {
    const e = data();
    n = Math.min(n, freePoints());
    n = Math.min(n, maxPoints(k) - e.alloc[k]);
    if (n <= 0) return false;
    e.alloc[k] += n;
    return true;
  }
  // 自動分配：每次把 1 點加到目前投入最少的能力
  function autoAllocate() {
    const e = data();
    let changed = false;
    while (freePoints() > 0) {
      const k = STATS.filter(s => e.alloc[s] < maxPoints(s)).sort((a, b) => e.alloc[a] - e.alloc[b])[0];
      if (!addPoint(k, 1)) break;
      changed = true;
    }
    return changed;
  }

  function monsterStats(area, isBoss) {
    const s = {};
    ['hp', 'atk', 'def'].forEach(k => { s[k] = Math.round(Math.round(CFG.monster[k] * Math.pow(CFG.growth[k], area - 1)) * (isBoss ? CFG.boss[k] : 1)); });
    const spd = CFG.monster.spd + (area - 1);
    s.spd = Math.min(CFG.spdCap, isBoss ? spd + area : spd);
    const exp = Math.round(CFG.exp * Math.pow(CFG.expGrowth, area - 1));
    s.exp = isBoss ? exp * CFG.bossExpMul(area) : exp;
    return s;
  }
  const damage = (atk, def) => Math.max(1, atk - def);
  // 主角傷害：（攻擊［已含伏魔劍］× 爆傷）－敵人防禦，至少 1
  function heroDamage(hs, def, crit) {
    return damage(crit ? Math.round(hs.atk * hs.cdmg / 100) : hs.atk, def);
  }

  /* ══════════ 執行中的狀態（不存檔） ══════════ */
  const rt = { running: false, phase: 'idle', t: 0, hp: null, foes: [], target: 0, heroCd: 0, boss: false, fightId: 0, home: true, log: '在洞府休息中' };

  const log = msg => { rt.log = msg; };
  function setPhase(p, t) { rt.phase = p; rt.t = t || 0; if (p === 'rest') rt.pillDone = false; }

  function start() {
    if (rt.running) return;
    rt.running = true;
    rt.home = true;
    setPhase('rest');
    log('準備出發');
    render();
  }
  function stop() {
    if (!rt.running) return;
    rt.running = false;
    rt.home = true;
    rt.foes = []; rt.fightId++;
    setPhase('idle');
    log('返回洞府');
    save();
    render();
  }

  function spawn() {
    const e = data(), a = e.areas[e.area - 1];
    const boss = a.boss ? Math.random() < CFG.drop.bossAgain : (a.p >= 1000 || (a.p >= 800 && Math.random() < (a.p / 10 - 70) / 100));
    let count = 1;
    if (!boss) {
      let r = Math.random();
      for (const [n, rate] of CFG.countRate) { count = n; if ((r -= rate) < 0) break; }
    }
    rt.boss = boss;
    rt.foes = [];
    const kinds = [0, 1, 2]; // 抽過的就移除，同一場不重複
    for (let i = 0; i < count; i++) {
      const s = monsterStats(e.area, boss);
      rt.foes.push(Object.assign(s, { name: boss ? CFG.bossName(e.area) : CFG.monsterName(e.area, kinds.splice(Math.floor(Math.random() * kinds.length), 1)[0]), max: s.hp, cd: CFG.attackInterval(s.spd) }));
    }
    rt.body = newBody('hero', 0.26, 0.5);
    const ys = [[0.5], [0.28, 0.73], [0.18, 0.5, 0.82]][count - 1];
    rt.foes.forEach((f, i) => { f.body = newBody(boss ? 'boss' : 'foe', 0.75, ys[i]); });
    retarget();
    rt.heroCd = CFG.attackInterval(heroStats().spd);
    rt.fightId++;
    log(boss ? `${CFG.bossName(e.area)} 出現了！` : `遇到 ${count} 隻怪物`);
  }

  function onKill(f) {
    const e = data(), n = e.area, a = e.areas[n - 1], before = a.p;
    let gem = 0;
    if (rt.boss) {
      a.boss = true;
      a.p = Math.min(1000, a.p + 10);
      e.res.stone += CFG.drop.bossStone;
      e.res.rune += CFG.drop.bossRune(n);
      gem = CFG.drop.bossGem;
      log(`打敗 ${f.name}！靈石+${CFG.drop.bossStone}　符文+${CFG.drop.bossRune(n)}　💎+${gem}`);
      toast(`🧭 打敗 ${f.name}！`);
      if (n === e.unlocked && e.unlocked < CFG.areaCount) {
        e.unlocked++;
        e.retreat = null;
        toast(`🧭 開放 ${CFG.areaName(e.unlocked)}！可按 ▶ 前往`);
      }
    } else {
      const [lo, hi] = CFG.exploreGain;
      a.p = Math.min(1000, a.p + lo + Math.floor(Math.random() * (hi - lo + 1)));
      const [sLo, sHi] = CFG.drop.stone(n);
      const stone = sLo + Math.floor(Math.random() * (sHi - sLo + 1));
      e.res.stone += stone;
      const rune = Math.random() < CFG.drop.runeChance ? 1 : 0;
      e.res.rune += rune;
      if (Math.random() < CFG.drop.gemChance) gem = 1;
      // 糧食與草藥擇一：先擲糧食，沒中再擲草藥
      const roll = Math.random(), [fLo, fHi] = CFG.drop.food, [hLo, hHi] = CFG.drop.herb(n);
      const food = roll < CFG.drop.foodChance ? fLo + Math.floor(Math.random() * (fHi - fLo + 1)) : 0;
      const herb = !food && roll < CFG.drop.foodChance + CFG.drop.herbChance ? hLo + Math.floor(Math.random() * (hHi - hLo + 1)) : 0;
      e.res.food += food;
      e.res.herb += herb;
      log(`擊倒 ${f.name}　經驗+${f.exp}${food ? `　糧食+${food}` : ''}${herb ? `　草藥+${herb}` : ''}　靈石+${stone}${rune ? '　符文+1' : ''}${gem ? '　💎+1' : ''}`);
    }
    e.exp += f.exp;
    let up = 0;
    while (e.exp >= CFG.expToNext(e.level)) { e.exp -= CFG.expToNext(e.level); e.level++; up++; }
    if (up) toast(`🧭 探索等級提升到 Lv.${e.level}（能力值 +${up * CFG.pointsPerLevel}）`);
    if (e.auto) autoAllocate();
    if (gem) { state.gem += gem; }
    save();
    if (gem) syncUI();
    if (before < 1000 && a.p >= 1000) syncAchDot();
  }

  // 一場打完（勝利）後，決定下一場去哪一關
  function afterWin() {
    const e = data(), a = e.areas[e.area - 1];
    if (e.retreat) {
      if (e.level > e.retreat.level) {
        e.area = Math.min(e.unlocked, e.retreat.area);
        e.retreat = null;
        log(`升級了，回到 ${CFG.areaName(e.area)}`);
      }
    } else if (completed(a) && !a.done && e.area < e.unlocked) { // 王已打敗且探索 100% 才自動前進
      a.done = true;
      e.area++;
      log(`探索度 100%！前往 ${CFG.areaName(e.area)}`);
      toast(`🧭 前進到 ${CFG.areaName(e.area)}`);
    }
    save();
  }
  // 打輸：回洞府，改去上一關練到升 1 級
  function onDefeat() {
    const e = data();
    rt.home = true;
    if (e.area > 1) {
      e.retreat = { area: e.retreat ? e.retreat.area : e.area, level: e.level };
      e.area--;
      log(`戰敗！恢復後到 ${CFG.areaName(e.area)} 練到升級`);
    } else {
      log('戰敗！回洞府恢復');
    }
    save();
  }

  /* ══════════ 戰場移動：座標是戰場內的像素（方框中心），畫面沒開時也照算 ══════════ */
  // 戰場與方框大小：畫面開著時由 render() 依實際尺寸更新
  const box = { W: 360, H: 300, hero: { w: 106, h: 106 }, foe: { w: 106, h: 81 }, boss: { w: 126, h: 119 } };
  const rand = ([lo, hi]) => lo + Math.random() * (hi - lo);
  const sizeOf = b => box[b.kind];
  function clampBody(b) {
    const { w, h } = sizeOf(b);
    b.x = Math.min(box.W - w / 2, Math.max(w / 2, b.x));
    b.y = Math.min(box.H - h / 2, Math.max(h / 2, b.y));
  }
  function newGoal(b) {
    const { w, h } = sizeOf(b);
    b.tx = rand([w / 2, box.W - w / 2]);
    b.ty = rand([h / 2, box.H - h / 2]);
    b.age = 0;
  }
  function newBody(kind, rx, ry) {
    const b = { kind, x: box.W * rx, y: box.H * ry, wait: 0, speed: rand(CFG.move.speed) };
    newGoal(b);
    return b;
  }
  const liveBodies = () => [rt.body, ...rt.foes.filter(f => f.hp > 0).map(f => f.body)];
  function moveBodies(dt) {
    const bodies = liveBodies(), min = 2 * CFG.move.radius;
    bodies.forEach(b => {
      if (b.wait > 0) { b.wait -= dt; return; }
      b.age += dt;
      if (b.age > 3) newGoal(b); // 被擋住太久就換目的地
      const dx = b.tx - b.x, dy = b.ty - b.y, d = Math.hypot(dx, dy), s = b.speed * dt;
      if (d <= s) { b.x = b.tx; b.y = b.ty; newGoal(b); b.wait = rand(CFG.move.pause); }
      else { b.x += dx / d * s; b.y += dy / d * s; }
    });
    for (let pass = 0; pass < 4; pass++) { // 圓形範圍互相推開
      bodies.forEach((a, i) => bodies.slice(i + 1).forEach(b => {
        const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.01;
        if (d >= min) return;
        const px = dx / d * (min - d) / 2, py = dy / d * (min - d) / 2;
        a.x -= px; a.y -= py; b.x += px; b.y += py;
      }));
      bodies.forEach(clampBody);
    }
  }
  // 攻擊目標＝中心距離最近的存活怪物
  function retarget() {
    let best = Infinity;
    rt.foes.forEach((f, i) => {
      if (f.hp <= 0) return;
      const d = Math.hypot(f.body.x - rt.body.x, f.body.y - rt.body.y);
      if (d < best) { best = d; rt.target = i; }
    });
  }

  /* ══════════ 主迴圈 ══════════ */
  function fight(dt) {
    const hs = heroStats();
    let left = dt;
    while (left > 1e-9) {
      const alive = rt.foes.filter(f => f.hp > 0);
      const step = Math.min(left, 0.05, Math.max(0, rt.heroCd), ...alive.map(f => Math.max(0, f.cd)));
      left -= step;
      rt.heroCd -= step;
      alive.forEach(f => { f.cd -= step; });
      moveBodies(step);
      retarget();
      if (rt.heroCd <= 1e-9) { // 同時出手時主角先打
        const f = rt.foes[rt.target];
        const crit = Math.random() * 100 < hs.crit;
        const d = heroDamage(hs, f.def, crit);
        f.hp = Math.max(0, f.hp - d);
        rt.heroCd += CFG.attackInterval(hs.spd);
        fx('hero', rt.target, d, crit);
        if (f.hp <= 0) {
          onKill(f);
          if (!rt.foes.some(x => x.hp > 0)) { setPhase('win', CFG.winTime); return; }
          retarget();
        }
      }
      for (let i = 0; i < rt.foes.length; i++) {
        const f = rt.foes[i];
        if (f.hp <= 0 || f.cd > 1e-9) continue;
        const d = damage(f.atk, hs.def); // 不朽玄甲令已併入防禦
        rt.hp = Math.max(0, rt.hp - d);
        f.cd += CFG.attackInterval(f.spd);
        fx(i, 'hero', d);
        if (rt.hp <= 0) { onDefeat(); setPhase('back', CFG.loseTime); return; }
      }
    }
  }

  function gather(dt) {
    const e = data(), w = e.workers;
    if (!workerTotal(w)) { e.gather = 0; return; } // 閒置員工也要吃糧
    e.gather += dt;
    let got = false;
    while (e.gather >= CFG.worker.cycle) {
      e.gather -= CFG.worker.cycle;
      e.res.food += w.food * CFG.worker.food;
      e.res.herb += w.herb * CFG.worker.herb;
      e.res.stone += w.stone * CFG.worker.stone;
      e.res.wood += w.wood * CFG.worker.wood;
      e.res.steel += w.steel * CFG.worker.steel;
      // 符文：靈材先入庫再消耗；不夠時只做得起的人數
      const made = Math.min(w.rune, Math.floor(e.res.wood / CFG.worker.runeWood));
      e.res.wood -= made * CFG.worker.runeWood;
      e.res.rune += made * CFG.worker.rune;
      eat();
      got = true;
    }
    if (got) save();
  }

  // 每輪先生產再吃糧；不夠吃就全部改為閒置
  function eat() {
    const e = data(), w = e.workers, need = workerTotal(w) * CFG.worker.eat;
    if (e.res.food >= need) { e.res.food -= need; return; }
    e.res.food = 0;
    if (!JOBS.some(k => w[k])) return; // 已經全部閒置，不重複提醒
    JOBS.forEach(k => { w.idle += w[k]; w[k] = 0; });
    e.hungry = true;
    log('糧食不足！員工全部改為閒置');
    toast('🌾 糧食不足！員工全部改為閒置');
  }

  /* ══════════ 煉丹 ══════════ */
  const alchNeed = lv => CFG.alch.expFirst + CFG.alch.expStep * lv;
  const pillRate = p => Math.min(100, p.rate + p.rateLv * data().alch.lv);
  function brew(id, auto) {
    const e = data(), al = e.alch, p = CFG.alch.pills.find(x => x.id === id);
    if (!p || al.lv < p.lv || e.res.herb < p.herb) return false;
    e.res.herb -= p.herb;
    const ok = Math.random() * 100 < pillRate(p);
    const [lo, hi] = ok ? p.winExp : p.failExp;
    const gain = lo + Math.floor(Math.random() * (hi - lo + 1));
    al.exp += gain;
    let up = 0;
    while (al.exp >= alchNeed(al.lv)) { al.exp -= alchNeed(al.lv); al.lv++; up++; }
    let msg;
    if (!ok) msg = `${p.name}煉製失敗`;
    else if (p.heal) { e.stock[p.id]++; msg = `${p.name}煉成！庫存 ${e.stock[p.id]} 顆`; }
    else { e.pill[p.base]++; msg = `${p.name}煉成！基礎${STAT_NAME[p.base]}+1（共 +${e.pill[p.base]}）`; }
    msg += `　熟練度+${gain}${up ? `　煉丹升到 Lv.${al.lv}` : ''}`;
    log(msg);
    toast(`⚗️ ${msg}`);
    save();
    return true;
  }
  // 服用庫存的回血丹／回春丹
  function usePill(id, auto) {
    const e = data(), p = CFG.alch.pills.find(x => x.id === id);
    if (!p || !p.heal || !e.stock[id]) return false;
    const hs = heroStats();
    if (rt.hp == null) rt.hp = hs.hp;
    e.stock[id]--;
    const before = rt.hp;
    rt.hp = Math.min(hs.hp, rt.hp + Math.round(hs.hp * p.heal));
    const msg = `${auto ? '自動使用' : '使用'}${p.name}，回復 ${fmtNum(Math.round(rt.hp - before))} 生命（剩 ${e.stock[id]} 顆）`;
    log(msg);
    if (!auto) toast(`⚗️ ${msg}`);
    save();
    return true;
  }
  // 回洞府時：低於 70% 用回春丹、低於 90% 用回血丹（只用庫存；回春丹沒有庫存時改用回血丹）
  function autoPill() {
    const e = data();
    if (!e.autoPill) return;
    const maxHp = heroStats().hp;
    for (let i = 0; i < 30; i++) {
      const ratio = rt.hp / maxHp;
      const p = CFG.alch.pills.filter(x => x.auto && e.stock[x.id] > 0 && ratio < x.auto).sort((a, b) => a.auto - b.auto)[0];
      if (!p || !usePill(p.id, true)) break;
    }
  }

  function tick(dt) {
    const e = data(), hs = heroStats();
    if (e.auto && autoAllocate()) save();
    if (rt.hp == null) rt.hp = hs.hp;
    rt.hp = Math.min(rt.hp, hs.hp);
    if (rt.phase === 'rest' || rt.phase === 'idle') rt.hp = Math.min(hs.hp, rt.hp + regen() * dt);
    if (!rt.running) return;
    gather(dt); // 只有探索進行中才採集
    rt.t -= dt;
    switch (rt.phase) {
      case 'rest':
        if (!rt.pillDone) { rt.pillDone = true; autoPill(); }
        if (rt.hp >= hs.hp) { rt.home = false; setPhase('go', CFG.moveTime); log(`前往 ${CFG.areaName(e.area)}`); }
        break;
      case 'go':
        if (rt.t <= 0) { spawn(); setPhase('fight'); }
        break;
      case 'fight':
        fight(dt);
        break;
      case 'win':
        if (rt.t <= 0) { afterWin(); rt.foes = []; rt.fightId++; setPhase('back', CFG.moveTime); }
        break;
      case 'back':
        if (rt.t <= 0) { rt.foes = []; rt.fightId++; setPhase('rest'); }
        break;
    }
  }

  let last = performance.now();
  setInterval(() => {
    const now = performance.now();
    const dt = Math.min(1.5, (now - last) / 1000); // 不補算：背景被暫停的時間直接略過
    last = now;
    tick(dt);
    render();
  }, 100);

  /* ══════════ 畫面 ══════════ */
  const css = document.createElement('style');
  css.textContent = `
  #trialNew{--tc:#10b981;--tc2:#6ee7b7}
  #explorePanel.hidden{display:none}
  #explorePanel{box-sizing:border-box;width:100%;min-height:0;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding-bottom:calc(32px + env(safe-area-inset-bottom,0px))}
  #explorePanel,#explorePanel *{touch-action:pan-y}
  #explorePanel>*{flex-shrink:0}
  #explorePanel .ex-head{display:flex;align-items:center;gap:6px;margin-bottom:6px}
  #explorePanel button{font-family:inherit;cursor:pointer}
  #explorePanel .ex-mini{border:1px solid var(--stoneline);background:rgba(0,0,0,.35);color:var(--bone);border-radius:8px;padding:6px 10px;font-size:12px;font-weight:800}
  #explorePanel .ex-mini:disabled{opacity:.35;cursor:default}
  #explorePanel .ex-mini.on{background:linear-gradient(180deg,#6ee7b7,#10b981);color:#052e1f}
  #exAreaName{flex:1;min-width:0;text-align:center;font-weight:900;font-size:14px;line-height:1.3}
  #explorePanel .ex-head button{white-space:nowrap}
  #exStage{display:block;font-size:10px;color:var(--bone-dim)}
  #exPct{font-size:11px;color:var(--bone-dim);text-align:right;margin-bottom:6px}
  #exPctBar{height:6px;border-radius:99px;background:rgba(0,0,0,.4);overflow:hidden;margin-bottom:3px}
  #exPctBar b{display:block;height:100%;background:linear-gradient(90deg,#6ee7b7,#10b981)}
  #exArena{position:relative;height:300px;height:clamp(250px,40vh,300px);border-radius:14px;overflow:hidden;border:1px solid var(--stoneline);background:radial-gradient(120% 100% at 50% 100%,#1f3a34,#140d1a 70%)}
  .ex-unit{position:absolute;width:29.4%;transition:left .1s linear,top .1s linear;transform:translate(-50%,-50%);z-index:1}
  .ex-inner{box-sizing:border-box;border-radius:9px;background:rgba(40,35,55,.88);border:1px solid var(--stoneline);padding:5px 5px 3px;position:relative}
  .ex-unit.target .ex-inner{border-color:#ffd046}
  /* 倒下後先讓特效播完再轉灰；傷害數字與刀光不跟著變淡 */
  .ex-unit.dead .ex-inner>:not(.ex-dmg):not(.ex-slash){opacity:.25;filter:grayscale(1);transition:opacity .4s .9s,filter .4s .9s}
  .ex-unit.dead .ex-inner{background:transparent;transition:background .4s .9s}
  .ex-unit.dead{z-index:0}
  .ex-unit.ex-hero{aspect-ratio:1;z-index:2}
  .ex-hero .ex-inner{height:100%;display:flex;flex-direction:column}
  .ex-hero .ex-inner>.ex-name,.ex-hero .ex-bar,.ex-hero .ex-hp{flex-shrink:0}
  .ex-face{white-space:pre-line;text-align:center;line-height:1.25;display:flex;align-items:center;justify-content:center;height:42px;border-radius:7px;background:#4472c4;color:#fff;font-weight:800;font-size:14px}
  .ex-hero .ex-face{position:relative;flex:1;height:auto;min-height:0;background:rgba(68,114,196,.35);font-size:32px}
  .ex-hero .ex-face img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
  .ex-boss{width:35%}.ex-boss .ex-face{height:80px;background:#7c2d92;font-size:13px}
  .ex-name{display:block;box-sizing:border-box;width:100%;min-width:0;line-height:1.3;background:none;border:0;color:var(--bone);font-weight:900;font-size:12px;padding:1px 0 3px}
  input.ex-name{background:#fff;color:#111;border-radius:5px;text-align:center}
  .ex-bar{height:9px;margin-top:4px;background:rgba(255,255,255,.18);border-radius:3px;overflow:hidden}
  .ex-bar b{display:block;height:100%;transition:clip-path .25s;background:linear-gradient(90deg,#ffc000,#ff1000)}
  .ex-hero .ex-bar b{background:linear-gradient(90deg,#92d050,#00b050)}
  .ex-hp{line-height:1.4;font-size:10px;font-weight:800;text-align:right;font-variant-numeric:tabular-nums}
  .ex-lunge .ex-inner{animation:exLunge .25s}
  .ex-hit .ex-inner{animation:exShake .3s}
  .ex-slash{position:absolute;left:50%;top:50%;width:6px;height:130%;border-radius:6px;background:#ff1f1f;box-shadow:0 0 8px #ff6b6b;pointer-events:none;animation:exSlash .6s forwards;z-index:2}
  .ex-dmg{position:absolute;left:50%;top:14px;z-index:3;white-space:nowrap;font-weight:900;font-size:18px;color:#ffe066;text-shadow:0 1px 3px #000;pointer-events:none;animation:exDmg 1.3s ease-out forwards}
  .ex-dmg.ex-crit{font-size:22px;color:#ff7a3d}
  @keyframes exLunge{50%{transform:translate(var(--lx,0),var(--ly,0))}}
  @keyframes exShake{25%{transform:translateX(-5px)}50%{transform:translateX(5px)}75%{transform:translateX(-3px)}}
  @keyframes exSlash{0%{transform:translate(-50%,-50%) rotate(35deg) scaleY(0)}30%,70%{transform:translate(-50%,-50%) rotate(35deg) scaleY(1);opacity:1}100%{transform:translate(-50%,-50%) rotate(35deg) scaleY(1);opacity:0}}
  @keyframes exDmg{0%{transform:translate(-50%,0);opacity:1}30%{transform:translate(-50%,-16px);opacity:1}70%{transform:translate(-50%,-20px);opacity:1}100%{transform:translate(-50%,-26px);opacity:0}}
  #exLog{font-size:11px;color:var(--bone-dim);text-align:center;min-height:16px;margin:6px 0}
  #exTabs{display:flex;gap:6px;margin-top:6px;margin-bottom:8px;padding:4px 0;position:sticky;top:0;z-index:5;background:#140d1a}#exTabs button{flex:1}
  .ex-sub{display:flex;gap:6px;margin-bottom:4px}#explorePanel .ex-sub button{flex:1;padding:4px 0}
  .ex-res-info{flex:1;min-width:0;line-height:1.45}
  .ex-amount{font-weight:900;font-variant-numeric:tabular-nums;margin-left:6px}
  .ex-delta{font-weight:900;font-variant-numeric:tabular-nums}
  .ex-up{color:#6ee7b7}.ex-down{color:#ff4d4d}
  #explorePanel .ex-row .ex-res-info{flex:1}
  #exBody{font-size:12px;line-height:1.7}
  .ex-row{display:flex;align-items:center;gap:6px;padding:5px 0;border-bottom:1px dashed var(--stoneline)}
  .ex-row>span:first-child{flex:1}
  .ex-gbar{height:10px;border-radius:99px;background:rgba(0,0,0,.45);overflow:hidden;margin:6px 0}
  .ex-gbar b{display:block;height:100%;background:linear-gradient(90deg,#bff0ff,#5fd8ff)}
  .ex-note{font-size:11px;color:var(--bone-dim)}
  .ex-lack{color:#fda4c0}
  .ex-ico{width:20px;height:20px;vertical-align:-5px;margin-right:4px}
  #explorePanel .ex-step{width:34px;padding:4px 0;font-size:16px;line-height:1.2}
  .ex-count{min-width:36px;text-align:center;font-weight:900;font-variant-numeric:tabular-nums}
  `;
  document.head.appendChild(css);

  const card = document.getElementById('trialNew');
  card.classList.remove('locked');
  card.innerHTML = `
    <header class="tcHead">
      <span class="tcIcon">🧭</span>
      <div class="tcTitle"><b>探索模式</b><small>自動探索・打造洞府</small></div>
      <div class="tcBadge" id="tcExBest"></div>
    </header>
    <div class="tcBody"><div class="tcBig"><small>目前關卡</small><b id="tcExArea"></b><em id="tcExSub"></em></div></div>
    <div class="tcActions">
      <button type="button" class="btn" id="exEnter">進入</button>
      <button type="button" class="btn ghost" id="exQuick"></button>
    </div>`;

  const panel = document.createElement('div');
  panel.id = 'explorePanel';
  panel.className = 'pad hidden';
  panel.innerHTML = `
    <div class="ex-head">
      <button type="button" class="ex-mini" id="exBack">← 試煉</button>
      <button type="button" class="ex-mini" id="exPrev">◀</button>
      <div id="exAreaName"><span id="exMapName"></span><small id="exStage"></small></div>
      <button type="button" class="ex-mini" id="exNext">▶</button>
      <button type="button" class="ex-mini" id="exRun"></button>
    </div>
    <div id="exPctBar"><b></b></div><div id="exPct"></div>
    <div id="exArena"></div>
    <div id="exLog"></div>
    <div id="exTabs">
      <button type="button" class="ex-mini" data-t="stat">能力</button>
      <button type="button" class="ex-mini" data-t="cave">洞府</button>
      <button type="button" class="ex-mini" data-t="gather">採集</button>
      <button type="button" class="ex-mini" data-t="shop">商店</button>
    </div>
    <div id="exBody"></div>`;
  document.getElementById('levelSelectPanel').after(panel);
  // 手機捲動：主程式若在整頁攔截 touchmove，不讓它擋到這個面板
  ['touchmove', 'wheel'].forEach(t => panel.addEventListener(t, ev => ev.stopPropagation(), { passive: true }));
  // 讓面板高度剛好到螢幕底部，超出的內容在面板內上下滑動
  function fitPanel() {
    const r = panel.getBoundingClientRect();
    if (!r.height || !panel.offsetHeight) return;
    const scale = r.height / panel.offsetHeight || 1; // 主畫面若有整體縮放
    const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
    const h = Math.max(240, Math.floor((vh - Math.max(0, r.top)) / scale)) + 'px';
    if (panel.style.height !== h) panel.style.height = h;
  }
  const $ = id => document.getElementById(id);
  const arena = $('exArena');

  const viewOpen = () => !panel.classList.contains('hidden');
  const visible = () => viewOpen() && $('screen-battle').classList.contains('on');
  function open() {
    $('levelSelectPanel').classList.add('hidden');
    panel.classList.remove('hidden');
    builtFight = -1; bodySig = '';
    panel.scrollTop = 0;
    render();
  }
  function close() { panel.classList.add('hidden'); $('levelSelectPanel').classList.remove('hidden'); render(); }
  function hide() { panel.classList.add('hidden'); }

  function goArea(n) {
    const e = data();
    if (n < 1 || n > e.unlocked || n === e.area) return;
    e.area = n;
    e.retreat = null;
    if (rt.running && rt.phase !== 'rest') { rt.foes = []; rt.fightId++; setPhase('back', CFG.moveTime); }
    log(`改到 ${CFG.areaName(n)}`);
    save();
    render();
  }

  $('exEnter').onclick = open;
  $('exQuick').onclick = () => (rt.running ? stop() : start());
  $('exBack').onclick = close;
  $('exRun').onclick = () => (rt.running ? stop() : start());
  $('exPrev').onclick = () => goArea(data().area - 1);
  $('exNext').onclick = () => goArea(data().area + 1);

  /* ── 戰場 ── */
  let builtFight = -1, units = {};
  const nameWidth = s => [...s].reduce((t, c) => t + (c.charCodeAt(0) < 128 ? 1 : 2), 0);
  function clipName(s) { // 最多 5 個中文字或 10 個英文字母
    let out = '';
    for (const c of s.trim()) { if (nameWidth(out + c) > 10) break; out += c; }
    return out;
  }
  function editName(btn) {
    const input = document.createElement('input');
    input.className = 'ex-name';
    input.value = data().name;
    let done = false;
    const finish = ok => {
      if (done) return;
      done = true;
      const v = ok ? clipName(input.value) : '';
      if (v) { data().name = v; save(); }
      btn.textContent = data().name;
      input.replaceWith(btn);
    };
    input.onblur = () => finish(true);
    input.onkeydown = ev => { if (ev.key === 'Enter' && !ev.isComposing) finish(true); if (ev.key === 'Escape') finish(false); };
    btn.replaceWith(input);
    input.focus(); input.select();
  }

  function makeUnit(cls, faceText) {
    const u = document.createElement('div');
    u.className = 'ex-unit ' + cls;
    u.innerHTML = '<div class="ex-inner"><div class="ex-face"></div><div class="ex-bar"><b></b></div><div class="ex-hp"></div></div>';
    u.querySelector('.ex-face').textContent = faceText;
    arena.appendChild(u);
    return u;
  }
  function buildArena() {
    builtFight = rt.fightId;
    arena.innerHTML = '';
    const hero = makeUnit('ex-hero', '🧙');
    const skin = currentHeroSkin();
    if (skin.ready()) {
      const img = document.createElement('img');
      img.src = skin.img().src; img.alt = '';
      hero.querySelector('.ex-face').replaceChildren(img);
    }
    const nameBtn = document.createElement('button');
    nameBtn.type = 'button'; nameBtn.className = 'ex-name'; nameBtn.title = '點一下改名';
    nameBtn.textContent = data().name;
    nameBtn.onclick = () => editName(nameBtn);
    hero.querySelector('.ex-inner').prepend(nameBtn);
    units = { hero, foes: rt.foes.map(f => {
      const u = makeUnit(rt.boss ? 'ex-boss' : '', f.name.replace('・', '\n')); // 首領稱號與名字分兩行
      return u;
    }) };
    placeUnits();
  }
  // 依目前座標擺放方框，並把實際尺寸回報給移動計算
  function placeUnits() {
    if (arena.clientWidth) {
      box.W = arena.clientWidth; box.H = arena.clientHeight;
      const measure = (kind, u) => { if (u && u.offsetWidth) box[kind] = { w: u.offsetWidth, h: u.offsetHeight }; };
      measure('hero', units.hero);
      measure(rt.boss ? 'boss' : 'foe', units.foes[0]);
    }
    const put = (u, x, y) => { u.style.left = x + 'px'; u.style.top = y + 'px'; };
    const fighting = rt.foes.length && rt.body;
    if (fighting) put(units.hero, rt.body.x, rt.body.y);
    else put(units.hero, box.W * (rt.phase === 'go' ? 0.26 : 0.23), box.H * 0.5);
    units.foes.forEach((u, i) => { const f = rt.foes[i]; if (f) put(u, f.body.x, f.body.y); });
  }
  function setHp(u, hp, max) {
    u.querySelector('.ex-bar b').style.clipPath = `inset(0 ${100 - Math.max(0, hp / max * 100)}% 0 0)`;
    u.querySelector('.ex-hp').textContent = `${fmtNum(Math.ceil(hp))}/${fmtNum(max)}`;
  }
  function flash(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
  function fx(from, to, dmg, crit) {
    if (!visible() || document.hidden) return;
    if (builtFight !== rt.fightId) buildArena();
    const a = from === 'hero' ? units.hero : units.foes[from];
    const b = to === 'hero' ? units.hero : units.foes[to];
    if (!a || !b) return;
    // 朝對方的方向撲出去
    const dx = b.offsetLeft - a.offsetLeft, dy = b.offsetTop - a.offsetTop, len = Math.hypot(dx, dy) || 1;
    a.style.setProperty('--lx', dx / len * 14 + 'px');
    a.style.setProperty('--ly', dy / len * 14 + 'px');
    flash(a, 'ex-lunge');
    flash(b, 'ex-hit');
    const inner = b.querySelector('.ex-inner');
    [['ex-slash', ''], [crit ? 'ex-dmg ex-crit' : 'ex-dmg', (crit ? '爆擊 -' : '-') + fmtNum(dmg)]].forEach(([cls, text]) => {
      const n = document.createElement('span');
      n.className = cls; n.textContent = text;
      inner.appendChild(n);
      setTimeout(() => n.remove(), 1300);
    });
  }

  /* ── 下方分頁 ── */
  let tab = 'stat', caveTab = 'up', bodySig = '';
  panel.querySelectorAll('#exTabs button').forEach(b => { b.onclick = () => { tab = b.dataset.t; bodySig = ''; render(); }; });

  const btn = (act, text, disabled, on) => `<button type="button" class="ex-mini${on ? ' on' : ''}" data-act="${act}"${disabled ? ' disabled' : ''}>${text}</button>`;
  function bodyHtml() {
    const e = data();
    if (tab === 'stat') {
      const hs = heroStats(), free = freePoints();
      return `<div class="ex-row"><span><b>Lv.${e.level}</b>　經驗 ${fmtNum(e.exp)}/${fmtNum(CFG.expToNext(e.level))}　<br>可分配能力值 <b>${free}</b></span>${btn('auto', e.auto ? '自動分配：開' : '自動分配：關', false, e.auto)}${btn('reset', '重置', !spentPoints())}</div>` +
        STATS.map(k => {
          const full = e.alloc[k] >= maxPoints(k);
          const value = k === 'crit' ? hs.crit.toFixed(1) + '%' : k === 'cdmg' ? hs.cdmg + '%' : k === 'spd' ? hs[k] : fmtNum(hs[k]);
          const extra = k === 'spd' ? `・每 ${CFG.attackInterval(hs.spd).toFixed(1)} 秒攻擊`
            : k === 'crit' ? `・上限 ${critCap()}%${critCap() > CFG.critCap ? `（嗜血匕首 +${critCap() - CFG.critCap}%）` : ''}`
            : k === 'cdmg' ? (e.alloc.crit ? `・上限 ${CFG.cdmgCap}%` : '・需先投入爆擊率') : '';
          return `<div class="ex-row"><span>${STAT_NAME[k]} <b>${value}</b> <span class="ex-note">已投入 ${e.alloc[k]} 點${extra}</span></span>${btn('add:' + k + ':1', '+1', !free || full)}${btn('add:' + k + ':10', '+10', !free || full)}</div>`;
        }).join('') +
        `<div class="ex-note">能力值＝每升 1 級 +${CFG.pointsPerLevel}，加上成就點數（目前 ${Math.round(state.ach.points || 0)}）。</div>`;
    }
    if (tab === 'cave') {
      const sub = `<div class="ex-sub">${btn('sub:up', '洞府升級', false, caveTab === 'up')}${btn('sub:enh', '強化', false, caveTab === 'enh')}${btn('sub:alch', '煉丹', false, caveTab === 'alch')}</div>`;
      if (caveTab === 'alch') {
        const al = e.alch, A = CFG.alch;
        return sub + `<div class="ex-row"><span><b>煉丹 Lv.${al.lv}</b>　熟練度 ${al.exp}/${alchNeed(al.lv)}<br><span class="ex-note">丹藥增加基礎防禦 +${fmtNum(e.pill.def)}、基礎攻擊 +${fmtNum(e.pill.atk)}</span></span>${btn('autopill', e.autoPill ? '自動用藥：開' : '自動用藥：關', false, e.autoPill)}</div>` +
          A.pills.map(p => {
            const locked = al.lv < p.lv, lack = e.res.herb < p.herb;
            const eff = p.heal ? `回復 ${Math.round(p.heal * 100)}% 生命` : `永久增加基礎${STAT_NAME[p.base]} 1`;
            return `<div class="ex-row"><span><b>${p.name}</b>　${eff}<br><span class="ex-note">${locked ? `需煉丹等級 ${p.lv}` : `成功率 ${pillRate(p)}%`}</span>　<span class="${lack ? 'ex-lack' : ''}">${JOB_ICON.herb}${RES_NAME.herb} ${Math.floor(e.res.herb)}/${p.herb}</span>${p.heal ? `<br><span class="ex-note">庫存 <b>${e.stock[p.id]}</b> 顆</span>` : ''}</span>${p.heal ? btn('use:' + p.id, '使用', !e.stock[p.id]) : ''}${btn('pill:' + p.id, '煉製', locked || lack)}</div>`;
          }).join('') + `<div class="ex-note">熟練度獎勵（成功／失敗）：${A.pills.map(p => `${p.name} +${p.winExp[0]}～${p.winExp[1]}／+${p.failExp[0]}～${p.failExp[1]}`).join('、')}。回血丹與回春丹煉成後存入庫存，可手動使用。自動用藥：返回洞府時，若庫存有藥且生命低於 ${Math.round(A.pills[1].auto * 100)}% 用${A.pills[1].name}、低於 ${Math.round(A.pills[0].auto * 100)}% 用${A.pills[0].name}。</div>`;
      }
      if (caveTab === 'enh') {
        const hs = heroStats();
        return sub + ENHANCE.map(k => {
          const lv = e.enh[k], cost = CFG.enhance[k](lv + 1);
          const price = Object.keys(cost).map(r => `<span class="${have(r) >= cost[r] ? '' : 'ex-lack'}">${JOB_ICON[r]}${RES_NAME[r]} ${Math.floor(have(r))}/${cost[r]}</span>`).join('　');
          return `<div class="ex-row"><span><b>${STAT_NAME[k]}強化 ${lv} 級</b>　+${Math.round((Math.pow(CFG.enhanceMul, lv) - 1) * 100)}%<br><span class="ex-note">目前${STAT_NAME[k]} ${fmtNum(hs[k])}</span><br>${price}</span>${btn('enh:' + k, '強化', !canPay(cost))}</div>`;
        }).join('') + '<div class="ex-note">每級 ×1.02（累乘），再與洞府加成連乘後四捨五入。</div>';
      }
      const n = e.cave + 1, cost = CFG.cave.cost(n);
      return sub + `<div class="ex-row"><span><b>洞府 ${e.cave} 級</b><br>回復 ${fmtPct(regen(), 1)} 生命/秒　攻、防、生命 +${Math.round((Math.pow(CFG.cave.statMul, e.cave) - 1) * 100)}%</span>${btn('cave', `升到 ${n} 級`, !canPay(cost))}</div>` +
        Object.keys(cost).map(k => `<div class="ex-row"><span>${JOB_ICON[k]}${RES_NAME[k]}</span><span class="${have(k) >= cost[k] ? '' : 'ex-lack'}">${Math.floor(have(k))} / ${cost[k]}</span></div>`).join('');
    }
    if (tab === 'shop') {
      const label = o => Object.keys(o).map(k => `${JOB_ICON[k]}${RES_NAME[k]} ${o[k]}`).join('　');
      return CFG.shop.map((it, i) => {
        const lack = Object.keys(it.cost).filter(k => have(k) < it.cost[k]);
        const owned = Object.keys(it.cost).map(k => `<span class="${have(k) >= it.cost[k] ? '' : 'ex-lack'}">持有 ${Math.floor(have(k))}</span>`).join('　');
        return `<div class="ex-row"><span><b>${label(it.get)}</b><br><span class="ex-note">需要 ${label(it.cost)}</span>　${owned}</span>${btn('shop:' + i, '兌換', lack.length > 0)}</div>`;
      }).join('') + '<div class="ex-note">鑽石與靈石可兌換各種資源，每按一次兌換一份。</div>';
    }
    const w = e.workers, total = workerTotal(w), W = CFG.worker;
    const full = total >= W.max, price = W.cost(total + 1);
    const step = (k, d, text, disabled) => `<button type="button" class="ex-mini ex-step" data-act="work:${k}:${d}" aria-label="${RES_NAME[k]}${d > 0 ? '增加' : '減少'} 1 人"${disabled ? ' disabled' : ''}>${text}</button>`;
    // 資源數量與增減量由 render() 填入，避免數字一變就重建按鈕
    const row = k => `<div class="ex-row"><div class="ex-res-info">${JOB_ICON[k]}${RES_NAME[k]}<span class="ex-amount" id="exAmt-${k}"></span><br><span class="ex-delta" id="exDelta-${k}"></span></div>` +
      (JOBS.includes(k) ? `${step(k, -1, '−', !w[k])}<span class="ex-count">${w[k]} 人</span>${step(k, 1, '+', !w.idle)}` : '<span class="ex-note">戰鬥掉落</span>') + '</div>';
    return `<div class="ex-row"><span><b>員工 ${total}/${W.max}</b>　閒置 ${w.idle} 人</span>${btn('hire', full ? '已滿員' : `雇用（💎${price}）`, full || state.gem < price)}</div>` +
      `<div class="ex-note">每名員工每 ${W.cycle} 秒吃 ${W.eat} 糧食（閒置也算）；每名符文工消耗 ${W.runeWood} 靈材做 ${W.rune} 符文</div>` +
      (e.hungry ? '<div class="ex-note ex-lack">⚠️ 糧食不足，員工已全部改為閒置</div>' : '') +
      RES_ORDER.map(row).join('') +
      '<div class="ex-gbar"><b id="exGather"></b></div><div class="ex-note" id="exGatherText"></div>';
  }
  const have = k => (k === 'gem' ? state.gem : data().res[k]);
  const canPay = cost => Object.keys(cost).every(k => have(k) >= cost[k]);
  const pay = cost => Object.keys(cost).forEach(k => { if (k === 'gem') state.gem -= cost[k]; else data().res[k] -= cost[k]; });
  $('exBody').addEventListener('click', ev => {
    const b = ev.target.closest('[data-act]');
    if (!b || b.disabled) return;
    const e = data(), [act, a, n] = b.dataset.act.split(':');
    if (act === 'add') addPoint(a, Number(n));
    if (act === 'auto') { e.auto = !e.auto; if (e.auto) autoAllocate(); }
    if (act === 'reset') { e.auto = false; STATS.forEach(k => { e.alloc[k] = 0; }); }
    if (act === 'sub') caveTab = a;
    if (act === 'shop') {
      const it = CFG.shop[Number(a)];
      if (!it || !canPay(it.cost)) return;
      pay(it.cost);
      Object.keys(it.get).forEach(k => { e.res[k] += it.get[k]; });
      toast(`🛒 兌換 ${Object.keys(it.get).map(k => RES_NAME[k] + it.get[k]).join('、')}`);
      syncUI();
    }
    if (act === 'pill') brew(a, false);
    if (act === 'use') usePill(a, false);
    if (act === 'autopill') e.autoPill = !e.autoPill;
    if (act === 'enh') {
      const cost = CFG.enhance[a](e.enh[a] + 1);
      if (!canPay(cost)) return;
      pay(cost);
      e.enh[a]++;
      toast(`✨ ${STAT_NAME[a]}強化升到 ${e.enh[a]} 級`);
      syncUI();
      syncAchDot();
    }
    if (act === 'cave') {
      const cost = CFG.cave.cost(e.cave + 1);
      if (!canPay(cost)) return;
      pay(cost);
      e.cave++;
      toast(`🏔️ 洞府升到 ${e.cave} 級`);
      syncUI();
      syncAchDot();
    }
    if (act === 'hire') {
      const total = workerTotal(e.workers), price = CFG.worker.cost(total + 1);
      if (total >= CFG.worker.max || state.gem < price) return;
      state.gem -= price;
      e.workers.idle++;
      syncUI();
    }
    if (act === 'work') { // 在閒置與工作之間調動 1 人
      const w = e.workers, d = Number(n);
      if (d > 0 ? w.idle > 0 : w[a] > 0) { w[a] += d; w.idle -= d; e.hungry = false; }
    }
    save();
    render();
  });

  const setText = (id, t) => { const el = $(id); if (el.textContent !== t) el.textContent = t; };
  function render() {
    if (!$('screen-battle').classList.contains('on')) return;
    const e = data(), a = e.areas[e.area - 1];
    const pct = (a.p / 10).toFixed(1) + '%';
    const status = rt.running ? '探索中' : '休息中';
    // 試煉頁卡片
    setText('tcExBest', `最高 第${e.unlocked}關`);
    setText('tcExArea', CFG.mapName(e.area));
    setText('tcExSub', `第${e.area}關・Lv.${e.level}・探索度 ${pct}・${status}`);
    setText('exQuick', rt.running ? '返回洞府' : '出發');
    if (!viewOpen()) return;

    setText('exMapName', CFG.mapName(e.area));
    setText('exStage', `第${e.area}關・${CFG.phaseName(e.area).split('：')[0]}`);
    setText('exRun', rt.running ? '返回洞府' : '出發');
    $('exRun').classList.toggle('on', !rt.running);
    $('exPrev').disabled = e.area <= 1;
    $('exNext').disabled = e.area >= e.unlocked;
    $('exPctBar').firstElementChild.style.width = pct;
    setText('exPct', `探索度 ${pct}・王${a.boss ? '已打敗' : a.p >= 1000 ? '即將出現' : a.p >= 800 ? '可能出現' : '尚未出現'}`);
    setText('exLog', rt.log);

    if (builtFight !== rt.fightId) buildArena();
    placeUnits();
    const hs = heroStats();
    setHp(units.hero, rt.hp == null ? hs.hp : rt.hp, hs.hp);
    units.foes.forEach((u, i) => {
      const f = rt.foes[i];
      if (!f) return;
      setHp(u, f.hp, f.max);
      u.classList.toggle('dead', f.hp <= 0);
      u.classList.toggle('target', f.hp > 0 && i === rt.target);
    });

    panel.querySelectorAll('#exTabs button').forEach(b => b.classList.toggle('on', b.dataset.t === tab));
    const html = bodyHtml();
    if (html !== bodySig) { bodySig = html; $('exBody').innerHTML = html; }
    fitPanel();
    if (tab === 'gather') {
      const w = e.workers, W = CFG.worker, total = workerTotal(w), has = JOBS.some(k => w[k]);
      $('exGather').style.width = (e.gather / W.cycle * 100) + '%';
      const need = total * W.eat, wood = w.wood * W.wood;
      const made = Math.min(w.rune, Math.floor((e.res.wood + wood) / W.runeWood));
      // 每輪淨增減＝生產－消耗
      const net = { food: w.food * W.food - need, herb: w.herb * W.herb, stone: w.stone * W.stone, rune: made * W.rune, wood: wood - made * W.runeWood, steel: w.steel * W.steel };
      RES_ORDER.forEach(k => {
        setText('exAmt-' + k, String(Math.floor(e.res[k])));
        const d = $('exDelta-' + k), v = net[k];
        setText('exDelta-' + k, `${v > 0 ? '+' : v < 0 ? '−' : '±'}${Math.abs(v)} / ${W.cycle}秒`);
        d.className = 'ex-delta' + (v > 0 ? ' ex-up' : v < 0 ? ' ex-down' : '');
      });
      const lack = made < w.rune ? '　靈材不足，部分符文無法製作' : '';
      const hungry = has && e.res.food + w.food * W.food < need ? '　糧食快不夠了，結算時員工會停工' : '';
      setText('exGatherText', !total ? '雇用員工後開始生產' : !rt.running ? '出發探索後才會生產、消耗糧食（上方為出發後的增減）'
        : `${Math.ceil(W.cycle - e.gather)} 秒後結算${lack}${hungry}`);
    }
  }

  /* ══════════ 探索、洞府成就：放在「無盡深淵」下方 ══════════ */
  const ACH_EXPLORE = [];
  for (let n = 1; n <= CFG.areaCount; n++) {
    const prog = () => Math.floor(data().areas[n - 1].p / 10);
    ACH_EXPLORE.push({ id: 'explore_' + n, icon: '🧭', name: `${CFG.areaName(n)} 探索度 100%`, gem: CFG.achGem(n), goal: 100, prog, test: () => prog() >= 100 });
  }
  ACH_EXPLORE.anyOrder = true; // 各關可以不照順序完成
  const ACH_CAVE = [];
  for (let n = 1; n <= CFG.caveAchMax; n++) {
    ACH_CAVE.push({ id: 'cave_' + n, icon: '🏔️', name: `洞府達到 ${n} 級`, gem: CFG.caveAchGem(n), goal: n, prog: () => data().cave, test: () => data().cave >= n });
  }
  const ENH_CHAINS = ENHANCE.map(k => {
    const list = [];
    for (let i = 1; i <= CFG.caveAchMax; i++) {
      const lv = i * CFG.enhAchStep;
      list.push({ id: `enh_${k}_${lv}`, icon: '✨', name: `${STAT_NAME[k]}強化達到 ${lv} 級`, gem: CFG.enhAchGem(lv), goal: lv, prog: () => data().enh[k], test: () => data().enh[k] >= lv });
    }
    return { key: 'enh_' + k, title: `洞府強化・${STAT_NAME[k]}`, list };
  });
  ACH_CHAINS.splice(ACH_CHAINS.findIndex(c => c.key === 'abyss') + 1, 0,
    { key: 'explore', title: '探索成就', list: ACH_EXPLORE },
    { key: 'cave', title: '洞府', list: ACH_CAVE },
    ...ENH_CHAINS);

  /* ══════════ 背景音樂：回傳這個畫面要播的曲目（找不到檔案就用後面的備用曲） ══════════ */
  function bgm(failed) {
    if (!visible()) return null;
    // 洞府曲只在還沒出發、戰敗返回時播；打贏回洞府休息的期間沿用一般戰鬥曲
    const bossFight = rt.boss && (rt.phase === 'fight' || rt.phase === 'win');
    const list = rt.home ? CFG.bgm.cave : bossFight ? CFG.bgm.boss : CFG.bgm.fight;
    return list.find(f => !failed.has(f)) || null;
  }

  window.ExploreMode = { bgm, hide, viewOpen, open, close, start, stop, tick, CFG, rt, data, heroStats, monsterStats, freePoints };
  syncAchDot();
  render();
})();
