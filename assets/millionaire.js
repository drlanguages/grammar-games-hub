/* Millionaire Challenge - game 03
   A prize ladder, four lifelines, and one wrong answer that ends the run. */
(function () {
  'use strict';
  var U = window.DLG.util, UI = window.DLUI;
  var stage = document.getElementById('stage');
  var shell = UI.shell({ name: 'Millionaire Challenge', pill: 'Ladder' });
  var CQ = window.DLCQ.create({ key: 'dl.millionaire.custom.v1' });

  var PRIZES = [100, 200, 300, 500, 1000, 2000, 4000, 8000, 16000, 32000, 64000, 125000, 250000, 500000, 1000000];
  var SPEC = {
    name: 'Millionaire Challenge',
    tagline: 'Fifteen rungs, four choices, four lifelines. Every right answer climbs the ladder. One wrong answer ends the run.',
    defaultCount: 10,
    defaultSeconds: 45
  };

  var session = null, cfg = null, rung = 0, over = false, updateRing = null;
  var lives = { fifty: true, teacher: true, eliminate: true, time: true };
  var outPlayers = {};

  function showSetup() {
    session = null; over = false;
    stage.innerHTML = '<div id="setupHost"></div>';
    UI.setup(document.getElementById('setupHost'), SPEC, function (res) { startGame(CQ.apply(res)); });
    CQ.panel(stage);
  }

  function startGame(res) {
    cfg = res.config;
    rung = 0; over = false;
    outPlayers = {};
    lives = { fifty: true, teacher: true, eliminate: true, time: true };
    var items = res.items.slice(0, PRIZES.length);
    session = new window.DLG.Session({ items: items, players: cfg.players, mode: cfg.mode, seconds: cfg.seconds });
    UI.sound.set(cfg.sound !== false);

    stage.innerHTML =
      '<div class="scene-backdrop">' + (window.DLG_STAGES ? window.DLG_STAGES.millionaire() : '') + '</div>' +
      '<div class="mil-wrap">' +
        '<div class="mil-main">' +
          '<div class="mil-top">' +
            '<div class="lifelines" id="lifelines">' +
              lifeBtn('fifty', '50:50', '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3v18" stroke="currentColor" stroke-width="2"/></svg>') +
              lifeBtn('teacher', 'Ask the teacher', '<svg viewBox="0 0 24 24"><path d="M12 3 3 8l9 5 9-5z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6 11v5c0 2 12 2 12 0v-5" fill="none" stroke="currentColor" stroke-width="2"/></svg>') +
              lifeBtn('eliminate', 'Eliminate one', '<svg viewBox="0 0 24 24"><path d="M5 12h14" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/></svg>') +
              lifeBtn('time', 'Extra time', '<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 9v4l3 2M9 2h6" stroke="currentColor" stroke-width="2" fill="none"/></svg>') +
            '</div>' +
            '<div class="mil-status"><span class="prize-now" id="prizeNow"></span><span class="timer-wrap" id="timerWrap"></span></div>' +
          '</div>' +
          '<div class="qstage" id="qstage"></div>' +
        '</div>' +
        '<aside class="ladder"><h4>Prize ladder</h4><div class="rungs" id="rungs"></div></aside>' +
      '</div>';

    renderLadder();
    paintPlayers();
    if (cfg.seconds > 0) updateRing = UI.countdownRing(document.getElementById('timerWrap'), cfg.seconds);
    else document.getElementById('timerWrap').innerHTML = '<span class="ring-txt" style="position:static">\u221E</span>';

    session.on('tick', function (left) {
      if (updateRing) updateRing(left, session.seconds);
      if (left <= 5 && left > 0) UI.sound.tick();
    });
    session.on('timeout', function () {
      if (over) return;
      var rec = session.answer(-1);
      wrong(rec);
    });

    document.getElementById('lifelines').addEventListener('click', function (e) {
      var b = e.target.closest('.life');
      if (!b || b.classList.contains('used') || over) return;
      useLife(b.dataset.life, b);
    });

    session.start();
    renderQuestion();
    UI.teacher(hooks);
    shell.pill(cfg.players.length + (cfg.players.length === 1 ? ' player' : ' players') + ' \u00b7 ' + (cfg.seconds ? cfg.seconds + 's' : 'no timer'));
  }

  function lifeBtn(id, label, svg) {
    return '<button class="life" data-life="' + id + '" type="button">' + svg + '<span>' + label + '</span></button>';
  }

  function paintPlayers() {
    var now = document.getElementById('prizeNow');
    if (now) {
      var p = session.player();
      now.innerHTML = (session.players.length > 1 ? U.esc(p.name) + ' \u00b7 ' : '') + p.score.toLocaleString() + ' pts';
    }
  }

  function renderLadder() {
    var host = document.getElementById('rungs');
    if (!host) return;
    var n = session.items.length;
    var html = '';
    for (var i = 0; i < n; i++) {
      var cls = i < rung ? 'done' : (i === rung ? 'now' : '');
      html += '<div class="rung ' + cls + '"><span class="n">' + (i + 1) + '</span><span class="v">' + PRIZES[i].toLocaleString() + '</span></div>';
    }
    host.innerHTML = html;
  }

  function renderQuestion() {
    var item = session.current();
    if (!item) return finish(true);
    var host = document.getElementById('qstage');
    var turn = session.players.length > 1 ? '<p class="qnote" style="text-align:center;margin:0 0 10px;font-weight:900;color:var(--accent)">' + U.esc(session.player().name) + ' \u2014 your turn</p>' : '';
    var stem = item.definition ? '<span class="quote">\u201c' + U.esc(item.definition) + '\u201d</span>' : UI.markBlanks(item.stem || item.question || '');
    host.className = 'qstage';
    delete host.dataset.locked;
    host.innerHTML = turn +
      '<p class="mil-qlead">Question ' + (rung + 1) + ' of ' + session.items.length + ' \u00b7 for ' + PRIZES[rung].toLocaleString() + '</p>' +
      '<p class="mil-stem">' + stem + '</p>' +
      '<div class="mil-opts" id="milOpts">' + item.options.map(function (o, i) {
        return '<button class="mil-opt" data-opt="' + i + '" type="button"><span class="lt">' + String.fromCharCode(65 + i) + '</span><span>' + U.esc(o) + '</span></button>';
      }).join('') + '</div>';

    host.querySelector('#milOpts').addEventListener('click', function (e) {
      var b = e.target.closest('.mil-opt');
      if (!b || over || host.dataset.locked) return;
      host.dataset.locked = '1';
      host.querySelector('#milOpts').classList.add('locked');
      var idx = +b.dataset.opt;
      var rec = session.answer(idx);
      if (rec.correct) right(rec); else wrong(rec);
    });
    renderLadder();
    paintPlayers();
  }

  function right(rec) {
    UI.sound.correct();
    var host = document.getElementById('qstage');
    host.classList.add('flash-ok');
    host.querySelector('.mil-opt[data-opt="' + rec.chosen + '"]').classList.add('right');
    [].forEach.call(host.querySelectorAll('.mil-opt'), function (b) { b.disabled = true; });
    rung++;
    renderLadder();
    paintPlayers();
    UI.toast('Correct \u00b7 ' + PRIZES[Math.min(rung, PRIZES.length - 1)].toLocaleString() + ' reached', 'good');
    setTimeout(function () {
      if (rung >= session.items.length) finish(true);
      else { session.next(); renderQuestion(); }
    }, 1400);
  }

  function wrong(rec) {
    UI.sound.wrong();
    var host = document.getElementById('qstage');
    host.classList.add('flash-bad', 'shake');
    var item = rec.item;
    if (rec.chosen >= 0) host.querySelector('.mil-opt[data-opt="' + rec.chosen + '"]').classList.add('bad');
    host.querySelector('.mil-opt[data-opt="' + item.answerIndex + '"]').classList.add('right');
    [].forEach.call(host.querySelectorAll('.mil-opt'), function (b) { b.disabled = true; });
    host.insertAdjacentHTML('beforeend', '<div class="explain" style="margin-top:16px"><b>Why:</b> ' + U.esc(item.explanation || '') + '</div>');

    var out = session.player();
    outPlayers[session.turn] = true;
    var remaining = session.players.filter(function (p, i) { return !outPlayers[i]; });
    setTimeout(function () {
      if (session.players.length > 1 && remaining.length) {
        var m = document.createElement('div');
        m.className = 'mil-modal open';
        m.innerHTML = '<div class="mil-card"><h2>' + U.esc(out.name) + ' is out</h2>' +
          '<p>The run continues with ' + remaining.map(function (p) { return U.esc(p.name); }).join(' and ') + '. The ladder stays where it is.</p>' +
          '<div class="mil-actions"><button class="primary-btn" id="cont" type="button">Keep climbing</button></div></div>';
        document.body.appendChild(m);
        m.querySelector('#cont').addEventListener('click', function () {
          m.remove();
          session.next();
          renderQuestion();
        });
      } else {
        finish(false);
      }
    }, 1800);
  }

  function useLife(kind, btn) {
    if (!lives[kind]) return;
    lives[kind] = false;
    btn.classList.add('used');
    UI.sound.reveal();
    var item = session.current();
    if (!item) return;
    if (kind === 'fifty') {
      var wrongIdx = item.options.map(function (_, i) { return i; }).filter(function (i) { return i !== item.answerIndex; });
      U.shuffle(wrongIdx).slice(0, 2).forEach(function (i) {
        var b = document.querySelector('.mil-opt[data-opt="' + i + '"]');
        if (b) b.classList.add('gone');
      });
      UI.toast('50:50 \u2014 two wrong answers removed');
    } else if (kind === 'eliminate') {
      var w = item.options.map(function (_, i) { return i; }).filter(function (i) { return i !== item.answerIndex; });
      var pick = U.shuffle(w).slice(0, 1)[0];
      var el = document.querySelector('.mil-opt[data-opt="' + pick + '"]');
      if (el) el.classList.add('gone');
      UI.toast('One wrong answer removed');
    } else if (kind === 'teacher') {
      var note = item.note || (item.definition ? 'The definition is the question here \u2014 read it twice.' : 'Look at the sentence: which form fits the tense and the subject?');
      var m = document.createElement('div');
      m.className = 'mil-modal open';
      m.innerHTML = '<div class="mil-card"><h2>Ask the teacher</h2>' +
        '<p>The teacher may say one thing about this question.</p>' +
        '<div class="explain">' + U.esc(note) + '</div>' +
        '<div class="mil-actions"><button class="primary-btn" data-close="1" type="button">Back to the question</button></div></div>';
      document.body.appendChild(m);
      m.addEventListener('click', function (e) {
        if (e.target === m || e.target.closest('[data-close]')) m.remove();
      });
    } else if (kind === 'time') {
      session.addSeconds(30);
      UI.toast('+30 seconds');
    }
  }

  function finish(won) {
    if (over) return;
    over = true;
    session.stopTimer();
    var reached = rung > 0 ? PRIZES[Math.min(rung - 1, PRIZES.length - 1)] : 0;
    var m = document.createElement('div');
    m.className = 'mil-modal open';
    m.innerHTML = '<div class="mil-card">' +
      (won ? '<h2>You climbed the whole ladder.</h2><p>Every rung answered correctly.</p>'
           : '<h2>The run ends here.</h2><p>You reached rung ' + rung + '.</p>') +
      '<div class="big">' + reached.toLocaleString() + ' pts banked</div>' +
      '<div class="mil-actions"><button class="primary-btn" id="seeRes" type="button">See full results</button></div></div>';
    document.body.appendChild(m);
    if (won) UI.confetti(document.body);
    m.querySelector('#seeRes').addEventListener('click', function () { m.remove(); showResults(); });
    setTimeout(function () { if (document.body.contains(m)) { m.remove(); showResults(); } }, 6000);
  }

  function showResults() {
    var stats = session.stats();
    stage.innerHTML = '<div id="resHost"></div>';
    UI.results(document.getElementById('resHost'), stats, {
      gameName: 'Millionaire Challenge',
      onAgain: function () { startGame({ items: U.shuffle(session.items), config: cfg }); },
      onSetup: showSetup
    });
  }

  var hooks = {
    pause: function () { if (session) { session.pause(); UI.toast('Paused'); } },
    resume: function () { if (session) { session.resume(); UI.toast('Running'); } },
    skip: function () {
      if (!session || over) return;
      session.skip();
      rung++;
      session.next();
      renderQuestion();
    },
    showAnswer: function () {
      var item = session.current();
      if (!item) return;
      var b = document.querySelector('.mil-opt[data-opt="' + item.answerIndex + '"]');
      if (b) b.classList.add('right');
    },
    showExplanation: function () {
      var item = session.current();
      if (!item) return;
      var host = document.getElementById('qstage');
      if (host && !host.querySelector('.explain')) {
        host.insertAdjacentHTML('beforeend', '<div class="explain" style="margin-top:16px"><b>Why:</b> ' + U.esc(item.explanation || '') + '</div>');
      }
    },
    addSeconds: function (n) { if (session) session.addSeconds(n); },
    resetScores: function () { if (session) { session.resetScores(); paintPlayers(); UI.toast('Scores reset'); } },
    changeSelection: function (v) {
      if (!session) return;
      var opts = v.indexOf('lv:') === 0
        ? { levels: v.slice(3) ? [v.slice(3)] : [], focus: 'all', topicId: 'all' }
        : { levels: cfg.levels, focus: 'grammar', topicId: v };
      var res = window.DLG.pool(opts);
      if (!res.items.length) { UI.toast('No questions in that selection', 'bad'); return; }
      var left = Math.max(1, session.items.length - rung);
      var fresh = U.shuffle(res.items).slice(0, left);
      session.items = session.items.slice(0, rung).concat(fresh);
      session.index = rung - 1;
      UI.toast('Remaining questions replaced');
      renderQuestion();
    },
    end: function () { if (session) finish(false); },
    restart: showSetup
  };

  showSetup();
})();
