/* DR. LANGUAGES - shared game UI: shell, setup screen, question card,
   teacher dashboard, results screen, sound, effects. */
(function () {
  'use strict';
  var U = window.DLG.util;
  var esc = U.esc;

  /* ============================== SOUND ============================== */
  var actx = null;
  var soundOn = true;
  function ctx() {
    if (!actx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) actx = new AC();
    }
    if (actx && actx.state === 'suspended') actx.resume();
    return actx;
  }
  function tone(freq, dur, type, gain, delay) {
    if (!soundOn) return;
    var c = ctx(); if (!c) return;
    var t0 = c.currentTime + (delay || 0);
    var osc = c.createOscillator();
    var g = c.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(gain == null ? 0.14 : gain, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g); g.connect(c.destination);
    osc.start(t0); osc.stop(t0 + dur + 0.02);
  }
  var sound = {
    set: function (on) { soundOn = !!on; },
    on: function () { return soundOn; },
    tap: function () { tone(420, 0.06, 'sine', 0.05); },
    correct: function () { tone(660, 0.12, 'sine', 0.13); tone(880, 0.16, 'sine', 0.11, 0.09); tone(1180, 0.2, 'sine', 0.08, 0.19); },
    wrong: function () { tone(210, 0.18, 'sawtooth', 0.09); tone(150, 0.26, 'sawtooth', 0.08, 0.12); },
    win: function () { [523, 659, 784, 1046].forEach(function (f, i) { tone(f, 0.28, 'triangle', 0.1, i * 0.11); }); },
    tick: function () { tone(900, 0.04, 'square', 0.03); },
    reveal: function () { tone(520, 0.1, 'triangle', 0.07); tone(780, 0.14, 'triangle', 0.06, 0.07); },
    box: function () { tone(320, 0.08, 'square', 0.07); tone(640, 0.1, 'square', 0.05, 0.06); },
    locked: function () { tone(160, 0.2, 'square', 0.08); }
  };

  /* ============================== SHELL ============================== */
  function shell(cfg) {
    var top = document.getElementById('top');
    if (top) {
      top.innerHTML =
        '<a class="home" href="../index.html" title="Back to the hub" aria-label="Back to the hub">' +
        '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>' +
        '</a>' +
        '<div class="top-mid"><span class="top-brand">DR. LANGUAGES</span><span class="top-game">' + esc(cfg.name) + '</span></div>' +
        '<div class="top-right">' +
        '<span class="pill-mini" id="topPill">' + esc(cfg.pill || '') + '</span>' +
        '<button class="ghost-btn" id="btnTeacher" type="button">Teacher</button>' +
        '</div>';
    }
    return {
      pill: function (text) { var el = document.getElementById('topPill'); if (el) el.textContent = text; }
    };
  }

  /* ============================== SETUP ============================== */
  var MODES = [
    { id: 'private', name: 'Private', note: '1 student, solo run' },
    { id: 'semi', name: 'Semi-private', note: '2 students, turns' },
    { id: 'competitive', name: 'Competitive', note: '2-3 students, ranking' },
    { id: 'team', name: 'Team', note: '2-3 teams, combined' }
  ];

  function setup(host, game, onStart) {
    var C = window.DLG.catalog();
    var state = {
      levels: [],           // [] = mixed
      focus: 'all',
      topicId: 'all',
      count: game.defaultCount || 10,
      difficulty: 'all',
      players: [{ name: '' }],
      mode: 'private',
      seconds: game.defaultSeconds == null ? 30 : game.defaultSeconds,
      sound: true
    };
    var counts = [5, 8, 10, 12, 15, 20];

    host.innerHTML =
      '<div class="setup">' +
        '<div class="setup-head">' +
          '<h1>' + esc(game.name) + '</h1>' +
          '<p class="lead">' + esc(game.tagline) + '</p>' +
        '</div>' +
        '<div class="setup-grid">' +
          '<div class="setup-col">' +
            row('Level', '<div class="chips" id="lvChips"></div>', 'Pick one level, or keep mixed levels.') +
            row('Content', '<div class="chips" id="fcChips"></div>', 'Grammar rules come from the Elementary to Upper-Intermediate curriculum.') +
            row('Topic / rule', '<div class="select-wrap"><select id="tpSel"></select></div>', 'Narrow the game to one topic or one grammar rule.') +
            row('Difficulty', '<div class="chips" id="dfChips"></div>', '') +
          '</div>' +
          '<div class="setup-col">' +
            row('Questions', '<div class="chips" id="ctChips"></div>', '') +
            row('Players', '<div class="chips" id="plChips"></div><div id="nameWrap" class="name-wrap"></div>', '') +
            row('Mode', '<div class="chips" id="mdChips"></div>', '') +
            row('Timer per question', '<div class="chips" id="tmChips"></div>', '') +
          '</div>' +
        '</div>' +
        '<div class="setup-foot">' +
          '<div class="pool-info" id="poolInfo"></div>' +
          '<div class="setup-actions">' +
            '<button class="toggle" id="sndBtn" type="button"><span class="dot"></span>Sound on</button>' +
            '<button class="primary-btn" id="startBtn" type="button">Start game</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    function row(label, inner, hint) {
      return '<div class="row"><label class="lbl">' + esc(label) + '</label>' + inner +
        (hint ? '<p class="hint">' + esc(hint) + '</p>' : '') + '</div>';
    }

    /* ---- level chips ---- */
    var lvChips = host.querySelector('#lvChips');
    var levelOptions = [{ id: '', name: 'Mixed' }].concat(C.levels.map(function (l) { return { id: l.id, name: l.id + ' · ' + l.name }; }));
    levelOptions.push({ id: 'C1', name: 'C1 · no material yet', disabled: true });
    lvChips.innerHTML = levelOptions.map(function (l) {
      return '<button type="button" class="chip' + (l.disabled ? ' chip-off' : '') + (l.id === '' ? ' on' : '') + '" data-lv="' + l.id + '"' +
        (l.disabled ? ' disabled title="C1 has no questions in the source material yet"' : '') + '>' + esc(l.name) + '</button>';
    }).join('');

    /* ---- focus chips ---- */
    var fcChips = host.querySelector('#fcChips');
    var focuses = [
      { id: 'all', name: 'All content' },
      { id: 'grammar', name: 'Grammar rules' },
      { id: 'vocab', name: 'Vocabulary & expressions' }
    ];
    fcChips.innerHTML = focuses.map(function (f) {
      return '<button type="button" class="chip' + (f.id === 'all' ? ' on' : '') + '" data-fc="' + f.id + '">' + esc(f.name) + '</button>';
    }).join('');

    /* ---- difficulty chips ---- */
    var dfChips = host.querySelector('#dfChips');
    dfChips.innerHTML = [['all', 'Any'], ['easy', 'Easy'], ['medium', 'Medium'], ['hard', 'Hard']].map(function (d) {
      return '<button type="button" class="chip' + (d[0] === 'all' ? ' on' : '') + '" data-df="' + d[0] + '">' + esc(d[1]) + '</button>';
    }).join('');

    /* ---- count chips ---- */
    var ctChips = host.querySelector('#ctChips');
    ctChips.innerHTML = counts.map(function (c) {
      return '<button type="button" class="chip' + (c === state.count ? ' on' : '') + '" data-ct="' + c + '">' + c + '</button>';
    }).join('');

    /* ---- players ---- */
    var plChips = host.querySelector('#plChips');
    var nameWrap = host.querySelector('#nameWrap');
    function renderPlayers() {
      plChips.innerHTML = [1, 2, 3].map(function (n) {
        return '<button type="button" class="chip' + (n === state.players.length ? ' on' : '') + '" data-pl="' + n + '">' + n + '</button>';
      }).join('');
      if (state.players.length > 1) {
        nameWrap.innerHTML = state.players.map(function (p, i) {
          return '<input class="name-input" data-nm="' + i + '" placeholder="' + (state.mode === 'team' ? 'Team ' : 'Player ') + (i + 1) + ' name" value="' + esc(p.name) + '" maxlength="18">';
        }).join('');
      } else {
        nameWrap.innerHTML = '<input class="name-input" data-nm="0" placeholder="Student name (optional)" value="' + esc(state.players[0].name) + '" maxlength="18">';
      }
      nameWrap.querySelectorAll('.name-input').forEach(function (inp) {
        inp.addEventListener('input', function () {
          var i = +inp.getAttribute('data-nm');
          state.players[i] = { name: inp.value };
        });
      });
    }

    /* ---- mode ---- */
    var mdChips = host.querySelector('#mdChips');
    function renderModes() {
      mdChips.innerHTML = MODES.map(function (m) {
        var off = (m.id === 'private' && state.players.length > 1) || (m.id !== 'private' && state.players.length === 1);
        return '<button type="button" class="chip' + (m.id === state.mode ? ' on' : '') + (off ? ' chip-dim' : '') + '" data-md="' + m.id + '" title="' + esc(m.note) + '">' + esc(m.name) + '</button>';
      }).join('');
    }

    /* ---- timer ---- */
    var tmChips = host.querySelector('#tmChips');
    var secs = [[0, 'Off'], [20, '20s'], [30, '30s'], [45, '45s'], [60, '60s'], [90, '90s']];
    function renderTimers() {
      tmChips.innerHTML = secs.map(function (s) {
        return '<button type="button" class="chip' + (s[0] === state.seconds ? ' on' : '') + '" data-tm="' + s[0] + '">' + esc(s[1]) + '</button>';
      }).join('');
    }

    /* ---- topic select ---- */
    var tpSel = host.querySelector('#tpSel');
    function renderTopics() {
      var lvFilter = state.levels;
      var groups = [];
      var grammarRules = C.rules.filter(function (r) { return !lvFilter.length || lvFilter.indexOf(r.level) >= 0; });
      var convTopics = C.topics.filter(function (t) {
        return !lvFilter.length || t.levels.some(function (l) { return lvFilter.indexOf(l) >= 0; });
      });
      var html = '<option value="all">All topics in this selection</option>';
      if (state.focus !== 'vocab' && grammarRules.length) {
        html += '<optgroup label="Grammar rules">';
        grammarRules.forEach(function (r) {
          html += '<option value="r:' + esc(r.id) + '">' + esc(r.level + ' · ' + r.title) + '</option>';
        });
        html += '</optgroup>';
      }
      if (state.focus !== 'grammar' && convTopics.length) {
        html += '<optgroup label="Conversation topics">';
        convTopics.forEach(function (t) {
          html += '<option value="' + esc(t.id) + '">' + esc(t.name + ' (' + t.levels.join('/') + ')') + '</option>';
        });
        html += '</optgroup>';
      }
      tpSel.innerHTML = html;
      var exists = [].some.call(tpSel.options, function (o) { return o.value === state.topicId; });
      tpSel.value = exists ? state.topicId : 'all';
      state.topicId = tpSel.value;
    }

    /* ---- pool preview ---- */
    var poolInfo = host.querySelector('#poolInfo');
    function refresh() {
      renderPlayers(); renderModes(); renderTimers(); renderTopics();
      var res = window.DLG.pool({ levels: state.levels, focus: state.focus, topicId: state.topicId, difficulty: state.difficulty });
      var n = res.items.length;
      var cls = n === 0 ? 'bad' : (n < state.count ? 'warn' : 'ok');
      var msg;
      if (n === 0) msg = 'No questions match this selection. Widen the level, content or difficulty.';
      else if (n < state.count) msg = n + ' question' + (n === 1 ? '' : 's') + ' available for this selection. The game will use ' + n + ' instead of ' + state.count + '.';
      else msg = n.toLocaleString() + ' questions available for this selection.';
      var src = [];
      var grammarCount = res.items.filter(function (i) { return i.source === 'grammar'; }).length;
      var bankCount = res.items.length - grammarCount;
      if (bankCount) src.push(bankCount + ' from the conversation bank');
      if (grammarCount) src.push(grammarCount + ' from the grammar rules');
      poolInfo.className = 'pool-info ' + cls;
      poolInfo.innerHTML = '<b>' + esc(msg) + '</b>' + (src.length ? '<span>' + esc(src.join(' · ')) + '</span>' : '');
      var startBtn = host.querySelector('#startBtn');
      startBtn.disabled = n === 0;
      startBtn.classList.toggle('is-off', n === 0);
    }

    host.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      sound.tap();
      if (b.dataset.lv !== undefined) {
        var lv = b.dataset.lv;
        state.levels = lv ? [lv] : [];
        [].forEach.call(lvChips.children, function (c) { c.classList.toggle('on', c === b); });
        refresh();
      } else if (b.dataset.fc) {
        state.focus = b.dataset.fc;
        [].forEach.call(fcChips.children, function (c) { c.classList.toggle('on', c === b); });
        refresh();
      } else if (b.dataset.df) {
        state.difficulty = b.dataset.df;
        [].forEach.call(dfChips.children, function (c) { c.classList.toggle('on', c === b); });
        refresh();
      } else if (b.dataset.ct) {
        state.count = +b.dataset.ct;
        [].forEach.call(ctChips.children, function (c) { c.classList.toggle('on', c === b); });
        refresh();
      } else if (b.dataset.pl) {
        var n2 = +b.dataset.pl;
        var old = state.players;
        state.players = [];
        for (var i = 0; i < n2; i++) state.players.push(old[i] || { name: '' });
        if (n2 > 1 && state.mode === 'private') state.mode = n2 === 2 ? 'semi' : 'competitive';
        if (n2 === 1) state.mode = 'private';
        refresh();
      } else if (b.dataset.md) {
        state.mode = b.dataset.md;
        if (state.mode === 'private' && state.players.length > 1) {
          state.players = [state.players[0]];
        }
        if (state.mode !== 'private' && state.players.length === 1) {
          state.players = [{ name: state.players[0].name }, { name: '' }];
        }
        refresh();
      } else if (b.dataset.tm) {
        state.seconds = +b.dataset.tm;
        refresh();
      } else if (b.id === 'sndBtn') {
        state.sound = !state.sound;
        sound.set(state.sound);
        b.classList.toggle('off', !state.sound);
        b.innerHTML = '<span class="dot"></span>' + (state.sound ? 'Sound on' : 'Sound off');
      } else if (b.id === 'startBtn') {
        if (b.disabled) return;
        var res = window.DLG.pool({ levels: state.levels, focus: state.focus, topicId: state.topicId, difficulty: state.difficulty });
        var items = U.shuffle(res.items).slice(0, Math.min(state.count, res.items.length));
        var players = state.players.map(function (p, i) {
          var fallback = state.mode === 'team' ? 'Team ' + (i + 1) : 'Player ' + (i + 1);
          return { name: (p.name || '').trim() || fallback };
        });
        sound.set(state.sound);
        sound.win();
        onStart({
          items: items,
          config: {
            levels: state.levels, focus: state.focus, topicId: state.topicId,
            count: items.length, difficulty: state.difficulty,
            players: players, mode: state.mode, seconds: state.seconds, sound: state.sound
          },
          poolSize: res.items.length
        });
      }
    });

    tpSel.addEventListener('change', function () {
      state.topicId = tpSel.value;
      refresh();
    });

    refresh();
    return { refresh: refresh, state: state };
  }

  /* ============================== QUESTION CARD ============================== */
  function markBlanks(text) {
    var safe = esc(text);
    return safe.replace(/_{3,}/g, '<span class="blank">?</span>');
  }

  function question(host, item, opts) {
    opts = opts || {};
    var letters = opts.letters !== false;
    var lead = item.lead || '';
    var stem = item.stem || item.question || '';
    var stemHtml;
    if (item.kind === 'error' && item.wrongWord && stem.indexOf(item.wrongWord) >= 0) {
      var i = stem.indexOf(item.wrongWord);
      stemHtml = esc(stem.slice(0, i)) + '<span class="wrong-word">' + esc(item.wrongWord) + '</span>' + esc(stem.slice(i + item.wrongWord.length));
    } else if (item.definition) {
      stemHtml = '<span class="quote">\u201c' + esc(item.definition) + '\u201d</span>';
    } else {
      stemHtml = markBlanks(stem);
    }
    var optsHtml = item.options.map(function (o, idx) {
      var letter = letters ? '<span class="letter">' + String.fromCharCode(65 + idx) + '</span>' : '<span class="letter">' + (idx + 1) + '</span>';
      return '<button type="button" class="opt" data-opt="' + idx + '">' + letter + '<span class="opt-txt">' + esc(o) + '</span></button>';
    }).join('');
    host.innerHTML =
      '<div class="qcard' + (opts.theme ? ' ' + opts.theme : '') + '">' +
        (lead ? '<p class="qlead">' + esc(lead) + '</p>' : '') +
        '<p class="qstem">' + stemHtml + '</p>' +
        '<div class="opts' + (item.options.length === 3 ? ' opts-3' : '') + '" id="opts">' + optsHtml + '</div>' +
        '<div class="qfoot" id="qfoot"></div>' +
      '</div>';
    var el = host.firstElementChild;
    var locked = false;
    var api = {
      el: el,
      lock: function () { locked = true; el.classList.add('locked'); },
      unlock: function () { locked = false; el.classList.remove('locked'); },
      mark: function (chosen, correctIdx) {
        [].forEach.call(el.querySelectorAll('.opt'), function (b) {
          var i = +b.dataset.opt;
          if (i === correctIdx) b.classList.add('right');
          else if (i === chosen) b.classList.add('bad');
          else b.classList.add('dim');
        });
      },
      remove: function (idxs) {
        [].forEach.call(el.querySelectorAll('.opt'), function (b) {
          if (idxs.indexOf(+b.dataset.opt) >= 0) { b.classList.add('gone'); b.disabled = true; }
        });
      },
      revealExplanation: function () {
        var f = el.querySelector('#qfoot');
        if (!f || f.dataset.shown) return;
        f.dataset.shown = '1';
        f.innerHTML = '<div class="explain"><b>Why:</b> ' + esc(item.explanation || '') + '</div>';
      },
      note: function (html) {
        var f = el.querySelector('#qfoot');
        if (f) f.insertAdjacentHTML('beforeend', '<div class="qnote">' + html + '</div>');
      },
      showAnswer: function () {
        [].forEach.call(el.querySelectorAll('.opt'), function (b) {
          if (+b.dataset.opt === item.answerIndex) b.classList.add('right');
        });
      }
    };
    el.addEventListener('click', function (e) {
      var b = e.target.closest('.opt');
      if (!b || locked) return;
      if (b.classList.contains('gone')) return;
      locked = true;
      var idx = +b.dataset.opt;
      if (opts.onPick) opts.onPick(idx, api);
    });
    if (opts.onReady) opts.onReady(api);
    return api;
  }

  /* ============================== TEACHER DASHBOARD ============================== */
  function teacher(hooks) {
    var open = false;
    var panel = document.createElement('div');
    panel.className = 'teacher-panel';
    panel.innerHTML =
      '<div class="tp-head"><b>Teacher dashboard</b><button class="x" type="button" data-t="close">&times;</button></div>' +
      '<div class="tp-body">' +
        '<div class="tp-group"><span class="tp-lbl">Session</span>' +
          '<button data-t="pause" type="button">Pause</button>' +
          '<button data-t="resume" type="button">Resume</button>' +
          '<button data-t="restart" type="button">Restart</button>' +
          '<button data-t="skip" type="button">Skip question</button>' +
        '</div>' +
        '<div class="tp-group"><span class="tp-lbl">Show</span>' +
          '<button data-t="answer" type="button">Correct answer</button>' +
          '<button data-t="explain" type="button">Explanation</button>' +
        '</div>' +
        '<div class="tp-group"><span class="tp-lbl">Timer</span>' +
          '<button data-t="tminus" type="button">&minus; 15s</button>' +
          '<button data-t="tplus" type="button">+ 30s</button>' +
        '</div>' +
        '<div class="tp-group"><span class="tp-lbl">Content</span>' +
          '<button data-t="level" type="button">Change level</button>' +
          '<button data-t="topic" type="button">Change topic</button>' +
        '</div>' +
        '<div class="tp-group"><span class="tp-lbl">Wrap up</span>' +
          '<button data-t="reset" type="button">Reset scores</button>' +
          '<button data-t="end" type="button" class="danger">End session</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(panel);

    var modal = document.createElement('div');
    modal.className = 'tp-modal';
    document.body.appendChild(modal);

    function close() { open = false; panel.classList.remove('open'); modal.classList.remove('open'); }
    function toggle() { open = !open; panel.classList.toggle('open', open); }

    panel.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      var t = b.dataset.t;
      if (t === 'close') return close();
      if (t === 'pause') hooks.pause && hooks.pause();
      if (t === 'resume') hooks.resume && hooks.resume();
      if (t === 'restart') { if (hooks.restart) hooks.restart(); close(); }
      if (t === 'skip') hooks.skip && hooks.skip();
      if (t === 'answer') hooks.showAnswer && hooks.showAnswer();
      if (t === 'explain') hooks.showExplanation && hooks.showExplanation();
      if (t === 'tminus') hooks.addSeconds && hooks.addSeconds(-15);
      if (t === 'tplus') hooks.addSeconds && hooks.addSeconds(30);
      if (t === 'reset') hooks.resetScores && hooks.resetScores();
      if (t === 'end') { if (hooks.end) hooks.end(); close(); }
      if (t === 'level') openPicker('level');
      if (t === 'topic') openPicker('topic');
    });
    modal.addEventListener('click', function (e) {
      if (e.target === modal || e.target.dataset.close !== undefined) close();
    });

    function openPicker(kind) {
      var C = window.DLG.catalog();
      var body;
      if (kind === 'level') {
        body = '<div class="chips">' + ['', 'A1', 'A2', 'B1', 'B2'].map(function (l) {
          return '<button type="button" class="chip" data-pick="lv:' + l + '">' + (l || 'Mixed levels') + '</button>';
        }).join('') + '</div>';
      } else {
        body = '<div class="chips">' + C.rules.map(function (r) {
          return '<button type="button" class="chip" data-pick="r:' + esc(r.id) + '">' + esc(r.level + ' · ' + r.title) + '</button>';
        }).join('') + '</div>';
      }
      modal.innerHTML = '<div class="tp-sheet"><div class="tp-head"><b>Change ' + kind + '</b><button class="x" data-close="1" type="button">&times;</button></div><div class="tp-body">' + body + '</div></div>';
      modal.classList.add('open');
      modal.querySelectorAll('[data-pick]').forEach(function (b) {
        b.addEventListener('click', function () {
          var v = b.dataset.pick;
          if (hooks.changeSelection) hooks.changeSelection(v);
          close();
        });
      });
    }

    var btn = document.getElementById('btnTeacher');
    if (btn) btn.addEventListener('click', function () { sound.tap(); toggle(); });

    return { close: close, toggle: toggle };
  }

  /* ============================== RESULTS ============================== */
  function results(host, stats, opts) {
    opts = opts || {};
    var multiple = stats.players.length > 1;
    var rank = stats.ranking.map(function (r, i) {
      var medal = '<i class="medal-badge m' + (i + 1) + '">' + (i + 1) + '</i>';
      return '<li class="rank-row"><span class="medal">' + medal + '</span><span class="rname">' + esc(r.name) + '</span>' +
        '<span class="rpts">' + r.score.toLocaleString() + ' pts</span>' +
        '<span class="rsub">' + r.correct + ' right · ' + r.wrong + ' wrong</span></li>';
    }).join('');

    var topicBars = stats.topics.map(function (t) {
      return '<div class="tbar"><span class="tname">' + esc(t.name) + '</span>' +
        '<span class="track"><i style="width:' + t.pct + '%"></i></span>' +
        '<span class="tpct">' + t.pct + '%</span><span class="tcount">' + t.correct + '/' + t.total + '</span></div>';
    }).join('');

    var review = stats.records.filter(function (r) { return !r.correct; }).map(function (r) {
      var it = r.item;
      var given = r.skipped || r.chosen < 0 ? 'No answer' : it.options[r.chosen];
      return '<li class="review-item">' +
        '<p class="rv-q">' + markBlanks(it.stem || it.question || '') + '</p>' +
        '<p class="rv-line"><span class="rv-bad">' + esc(given) + '</span>' +
        (r.skipped ? '' : '<span class="arrow">&rarr;</span><span class="rv-good">' + esc(it.answer) + '</span>') +
        '</p>' +
        (r.skipped ? '<p class="rv-line"><span class="rv-good">' + esc(it.answer) + '</span></p>' : '') +
        '<p class="rv-why">' + esc(it.explanation || '') + '</p>' +
        '<p class="rv-meta">' + esc((it.level || '') + ' · ' + (it.topicName || '') + (it.playerName ? ' · ' + it.playerName : '')) + '</p>' +
        '</li>';
    }).join('');

    host.innerHTML =
      '<div class="results">' +
        '<div class="res-head">' +
          '<span class="kicker">' + esc(opts.gameName || '') + ' · results</span>' +
          '<h1>' + (stats.accuracy >= 80 ? 'Sharp work.' : stats.accuracy >= 50 ? 'Good run.' : 'Session complete.') + '</h1>' +
          '<p class="res-sub">' + stats.correct + ' correct out of ' + stats.answered + ' answered in ' + U.fmtClock(stats.seconds) + '.</p>' +
        '</div>' +
        '<div class="res-grid">' +
          '<div class="res-card big"><div class="ring" style="--p:' + stats.accuracy + '">' +
            '<span class="ring-val">' + stats.accuracy + '%</span><span class="ring-lbl">accuracy</span></div>' +
            '<div class="res-kpis">' +
              '<div><b>' + stats.correct + '</b><span>correct</span></div>' +
              '<div><b>' + stats.wrong + '</b><span>incorrect</span></div>' +
              '<div><b>' + U.fmtClock(stats.seconds) + '</b><span>time</span></div>' +
              '<div><b>' + (multiple ? stats.ranking[0].score.toLocaleString() : stats.players[0].score.toLocaleString()) + '</b><span>' + (multiple ? 'winning score' : 'score') + '</span></div>' +
            '</div>' +
          '</div>' +
          (multiple ? '<div class="res-card"><h3>Ranking</h3><ol class="rank">' + rank + '</ol></div>' : '') +
          '<div class="res-card"><h3>Strongest topics</h3>' + (topicBars || '<p class="muted">No answered questions.</p>') + '</div>' +
        '</div>' +
        '<div class="res-card review"><h3>Review the misses</h3>' +
          (review ? '<ul class="review-list">' + review + '</ul>' : '<p class="muted">Nothing to review. Every answer was correct.</p>') +
        '</div>' +
        '<div class="res-actions">' +
          '<button class="primary-btn" id="againBtn" type="button">Play again</button>' +
          '<button class="ghost-btn" id="setupBtn" type="button">Change setup</button>' +
          '<a class="ghost-btn" href="../index.html">Back to hub</a>' +
        '</div>' +
      '</div>';

    host.querySelector('#againBtn').addEventListener('click', function () { opts.onAgain && opts.onAgain(); });
    host.querySelector('#setupBtn').addEventListener('click', function () { opts.onSetup && opts.onSetup(); });
    sound.win();
    confetti(host);
  }

  /* ============================== EFFECTS ============================== */
  function toast(msg, kind) {
    var t = document.createElement('div');
    t.className = 'toast ' + (kind || '');
    t.textContent = msg;
    document.body.appendChild(t);
    requestAnimationFrame(function () { t.classList.add('in'); });
    setTimeout(function () {
      t.classList.remove('in');
      setTimeout(function () { t.remove(); }, 320);
    }, 2200);
  }

  function confetti(host) {
    var layer = document.createElement('div');
    layer.className = 'confetti-layer';
    var colors = ['#ffc94d', '#3aa0ff', '#9b6bff', '#34d399', '#ff5fa2', '#6ff0d1'];
    for (var i = 0; i < 70; i++) {
      var p = document.createElement('i');
      p.style.left = Math.random() * 100 + '%';
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = (Math.random() * 0.9) + 's';
      p.style.animationDuration = (1.6 + Math.random() * 1.6) + 's';
      p.style.transform = 'rotate(' + (Math.random() * 360) + 'deg)';
      p.style.width = (5 + Math.random() * 7) + 'px';
      p.style.height = (8 + Math.random() * 10) + 'px';
      layer.appendChild(p);
    }
    (host || document.body).appendChild(layer);
    setTimeout(function () { layer.remove(); }, 3600);
  }

  function countdownRing(host, seconds) {
    /* returns updater for a circular timer */
    host.innerHTML = '<svg viewBox="0 0 44 44" class="ring-svg"><circle cx="22" cy="22" r="19" class="ring-bg"/>' +
      '<circle cx="22" cy="22" r="19" class="ring-fg" stroke-dasharray="119.4" stroke-dashoffset="0"/></svg>' +
      '<span class="ring-txt">' + seconds + '</span>';
    var fg = host.querySelector('.ring-fg');
    var txt = host.querySelector('.ring-txt');
    return function (left, total) {
      var frac = total > 0 ? Math.max(0, left) / total : 0;
      fg.setAttribute('stroke-dashoffset', (119.4 * (1 - frac)).toFixed(1));
      txt.textContent = Math.max(0, left);
      host.classList.toggle('low', left <= 5);
    };
  }

  window.DLUI = {
    shell: shell, setup: setup, question: question, teacher: teacher, results: results,
    sound: sound, toast: toast, confetti: confetti, countdownRing: countdownRing,
    markBlanks: markBlanks, MODES: MODES
  };
})();
