/* Picture Reveal - game 01
   A scene hides under 24 tiles. Correct answers lift tiles, a correct early
   guess pays a bonus, and the round closes with a speaking challenge. */
(function () {
  'use strict';
  var U = window.DLG.util, UI = window.DLUI;
  var stage = document.getElementById('stage');
  var shell = UI.shell({ name: 'Picture Reveal', pill: 'Reveal' });
  var GAME = { id: 'picture', name: 'Picture Reveal' };

  var session = null, scene = null, tileEls = [], revealOrder = [], revealed = 0;
  var cfg = null, qapi = null, guessing = false, guessUsed = false, finished = false;
  var updateRing = null;

  /* scene pictures live in assets/images/scenes; the manifest names them */
  var IMAGES = [];
  (function loadImages() {
    fetch('../assets/images/scenes/manifest.json', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (list) {
        if (!Array.isArray(list) || !list.length) return;
        var ready = [];
        var left = list.length;
        list.forEach(function (entry) {
          var img = new Image();
          img.onload = function () { ready.push(entry); if (--left === 0) IMAGES = ready; };
          img.onerror = function () { if (--left === 0) IMAGES = ready; };
          img.src = '../assets/images/scenes/' + entry.file;
        });
      })
      .catch(function () {});
  })();

  function pickScene(item) {
    if (!IMAGES.length) return window.DLG_SCENES.forItem(item);
    var pick = IMAGES[Math.floor(Math.random() * IMAGES.length)];
    return {
      id: pick.id, label: pick.name, speaking: pick.speaking, photo: true,
      svg: '<img class="scene-img" src="../assets/images/scenes/' + pick.file + '" alt="' + pick.name.replace(/"/g, '') + '">'
    };
  }

  var SPEC = {
    name: 'Picture Reveal',
    tagline: 'Answer grammar questions to lift the tiles. Guess the picture early for a bonus, then finish with a speaking challenge.',
    defaultCount: 8,
    defaultSeconds: 30
  };

  /* ---------------- setup ---------------- */
  function showSetup() {
    session = null; finished = false;
    stage.innerHTML = '<div id="setupHost"></div>';
    UI.setup(document.getElementById('setupHost'), SPEC, startGame);
  }

  /* ---------------- start ---------------- */
  function startGame(res) {
    cfg = res.config;
    finished = false; guessing = false; guessUsed = false; revealed = 0;
    session = new window.DLG.Session({
      items: res.items, players: cfg.players, mode: cfg.mode, seconds: cfg.seconds
    });
    UI.sound.set(cfg.sound !== false);
    scene = pickScene(res.items[0]);

    var perCorrect = Math.max(1, Math.ceil(24 / Math.max(4, session.items.length)));
    GAME.perCorrect = perCorrect;

    stage.innerHTML =
      '<div class="pr-layout">' +
        '<div class="pr-stage">' +
          '<div class="reveal-wrap" id="revealWrap">' + scene.svg +
            '<div class="tiles" id="tiles"></div>' +
          '</div>' +
          '<div class="pr-bar">' +
            '<button class="guess-btn" id="guessBtn" type="button" disabled>Guess the picture (+200)</button>' +
            '<span class="pr-progress" id="prProgress"></span>' +
          '</div>' +
        '</div>' +
        '<aside class="pr-side">' +
          '<div class="hud">' +
            '<div class="players" id="players"></div>' +
            '<div class="hud-right"><span class="streak" id="streak"></span><span class="timer-wrap" id="timerWrap"></span></div>' +
          '</div>' +
          '<div id="qhost"></div>' +
        '</aside>' +
      '</div>';

    var tiles = document.getElementById('tiles');
    tileEls = [];
    for (var i = 0; i < 24; i++) {
      var t = document.createElement('div');
      t.className = 'tile';
      t.style.setProperty('--rot', ((i % 5) * 8 - 16) + 'deg');
      t.style.cursor = 'pointer';
      t.addEventListener('click', function () {
        if (finished || guessing || revealed >= 24 || !session) return;
        var k = tileEls.indexOf(this), pos = revealOrder.indexOf(k);
        if (this.classList.contains('off') || this.classList.contains('flip')) return;
        /* lift this exact tile: swap it into the next reveal slot */
        revealOrder[pos] = revealOrder[revealed]; revealOrder[revealed] = k;
        liftTiles(1);
      });
      tiles.appendChild(t);
      tileEls.push(t);
    }
    revealOrder = U.shuffle(tileEls.map(function (_, i) { return i; }));
    applyBlur();
    if (cfg.seconds > 0) updateRing = UI.countdownRing(document.getElementById('timerWrap'), cfg.seconds);
    else document.getElementById('timerWrap').innerHTML = '<span class="ring-txt" style="position:static">\u221E</span>';

    document.getElementById('guessBtn').addEventListener('click', openGuess);
    document.getElementById('players').innerHTML = session.players.map(function (p, i) {
      return '<span class="pcard" data-p="' + i + '">' + U.esc(p.name) + ' <b>' + p.score + '</b></span>';
    }).join('');

    wireSession();
    UI.teacher(hooks);
    shell.pill(cfg.players.length + (cfg.players.length === 1 ? ' player' : ' players') + ' · ' + (cfg.seconds ? cfg.seconds + 's' : 'no timer'));
    session.start();      /* starts question 1 and its timer */
    renderQuestion();
  }

  function wireSession() {
    session.on('tick', function (left) {
      if (updateRing) updateRing(left, session.seconds);
      if (left <= 5 && left > 0) UI.sound.tick();
    });
    session.on('timeout', function () {
      if (finished || !session.current() || session._locked) return;
      session._locked = true;
      var rec = session.answer(-1);
      feedback(rec);
    });
  }

  function paintHud() {
    if (!session) return;
    document.querySelectorAll('#players .pcard').forEach(function (el, i) {
      var p = session.players[i];
      el.classList.toggle('on', i === session.turn && session.players.length > 1);
      el.querySelector('b').textContent = p.score;
    });
    var cur = session.player();
    document.getElementById('streak').textContent = cur.streak > 1 ? cur.streak + '\u00d7 streak' : '';
    document.getElementById('prProgress').textContent = Math.min(session.index + 1, session.items.length) + ' / ' + session.items.length + ' \u00b7 ' + revealed + '/24 tiles';
  }

  /* ---------------- question flow ---------------- */
  function renderQuestion() {
    var item = session.current();
    if (!item) return finish();
    session._locked = false;
    var turnNote = session.players.length > 1 ? '<p class="qnote" style="margin:0 0 10px;font-weight:900;color:var(--accent)">' + U.esc(session.player().name) + ' \u2014 your turn</p>' : '';
    var host = document.getElementById('qhost');
    host.innerHTML = turnNote + '<div id="qcard"></div>';
    qapi = UI.question(host.querySelector('#qcard'), item, {
      onPick: function (idx) {
        if (session._locked) return;
        session._locked = true;
        var rec = session.answer(idx);
        feedback(rec);
      }
    });
    paintHud();
  }

  function feedback(rec) {
    var item = rec.item;
    if (qapi) {
      qapi.lock();
      qapi.mark(rec.chosen, item.answerIndex);
      qapi.revealExplanation();
    }
    if (rec.correct) {
      UI.sound.correct();
      liftTiles(GAME.perCorrect);
      UI.toast('+' + rec.points + ' \u00b7 ' + GAME.perCorrect + ' tiles lifted', 'good');
    } else {
      UI.sound.wrong();
      liftTiles(1);
      UI.toast(rec.skipped ? 'Skipped' : 'Not quite \u2014 one tile lifted', 'bad');
    }
    paintHud();
    setTimeout(nextStep, rec.correct ? 1150 : 1900);
  }

  /* the picture sharpens as tiles come off, and is fully sharp at the end */
  function applyBlur() {
    var wrap = document.getElementById('revealWrap');
    if (!wrap) return;
    var f = Math.max(0, 1 - revealed / 24);
    wrap.style.setProperty('--rb', (4 * Math.pow(f, 1.6)).toFixed(1) + 'px');
    wrap.style.setProperty('--rs', (1 + 0.01 * f).toFixed(3));
  }

  function revealAll() {
    while (revealed < 24) {
      tileEls[revealOrder[revealed]].classList.add('off');
      revealed++;
    }
    var wrap = document.getElementById('revealWrap');
    if (wrap) wrap.classList.add('solved');
    paintHud();
  }

  function liftTiles(n) {
    for (var k = 0; k < n && revealed < 24; k++) {
      var idx = revealOrder[revealed];
      var el = tileEls[idx];
      el.classList.add(revealed % 3 === 0 ? 'flip' : 'off');
      revealed++;
    }
    if (revealed >= 6) {
      var gb = document.getElementById('guessBtn');
      if (gb && !guessUsed) gb.disabled = false;
    }
    if (revealed >= 24) document.getElementById('revealWrap').classList.add('solved');
    applyBlur();
    paintHud();
  }

  function nextStep() {
    if (finished) return;
    var item = session.next();
    if (!item) { revealAll(); setTimeout(finish, 2400); return; }
    renderQuestion();
  }

  /* ---------------- early guess ---------------- */
  function openGuess() {
    if (guessUsed || guessing) return;
    guessing = true;
    var labels = IMAGES.length
      ? IMAGES.map(function (e) { return { id: e.id, label: e.name }; })
      : Object.keys(window.DLG_SCENES.all).map(function (k) { return { id: k, label: window.DLG_SCENES.all[k].label }; });
    var seenLabels = {}, uniqLabels = [];
    labels.forEach(function (l) { if (!seenLabels[l.label]) { seenLabels[l.label] = 1; uniqLabels.push(l); } });
    var others = U.shuffle(uniqLabels.filter(function (l) { return l.label !== scene.label; })).slice(0, 3);
    var opts = U.shuffle(others.concat([{ id: scene.id, label: scene.label }]));
    var m = document.createElement('div');
    m.className = 'guess-modal open';
    m.innerHTML = '<div class="guess-card"><h3>What is behind the tiles?</h3>' +
      '<p>A correct guess is worth 200 points and reveals the whole picture. You get one try.</p>' +
      '<div class="guess-opts">' + opts.map(function (o) {
        return '<button type="button" data-g="' + U.esc(o.id) + '">' + U.esc(o.label) + '</button>';
      }).join('') + '</div></div>';
    document.body.appendChild(m);
    m.addEventListener('click', function (e) {
      if (e.target === m) { m.remove(); guessing = false; return; }
      var b = e.target.closest('[data-g]');
      if (!b) return;
      var picked = b.dataset.g;
      m.remove(); guessing = false; guessUsed = true;
      var gb = document.getElementById('guessBtn');
      if (gb) { gb.disabled = true; gb.textContent = 'Guess used'; }
      if (picked === scene.id || opts.filter(function(o){return o.id===picked;})[0] && opts.filter(function(o){return o.id===picked;})[0].label === scene.label) {
        session.award(200, 'picture guessed');
        while (revealed < 24) { tileEls[revealOrder[revealed]].classList.add('off'); revealed++; }
        document.getElementById('revealWrap').classList.add('solved');
        UI.sound.win(); UI.confetti(stage);
        UI.toast('Correct! +200 and the whole picture', 'good');
      } else {
        UI.sound.locked();
        UI.toast('Not that one. Keep answering.', 'bad');
      }
      paintHud();
    });
  }

  /* ---------------- speaking challenge + finish ---------------- */
  function finish() {
    if (finished) return;
    finished = true;
    revealAll();
    var _w = document.getElementById('revealWrap'); if (_w) { _w.style.removeProperty('--rb'); _w.style.removeProperty('--rs'); }
    if (updateRing) updateRing(0, 1);
    var sceneNow = scene;
    var m = document.createElement('div');
    m.className = 'guess-modal open';
    m.innerHTML = '<div class="speak-card">' +
      '<h3>Final speaking challenge</h3>' +
      '<p class="prompt">' + U.esc(sceneNow.speaking) + '</p>' +
      '<p class="speak-timer" id="speakTimer">1:00</p>' +
      '<div class="speak-actions">' +
        '<button type="button" class="good" data-a="100">Excellent +100</button>' +
        '<button type="button" class="gold" data-a="50">Good +50</button>' +
        '<button type="button" data-a="0">Skip challenge</button>' +
      '</div></div>';
    document.body.appendChild(m);
    var left = 60;
    var t = setInterval(function () {
      left--;
      var el = document.getElementById('speakTimer');
      if (el) el.textContent = U.fmtClock(Math.max(0, left));
      if (left <= 0) clearInterval(t);
    }, 1000);
    m.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a]');
      if (!b) return;
      clearInterval(t);
      var pts = +b.dataset.a;
      if (pts) { session.award(pts, 'speaking challenge'); UI.sound.correct(); }
      m.remove();
      showResults();
    });
  }

  function showResults() {
    var stats = session.stats();
    stage.innerHTML = '<div id="resHost"></div>';
    UI.results(document.getElementById('resHost'), stats, {
      gameName: 'Picture Reveal',
      onAgain: function () { startGame({ items: U.shuffle(session.items), config: cfg, poolSize: session.items.length }); },
      onSetup: showSetup
    });
  }

  /* ---------------- teacher hooks ---------------- */
  var hooks = {
    pause: function () { if (session) { session.pause(); UI.toast('Paused'); } },
    resume: function () { if (session) { session.resume(); UI.toast('Running'); } },
    skip: function () {
      if (!session || finished) return;
      session._locked = true;
      session.skip();
      if (qapi) { qapi.lock(); qapi.mark(-1, session.current().answerIndex); qapi.revealExplanation(); }
      paintHud();
      setTimeout(nextStep, 900);
    },
    showAnswer: function () { if (qapi) qapi.showAnswer(); },
    showExplanation: function () { if (qapi) qapi.revealExplanation(); },
    addSeconds: function (n) { if (session) session.addSeconds(n); },
    resetScores: function () {
      if (!session) return;
      session.resetScores(); paintHud();
      document.getElementById('players').innerHTML = session.players.map(function (p, i) {
        return '<span class="pcard" data-p="' + i + '">' + U.esc(p.name) + ' <b>0</b></span>';
      }).join('');
      UI.toast('Scores reset');
    },
    changeSelection: function (v) {
      if (!session || finished) return;
      var remaining = session.items.length - session.index - 1;
      var opts = v.indexOf('lv:') === 0
        ? { levels: v.slice(3) ? [v.slice(3)] : [], focus: 'all', topicId: 'all' }
        : { levels: cfg.levels, focus: 'grammar', topicId: v };
      var res = window.DLG.pool(opts);
      if (!res.items.length) { UI.toast('No questions in that selection', 'bad'); return; }
      var fresh = U.shuffle(res.items).slice(0, Math.max(remaining, 1));
      session.items = session.items.slice(0, session.index + 1).concat(fresh);
      UI.toast('Next ' + fresh.length + ' questions changed');
    },
    end: function () { if (session) { finished = true; showResults(); } },
    restart: showSetup
  };

  showSetup();
})();
