/* Mystery Boxes - game 04
   Twelve sealed boxes. Some hold a grammar challenge, some hold a reward,
   one takes points off the leader and one costs you your turn. */
(function () {
  'use strict';
  var U = window.DLG.util, UI = window.DLUI;
  var stage = document.getElementById('stage');
  var shell = UI.shell({ name: 'Mystery Boxes', pill: 'Boxes' });
  var CQ = window.DLCQ.create({ key: 'dl.mysteryBoxes.custom.v1' });

  var SPEC = {
    name: 'Mystery Boxes',
    tagline: 'Twelve boxes, twelve surprises: challenges, doubles, steals, lucky breaks and lost turns. Pick a box and live with it.',
    defaultCount: 8,
    defaultSeconds: 40
  };

  var session = null, cfg = null, boxes = [], turn = 0, doubleNext = false, over = false;
  var qapi = null, busy = false, updateRing = null, active = null;

  function showSetup() {
    session = null; over = false;
    stage.innerHTML = '<div id="setupHost"></div>';
    UI.setup(document.getElementById('setupHost'), SPEC, function (res) { startGame(CQ.apply(res)); });
    CQ.panel(stage);
  }

  function startGame(res) {
    cfg = res.config; over = false; turn = 0; doubleNext = false; busy = false;
    var items = res.items.slice();
    /* make sure there are enough challenges for the boxes */
    if (items.length < 8 && !cfg.customOnly) {
      var more = window.DLG.pool({ levels: cfg.levels, focus: cfg.focus, topicId: cfg.topicId, difficulty: cfg.difficulty }).items;
      var have = {}; items.forEach(function (i) { have[i.id] = 1; });
      items = items.concat(U.shuffle(more.filter(function (i) { return !have[i.id]; })).slice(0, 8 - items.length));
    }
    session = new window.DLG.Session({ items: items, players: cfg.players, mode: cfg.mode, seconds: cfg.seconds });
    UI.sound.set(cfg.sound !== false);

    /* build the twelve boxes: 7 challenges + one of each special */
    var pool = U.shuffle(items.slice());
    var kinds = ['challenge', 'challenge', 'challenge', 'challenge', 'challenge', 'rule', 'speak',
      'bonus', 'double', 'steal', 'lose', 'lucky'];
    var ci = 0;
    boxes = U.shuffle(kinds.map(function (k) {
      var b = { kind: k, opened: false };
      if (k === 'challenge' || k === 'rule' || k === 'speak') b.item = pool[ci++ % pool.length];
      return b;
    }));

    stage.innerHTML =
      '<div class="scene-backdrop">' + (window.DLG_STAGES ? window.DLG_STAGES.mystery() : '') + '</div>' +
      '<div class="mb-head">' +
        '<div class="mb-turn" id="mbTurn"></div>' +
        '<div class="mb-scores" id="mbScores"></div>' +
      '</div>' +
      '<div class="grid" id="grid"></div>' +
      '<p class="mb-foot" id="mbFoot">Each player opens one box per turn. The box decides what happens next.</p>';

    session.on('tick', function (left) { if (updateRing) updateRing(left, session.seconds); });
    session.on('timeout', function () {
      if (!active || !qapi) return;
      var a = active;
      active = null;
      qapi.mark(-1, a.item.answerIndex); qapi.revealExplanation(); qapi.lock();
      session.answerItem(a.item, -1);
      UI.sound.wrong();
      paintTurn();
      setTimeout(function () { a.m._close(); }, 1500);
    });

    renderBoxes();
    paintTurn();
    UI.teacher(hooks);
    shell.pill(cfg.players.length + (cfg.players.length === 1 ? ' player' : ' players') + ' \u00b7 12 boxes');
  }

  function paintTurn() {
    var t = document.getElementById('mbTurn');
    if (!t) return;
    var p = session.players[turn % session.players.length];
    t.innerHTML = (session.players.length > 1 ? '<span>' + U.esc(p.name) + '</span> \u2014 pick a box' : 'Pick a box');
    document.getElementById('mbScores').innerHTML = session.players.map(function (pl, i) {
      return '<span class="scard' + (i === turn % session.players.length ? ' on' : '') + '">' + U.esc(pl.name) + ' <b>' + pl.score + '</b></span>';
    }).join('');
  }

  function renderBoxes() {
    var grid = document.getElementById('grid');
    grid.innerHTML = boxes.map(function (b, i) {
      return '<button class="box' + (b.opened ? ' open done' : '') + (b.golden ? ' golden' : '') + '" data-b="' + i + '" type="button" aria-label="Box ' + (i + 1) + '">' +
        '<span class="cube"><span class="body3d"><span class="ribbon-v"></span><span class="ribbon-h"></span>' +
        '<span class="num">' + (b.golden ? '\u2605' : (i + 1)) + '</span></span>' +
        '<span class="lid"></span><span class="spark"></span></span></button>';
    }).join('');
    grid.querySelectorAll('.box').forEach(function (el) {
      el.addEventListener('click', function () {
        var i = +el.dataset.b;
        if (busy || boxes[i].opened) return;
        openBox(i, el);
      });
    });
  }

  /* ---------------- opening a box ---------------- */
  function openBox(i, el) {
    busy = true;
    var b = boxes[i];
    b.opened = true;
    el.classList.add('open');
    UI.sound.box();
    setTimeout(function () {
      UI.sound.reveal();
      if (b.kind === 'challenge') challengeBox(b);
      else if (b.kind === 'rule') ruleBox(b);
      else if (b.kind === 'speak') speakBox(b);
      else if (b.kind === 'bonus') instant('reward', 'Bonus points', '+150 points', 150);
      else if (b.kind === 'lucky') luckyBox();
      else if (b.kind === 'double') doubleBox();
      else if (b.kind === 'steal') stealBox();
      else if (b.kind === 'lose') loseBox();
      renderBoxes();
      paintTurn();
    }, 520);
  }

  function modal(inner) {
    var m = document.createElement('div');
    m.className = 'mb-modal open';
    m.innerHTML = '<div class="mb-card">' + inner + '</div>';
    document.body.appendChild(m);
    m.addEventListener('click', function (e) {
      if (e.target === m || e.target.closest('[data-close]')) close();
    });
    function close() { m.remove(); busy = false; nextTurn(); }
    m._close = close;
    return m;
  }

  function nextTurn() {
    turn = (turn + 1) % session.players.length;
    paintTurn();
    if (boxes.every(function (b) { return b.opened; })) goldenRound();
  }

  function award(points, reason) {
    var p = session.players[turn % session.players.length];
    p.score += points;
    paintTurn();
  }

  function instant(kind, title, text, pts) {
    if (pts) award(pts, title);
    var m = modal('<span class="mb-kind ' + kind + '">' + U.esc(title) + '</span>' +
      '<div class="mb-big">' + U.esc(text) + '</div>' +
      '<p class="sub">' + (pts ? 'Added to ' + U.esc(session.players[turn % session.players.length].name) + '\'s score.' : 'Pass the device on.') + '</p>' +
      '<div class="mb-actions"><button class="primary" data-close="1" type="button">Next turn</button></div>');
    if (kind === 'reward') UI.sound.correct();
    return m;
  }

  function challengeBox(b) {
    var item = b.item;
    var mult = doubleNext ? 2 : 1;
    doubleNext = false;
    session.turn = turn % session.players.length;
    session._activeItem = item;
    var m = modal('<span class="mb-kind">Challenge' + (mult > 1 ? ' \u00b7 double points' : '') + '</span>' +
      '<div class="timer-wrap" id="mbTimer" style="position:absolute;right:16px;top:16px"></div>' +
      '<div id="mbQ"></div>');
    var tw = m.querySelector('#mbTimer');
    updateRing = cfg.seconds > 0 ? UI.countdownRing(tw, cfg.seconds) : null;
    if (!updateRing) tw.style.display = 'none';
    session.remaining = cfg.seconds;
    active = { item: item, m: m };
    qapi = UI.question(m.querySelector('#mbQ'), item, {
      onPick: function (idx) {
        if (!active) return;
        active = null;
        session.stopTimer();
        var rec = session.answerItem(item, idx, { mult: mult });
        qapi.lock(); qapi.mark(idx, item.answerIndex); qapi.revealExplanation();
        if (rec.correct) UI.sound.correct(); else UI.sound.wrong();
        paintTurn();
        setTimeout(function () { m._close(); }, rec.correct ? 1300 : 2100);
      }
    });
    if (cfg.seconds > 0) session.startTimer();
  }

  function ruleBox(b) {
    var item = b.item;
    var note = item.note || ('Look at this sentence again: ' + (item.sentence || item.stem));
    var m = modal('<span class="mb-kind">Explain the rule</span>' +
      '<h3>' + U.esc(item.ruleTitle || item.topicName || 'Grammar') + '</h3>' +
      '<p class="sub">Explain this to the class in your own words, then give one example.</p>' +
      '<div class="explain" style="margin-bottom:14px"><b>Rule:</b> ' + U.esc(note) + '</div>' +
      (item.sentence ? '<div class="explain"><b>Example:</b> ' + U.esc(item.sentence) + '</div>' : '') +
      '<div class="mb-actions">' +
        '<button data-a="100" type="button">Clear \u2014 +100</button>' +
        '<button data-a="50" type="button">Almost \u2014 +50</button>' +
        '<button data-close="1" type="button">No points</button>' +
      '</div>');
    m.addEventListener('click', function (e) {
      var b2 = e.target.closest('[data-a]');
      if (!b2) return;
      award(+b2.dataset.a, 'explained the rule');
      UI.sound.correct();
      m._close();
    });
  }

  function speakBox(b) {
    var item = b.item;
    var topic = item.topicName || item.ruleTitle || 'today\'s topic';
    var m = modal('<span class="mb-kind">Speaking challenge</span>' +
      '<h3>Talk for 30 seconds</h3>' +
      '<p class="sub">Speak about <b>' + U.esc(topic) + '</b>. Use at least three words or forms from today\'s questions.</p>' +
      (item.sentence ? '<div class="explain"><b>Something to reuse:</b> ' + U.esc(item.sentence) + '</div>' : '') +
      '<div class="mb-actions">' +
        '<button data-a="150" type="button">Fluent \u2014 +150</button>' +
        '<button data-a="75" type="button">Good \u2014 +75</button>' +
        '<button data-close="1" type="button">Skip</button>' +
      '</div>');
    m.addEventListener('click', function (e) {
      var b2 = e.target.closest('[data-a]');
      if (!b2) return;
      award(+b2.dataset.a, 'speaking challenge');
      UI.sound.correct();
      m._close();
    });
  }

  function luckyBox() {
    award(100, 'lucky box');
    var m = modal('<span class="mb-kind reward">Lucky box</span>' +
      '<h3>Three of a kind</h3>' +
      '<p class="sub">Nothing to answer. The box pays out straight away.</p>' +
      '<div class="mb-big">+100 points</div>' +
      '<div class="mb-actions"><button class="primary" data-close="1" type="button">Next turn</button></div>');
    UI.sound.win();
    return m;
  }

  function doubleBox() {
    doubleNext = true;
    var m = modal('<span class="mb-kind reward">Double points</span>' +
      '<h3>The next challenge is worth double</h3>' +
      '<p class="sub">Whoever opens the next challenge box scores twice for a correct answer. It carries over until it is used.</p>' +
      '<div class="mb-actions"><button class="primary" data-close="1" type="button">Next turn</button></div>');
    UI.sound.reveal();
    return m;
  }

  function stealBox() {
    var scores = session.players.map(function (p, i) { return { p: p, i: i }; });
    scores.sort(function (a, b) { return b.p.score - a.p.score; });
    var me = turn % session.players.length;
    var leader = scores[0];
    var taken = 0;
    if (leader.i !== me && leader.p.score > 0) {
      taken = Math.min(100, leader.p.score);
      leader.p.score -= taken;
      session.players[me].score += taken;
    }
    paintTurn();
    var m = modal('<span class="mb-kind ' + (taken ? 'reward' : 'penalty') + '">Steal points</span>' +
      '<h3>' + (taken ? 'You took ' + taken + ' points' : 'Nothing to steal') + '</h3>' +
      '<p class="sub">' + (taken ? 'Straight from ' + U.esc(leader.p.name) + '\'s score.' : 'The leader has no points yet. Try again next round.') + '</p>' +
      '<div class="mb-actions"><button class="primary" data-close="1" type="button">Next turn</button></div>');
    if (taken) UI.sound.win(); else UI.sound.locked();
    return m;
  }

  function loseBox() {
    var m = modal('<span class="mb-kind penalty">Lose a turn</span>' +
      '<h3>The box clicks shut</h3>' +
      '<p class="sub">No question, no points. Your turn ends here and play moves on.</p>' +
      '<div class="mb-actions"><button class="primary" data-close="1" type="button">Pass the device</button></div>');
    UI.sound.locked();
    return m;
  }

  /* ---------------- golden round + results ---------------- */
  function goldenRound() {
    if (session.players.length === 1) return showResults();
    var item = U.shuffle(session.items)[0];
    var trailing = session.players.map(function (p, i) { return { p: p, i: i }; })
      .sort(function (a, b) { return a.p.score - b.p.score; })[0];
    var m = document.createElement('div');
    m.className = 'mb-modal open';
    m.innerHTML = '<div class="mb-card"><span class="mb-kind reward">Golden box</span>' +
      '<h3>One last box for ' + U.esc(trailing.p.name) + '</h3>' +
      '<p class="sub">Double points for the player who needs them most. Answer to catch up.</p>' +
      '<div class="mb-actions"><button class="primary" id="goldGo" type="button">Open the golden box</button>' +
      '<button id="goldSkip" type="button">Go to results</button></div></div>';
    document.body.appendChild(m);
    m.querySelector('#goldSkip').addEventListener('click', function () { m.remove(); showResults(); });
    m.querySelector('#goldGo').addEventListener('click', function () {
      m.remove();
      turn = trailing.i;
      doubleNext = true;
      busy = false;
      challengeBox({ kind: 'challenge', item: item, opened: true });
      var watch = setInterval(function () {
        if (!document.querySelector('.mb-modal.open')) { clearInterval(watch); showResults(); }
      }, 350);
    });
  }

  function showResults() {
    if (over) return;
    over = true;
    var stats = session.stats();
    stage.innerHTML = '<div id="resHost"></div>';
    UI.results(document.getElementById('resHost'), stats, {
      gameName: 'Mystery Boxes',
      onAgain: function () { startGame({ items: U.shuffle(session.items), config: cfg }); },
      onSetup: showSetup
    });
  }

  var hooks = {
    pause: function () { if (session) { session.pause(); UI.toast('Paused'); } },
    resume: function () { if (session) { session.resume(); UI.toast('Running'); } },
    skip: function () {
      var m = document.querySelector('.mb-modal.open');
      if (m && m._close) m._close();
      else nextTurn();
    },
    showAnswer: function () { if (qapi) qapi.showAnswer(); },
    showExplanation: function () { if (qapi) qapi.revealExplanation(); },
    addSeconds: function (n) { if (session) session.addSeconds(n); },
    resetScores: function () {
      if (!session) return;
      session.players.forEach(function (p) { p.score = 0; p.correct = 0; p.wrong = 0; });
      session.records = [];
      paintTurn();
      UI.toast('Scores reset');
    },
    changeSelection: function (v) {
      if (!session) return;
      var opts = v.indexOf('lv:') === 0
        ? { levels: v.slice(3) ? [v.slice(3)] : [], focus: 'all', topicId: 'all' }
        : { levels: cfg.levels, focus: 'grammar', topicId: v };
      var res = window.DLG.pool(opts);
      if (!res.items.length) { UI.toast('No questions in that selection', 'bad'); return; }
      var fresh = U.shuffle(res.items);
      var k = 0;
      boxes.forEach(function (b) {
        if (!b.opened && b.item) b.item = fresh[k++ % fresh.length];
      });
      UI.toast('Unopened boxes now hold questions from the new selection');
    },
    end: function () { if (session) showResults(); },
    restart: showSetup
  };

  showSetup();
})();
