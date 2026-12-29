/* 字芽岛 / Hanzi Isle — a gentle first-Chinese-character garden for ages 2–6. */
(function () {
  'use strict';

  var DATA = window.HANZI_DATA;
  if (!DATA) {
    document.body.innerHTML = '<p style="padding:2rem;font-family:sans-serif">字芽岛的数据没有加载出来，请刷新页面再试一次。</p>';
    return;
  }

  var ALL = DATA.chars;
  var CHAR = {};
  ALL.forEach(function (c) { CHAR[c.char] = c; });
  var STORAGE_KEY = 'hanzi-isle.save.v1';

  var I18N = {
    'zh-CN': {
      'meta.title': '字芽岛 · 和墨点一起认汉字',
      'brand.name': '字芽岛',
      'home.eyebrow': '给 2–6 岁的中文启蒙小游戏',
      'home.subtitle': '和墨点一起，种出会读字的小岛。',
      'home.editionHelp': '先选一个版本，随时可以切换',
      'edition.starter.title': '15 字 · 启蒙版',
      'edition.starter.note': '3 座小岛，每岛 5 字',
      'edition.full.title': '150 字 · 完整版',
      'edition.full.note': '15 座小岛，每岛 10 字',
      'home.start': '开始探索',
      'home.collection': '我的字芽',
      'home.note': '听一听 · 找一找 · 看笔顺 · 写一写',
      'home.selectionStarter': '已选择：15 字启蒙版',
      'home.selectionFull': '已选择：150 字完整版',
      'map.home': '回到首页',
      'map.eyebrow': '字芽岛地图',
      'map.title': '选择一座小岛',
      'map.hint': '每一座小岛，都住着会讲故事的字。',
      'map.progressStarter': '已认识 {n} / 15 个字',
      'map.progressFull': '已认识 {n} / 150 个字',
      'map.changeToFull': '切换完整版',
      'map.changeToStarter': '回到启蒙版',
      'map.editionStarter': '启蒙版 · 3 座小岛',
      'map.editionFull': '完整版 · 15 座小岛',
      'map.knownOf': '已认识 {n} / {total} 个',
      'map.visit': '去小岛看看',
      'island.backMap': '回到地图',
      'island.eyebrowStarter': '第 {i} 座小岛 · 启蒙版',
      'island.eyebrowFull': '第 {i} 座小岛',
      'island.progress': '已种下 {n} / {total} 颗字芽',
      'island.prompt': '选一颗种子吧',
      'island.planted': '已种下',
      'island.seedTag': '新朋友',
      'island.recommended': '和墨点一起学',
      'island.seedAria': '认识“{char}”',
      'steps.1': '认识',
      'steps.2': '找一找',
      'steps.3': '看笔顺',
      'steps.4': '写一写',
      'lesson.back': '回到小岛',
      'learn.kicker': '认识新字',
      'learn.title': '看一看，听一听',
      'learn.listen': '听一听',
      'learn.help': '点图片听词语，点大字听读音。',
      'learn.demo': '看笔顺',
      'learn.practice': '写一写',
      'learn.next': '一起找一找',
      'learn.pictureAria': '听一听词语“{word}”',
      'learn.glyphAria': '听一听“{char}”的读音',
      'quiz.title': '听一听，找一找',
      'quiz.subtitle': '听一听，选出对应的图片。',
      'quiz.listenAgain': '再听一次',
      'quiz.prompt': '听一听，哪个是它？',
      'quiz.eyebrow': '{island} · 找一找',
      'quiz.correct': '找到啦！',
      'quiz.wrong': '再听一听，慢慢找。',
      'quiz.hint': '看看这张图。',
      'quiz.next': '看看怎么写',
      'quiz.choiceAria': '选择这张图片',
      'trace.title': '看看怎么写',
      'trace.help': '小笔顺，一笔一笔亮起来。',
      'trace.play': '开始演示',
      'trace.replay': '再看一遍',
      'trace.pause': '暂停',
      'trace.resume': '继续',
      'trace.slowOff': '慢一点',
      'trace.slowOn': '正常速度',
      'trace.practice': '我来写',
      'trace.strokes': '共 {n} 笔',
      'trace.loading': '小笔顺正在赶来……',
      'trace.playing': '小笔顺正在写……',
      'trace.done': '看完啦，轮到你试一试。',
      'trace.paused': '暂停啦，点“继续”再看。',
      'trace.error': '笔顺暂时没有加载出来，也可以直接写一写。',
      'trace.eyebrow': '{island} · 看笔顺',
      'practice.title': '轮到你写啦',
      'practice.help': '照着淡淡的字影，在田字格里写一写。',
      'practice.tip': '用手指或鼠标，一笔一笔写。',
      'practice.guideOn': '淡字提示：开',
      'practice.guideOff': '淡字提示：关',
      'practice.undo': '撤销',
      'practice.clear': '清空',
      'practice.finish': '我写好了',
      'practice.replay': '再看笔顺',
      'practice.close': '关掉画板',
      'practice.skip': '先跳过书写，种下字芽',
      'practice.empty': '先画一笔试试看',
      'practice.ready': '写得很认真，可以种字芽啦。',
      'practice.canvasAria': '田字格书写练习区',
      'practice.eyebrow': '{island} · 写一写',
      'reward.eyebrow': '认识新字',
      'reward.title': '你的字芽准备好啦',
      'reward.subtitle': '种下它，让小岛多一处绿色。',
      'reward.plant': '种下字芽',
      'reward.plantedTitle': '“{char}”发芽啦！',
      'reward.noteWritten': '还亲手写了一遍，真棒！',
      'reward.noteSkipped': '下次再来把字写下来吧。',
      'reward.newStamp': '获得新印章',
      'reward.progress': '小岛已种下 {n} / {total} 颗字芽',
      'reward.allDone': '这座小岛的字芽都种下啦！',
      'reward.next': '再学一个',
      'reward.reviewIsland': '回到小岛',
      'reward.again': '再玩一次',
      'reward.returnIsland': '回岛看看',
      'collection.title': '我的字芽',
      'collection.summary': '已经认识 {n} 个字',
      'collection.empty': '还没有种下字芽。去小岛认识第一个字吧！',
      'collection.close': '关闭',
      'collection.openAria': '再学一次“{char}”',
      'sound.on': '声音开',
      'sound.off': '声音关'
    },
    en: {
      'meta.title': 'Hanzi Isle · Learn Chinese characters with Momo',
      'brand.name': 'Hanzi Isle',
      'home.eyebrow': 'A first Chinese character garden for ages 2–6',
      'home.subtitle': 'Grow an island of characters with Momo.',
      'home.editionHelp': 'Pick a path — you can switch anytime',
      'edition.starter.title': '15 characters · First Steps',
      'edition.starter.note': '3 little islands · 5 characters each',
      'edition.full.title': '150 characters · Full Journey',
      'edition.full.note': '15 islands · 10 characters each',
      'home.start': 'Start exploring',
      'home.collection': 'My sprouts',
      'home.note': 'Listen · Find · Watch strokes · Write',
      'home.selectionStarter': 'Selected: 15-character First Steps',
      'home.selectionFull': 'Selected: 150-character Full Journey',
      'map.home': 'Home',
      'map.eyebrow': 'The islands of Hanzi Isle',
      'map.title': 'Choose an island',
      'map.hint': 'Every island is home to characters with a story.',
      'map.progressStarter': '{n} / 15 characters known',
      'map.progressFull': '{n} / 150 characters known',
      'map.changeToFull': 'Switch to full',
      'map.changeToStarter': 'Back to first steps',
      'map.editionStarter': 'First Steps · 3 little islands',
      'map.editionFull': 'Full Journey · 15 islands',
      'map.knownOf': '{n} / {total} known',
      'map.visit': 'Visit island',
      'island.backMap': 'Back to map',
      'island.eyebrowStarter': 'Little island {i} · First Steps',
      'island.eyebrowFull': 'Island {i}',
      'island.progress': '{n} / {total} sprouts planted',
      'island.prompt': 'Choose a seed',
      'island.planted': 'Planted',
      'island.seedTag': 'New friend',
      'island.recommended': 'Learn with Momo',
      'island.seedAria': 'Learn the character “{char}”',
      'steps.1': 'Meet', 'steps.2': 'Find', 'steps.3': 'Watch', 'steps.4': 'Write',
      'lesson.back': 'Back to island',
      'learn.kicker': 'Meet a new character',
      'learn.title': 'Look and listen',
      'learn.listen': 'Listen',
      'learn.help': 'Tap the picture for a word; tap the character for its sound.',
      'learn.demo': 'Watch strokes',
      'learn.practice': 'Try writing',
      'learn.next': 'Let’s find it',
      'learn.pictureAria': 'Listen to the word “{word}”',
      'learn.glyphAria': 'Listen to the character “{char}”',
      'quiz.title': 'Listen and find',
      'quiz.subtitle': 'Listen and choose the matching picture.',
      'quiz.listenAgain': 'Play again',
      'quiz.prompt': 'Listen — which one is it?',
      'quiz.eyebrow': '{island} · Find it',
      'quiz.correct': 'You found it!',
      'quiz.wrong': 'Listen again and take your time.',
      'quiz.hint': 'Look at this picture.',
      'quiz.next': 'See how to write it',
      'quiz.choiceAria': 'Choose this picture',
      'trace.title': 'Watch how it’s written',
      'trace.help': 'Little strokes light up, one by one.',
      'trace.play': 'Play strokes',
      'trace.replay': 'Play again',
      'trace.pause': 'Pause',
      'trace.resume': 'Continue',
      'trace.slowOff': 'Slower',
      'trace.slowOn': 'Normal speed',
      'trace.practice': 'My turn to write',
      'trace.strokes': '{n} strokes',
      'trace.loading': 'The strokes are on their way…',
      'trace.playing': 'Watch the strokes appear…',
      'trace.done': 'All done — now it’s your turn.',
      'trace.paused': 'Paused — press Continue to keep watching.',
      'trace.error': 'The stroke order didn’t load. You can still have a go.',
      'trace.eyebrow': '{island} · Watch strokes',
      'practice.title': 'Your turn to write',
      'practice.help': 'Trace the faint character inside the grid.',
      'practice.tip': 'Use a finger or a mouse, one stroke at a time.',
      'practice.guideOn': 'Guide: on',
      'practice.guideOff': 'Guide: off',
      'practice.undo': 'Undo',
      'practice.clear': 'Clear',
      'practice.finish': 'I’m done',
      'practice.replay': 'Watch strokes again',
      'practice.close': 'Close the board',
      'practice.skip': 'Skip writing and plant the sprout',
      'practice.empty': 'Draw a stroke first to try.',
      'practice.ready': 'Lovely effort — ready to plant your sprout.',
      'practice.canvasAria': 'Handwriting practice grid',
      'practice.eyebrow': '{island} · Write',
      'reward.eyebrow': 'A new character',
      'reward.title': 'Your sprout is ready',
      'reward.subtitle': 'Plant it and add a little green to the island.',
      'reward.plant': 'Plant the sprout',
      'reward.plantedTitle': '“{char}” has sprouted!',
      'reward.noteWritten': 'You also wrote it yourself — wonderful!',
      'reward.noteSkipped': 'Next time, try writing it too.',
      'reward.newStamp': 'New stamp earned',
      'reward.progress': '{n} / {total} sprouts planted on this island',
      'reward.allDone': 'Every sprout on this island is planted!',
      'reward.next': 'Learn another',
      'reward.reviewIsland': 'Back to the island',
      'reward.again': 'Play again',
      'reward.returnIsland': 'See the island',
      'collection.title': 'My sprouts',
      'collection.summary': '{n} characters known',
      'collection.empty': 'No sprouts yet. Visit an island and meet your first character!',
      'collection.close': 'Close',
      'collection.openAria': 'Learn “{char}” again',
      'sound.on': 'Sound on',
      'sound.off': 'Sound off'
    }
  };

  var STARTER_DEFS = [
    { id: 'starter-01', titleZh: '天地岛', titleEn: 'Sky & Earth Cove', noteZh: '从天和地开始，认识最早的字。', noteEn: 'Start with sky and earth and the earliest characters.', color: '#E6F4FF', accent: '#3A7BD5', chars: ['天', '地', '人', '日', '月'] },
    { id: 'starter-02', titleZh: '山野岛', titleEn: 'Hill & River Cove', noteZh: '山水火木石，都是大自然的好朋友。', noteEn: 'Hills, water, fire, wood and stone — friends from nature.', color: '#E4F7EE', accent: '#2F9C74', chars: ['山', '水', '火', '木', '石'] },
    { id: 'starter-03', titleZh: '小手岛', titleEn: 'Little Hands Cove', noteZh: '指一指你的小手，认识这些字。', noteEn: 'Point to your little hands and learn these characters.', color: '#FFF4D6', accent: '#E09F2D', chars: ['口', '手', '足', '目', '耳'] }
  ];

  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  var FULL_ISLANDS = DATA.islands.map(function (isl, i) {
    return {
      id: 'full-' + isl.id, kind: 'full', index: i,
      domId: 'island-full-' + pad(i + 1),
      nameZh: isl.zh, nameEn: isl.en, noteZh: isl.noteZh, noteEn: isl.noteEn,
      color: isl.color, accent: isl.accent,
      chars: isl.chars,
      charObjects: isl.chars.map(function (ch) { return CHAR[ch]; }).filter(Boolean)
    };
  });

  var STARTER_ISLANDS = STARTER_DEFS.map(function (g, i) {
    return {
      id: g.id, kind: 'starter', index: i,
      domId: 'island-starter-' + pad(i + 1),
      nameZh: g.titleZh, nameEn: g.titleEn, noteZh: g.noteZh, noteEn: g.noteEn,
      color: g.color, accent: g.accent,
      chars: g.chars,
      charObjects: g.chars.map(function (ch) { return CHAR[ch]; }).filter(Boolean)
    };
  });
  var STARTER_CHARS = [];
  STARTER_ISLANDS.forEach(function (isl) {
    isl.charObjects.forEach(function (c) { if (STARTER_CHARS.indexOf(c.char) === -1) STARTER_CHARS.push(c.char); });
  });

  function defaultSave() {
    return { v: 1, lang: 'zh-CN', sound: true, edition: 'starter', progress: {}, badges: {} };
  }
  function loadSave() {
    var s = defaultSave();
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var obj = JSON.parse(raw);
        if (obj && typeof obj === 'object') {
          s.lang = obj.lang === 'en' ? 'en' : 'zh-CN';
          s.sound = obj.sound !== false;
          s.edition = obj.edition === 'full' ? 'full' : 'starter';
          s.progress = (obj.progress && typeof obj.progress === 'object') ? obj.progress : {};
          s.badges = (obj.badges && typeof obj.badges === 'object') ? obj.badges : {};
        }
      }
    } catch (e) { /* Private mode or a broken value: start fresh without blocking play. */ }
    return s;
  }
  function persist() {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.save)); } catch (e) { /* Not fatal. */ }
  }

  var state = {
    lang: 'zh-CN', sound: true, save: defaultSave(),
    screen: 'home', island: null, lesson: null, step: 'learn',
    demo: { writer: null, slow: false, playing: false, paused: false, token: 0, played: false },
    practice: { strokes: [], active: null, guide: true, drawing: false },
    lastResult: { wrote: false }
  };

  function $(id) { return document.getElementById(id); }
  function t(key, params) {
    var dict = I18N[state.lang] || I18N['zh-CN'];
    var val = dict[key];
    if (val === undefined) val = I18N['zh-CN'][key];
    if (val === undefined) val = key;
    if (params) {
      val = val.replace(/\{(\w+)\}/g, function (m, k) { return params[k] !== undefined ? params[k] : m; });
    }
    return val;
  }
  function islandName(isl) { return state.lang === 'en' ? isl.nameEn : isl.nameZh; }
  function islandNote(isl) { return state.lang === 'en' ? isl.noteEn : isl.noteZh; }
  function islandDomId(isl) { return isl.domId; }
  function editionIslands(ed) { return ed === 'starter' ? STARTER_ISLANDS : FULL_ISLANDS; }
  function currentIslands() { return editionIslands(state.save.edition); }
  function findIslandByDomId(domId) {
    var all = FULL_ISLANDS.concat(STARTER_ISLANDS);
    for (var i = 0; i < all.length; i++) if (all[i].domId === domId) return all[i];
    return null;
  }
  function progressFor(ch) { return state.save.progress[ch] || null; }
  function isPlanted(ch) { var p = progressFor(ch); return !!(p && p.planted); }
  function countPlanted(chars) { var n = 0; chars.forEach(function (c) { if (isPlanted(c)) n++; }); return n; }
  function islandChars(isl) { return isl.charObjects.map(function (c) { return c.char; }); }
  function islandIsComplete(isl) { return countPlanted(islandChars(isl)) === isl.charObjects.length; }
  function nextUnplanted(isl, afterChar) {
    var list = isl.charObjects;
    var start = 0;
    if (afterChar) {
      var idx = -1;
      list.forEach(function (c, i) { if (c.char === afterChar) idx = i; });
      if (idx >= 0) {
        for (var k = idx + 1; k < list.length; k++) if (!isPlanted(list[k].char)) return list[k];
        for (var j = 0; j < idx; j++) if (!isPlanted(list[j].char)) return list[j];
        return null;
      }
    }
    for (var i = 0; i < list.length; i++) if (!isPlanted(list[i].char)) return list[i];
    return null;
  }

  /* ───────── sound ───────── */
  var currentAudio = null;
  var audioToken = 0;
  var chimeCtx = null;

  function stopAudio() {
    audioToken++;
    if (currentAudio) {
      try { currentAudio.onended = null; currentAudio.onerror = null; currentAudio.pause(); } catch (e) {}
      currentAudio = null;
    }
  }
  function playAudioSequence(srcs) {
    if (!state.sound || !srcs || !srcs.length) return;
    stopAudio();
    var my = ++audioToken;
    var index = 0;
    function next() {
      if (my !== audioToken || index >= srcs.length) return;
      var a = new Audio(srcs[index++]);
      currentAudio = a;
      a.onended = function () { if (my === audioToken) next(); };
      a.onerror = function () { if (my === audioToken) next(); };
      try { a.play().catch(function () { if (my === audioToken) window.setTimeout(next, 90); }); } catch (e) { window.setTimeout(next, 90); }
    }
    next();
  }
  function playSfx(kind) {
    if (!state.sound) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!chimeCtx) chimeCtx = new AC();
      if (chimeCtx.state === 'suspended') chimeCtx.resume();
      var patterns = {
        good: [523.25, 659.25, 783.99],
        plant: [523.25, 659.25, 783.99, 1046.5],
        try: [392, 329.63],
        click: [587.33]
      };
      var notes = patterns[kind] || patterns.click;
      var now = chimeCtx.currentTime;
      notes.forEach(function (freq, i) {
        var osc = chimeCtx.createOscillator();
        var gain = chimeCtx.createGain();
        osc.type = 'sine'; osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.0001, now + i * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.08, now + i * 0.09 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.09 + 0.28);
        osc.connect(gain); gain.connect(chimeCtx.destination);
        osc.start(now + i * 0.09); osc.stop(now + i * 0.09 + 0.32);
      });
    } catch (e) { /* Sound is a nice-to-have. */ }
  }

  /* ───────── mascot & header ───────── */
  function mascotSVG(mood) {
    var cheer = mood === 'cheer';
    var arms = cheer
      ? '<path d="M73 165c-26-20-42-44-43-70" fill="none" stroke="#dfb14b" stroke-width="11" stroke-linecap="round"/><circle cx="27" cy="91" r="12" fill="#f6d46b" stroke="#dfb14b" stroke-width="4"/><path d="M227 165c26-20 42-46 43-76" fill="none" stroke="#dfb14b" stroke-width="11" stroke-linecap="round"/><circle cx="273" cy="85" r="12" fill="#f6d46b" stroke="#dfb14b" stroke-width="4"/>'
      : '<path d="M73 170c-24-4-39-19-43-40" fill="none" stroke="#dfb14b" stroke-width="11" stroke-linecap="round"/><circle cx="27" cy="127" r="12" fill="#f6d46b" stroke="#dfb14b" stroke-width="4"/><path d="M227 168c26-22 37-46 36-72" fill="none" stroke="#dfb14b" stroke-width="11" stroke-linecap="round"/><circle cx="264" cy="92" r="12" fill="#f6d46b" stroke="#dfb14b" stroke-width="4"/>';
    var face = cheer
      ? '<path d="M125 172c12 20 38 20 50 0Z" fill="#8f4b39"/><path d="M136 181c8 7 19 7 28 0Z" fill="#f08a83"/><path d="M112 135c7-7 17-7 24 0M164 135c7-7 17-7 24 0" fill="none" stroke="#3e3523" stroke-width="4.5" stroke-linecap="round"/>'
      : '<circle cx="116" cy="152" r="7" fill="#2d3b2f"/><circle cx="184" cy="152" r="7" fill="#2d3b2f"/><circle cx="118" cy="150" r="2.4" fill="#fff"/><circle cx="186" cy="150" r="2.4" fill="#fff"/><path d="M133 177c10 14 24 14 34 0" fill="none" stroke="#9c543d" stroke-width="5" stroke-linecap="round"/>';
    return '<svg viewBox="0 0 300 300" class="mascot-svg mascot-' + (cheer ? 'cheer' : 'wave') + '" role="presentation" aria-hidden="true">' +
      '<ellipse cx="150" cy="264" rx="88" ry="15" fill="#6e9f78" opacity=".2"/>' +
      '<path d="M150 58c-7-22-29-28-46-20 3 19 19 26 46 20Z" fill="#79c086"/>' +
      '<path d="M151 58c3-21 23-31 43-26-3 18-17 27-43 26Z" fill="#a4d99a"/>' +
      '<path d="M150 57c-2-13-9-21-20-28" stroke="#3d8f62" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<path d="M65 160c0-58 37-98 85-98s85 40 85 98c0 58-35 99-85 99s-85-41-85-99Z" fill="#f6d46b" stroke="#dfb14b" stroke-width="5"/>' +
      '<ellipse cx="94" cy="183" rx="15" ry="9" fill="#f1a489" opacity=".7"/><ellipse cx="206" cy="183" rx="15" ry="9" fill="#f1a489" opacity=".7"/>' +
      face + arms +
      '<path d="M120 250c-7 12-18 13-27 8M180 250c7 12 18 13 27 8" fill="none" stroke="#dfb14b" stroke-width="10" stroke-linecap="round"/>' +
    '</svg>';
  }

  function applyStaticI18n() {
    var els = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      el.textContent = t(el.getAttribute('data-i18n'));
    }
  }
  function updateHeader() {
    $('soundBtn').setAttribute('aria-pressed', String(state.sound));
    $('soundBtn').classList.toggle('is-muted', !state.sound);
    $('soundBtn').setAttribute('aria-label', t(state.sound ? 'sound.on' : 'sound.off'));
    $('soundLabel').textContent = t(state.sound ? 'sound.on' : 'sound.off');
    $('langBtn').textContent = state.lang === 'zh-CN' ? 'EN' : '中文';
    $('langBtn').setAttribute('aria-label', state.lang === 'zh-CN' ? 'Switch to English' : '切换到中文');
    $('practiceGrid').setAttribute('aria-label', t('practice.canvasAria'));
  }
  function showScreen(name) {
    state.screen = name;
    var screens = document.querySelectorAll('.screen');
    for (var i = 0; i < screens.length; i++) screens[i].hidden = (screens[i].getAttribute('data-screen') !== name);
  }

  /* ───────── home ───────── */
  function renderHome() {
    $('homeProgressStarter').textContent = countPlanted(STARTER_CHARS) + ' / ' + STARTER_CHARS.length;
    $('homeProgressFull').textContent = countPlanted(ALL.map(function (c) { return c.char; })) + ' / ' + ALL.length;
    var starter = state.save.edition === 'starter';
    $('editionStarter').setAttribute('aria-pressed', String(starter));
    $('editionFull').setAttribute('aria-pressed', String(!starter));
    $('editionSelection').textContent = t(starter ? 'home.selectionStarter' : 'home.selectionFull');
  }
  function openHome() {
    cancelLesson();
    closeCollection();
    showScreen('home');
    renderHome();
    window.scrollTo(0, 0);
  }
  function chooseEdition(ed) {
    state.save.edition = ed === 'full' ? 'full' : 'starter';
    persist();
    renderHome();
  }

  /* ───────── map ───────── */
  function renderMap() {
    var ed = state.save.edition;
    var islands = editionIslands(ed);
    var pool = ed === 'starter' ? STARTER_CHARS : ALL.map(function (c) { return c.char; });
    $('mapProgress').textContent = t(ed === 'starter' ? 'map.progressStarter' : 'map.progressFull', { n: countPlanted(pool) });
    $('mapEditionTitle').textContent = t(ed === 'starter' ? 'map.editionStarter' : 'map.editionFull');
    $('changeEditionBtn').textContent = t(ed === 'starter' ? 'map.changeToFull' : 'map.changeToStarter');
    var html = '';
    islands.forEach(function (isl, i) {
      var chars = islandChars(isl);
      var planted = countPlanted(chars);
      var complete = planted === isl.charObjects.length;
      var hero = isl.charObjects[0];
      var pct = Math.round((planted / isl.charObjects.length) * 100);
      html += '<button type="button" class="island-tile' + (complete ? ' is-complete' : '') + '" id="' + isl.domId + '" data-island="' + isl.domId + '" style="--soft:' + isl.color + ';--accent:' + isl.accent + '">' +
        '<span class="island-num">' + pad(i + 1) + '</span>' +
        (complete ? '<span class="island-stamp" aria-label="' + t('reward.newStamp') + '">✦</span>' : '') +
        '<span class="island-art"><img src="' + hero.imageUrl + '" alt="" draggable="false"></span>' +
        '<span class="island-copy"><span class="island-name">' + islandName(isl) + '</span><span class="island-note">' + islandNote(isl) + '</span>' +
        '<span class="island-meta"><span>' + t('map.knownOf', { n: planted, total: isl.charObjects.length }) + '</span><span class="island-progress-mini"><i style="width:' + pct + '%"></i></span></span></span>' +
        '<span class="island-arrow" aria-hidden="true">→</span></button>';
    });
    $('islandGrid').innerHTML = html;
  }
  function openMap() {
    cancelLesson();
    closeCollection();
    showScreen('map');
    renderMap();
    window.scrollTo(0, 0);
  }
  function openIsland(domId) {
    var isl = findIslandByDomId(domId);
    if (!isl) return;
    cancelLesson();
    closeCollection();
    state.island = isl;
    showScreen('island');
    renderIsland();
    window.scrollTo(0, 0);
  }

  /* ───────── island ───────── */
  function renderIsland() {
    var isl = state.island;
    if (!isl) { openMap(); return; }
    var total = isl.charObjects.length;
    var chars = islandChars(isl);
    var planted = countPlanted(chars);
    var pct = Math.round((planted / total) * 100);
    var hero = $('islandHero');
    hero.style.setProperty('--soft', isl.color);
    hero.style.setProperty('--accent', isl.accent);
    $('islandEyebrow').textContent = t(isl.kind === 'starter' ? 'island.eyebrowStarter' : 'island.eyebrowFull', { i: isl.index + 1 });
    $('islandTitle').textContent = islandName(isl);
    $('islandNote').textContent = islandNote(isl);
    $('islandPrompt').textContent = t('island.prompt');
    $('islandProgressText').textContent = t('island.progress', { n: planted, total: total });
    $('islandProgressBar').style.width = pct + '%';
    $('islandMascot').innerHTML = mascotSVG('wave');
    $('recommendedBtn').textContent = t('island.recommended');
    var html = '';
    isl.charObjects.forEach(function (c) {
      var has = isPlanted(c.char);
      html += '<button type="button" class="seed-card' + (has ? ' is-planted' : '') + '" id="char-' + c.slug + '" data-char="' + c.char + '" aria-label="' + t('island.seedAria', { char: c.char }) + '">' +
        '<span class="seed-leaf" aria-hidden="true">' + (has ? '🌱' : '') + '</span>' +
        '<span class="seed-pinyin">' + c.pinyin + '</span>' +
        '<span class="seed-hanzi">' + c.char + '</span>' +
        '<span class="seed-tag">' + (has ? t('island.planted') : t('island.seedTag')) + '</span></button>';
    });
    $('charGrid').innerHTML = html;
  }
  function recommendedChar() {
    var isl = state.island;
    var next = nextUnplanted(isl, null);
    return next || isl.charObjects[0];
  }

  /* ───────── lesson orchestration ───────── */
  function startLesson(charObj, isl) {
    if (!charObj || !isl) return;
    cancelLesson();
    closeCollection();
    state.island = isl;
    state.lesson = {
      char: charObj, island: isl,
      quiz: { choices: [], wrong: 0, answered: false, messageKey: '', hint: false },
      practice: { strokes: [], active: null, guide: true }
    };
    state.lastResult = { wrote: false };
    showScreen('lesson');
    goStep('learn');
    window.scrollTo(0, 0);
  }
  function refreshSteps() {
    var labels = ['learn', 'quiz', 'trace', 'practice'];
    var order = labels.indexOf(state.step);
    var nodes = document.querySelectorAll('.lesson-step');
    for (var i = 0; i < nodes.length; i++) {
      var idx = labels.indexOf(nodes[i].getAttribute('data-step'));
      nodes[i].classList.toggle('is-active', idx === order);
      nodes[i].classList.toggle('is-done', idx > -1 && idx < order);
    }
  }
  function cancelLesson() {
    stopAudio();
    cancelDemo();
    state.lesson = null;
  }
  function goStep(step) {
    if (!state.lesson) return;
    stopAudio();
    cancelDemo();
    state.step = step;
    var panels = ['learnPanel', 'quizPanel', 'tracePanel', 'practicePanel'];
    panels.forEach(function (id) { $(id).hidden = true; });
    var map = { learn: 'learnPanel', quiz: 'quizPanel', trace: 'tracePanel', practice: 'practicePanel' };
    $(map[step]).hidden = false;
    refreshSteps();
    window.scrollTo(0, 0);
    if (step === 'learn') setupLearn();
    else if (step === 'quiz') setupQuiz();
    else if (step === 'trace') setupTrace();
    else if (step === 'practice') setupPractice();
  }

  /* ───────── 1. meet ───────── */
  function setupLearn() {
    var ch = state.lesson.char;
    $('learnPicture').src = ch.imageUrl;
    $('learnPicture').alt = '';
    $('learnPictureBtn').setAttribute('aria-label', t('learn.pictureAria', { word: ch.word }));
    $('learnPinyin').textContent = ch.pinyin;
    $('learnGlyphText').textContent = ch.char;
    $('learnGlyph').setAttribute('aria-label', t('learn.glyphAria', { char: ch.char }));
    $('learnWord').textContent = ch.word;
    $('learnMeaning').textContent = ch.meaning;
    $('learnMeaning').hidden = state.lang !== 'en';
    $('replayAudioBtn').setAttribute('aria-label', t('learn.listen'));
    var token = Date.now();
    state.lesson.audioToken = token;
    window.setTimeout(function () {
      if (state.lesson && state.lesson.audioToken === token && state.step === 'learn' && state.screen === 'lesson') {
        playAudioSequence([ch.audioUrl]);
      }
    }, 240);
  }

  /* ───────── 2. find ───────── */
  function setupQuiz() {
    var ch = state.lesson.char;
    var isl = state.lesson.island;
    var others = ALL.filter(function (c) { return c.char !== ch.char; });
    var same = others.filter(function (c) { return c.island === ch.island; });
    var rest = others.filter(function (c) { return c.island !== ch.island; });
    var picked = [];
    function take(pool, n) {
      var p = shuffle(pool);
      for (var i = 0; i < p.length && picked.length < n; i++) {
        if (!picked.some(function (x) { return x.char === p[i].char; })) picked.push(p[i]);
      }
    }
    take(same, 3);
    if (picked.length < 3) take(rest, 3);
    var choices = shuffle(picked.slice(0, 3).concat([ch]));
    state.lesson.quiz = { choices: choices, wrong: 0, answered: false, messageKey: '', hint: false };
    $('quizEyebrow').textContent = t('quiz.eyebrow', { island: islandName(isl) });
    $('quizPrompt').textContent = t('quiz.prompt');
    $('quizFeedback').textContent = '';
    $('quizFeedback').className = 'feedback';
    $('quizNextBtn').hidden = true;
    $('choiceGrid').innerHTML = choices.map(function (c) {
      return '<button type="button" class="choice-card" data-choice="' + c.slug + '" data-char="' + c.char + '" aria-label="' + t('quiz.choiceAria') + '" aria-pressed="false">' +
        '<img src="' + c.imageUrl + '" alt="" draggable="false">' +
        '<span class="choice-word">' + c.char + '</span>' +
        '<span class="choice-mark" aria-hidden="true"></span></button>';
    }).join('');
    var token = Date.now();
    state.lesson.audioToken = token;
    window.setTimeout(function () {
      if (state.lesson && state.lesson.audioToken === token && state.step === 'quiz' && state.screen === 'lesson') {
        playAudioSequence([ch.audioUrl]);
      }
    }, 280);
  }
  function onChoiceClick(btn) {
    if (!state.lesson || state.step !== 'quiz') return;
    var q = state.lesson.quiz;
    if (!q || q.answered || btn.disabled) return;
    var ch = state.lesson.char;
    var chosenSlug = btn.getAttribute('data-choice');
    var isCorrect = chosenSlug === ch.slug;
    btn.setAttribute('aria-pressed', 'true');
    if (isCorrect) {
      q.answered = true;
      btn.classList.add('is-correct');
      var all = document.querySelectorAll('#choiceGrid .choice-card');
      for (var i = 0; i < all.length; i++) {
        all[i].disabled = true;
        if (all[i] !== btn) all[i].classList.add('is-dim');
      }
      q.messageKey = 'quiz.correct';
      $('quizFeedback').className = 'feedback is-correct';
      $('quizFeedback').textContent = t('quiz.correct');
      $('quizNextBtn').hidden = false;
      playSfx('good');
      state.lesson.audioToken = Date.now();
      playAudioSequence([ch.audioUrl]);
    } else {
      q.wrong += 1;
      btn.classList.add('is-wrong');
      btn.disabled = true;
      if (q.wrong >= 2) {
        q.hint = true;
        q.messageKey = 'quiz.hint';
        $('quizFeedback').className = 'feedback is-hint';
        $('quizFeedback').textContent = t('quiz.hint');
        var correct = document.querySelector('#choiceGrid .choice-card[data-choice="' + ch.slug + '"]');
        if (correct) correct.classList.add('is-hint');
      } else {
        q.messageKey = 'quiz.wrong';
        $('quizFeedback').className = 'feedback is-wrong';
        $('quizFeedback').textContent = t('quiz.wrong');
      }
      playSfx('try');
      playAudioSequence([ch.audioUrl]);
    }
  }

  /* ───────── 3. watch strokes ───────── */
  function loadCharData(char, onComplete, onError) {
    fetch('data/hanzi/' + encodeURIComponent(char) + '.json')
      .then(function (res) { if (!res.ok) throw new Error('stroke data ' + res.status); return res.json(); })
      .then(function (data) { onComplete(data); })
      .catch(function (err) { if (onError) onError(err); });
  }
  function setTraceStatus(text, isError) {
    var el = $('traceStatus');
    el.textContent = text;
    el.classList.toggle('is-error', !!isError);
  }
  function updateDemoButtons() {
    $('demoPauseBtn').hidden = !(state.demo.playing || state.demo.paused);
    $('demoPauseLabel').textContent = state.demo.paused ? t('trace.resume') : t('trace.pause');
    $('demoPlayLabel').textContent = state.demo.played ? t('trace.replay') : t('trace.play');
    $('demoSlowBtn').setAttribute('aria-pressed', String(state.demo.slow));
    $('demoSlowLabel').textContent = state.demo.slow ? t('trace.slowOn') : t('trace.slowOff');
  }
  function setupTrace() {
    var ch = state.lesson.char;
    var isl = state.lesson.island;
    cancelDemo();
    state.demo.slow = !!(state.demo && state.demo.slow);
    var token = state.demo.token;
    state.demo.played = false;
    state.demo.playing = false;
    state.demo.paused = false;
    state.demo.writer = null;
    $('traceEyebrow').textContent = t('trace.eyebrow', { island: islandName(isl) });
    $('traceChar').textContent = ch.char;
    $('tracePinyin').textContent = ch.pinyin;
    $('traceStrokes').textContent = t('trace.strokes', { n: ch.strokes });
    $('strokeStage').innerHTML = '';
    setTraceStatus(t('trace.loading'));
    updateDemoButtons();
    if (typeof window.HanziWriter === 'undefined') {
      setTraceStatus(t('trace.error'), true);
      return;
    }
    try {
      var writer = window.HanziWriter.create('strokeStage', ch.char, {
        width: 300, height: 300, padding: 14,
        showCharacter: false, showOutline: true, outlineColor: '#c9dccd',
        strokeColor: '#173f2a', radicalColor: '#2c7a52',
        strokeAnimationSpeed: state.demo.slow ? 0.55 : 1,
        delayBetweenStrokes: state.demo.slow ? 700 : 330,
        charDataLoader: function (character, onComplete, onError) {
          loadCharData(character, function (data) {
            onComplete(data);
          }, function (err) {
            if (token === state.demo.token && state.step === 'trace') setTraceStatus(t('trace.error'), true);
            if (onError) onError(err);
          });
        }
      });
      state.demo.writer = writer;
      window.setTimeout(function () {
        if (token === state.demo.token && state.screen === 'lesson' && state.step === 'trace') startDemo();
      }, 480);
    } catch (e) {
      setTraceStatus(t('trace.error'), true);
    }
  }
  function cancelDemo() {
    state.demo.token++;
    state.demo.playing = false;
    state.demo.paused = false;
    if (state.demo.writer) {
      try { state.demo.writer.pauseAnimation(); } catch (e) {}
    }
  }
  function startDemo() {
    if (!state.lesson || state.step !== 'trace') return;
    var w = state.demo.writer;
    if (!w) return;
    var ch = state.lesson.char;
    var token = state.demo.token;
    state.demo.played = true;
    state.demo.playing = true;
    state.demo.paused = false;
    updateDemoButtons();
    setTraceStatus(t('trace.playing'));
    try {
      w.animateCharacter({
        onComplete: function () {
          if (token !== state.demo.token || state.step !== 'trace') return;
          state.demo.playing = false;
          state.demo.paused = false;
          updateDemoButtons();
          setTraceStatus(t('trace.done'));
        }
      });
    } catch (e) {
      state.demo.playing = false;
      updateDemoButtons();
      setTraceStatus(t('trace.error'), true);
    }
    // Keep the character available for assistive tech without adding visible text.
    $('strokeStage').setAttribute('aria-label', t('learn.glyphAria', { char: ch.char }));
  }
  function toggleDemoPause() {
    if (!state.demo.writer || !state.demo.playing) return;
    if (state.demo.paused) {
      try { state.demo.writer.resumeAnimation(); } catch (e) {}
      state.demo.paused = false;
      setTraceStatus(t('trace.playing'));
    } else {
      try { state.demo.writer.pauseAnimation(); } catch (e) {}
      state.demo.paused = true;
      setTraceStatus(t('trace.paused'));
    }
    updateDemoButtons();
  }
  function toggleSlowDemo() {
    state.demo.slow = !state.demo.slow;
    setupTrace();
  }

  /* ───────── 4. write ───────── */
  var practiceBound = false;
  function normPoint(e) {
    var rect = $('writingCanvas').getBoundingClientRect();
    var x = (e.clientX - rect.left) / rect.width;
    var y = (e.clientY - rect.top) / rect.height;
    return [Math.max(0, Math.min(1, x)), Math.max(0, Math.min(1, y))];
  }
  function sizePracticeCanvas() {
    var canvas = $('writingCanvas');
    var rect = canvas.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var guide = $('traceGuide');
    if (guide) guide.style.fontSize = Math.round(rect.width * 0.72) + 'px';
    renderPractice();
  }
  function renderPractice() {
    var canvas = $('writingCanvas');
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var rect = canvas.getBoundingClientRect();
    var w = rect.width, h = rect.height;
    ctx.clearRect(0, 0, w, h);
    var strokes = state.practice.strokes;
    for (var i = 0; i < strokes.length; i++) {
      drawStroke(ctx, strokes[i], w, h, false);
    }
  }
  function drawStroke(ctx, pts, w, h, active) {
    if (!pts || !pts.length) return;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#173f2a';
    ctx.lineWidth = Math.max(9, w * 0.052);
    ctx.beginPath();
    var x0 = pts[0][0] * w, y0 = pts[0][1] * h;
    ctx.moveTo(x0, y0);
    if (pts.length === 1) {
      ctx.lineTo(x0 + 0.1, y0 + 0.1);
    } else {
      for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0] * w, pts[i][1] * h);
    }
    ctx.stroke();
  }
  function bindPracticeCanvas() {
    if (practiceBound) return;
    practiceBound = true;
    var canvas = $('writingCanvas');
    canvas.addEventListener('pointerdown', function (e) {
      if (!state.lesson || state.step !== 'practice' || state.screen !== 'lesson') return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      var p = state.practice;
      p.active = [normPoint(e)];
      p.strokes.push(p.active);
      p.drawing = true;
      if ($('practiceHint').textContent === t('practice.empty')) {
        $('practiceHint').textContent = '';
        $('practiceHint').className = 'feedback';
      }
      renderPractice();
    });
    canvas.addEventListener('pointermove', function (e) {
      var p = state.practice;
      if (!p.drawing || !p.active) return;
      e.preventDefault();
      var pt = normPoint(e);
      var last = p.active[p.active.length - 1];
      if (Math.abs(pt[0] - last[0]) + Math.abs(pt[1] - last[1]) > 0.0025) {
        p.active.push(pt);
        renderPractice();
      }
    });
    function endStroke(e) {
      var p = state.practice;
      if (!p.drawing) return;
      p.drawing = false;
      p.active = null;
      updatePracticeHint();
    }
    canvas.addEventListener('pointerup', endStroke);
    canvas.addEventListener('pointercancel', endStroke);
    window.addEventListener('resize', function () {
      if (state.screen === 'lesson' && state.step === 'practice') sizePracticeCanvas();
    });
  }
  function updatePracticeHint() {
    var el = $('practiceHint');
    if (state.practice.strokes.length === 0) {
      el.textContent = '';
      el.className = 'feedback';
    } else {
      el.textContent = t('practice.ready');
      el.className = 'feedback is-ready';
    }
  }
  function setupPractice() {
    var ch = state.lesson.char;
    var isl = state.lesson.island;
    cancelDemo();
    var guide = state.practice ? state.practice.guide !== false : true;
    state.practice = { strokes: [], active: null, guide: guide, drawing: false };
    $('practiceEyebrow').textContent = t('practice.eyebrow', { island: islandName(isl) });
    $('practiceChar').textContent = ch.char;
    $('practicePinyin').textContent = ch.pinyin;
    $('traceGuide').textContent = ch.char;
    $('practiceHint').textContent = '';
    $('practiceHint').className = 'feedback';
    $('practiceGrid').classList.toggle('guide-off', !guide);
    $('guideToggle').setAttribute('aria-pressed', String(guide));
    $('guideToggleLabel').textContent = t(guide ? 'practice.guideOn' : 'practice.guideOff');
    $('practiceGrid').setAttribute('aria-label', t('practice.canvasAria'));
    $('writingCanvas').setAttribute('aria-label', t('practice.canvasAria'));
    bindPracticeCanvas();
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        if (state.lesson && state.step === 'practice') sizePracticeCanvas();
      });
    });
  }
  function finishPractice() {
    if (!state.lesson || state.step !== 'practice') return;
    if (state.practice.strokes.length === 0) {
      $('practiceHint').textContent = t('practice.empty');
      $('practiceHint').className = 'feedback is-warn';
      return;
    }
    completeLesson(true);
  }
  function skipPractice() {
    if (!state.lesson || state.step !== 'practice') return;
    completeLesson(false);
  }
  function completeLesson(wrote) {
    var ch = state.lesson.char;
    var p = state.save.progress[ch.char] || (state.save.progress[ch.char] = { planted: false, written: false });
    if (wrote) p.written = true;
    state.lastResult = { wrote: !!wrote };
    persist();
    stopAudio();
    showReward();
  }

  /* ───────── reward & planting ───────── */
  function showReward() {
    var ch = state.lesson.char;
    showScreen('reward');
    $('rewardMascot').innerHTML = mascotSVG('cheer');
    $('rewardImage').src = ch.imageUrl;
    $('rewardImage').alt = '';
    $('rewardPinyin').textContent = ch.pinyin;
    $('rewardChar').textContent = ch.char;
    $('rewardWord').textContent = ch.word;
    $('plantBtn').hidden = false;
    $('plantResult').hidden = true;
    $('rewardStamp').hidden = true;
    $('rewardNote').textContent = '';
    $('rewardProgress').textContent = '';
    $('rewardTitle').textContent = t('reward.title');
    $('rewardTitle').hidden = false;
    $('rewardSubtitle').hidden = false;
    window.scrollTo(0, 0);
  }
  function plantSprout() {
    if (!state.lesson || state.screen !== 'reward') return;
    var ch = state.lesson.char;
    var isl = state.lesson.island;
    var p = state.save.progress[ch.char] || (state.save.progress[ch.char] = { planted: false, written: false });
    p.planted = true;
    if (!p.plantedAt) p.plantedAt = Date.now();
    var total = isl.charObjects.length;
    var planted = countPlanted(islandChars(isl));
    var newBadge = false;
    if (planted === total && !state.save.badges[isl.id]) {
      state.save.badges[isl.id] = true;
      newBadge = true;
    }
    persist();
    $('plantBtn').hidden = true;
    $('plantResult').hidden = false;
    $('rewardTitle').hidden = true;
    $('rewardSubtitle').hidden = true;
    $('plantResultTitle').textContent = t('reward.plantedTitle', { char: ch.char });
    $('rewardNote').textContent = state.lastResult.wrote ? t('reward.noteWritten') : t('reward.noteSkipped');
    $('rewardProgress').textContent = planted === total
      ? t('reward.allDone') + ' ' + t('reward.progress', { n: planted, total: total })
      : t('reward.progress', { n: planted, total: total });
    $('rewardStamp').hidden = !newBadge;
    $('badgeName').textContent = islandName(isl);
    var next = nextUnplanted(isl, ch.char);
    $('nextCharLabel').textContent = next ? t('reward.next') : t('reward.reviewIsland');
    playSfx('plant');
  }

  /* ───────── collection ───────── */
  function openCollection() {
    $('collectionModal').hidden = false;
    document.body.classList.add('modal-open');
    renderCollection();
    $('closeCollectionBtn').focus();
  }
  function closeCollection() {
    var modal = $('collectionModal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
  }
  function renderCollection() {
    var planted = ALL.filter(function (c) { return isPlanted(c.char); });
    $('collectionSummary').textContent = t('collection.summary', { n: planted.length });
    $('collectionEmpty').hidden = planted.length !== 0;
    $('collectionEmpty').textContent = t('collection.empty');
    $('collectionGrid').innerHTML = planted.map(function (c) {
      return '<button type="button" class="collection-chip" data-char="' + c.char + '" aria-label="' + t('collection.openAria', { char: c.char }) + '">' +
        '<img src="' + c.imageUrl + '" alt="" draggable="false"><span class="collection-pinyin">' + c.pinyin + '</span><span class="collection-hanzi">' + c.char + '</span></button>';
    }).join('');
  }

  /* ───────── language & sound ───────── */
  function applyLanguage() {
    document.documentElement.lang = state.lang === 'en' ? 'en' : 'zh-CN';
    document.title = t('meta.title');
    applyStaticI18n();
    updateHeader();
    if (state.screen === 'home') {
      renderHome();
    } else if (state.screen === 'map') {
      renderMap();
    } else if (state.screen === 'island') {
      renderIsland();
      renderHome();
    } else if (state.screen === 'lesson') {
      refreshLessonLanguage();
    } else if (state.screen === 'reward') {
      refreshRewardLanguage();
    }
    if (!$('collectionModal').hidden) renderCollection();
  }
  function refreshLessonLanguage() {
    if (!state.lesson) return;
    var ch = state.lesson.char;
    var isl = state.lesson.island;
    $('learnPictureBtn').setAttribute('aria-label', t('learn.pictureAria', { word: ch.word }));
    $('learnGlyph').setAttribute('aria-label', t('learn.glyphAria', { char: ch.char }));
    $('learnMeaning').hidden = state.lang !== 'en';
    $('learnMeaning').textContent = ch.meaning;
    if (state.step === 'quiz') {
      var q = state.lesson.quiz;
      $('quizEyebrow').textContent = t('quiz.eyebrow', { island: islandName(isl) });
      $('quizPrompt').textContent = t('quiz.prompt');
      var feedback = $('quizFeedback');
      if (q.messageKey) feedback.textContent = t(q.messageKey);
      var cards = document.querySelectorAll('#choiceGrid .choice-card');
      for (var i = 0; i < cards.length; i++) cards[i].setAttribute('aria-label', t('quiz.choiceAria'));
    } else if (state.step === 'trace') {
      $('traceEyebrow').textContent = t('trace.eyebrow', { island: islandName(isl) });
      $('traceStrokes').textContent = t('trace.strokes', { n: ch.strokes });
      updateDemoButtons();
      if (!state.demo.played && !state.demo.playing) setTraceStatus(t('trace.loading'));
      else if (state.demo.paused) setTraceStatus(t('trace.paused'));
      else if (state.demo.playing) setTraceStatus(t('trace.playing'));
      else setTraceStatus(t('trace.done'));
    } else if (state.step === 'practice') {
      $('practiceEyebrow').textContent = t('practice.eyebrow', { island: islandName(isl) });
      $('guideToggleLabel').textContent = t(state.practice.guide ? 'practice.guideOn' : 'practice.guideOff');
      updatePracticeHint();
    }
  }
  function refreshRewardLanguage() {
    if (!state.lesson) return;
    var ch = state.lesson.char;
    var isl = state.lesson.island;
    $('rewardTitle').textContent = t('reward.title');
    $('rewardTitle').hidden = !$('plantResult').hidden;
    $('rewardSubtitle').hidden = !$('plantResult').hidden;
    if (!$('plantResult').hidden) {
      $('plantResultTitle').textContent = t('reward.plantedTitle', { char: ch.char });
      $('rewardNote').textContent = state.lastResult.wrote ? t('reward.noteWritten') : t('reward.noteSkipped');
      var planted = countPlanted(islandChars(isl));
      var total = isl.charObjects.length;
      $('rewardProgress').textContent = planted === total
        ? t('reward.allDone') + ' ' + t('reward.progress', { n: planted, total: total })
        : t('reward.progress', { n: planted, total: total });
      $('badgeName').textContent = islandName(isl);
      var next = nextUnplanted(isl, ch.char);
      $('nextCharLabel').textContent = next ? t('reward.next') : t('reward.reviewIsland');
    }
  }
  function toggleSound() {
    state.sound = !state.sound;
    state.save.sound = state.sound;
    persist();
    updateHeader();
    if (!state.sound) stopAudio();
    else playSfx('click');
  }
  function toggleLang() {
    state.lang = state.lang === 'zh-CN' ? 'en' : 'zh-CN';
    state.save.lang = state.lang;
    persist();
    applyLanguage();
  }

  /* ───────── wiring ───────── */
  function wire() {
    $('brandHomeBtn').addEventListener('click', openHome);
    $('soundBtn').addEventListener('click', toggleSound);
    $('langBtn').addEventListener('click', toggleLang);

    $('editionStarter').addEventListener('click', function () { chooseEdition('starter'); });
    $('editionFull').addEventListener('click', function () { chooseEdition('full'); });
    $('startBtn').addEventListener('click', openMap);
    $('collectionBtn').addEventListener('click', openCollection);

    $('homeBtn').addEventListener('click', openHome);
    $('changeEditionBtn').addEventListener('click', function () {
      state.save.edition = state.save.edition === 'starter' ? 'full' : 'starter';
      persist();
      renderMap();
      window.scrollTo(0, 0);
    });
    $('islandGrid').addEventListener('click', function (e) {
      var tile = e.target.closest('.island-tile');
      if (tile) openIsland(tile.getAttribute('data-island'));
    });

    $('backMapBtn').addEventListener('click', openMap);
    $('recommendedBtn').addEventListener('click', function () {
      var ch = recommendedChar();
      if (ch) startLesson(ch, state.island);
    });
    $('charGrid').addEventListener('click', function (e) {
      var seed = e.target.closest('.seed-card');
      if (!seed) return;
      var ch = CHAR[seed.getAttribute('data-char')];
      if (ch) startLesson(ch, state.island);
    });

    $('lessonBackBtn').addEventListener('click', function () {
      if (state.island) openIsland(state.island.domId); else openMap();
    });

    $('learnPictureBtn').addEventListener('click', function () {
      if (state.lesson) playAudioSequence([state.lesson.char.wordAudioUrl || state.lesson.char.audioUrl]);
    });
    $('learnGlyph').addEventListener('click', function () {
      if (state.lesson) playAudioSequence([state.lesson.char.audioUrl]);
    });
    $('replayAudioBtn').addEventListener('click', function () {
      if (state.lesson) playAudioSequence([state.lesson.char.audioUrl]);
    });
    $('learnNextBtn').addEventListener('click', function () { goStep('quiz'); });
    $('openDemoBtn').addEventListener('click', function () { goStep('trace'); });
    $('openPracticeBtn').addEventListener('click', function () { goStep('practice'); });

    $('quizAudioBtn').addEventListener('click', function () {
      if (state.lesson) playAudioSequence([state.lesson.char.audioUrl]);
    });
    $('choiceGrid').addEventListener('click', function (e) {
      var btn = e.target.closest('.choice-card');
      if (btn) onChoiceClick(btn);
    });
    $('quizNextBtn').addEventListener('click', function () { goStep('trace'); });

    $('demoPlayBtn').addEventListener('click', function () { startDemo(); });
    $('demoPauseBtn').addEventListener('click', toggleDemoPause);
    $('demoSlowBtn').addEventListener('click', toggleSlowDemo);
    $('demoPracticeBtn').addEventListener('click', function () { goStep('practice'); });
    $('traceHomeBtn').addEventListener('click', openHome);

    $('guideToggle').addEventListener('click', function () {
      state.practice.guide = !state.practice.guide;
      $('practiceGrid').classList.toggle('guide-off', !state.practice.guide);
      $('guideToggle').setAttribute('aria-pressed', String(state.practice.guide));
      $('guideToggleLabel').textContent = t(state.practice.guide ? 'practice.guideOn' : 'practice.guideOff');
    });
    $('undoBtn').addEventListener('click', function () {
      if (state.practice.active) return;
      state.practice.strokes.pop();
      renderPractice();
      updatePracticeHint();
    });
    $('clearBtn').addEventListener('click', function () {
      state.practice.strokes = [];
      state.practice.active = null;
      state.practice.drawing = false;
      renderPractice();
      updatePracticeHint();
    });
    $('finishWritingBtn').addEventListener('click', finishPractice);
    $('practiceSkipBtn').addEventListener('click', skipPractice);
    $('practiceReplayBtn').addEventListener('click', function () { goStep('trace'); });
    $('practiceCloseBtn').addEventListener('click', function () { goStep('trace'); });

    $('plantBtn').addEventListener('click', plantSprout);
    $('repeatCharBtn').addEventListener('click', function () {
      if (state.lesson) startLesson(state.lesson.char, state.lesson.island);
    });
    $('returnIslandBtn').addEventListener('click', function () {
      if (state.lesson && state.lesson.island) openIsland(state.lesson.island.domId);
    });
    $('nextCharBtn').addEventListener('click', function () {
      if (!state.lesson) return;
      var isl = state.lesson.island;
      var next = nextUnplanted(isl, state.lesson.char.char);
      if (next) startLesson(next, isl);
      else openIsland(isl.domId);
    });

    $('closeCollectionBtn').addEventListener('click', closeCollection);
    $('collectionModal').addEventListener('click', function (e) {
      if (e.target === $('collectionModal')) closeCollection();
    });
    $('collectionGrid').addEventListener('click', function (e) {
      var chip = e.target.closest('.collection-chip');
      if (!chip) return;
      var ch = CHAR[chip.getAttribute('data-char')];
      if (!ch) return;
      var isl = FULL_ISLANDS[ch.island];
      closeCollection();
      startLesson(ch, isl);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !$('collectionModal').hidden) closeCollection();
    });
  }

  /* ───────── boot ───────── */
  function boot() {
    state.save = loadSave();
    var query = '';
    try { query = new URLSearchParams(window.location.search).get('lang') || ''; } catch (e) {}
    state.lang = query === 'en' ? 'en' : (query === 'zh-CN' ? 'zh-CN' : state.save.lang);
    state.sound = state.save.sound !== false;
    $('homeMascot').innerHTML = mascotSVG('wave');
    $('islandMascot').innerHTML = mascotSVG('wave');
    $('rewardMascot').innerHTML = mascotSVG('cheer');
    wire();
    applyLanguage();
    // Reset the demo-created writer when leaving the page.
    window.addEventListener('pagehide', function () { stopAudio(); cancelDemo(); });
    openHome();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
