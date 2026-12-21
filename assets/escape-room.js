/* Escape the Grammar Room - game 02
   Five rooms, generated from the topics the teacher picked. Each room holds
   three puzzles and one hidden clue; solving the puzzles reveals the door code. */
(function () {
  'use strict';
  var U = window.DLG.util, UI = window.DLUI;
  var stage = document.getElementById('stage');
  var shell = UI.shell({ name: 'Escape the Grammar Room', pill: 'Escape' });
  var CQ = window.DLCQ.create({ key: 'dl.escapeRoom.custom.v1' });

  var SPEC = {
    name: 'Escape the Grammar Room',
    tagline: 'Five locked rooms, each built from the topics you choose. Solve three puzzles per room, collect the door code, and beat the final boss.',
    defaultCount: 10,
    defaultSeconds: 45
  };

  var ENVS = [
    { id: 'cellar', name: 'The Cellar' },
    { id: 'library', name: 'The Locked Library' },
    { id: 'lab', name: 'The Old Laboratory' },
    { id: 'attic', name: 'The Attic' },
    { id: 'vault', name: 'The Vault' }
  ];

  var session = null, cfg = null, rooms = [], roomIdx = 0, bossItems = [], bossDone = 0, bossRight = 0;
  var stageName = 'rooms', finished = false, activePuzzle = null, updateRing = null, qapi = null;

  function showSetup() {
    session = null; finished = false; rooms = []; roomIdx = 0;
    stage.innerHTML = '<div id="setupHost"></div>';
    UI.setup(document.getElementById('setupHost'), SPEC, function (res) { startGame(CQ.apply(res)); });
    CQ.panel(stage);
  }

  /* ---------------- build rooms from the selected pool ---------------- */
  function startGame(res) {
    cfg = res.config; finished = false; roomIdx = 0; bossDone = 0; bossRight = 0; stageName = 'rooms';
    var items = res.items.slice();
    var perRoom = Math.max(2, Math.min(4, Math.floor(items.length / 5) || 2));
    var puzzleCount = Math.min(items.length, perRoom * 5);

    /* top up from the same selection if the teacher picked a short round */
    if (!cfg.customOnly && puzzleCount + 3 > items.length) {
      var more = window.DLG.pool({ levels: cfg.levels, focus: cfg.focus, topicId: cfg.topicId, difficulty: cfg.difficulty }).items;
      var have = {};
      items.forEach(function (i) { have[i.id] = 1; });
      var extra = U.shuffle(more.filter(function (i) { return !have[i.id]; }));
      items = items.concat(extra.slice(0, (puzzleCount + 3) - items.length));
    }

    var roomItems = items.slice(0, puzzleCount);
    bossItems = items.slice(puzzleCount, puzzleCount + 3);
    if (bossItems.length < 3) bossItems = U.shuffle(bossItems.concat(U.shuffle(roomItems).slice(0, 3 - bossItems.length)));

    session = new window.DLG.Session({
      items: roomItems.concat(bossItems), players: cfg.players, mode: cfg.mode, seconds: cfg.seconds
    });
    UI.sound.set(cfg.sound !== false);

    /* group into rooms, keeping the topic of each group for the room name */
    rooms = [];
    for (var r = 0; r < 5; r++) {
      var slice = roomItems.slice(r * perRoom, (r + 1) * perRoom);
      if (!slice.length) break;
      var code = [];
      for (var d = 0; d < slice.length; d++) code.push(String(Math.floor(Math.random() * 9) + 1));
      rooms.push({
        env: ENVS[r],
        topic: slice[0].topicName || slice[0].ruleTitle || 'Mixed grammar',
        items: slice,
        solved: slice.map(function () { return false; }),
        digits: code,
        clueOpen: false,
        cleared: false
      });
    }

    shell.pill(rooms.length + ' rooms · ' + (cfg.seconds ? cfg.seconds + 's' : 'no timer'));
    UI.teacher(hooks);
    session.on('tick', function (left) { if (updateRing) updateRing(left, session.seconds); });
    session.on('timeout', function () {
      if (!qapi || session._locked) return;
      session._locked = true;
      var rec = session.answer(-1);
      var open = document.querySelector('.esc-modal.open');
      if (stageName === 'boss') {
        bossDone++;
        UI.sound.wrong();
        setTimeout(function () { if (open) open.remove(); askBoss(); }, 900);
      } else {
        finishAnswer(rec, 'timeout',
          activePuzzle ? activePuzzle.room : rooms[roomIdx],
          activePuzzle ? activePuzzle.pIdx : 0, open);
      }
    });
    renderRoom();
  }


  /* wall art per room, drawn so each room reads as a different place */
  var WALL = {
    cellar: '<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">' +
      '<g stroke="rgba(95,73,53,.12)" stroke-width="2" fill="none">' +
      '<path d="M0 60h800M0 120h800M0 180h800M0 240h800M0 300h800"/>' +
      '<path d="M80 60v60M240 60v60M400 60v60M560 60v60M720 60v60M160 120v60M320 120v60M480 120v60M640 120v60M80 180v60M240 180v60M400 180v60M560 180v60M720 180v60"/></g>' +
      '<rect x="300" y="40" width="200" height="140" rx="6" fill="#F7EFE3" stroke="rgba(95,73,53,.16)" stroke-width="3"/>' +
      '<g stroke="rgba(169,141,112,.35)" stroke-width="5"><path d="M330 40v140M400 40v140M470 40v140"/><path d="M300 90h200M300 140h200"/></g>' +
      '<path d="M0 200h120v22H0z" fill="rgba(169,141,112,.12)"/>' +
      '<circle cx="380" cy="110" r="58" fill="rgba(169,141,112,.10)"/></svg>',
    library: '<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">' +
      '<g fill="rgba(169,141,112,.10)"><rect x="40" y="30" width="240" height="300" rx="6"/><rect x="320" y="30" width="240" height="300" rx="6"/><rect x="600" y="30" width="170" height="300" rx="6"/></g>' +
      '<g fill="rgba(211,139,95,.35)">' +
      '<rect x="56" y="52" width="14" height="70"/><rect x="76" y="62" width="12" height="60"/><rect x="94" y="46" width="16" height="76"/><rect x="116" y="58" width="12" height="64"/>' +
      '<rect x="150" y="50" width="14" height="72"/><rect x="170" y="66" width="12" height="56"/><rect x="188" y="54" width="16" height="68"/>' +
      '<rect x="336" y="58" width="14" height="64"/><rect x="356" y="48" width="12" height="74"/><rect x="374" y="64" width="16" height="58"/>' +
      '<rect x="616" y="54" width="14" height="70"/><rect x="636" y="64" width="12" height="60"/><rect x="654" y="50" width="16" height="74"/></g>' +
      '<g fill="rgba(169,141,112,.22)">' +
      '<rect x="56" y="150" width="14" height="80"/><rect x="76" y="164" width="12" height="66"/><rect x="94" y="142" width="16" height="88"/><rect x="116" y="158" width="12" height="72"/>' +
      '<rect x="336" y="152" width="14" height="78"/><rect x="356" y="166" width="12" height="64"/><rect x="374" y="146" width="16" height="84"/>' +
      '<rect x="616" y="158" width="14" height="72"/><rect x="636" y="148" width="12" height="82"/></g>' +
      '<g fill="rgba(169,141,112,.2)"><rect x="56" y="250" width="14" height="60"/><rect x="76" y="262" width="12" height="48"/><rect x="94" y="244" width="16" height="66"/>' +
      '<rect x="336" y="252" width="14" height="58"/><rect x="356" y="244" width="12" height="66"/></g></svg>',
    lab: '<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">' +
      '<rect x="120" y="40" width="360" height="180" rx="8" fill="#F3F8F4" stroke="rgba(94,122,85,.3)" stroke-width="3"/>' +
      '<g stroke="rgba(94,122,85,.38)" stroke-width="2" fill="none"><path d="M150 80h300M150 120h240M150 160h280"/></g>' +
      '<g fill="rgba(169,141,112,.28)"><path d="M560 220V140h26v80z"/><rect x="548" y="150" width="50" height="14" rx="4"/></g>' +
      '<g fill="rgba(94,122,85,.24)"><path d="M620 220V150h22v70z"/><rect x="610" y="160" width="42" height="12" rx="4"/></g>' +
      '<rect x="0" y="250" width="800" height="18" rx="4" fill="rgba(169,141,112,.12)"/>' +
      '<g fill="rgba(169,141,112,.10)"><rect x="90" y="268" width="16" height="90"/><rect x="690" y="268" width="16" height="90"/></g></svg>',
    attic: '<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">' +
      '<path d="M0 0h800v40L0 150z" fill="rgba(169,141,112,.10)"/>' +
      '<g stroke="rgba(255,255,255,.1)" stroke-width="10" fill="none"><path d="M120 20v200M680 20v200M400 60v160"/><path d="M120 120h560"/></g>' +
      '<g fill="rgba(211,139,95,.24)"><rect x="180" y="220" width="110" height="90" rx="6"/><rect x="300" y="250" width="90" height="60" rx="6"/></g>' +
      '<g stroke="rgba(95,73,53,.18)" stroke-width="3" fill="none"><path d="M600 0v90"/><circle cx="600" cy="104" r="14" fill="rgba(211,139,95,.35)"/></g>' +
      '<circle cx="600" cy="104" r="46" fill="rgba(211,139,95,.12)"/></svg>',
    vault: '<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">' +
      '<g fill="none" stroke="rgba(95,73,53,.12)" stroke-width="3">' +
      '<rect x="40" y="30" width="330" height="220" rx="10"/><rect x="430" y="30" width="330" height="220" rx="10"/></g>' +
      '<g fill="rgba(211,139,95,.24)">' +
      '<circle cx="60" cy="50" r="5"/><circle cx="350" cy="50" r="5"/><circle cx="60" cy="230" r="5"/><circle cx="350" cy="230" r="5"/>' +
      '<circle cx="450" cy="50" r="5"/><circle cx="740" cy="50" r="5"/><circle cx="450" cy="230" r="5"/><circle cx="740" cy="230" r="5"/></g>' +
      '<circle cx="600" cy="140" r="70" fill="none" stroke="rgba(211,139,95,.45)" stroke-width="8"/>' +
      '<circle cx="600" cy="140" r="44" fill="none" stroke="rgba(211,139,95,.3)" stroke-width="6"/>' +
      '<path d="M600 96v44l30 18" stroke="rgba(211,139,95,.6)" stroke-width="6" fill="none"/></svg>'
  };

  /* ---------------- room rendering ---------------- */
  var OBJECTS = [
    { icon: 'painting', label: 'The painting' },
    { icon: 'desk', label: 'The desk' },
    { icon: 'safe', label: 'The strongbox' },
    { icon: 'clock', label: 'The old clock' }
  ];

  function icon(name) {
    var paths = {
      painting: '<rect x="6" y="8" width="52" height="40" rx="3" fill="none" stroke="currentColor" stroke-width="3"/><path d="M14 40l12-14 9 10 6-7 9 11" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="42" cy="20" r="4" fill="currentColor"/>',
      desk: '<path d="M8 30h48v10H8z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M14 40v14M50 40v14" stroke="currentColor" stroke-width="3"/><rect x="18" y="14" width="20" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="3"/>',
      safe: '<rect x="10" y="10" width="44" height="44" rx="5" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="32" cy="32" r="11" fill="none" stroke="currentColor" stroke-width="3"/><path d="M32 24v6l5 4" stroke="currentColor" stroke-width="3" fill="none"/>',
      clock: '<circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" stroke-width="3"/><path d="M32 32V18M32 32l11 7" stroke="currentColor" stroke-width="3" fill="none"/>',
      plant: '<path d="M24 52h16l-2-14H26z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M32 38V22M32 26c-8 0-12-6-12-10 6 0 12 4 12 10zM32 24c8 0 12-6 12-10-6 0-12 4-12 10z" fill="none" stroke="currentColor" stroke-width="3"/>'
    };
    return '<svg viewBox="0 0 64 64">' + (paths[name] || paths.safe) + '</svg>';
  }

  function renderRoom() {
    if (roomIdx >= rooms.length) return startBoss();
    var room = rooms[roomIdx];
    var SLOTS = [
      'left:5%;top:14%',
      'left:13%;bottom:14%',
      'left:33%;bottom:8%',
      'left:48%;top:12%',
      'left:63%;top:26%'
    ];
    var objs = room.items.map(function (it, i) {
      return '<button class="object' + (room.solved[i] ? ' solved' : '') + '" data-p="' + i + '" type="button" style="' + (SLOTS[i] || SLOTS[0]) + '">' +
        '<span class="ico">' + icon(OBJECTS[i % OBJECTS.length].icon) + '</span>' +
        '<span class="tag">' + (room.solved[i] ? 'Solved' : OBJECTS[i % OBJECTS.length].label) + '</span></button>';
    }).join('');
    var clue = '<button class="object clue' + (room.clueOpen ? ' solved' : '') + '" data-clue="1" type="button" style="' + (SLOTS[room.items.length] || SLOTS[3]) + '">' +
      '<span class="ico">' + icon('plant') + '</span><span class="tag">' + (room.clueOpen ? 'Clue read' : 'Something is hidden') + '</span></button>';
    var allSolved = room.solved.every(Boolean);

    var dust = '';
    for (var d = 0; d < 14; d++) {
      dust += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;bottom:' + (Math.random() * 60).toFixed(1) + '%;animation-delay:' + (Math.random() * 9).toFixed(1) + 's"></i>';
    }
    var slots = room.digits.map(function (d, i) {
      return '<span class="door-slot' + (room.solved[i] ? ' on' : '') + '">' + (room.solved[i] ? d : '') + '</span>';
    }).join('');
    var lock = '<span class="door-lock"><svg viewBox="0 0 24 24" width="12" height="12"><rect x="5" y="10" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2"/></svg></span>';

    stage.innerHTML =
      '<div class="esc-wrap">' +
        '<div class="room" data-env="' + room.env.id + '">' +
          '<div class="room-head">' +
            '<div class="room-title"><span class="room-num">Room ' + (roomIdx + 1) + ' of ' + rooms.length + '</span>' +
              '<span class="room-name">' + U.esc(room.env.name + ' \u00b7 ' + room.topic) + '</span></div>' +
            '<div class="keys">' + room.digits.map(function (d, i) {
              return '<span class="key' + (room.solved[i] ? ' got' : '') + '">' + (room.solved[i] ? d : '?') + '</span>';
            }).join('') + '</div>' +
          '</div>' +
          '<div class="room-stage">' +
            '<div class="scene-wrap">' + (window.DLG_STAGES ? window.DLG_STAGES.escape(room.env.id) : (WALL[room.env.id] || WALL.vault)) + '</div>' +
            '<div class="glow"></div><div class="dust">' + dust + '</div>' +
            objs + clue +
            '<button class="door ' + (allSolved ? 'ready' : '') + '" id="doorBtn" type="button">' +
              '<span class="door-frame"><span class="door-panel">' +
                '<span class="door-slots">' + slots + '</span>' +
                '<span class="door-handle"></span>' +
              '</span>' + (allSolved ? '' : lock) + '</span>' +
              '<span class="door-label">' + (allSolved ? 'Enter the code' : 'Door locked') + '</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<p class="room-foot">Solve the ' + room.items.length + ' puzzles to complete the door code \u00b7 one digit per puzzle</p>' +
        '<div class="room-map">' + rooms.map(function (r, i) {
          return '<span class="room-dot' + (i === roomIdx ? ' on' : (r.cleared ? ' done' : '')) + '"></span>';
        }).join('') + '</div>' +
      '</div>';

    stage.querySelectorAll('[data-p]').forEach(function (b) {
      b.addEventListener('click', function () {
        var i = +b.dataset.p;
        if (room.solved[i]) { UI.toast('That puzzle is already open'); return; }
        openPuzzle(room, i);
      });
    });
    stage.querySelector('[data-clue]').addEventListener('click', function () {
      if (room.clueOpen) { UI.toast('You already read the clue'); return; }
      room.clueOpen = true;
      var it = room.items[0];
      session.award(25, 'clue');
      UI.sound.reveal();
      var note = it.note || ('Topic: ' + (it.topicName || 'mixed grammar') + '. Read the sentence carefully before you answer.');
      modal('<div class="esc-card"><h3>Hidden clue</h3><p class="sub">+25 points</p>' +
        '<div class="explain" style="margin-top:0"><b>Rule:</b> ' + U.esc(note) + '</div>' +
        '<div class="esc-actions" style="margin-top:14px"><button class="primary" data-close="1" type="button">Back to the room</button></div></div>');
      renderRoom();
    });
    var door = stage.querySelector('#doorBtn');
    door.addEventListener('click', function () {
      if (!room.solved.every(Boolean)) { UI.sound.locked(); UI.toast('Three puzzles, three digits. Solve them all.'); return; }
      openKeypad(room);
    });
  }

  /* ---------------- modal helper ---------------- */
  function modal(inner, onClose) {
    var m = document.createElement('div');
    m.className = 'esc-modal open';
    m.innerHTML = inner;
    document.body.appendChild(m);
    function close() { m.remove(); if (onClose) onClose(); }
    m.addEventListener('click', function (e) {
      if (e.target === m || e.target.closest('[data-close]')) close();
    });
    m._close = close;
    return m;
  }

  /* ---------------- puzzles ---------------- */
  function openPuzzle(room, pIdx) {
    var item = room.items[pIdx];
    activePuzzle = { room: room, pIdx: pIdx };
    var globalIdx = rooms.slice(0, roomIdx).reduce(function (a, r) { return a + r.items.length; }, 0) + pIdx;
    session.index = globalIdx;
    session.turn = session.players.length > 1 ? globalIdx % session.players.length : 0;
    session.remaining = session.seconds;
    session._locked = false;

    var mode = pIdx === 1 ? 'build' : 'quiz';
    if (mode === 'build' && !(item.sentence && item.sentence.split(/\s+/).length >= 3)) mode = 'quiz';

    var turnLine = session.players.length > 1
      ? '<p class="sub" style="color:var(--accent);font-weight:900">' + U.esc(session.player().name) + ' \u2014 your turn</p>' : '';

    if (mode === 'quiz') {
      var m = modal('<div class="esc-card">' +
        '<h3>Puzzle ' + (pIdx + 1) + ' \u00b7 ' + U.esc(OBJECTS[pIdx % OBJECTS.length].label) + '</h3>' +
        turnLine +
        '<div class="timer-wrap" id="pzTimer" style="position:absolute;right:14px;top:12px"></div>' +
        '<div id="pzQ"></div></div>');
      var tw = m.querySelector('#pzTimer');
      updateRing = cfg.seconds > 0 ? UI.countdownRing(tw, cfg.seconds) : null;
      if (!updateRing) tw.style.display = 'none';
      qapi = UI.question(m.querySelector('#pzQ'), item, {
        onPick: function (idx) {
          if (session._locked) return;
          session._locked = true;
          var rec = session.answer(idx);
          finishAnswer(rec, 'quiz', room, pIdx, m);
        }
      });
      if (cfg.seconds > 0) session.startTimer();
    } else {
      openBuild(item, room, pIdx, turnLine);
    }
  }

  function openBuild(item, room, pIdx, turnLine) {
    var words = item.sentence.split(/\s+/);
    var shuffled = U.shuffle(words.map(function (w, i) { return { w: w, i: i }; }));
    var m = modal('<div class="esc-card">' +
      '<h3>Puzzle ' + (pIdx + 1) + ' \u00b7 rebuild the sentence</h3>' +
      turnLine +
      '<p class="sub">Drag the words into the right order, or tap them one by one.</p>' +
      '<p class="build-lbl">Your sentence</p><div class="build-line" id="line"></div>' +
      '<p class="build-lbl">Words</p>' +
      '<div class="word-pool" id="pool">' + shuffled.map(function (o, k) {
        return '<span class="word" draggable="true" data-k="' + k + '" data-w="' + U.esc(o.w) + '">' + U.esc(o.w) + '</span>';
      }).join('') + '</div>' +
      '<div class="esc-msg" id="msg"></div>' +
      '<div class="esc-actions" style="margin-top:12px"><button class="primary" id="checkBtn" type="button">Check</button></div>' +
      '</div>');

    var line = m.querySelector('#line'), pool = m.querySelector('#pool'), msg = m.querySelector('#msg');
    var placed = [];
    function paint() {
      line.innerHTML = placed.map(function (p, i) {
        return '<span class="word placed" data-pos="' + i + '">' + U.esc(p.w) + '</span>';
      }).join('');
    }
    function place(el) {
      var k = el.dataset.k;
      if (el.classList.contains('placed')) return;
      placed.push({ w: el.dataset.w, k: k });
      el.classList.add('placed');
      el.style.display = 'none';
      UI.sound.tap();
      paint();
    }
    pool.addEventListener('click', function (e) {
      var el = e.target.closest('.word');
      if (el) place(el);
    });
    line.addEventListener('click', function (e) {
      var el = e.target.closest('[data-pos]');
      if (!el) return;
      var pos = +el.dataset.pos;
      var removed = placed.splice(pos, 1)[0];
      var back = pool.querySelector('[data-k="' + removed.k + '"]');
      if (back) { back.classList.remove('placed'); back.style.display = ''; }
      paint();
    });
    pool.addEventListener('dragstart', function (e) {
      var el = e.target.closest('.word');
      if (el) { e.dataTransfer.setData('text/plain', el.dataset.k); el.classList.add('dragging'); }
    });
    pool.addEventListener('dragend', function (e) {
      var el = e.target.closest('.word');
      if (el) el.classList.remove('dragging');
    });
    line.addEventListener('dragover', function (e) { e.preventDefault(); });
    line.addEventListener('drop', function (e) {
      e.preventDefault();
      var k = e.dataTransfer.getData('text/plain');
      var el = pool.querySelector('[data-k="' + k + '"]');
      if (el) place(el);
    });

    m.querySelector('#checkBtn').addEventListener('click', function () {
      var answer = placed.map(function (p) { return p.w; }).join(' ');
      var correct = answer === words.join(' ');
      if (correct) {
        line.classList.add('ok');
        msg.className = 'esc-msg good';
        msg.textContent = 'Unlocked: ' + item.sentence;
        session.index = rooms.slice(0, roomIdx).reduce(function (a, r) { return a + r.items.length; }, 0) + pIdx;
        session.turn = session.players.length > 1 ? session.index % session.players.length : 0;
        session.remaining = Math.max(1, session.remaining);
        var rec = session.answer(item.answerIndex);
        rec.bonus = 50;
        session.award(50, 'sentence rebuilt');
        UI.sound.correct();
        setTimeout(function () { m._close(); solvePuzzle(room, pIdx); }, 900);
      } else {
        line.classList.add('bad');
        msg.className = 'esc-msg bad';
        msg.textContent = 'Not the right order yet. Tap a word above to send it back.';
        UI.sound.wrong();
      }
    });
  }

  function finishAnswer(rec, how, room, pIdx, m) {
    if (!rec) return;
    if (qapi) { qapi.lock(); qapi.mark(rec.chosen, rec.item.answerIndex); qapi.revealExplanation(); }
    if (rec.correct) { UI.sound.correct(); }
    else { UI.sound.wrong(); }
    var targetRoom = room || rooms[roomIdx];
    var targetIdx = pIdx;
    setTimeout(function () {
      if (m) m._close();
      if (rec.correct) solvePuzzle(targetRoom, targetIdx);
      else UI.toast('Wrong answer \u2014 try another object in the room', 'bad');
    }, rec.correct ? 1200 : 2100);
  }

  function solvePuzzle(room, pIdx) {
    room.solved[pIdx] = true;
    var allSolved = room.solved.every(Boolean);
    UI.toast(allSolved ? 'All puzzles solved \u2014 the door code is complete' : 'Key fragment ' + (pIdx + 1) + ' found');
    renderRoom();
  }

  /* ---------------- keypad ---------------- */
  function openKeypad(room) {
    var entered = '';
    var m = modal('<div class="esc-card"><h3>The door needs ' + room.digits.length + ' digits</h3>' +
      '<p class="sub">Each solved puzzle gave you one digit. Enter them in order.</p>' +
      '<div class="code-display" id="code"></div>' +
      '<div class="keypad" id="pad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(function (n) {
        return '<button type="button" data-n="' + n + '">' + n + '</button>';
      }).join('') + '<button type="button" data-n="del">\u232b</button></div>' +
      '<div class="esc-msg" id="kmsg"></div>' +
      '<div class="esc-actions"><button data-close="1" type="button">Close</button></div></div>');

    function paint() {
      var html = '';
      for (var i = 0; i < room.digits.length; i++) {
        html += '<span class="code-slot' + (entered[i] ? ' filled' : '') + '">' + (entered[i] || '') + '</span>';
      }
      m.querySelector('#code').innerHTML = html;
    }
    paint();
    m.querySelector('#pad').addEventListener('click', function (e) {
      var b = e.target.closest('[data-n]');
      if (!b) return;
      UI.sound.tap();
      var n = b.dataset.n;
      if (n === 'del') entered = entered.slice(0, -1);
      else if (entered.length < room.digits.length) entered += n;
      paint();
      if (entered.length === room.digits.length) {
        if (entered === room.digits.join('')) {
          UI.sound.win();
          room.cleared = true;
          session.award(200, 'room cleared');
          m._close();
          roomCleared(room);
        } else {
          UI.sound.locked();
          m.querySelector('#kmsg').className = 'esc-msg bad';
          m.querySelector('#kmsg').textContent = 'That code does not turn the lock.';
          entered = '';
          setTimeout(paint, 400);
        }
      }
    });
  }

  function roomCleared(room) {
    var m = modal('<div class="esc-card"><h3>Room cleared \u00b7 +200</h3>' +
      '<p class="sub">The door swings open. ' + (roomIdx + 1 < rooms.length ? 'The next room is darker than this one.' : 'One last door stands between you and the street.') + '</p>' +
      '<div class="esc-actions"><button class="primary" id="goOn" type="button">' + (roomIdx + 1 < rooms.length ? 'Enter the next room' : 'Face the final door') + '</button></div></div>');
    m.querySelector('#goOn').addEventListener('click', function () {
      m._close();
      roomIdx++;
      if (roomIdx >= rooms.length) startBoss();
      else renderRoom();
    });
  }

  /* ---------------- boss ---------------- */
  function startBoss() {
    stageName = 'boss';
    bossDone = 0; bossRight = 0;
    renderBossIntro();
  }

  function renderBossIntro() {
    stage.innerHTML = '<div class="esc-wrap"><div class="room" data-env="vault"><div class="boss-screen">' +
      '<span class="kicker">Final door</span>' +
      '<h2>Three questions. Two right answers.</h2>' +
      '<p class="lead" style="margin:0 auto 18px">Everything you practised in the five rooms, one last time. Answer two of the three and the door opens.</p>' +
      '<button class="primary-btn" id="bossStart" type="button">Begin the final challenge</button>' +
      '</div></div></div>';
    document.getElementById('bossStart').addEventListener('click', function () { askBoss(); });
  }

  function askBoss() {
    if (bossDone >= bossItems.length) return bossResult();
    var item = bossItems[bossDone];
    var gIdx = rooms.reduce(function (a, r) { return a + r.items.length; }, 0) + bossDone;
    session.index = gIdx;
    session.turn = session.players.length > 1 ? gIdx % session.players.length : 0;
    session.remaining = cfg.seconds ? Math.max(20, cfg.seconds) : 30;
    session._locked = false;

    var m = modal('<div class="esc-card">' +
      '<h3>Final question ' + (bossDone + 1) + ' of ' + bossItems.length + '</h3>' +
      '<div class="timer-wrap" id="pzTimer" style="position:absolute;right:14px;top:12px"></div>' +
      '<div id="pzQ"></div></div>');
    updateRing = UI.countdownRing(m.querySelector('#pzTimer'), session.seconds);
    qapi = UI.question(m.querySelector('#pzQ'), item, {
      onPick: function (idx) {
        if (session._locked) return;
        session._locked = true;
        var rec = session.answer(idx);
        if (rec.correct) { bossRight++; session.award(300, 'boss'); UI.sound.correct(); }
        else UI.sound.wrong();
        qapi.mark(rec.chosen, item.answerIndex);
        qapi.revealExplanation();
        bossDone++;
        setTimeout(function () { m._close(); askBoss(); }, rec.correct ? 1200 : 2100);
      }
    });
    session.startTimer();
  }

  function bossResult() {
    var need = Math.min(2, bossItems.length);
    if (bossRight >= need) {
      var anim = document.createElement('div');
      anim.className = 'escape-anim';
      anim.innerHTML = '<div class="txt">You are out.</div>';
      document.body.appendChild(anim);
      UI.sound.win();
      setTimeout(function () { anim.remove(); showResults(); }, 2300);
    } else {
      var m = modal('<div class="esc-card"><h3>The door holds</h3>' +
        '<p class="sub">' + bossRight + ' of ' + need + ' needed. The lock resets \u2014 one more try.</p>' +
        '<div class="esc-actions"><button class="primary" id="retry" type="button">Try the final door again</button>' +
        '<button data-close="1" type="button">See results</button></div></div>', showResults);
      m.querySelector('#retry').addEventListener('click', function () {
        m._close();
        bossDone = 0; bossRight = 0;
        renderBossIntro();
      });
    }
  }

  function showResults() {
    if (finished) return;
    finished = true;
    var stats = session.stats();
    stage.innerHTML = '<div id="resHost"></div>';
    UI.results(document.getElementById('resHost'), stats, {
      gameName: 'Escape the Grammar Room',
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
      session.skip();
      UI.toast('Question skipped');
      var m = document.querySelector('.esc-modal.open');
      if (m) m.remove();
      if (stageName === 'boss') { bossDone++; setTimeout(askBoss, 200); }
      else renderRoom();
    },
    showAnswer: function () { if (qapi) qapi.showAnswer(); },
    showExplanation: function () { if (qapi) qapi.revealExplanation(); },
    addSeconds: function (n) { if (session) session.addSeconds(n); },
    resetScores: function () { if (session) { session.resetScores(); UI.toast('Scores reset'); } },
    changeSelection: function (v) {
      if (!session) return;
      var opts = v.indexOf('lv:') === 0
        ? { levels: v.slice(3) ? [v.slice(3)] : [], focus: 'all', topicId: 'all' }
        : { levels: cfg.levels, focus: 'grammar', topicId: v };
      var res = window.DLG.pool(opts);
      if (!res.items.length) { UI.toast('No questions in that selection', 'bad'); return; }
      var fresh = U.shuffle(res.items);
      /* rebuild the rooms that have not been opened yet */
      var ptr = 0;
      rooms.forEach(function (room, ri) {
        if (ri <= roomIdx) return;
        room.items = room.items.map(function () { return fresh[ptr++ % fresh.length]; });
        room.topic = room.items[0].topicName || room.items[0].ruleTitle || 'Mixed grammar';
        room.solved = room.items.map(function () { return false; });
        room.clueOpen = false;
      });
      session.items = rooms.reduce(function (a, r) { return a.concat(r.items); }, []).concat(bossItems);
      UI.toast('Upcoming rooms rebuilt from the new selection');
      renderRoom();
    },
    end: function () { if (session) showResults(); },
    restart: showSetup
  };

  showSetup();
})();
