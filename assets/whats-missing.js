/* What's Missing? - game 05
   A sentence appears, then the words disappear. Hold it in your head and name
   what vanished, which word changed, or which word is wrong. */
(function () {
  'use strict';
  var U = window.DLG.util, UI = window.DLUI;
  var stage = document.getElementById('stage');
  var shell = UI.shell({ name: "What's Missing?", pill: 'Memory' });
  var CQ = window.DLCQ.create({
    key: 'dl.whatsMissing.custom.v1',
    hint: 'Type the whole sentence and put ____ where the word you want to hide should go. The correct answer is the word that disappears. Your sentences stay saved in this browser.'
  });
  var PP = window.DLPP.create({
    key: 'dl.whatsMissing.picture.v1',
    kicker: 'The picture',
    title: 'Choose the picture for this game',
    hint: 'Thirty ready photos. Pick one for this lesson and it sits behind the sentence in every round, or leave it on no photo and the game plays as it always does. Your own uploaded picture wins over the library.'
  });

  var SPEC = {
    name: "What's Missing?",
    tagline: 'A sentence appears for a few seconds, the words vanish, and you name what is missing or what changed. Memory plus grammar.',
    defaultCount: 10,
    defaultSeconds: 25
  };

  var ARTICLES = ['a', 'an', 'the'];
  var PREPS = ['in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'from', 'into', 'about', 'under', 'over', 'between', 'during', 'after', 'before', 'without', 'through'];
  var AUX = ['am', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'has', 'have', 'had', 'do', 'does', 'did', 'will', 'would', 'can', 'could', 'should', 'must', 'may', 'might', 'shall'];
  var CONJ = ['and', 'but', 'or', 'so', 'because', 'although', 'though', 'if', 'when', 'while', 'that', 'which', 'who', 'unless', 'since', 'until', 'whether'];
  var PRON = ['i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them', 'my', 'your', 'his', 'our', 'their', 'its', 'this', 'these', 'those'];

  var session = null, cfg = null, idx = 0, streak = 0, busy = false;
  var memoriseMs = 5000, activeRing = null, memBarTimer = null;

  function showSetup() {
    session = null;
    stage.innerHTML = '<div id="setupHost"></div>';
    UI.setup(document.getElementById('setupHost'), SPEC, function (res) { startGame(CQ.apply(res)); });
    CQ.panel(stage);
    PP.panel(stage);
  }

  function classify(word) {
    var w = word.toLowerCase().replace(/[^a-z']/g, '');
    if (ARTICLES.indexOf(w) >= 0) return 'article';
    if (PREPS.indexOf(w) >= 0) return 'preposition';
    if (AUX.indexOf(w) >= 0) return 'auxiliary';
    if (CONJ.indexOf(w) >= 0) return 'conjunction';
    if (PRON.indexOf(w) >= 0) return 'pronoun';
    if (/ed$|ing$|s$/.test(w)) return 'verb';
    return 'word';
  }
  function bankFor(kind) {
    if (kind === 'article') return ARTICLES;
    if (kind === 'preposition') return PREPS;
    if (kind === 'auxiliary') return AUX;
    if (kind === 'conjunction') return CONJ;
    if (kind === 'pronoun') return PRON;
    return [];
  }
  var LABEL = {
    article: 'Missing article', preposition: 'Missing preposition', auxiliary: 'Missing auxiliary',
    conjunction: 'Missing conjunction', pronoun: 'Missing pronoun', verb: 'Missing verb', word: 'Missing word'
  };

  function startGame(res) {
    cfg = res.config; idx = 0; streak = 0; busy = false;
    session = new window.DLG.Session({ items: res.items.slice(), players: cfg.players, mode: cfg.mode, seconds: cfg.seconds });
    UI.sound.set(cfg.sound !== false);
    memoriseMs = cfg.difficulty === 'hard' ? 2800 : cfg.difficulty === 'easy' ? 6500 : 4500;

    stage.innerHTML =
      '<div class="scene-backdrop">' + (window.DLG_STAGES ? window.DLG_STAGES.memory() : '') + '</div>' +
      '<div class="wm-wrap">' +
        '<div class="wm-hud">' +
          '<div class="wm-players" id="wmPlayers"></div>' +
          '<div class="wm-hud-r"><span class="wm-count" id="wmCount"></span><span class="timer-wrap" id="wmTimer"></span></div>' +
        '</div>' +
        '<div class="board" id="board"></div>' +
        '<div class="streakline" id="wmStreak"></div>' +
      '</div>';

    /* the teacher's picture, behind the sentence */
    var pic = PP.current(), boardEl = document.getElementById('board');
    if (pic && boardEl) {
      boardEl.classList.add('has-photo');
      boardEl.style.setProperty('--wm-photo', 'url("' + pic.src + '")');
    }

    session.on('tick', function (left) { if (activeRing) activeRing(left, session.seconds); });
    session.on('timeout', function () { if (session._timeoutHandler) session._timeoutHandler(); });
    paintPlayers();
    UI.teacher(hooks);
    shell.pill(cfg.players.length + (cfg.players.length === 1 ? ' player' : ' players') + ' \u00b7 ' + (cfg.seconds ? cfg.seconds + 's' : 'no timer'));
    setTimeout(nextRound, 200);
  }

  function paintPlayers() {
    if (!session) return;
    document.getElementById('wmPlayers').innerHTML = session.players.map(function (p, i) {
      return '<span class="wm-p' + (i === session.turn ? ' on' : '') + '">' + U.esc(p.name) + ' <b>' + p.score + '</b></span>';
    }).join('');
    document.getElementById('wmCount').textContent = Math.min(idx + 1, session.items.length) + ' / ' + session.items.length;
    document.getElementById('wmStreak').textContent = streak > 1 ? streak + ' in a row' : '';
  }

  /* ---------------- one round ---------------- */
  function nextRound() {
    if (idx >= session.items.length) return showResults();
    var item = session.items[idx];
    session.index = idx;
    session.turn = session.players.length > 1 ? idx % session.players.length : 0;
    paintPlayers();

    var sentence = item.sentence;
    if (!sentence) { idx++; return nextRound(); }
    var words = sentence.split(/\s+/);

    /* pick the challenge type for this round */
    var mode = item.custom ? ['missing', 'missing', 'changed'][idx % 3] : ['missing', 'missing', 'changed', 'fix'][idx % 4];
    if (mode === 'changed' && !changedSetup(item, words)) mode = 'missing';
    if (mode === 'fix' && !fixSetup(item, words)) mode = 'missing';

    if (mode === 'missing') return playMissing(item, words, sentence);
    if (mode === 'changed') return playChanged(item, words, sentence);
    return playFix(item, words, sentence);
  }

  /* build a "changed word" round: swap one word for a wrong variant from the item's own options */
  function changedSetup(item, words) {
    var singles = (item.options || []).filter(function (o) { return o && o.split(/\s+/).length === 1 && o !== item.answer; });
    if (!singles.length) return null;
    var swap = singles[0];
    var target = -1;
    words.forEach(function (w, i) {
      if (target < 0 && classify(w) === classify(swap) && w.toLowerCase() !== swap.toLowerCase()) target = i;
    });
    if (target < 0) target = words.length > 2 ? 1 : 0;
    return { swap: swap, target: target };
  }

  function fixSetup(item, words) {
    if (item.kind === 'error' && item.wrongWord) {
      var t = -1;
      words.forEach(function (w, i) { if (t < 0 && w.replace(/[^a-zA-Z']/g, '') === item.wrongWord) t = i; });
      if (t >= 0) return { target: t };
    }
    /* otherwise remove a word and ask which one should go back in */
    var pick = pickTarget(words);
    return pick ? { target: pick.index, kind: pick.kind } : null;
  }

  function pickTarget(words, prefer) {
    if (prefer) {
      var want = String(prefer).toLowerCase();
      for (var p = 0; p < words.length; p++) {
        if (words[p].replace(/[^a-zA-Z']/g, '').toLowerCase() === want) return { index: p, kind: classify(words[p]) };
      }
    }
    var best = null;
    words.forEach(function (w, i) {
      var k = classify(w);
      if (k === 'article' || k === 'preposition' || k === 'auxiliary' || k === 'conjunction') {
        if (!best) best = { index: i, kind: k };
      }
    });
    if (!best) {
      words.forEach(function (w, i) {
        if (!best && w.replace(/[^a-zA-Z']/g, '').length > 2) best = { index: i, kind: 'verb' };
      });
    }
    return best;
  }

  function distractors(answer, kind, words) {
    var bank = bankFor(kind).filter(function (x) { return x !== answer.toLowerCase(); });
    var picks = U.shuffle(bank).slice(0, 3);
    if (picks.length < 3) {
      U.shuffle(words).forEach(function (w) {
        var clean = w.replace(/[^a-zA-Z']/g, '');
        if (picks.length < 3 && clean && clean.toLowerCase() !== answer.toLowerCase() && picks.indexOf(clean) < 0) picks.push(clean);
      });
    }
    while (picks.length < 3) picks.push(['it', 'very', 'there'][picks.length] || 'it');
    return picks;
  }

  /* ---------- round type A: a word disappears ---------- */
  function playMissing(item, words, sentence) {
    var t = pickTarget(words, item.customTarget);
    var answer = words[t.index].replace(/[.,!?;:]$/, '');
    var clean = words[t.index];
    /* the teacher's own wrong options, when the hidden word is the one typed */
    var own = (item.custom && item.options || []).filter(function (o) {
      return o && o !== answer && o.toLowerCase() !== answer.toLowerCase();
    });
    var mine = item.custom && String(item.answer || '').toLowerCase() === answer.toLowerCase();
    var opts = mine && own.length
      ? U.shuffle([answer].concat(own.slice(0, 3)))
      : U.shuffle([answer].concat(distractors(answer, t.kind, words)));
    var clone = cloneItem(item, opts, opts.indexOf(answer), 'Missing word: ' + answer);

    showPhase('Memorise the sentence', sentence, words, null, function () {
      /* words leave one by one */
      var spans = document.querySelectorAll('.sentence .w');
      var order = U.shuffle([].slice.call(spans));
      order.forEach(function (sp, i) {
        setTimeout(function () { sp.classList.add('out'); }, i * 45);
      });
      setTimeout(function () {
        ask(clone, 'Which word is missing?', LABEL[t.kind] || LABEL.word, function (chosen, ok) {
          if (ok) { streak++; } else { streak = 0; }
          paintPlayers();
          return sentenceWithGap(words, t.index, answer);
        });
      }, order.length * 45 + 320);
    });
  }

  /* ---------- round type B: one word changed ---------- */
  function playChanged(item, words, sentence) {
    var setup = changedSetup(item, words);
    if (!setup) return playMissing(item, words, sentence);
    var original = words[setup.target].replace(/[.,!?;:]$/, '');
    var swapped = words.slice();
    swapped[setup.target] = setup.swap + (/[.,!?;:]$/.exec(words[setup.target]) ? /[.,!?;:]$/.exec(words[setup.target])[0] : '');
    var changedSentence = swapped.join(' ');
    var others = U.shuffle(words.filter(function (_, i) { return i !== setup.target; })
      .map(function (w) { return w.replace(/[.,!?;:]$/, ''); })
      .filter(function (w) { return w.length > 1; })).slice(0, 3);
    var opts = U.shuffle([setup.swap].concat(others));
    var clone = cloneItem(item, opts, opts.indexOf(setup.swap), 'Changed word: ' + setup.swap);

    showPhase('Memorise the sentence', sentence, words, null, function () {
      var spans = document.querySelectorAll('.sentence .w');
      var order = U.shuffle([].slice.call(spans));
      order.forEach(function (sp, i) { setTimeout(function () { sp.classList.add('out'); }, i * 40); });
      setTimeout(function () {
        ask(clone, 'Which word changed?', 'Spot the changed word', function (chosen, ok) {
          if (ok) { streak++; } else { streak = 0; }
          paintPlayers();
          return changedSentence;
        }, changedSentence, setup.target);
      }, order.length * 40 + 300);
    });
  }

  /* ---------- round type C: fix the mistake ---------- */
  function playFix(item, words, sentence) {
    var setup = fixSetup(item, words);
    if (!setup) return playMissing(item, words, sentence);
    var original = words[setup.target];
    var cleanOriginal = original.replace(/[^a-zA-Z']/g, '');
    var wrongWord = (item.kind === 'error' && item.wrongWord) ? item.wrongWord : null;
    var shown = words.slice();
    if (!wrongWord) {
      /* invent a plausible wrong form from the item's own option set when available */
      var alt = (item.options || []).filter(function (o) { return o !== item.answer && o.split(/\s+/).length === 1; })[0];
      wrongWord = alt || cleanOriginal;
      shown[setup.target] = wrongWord + original.replace(/[a-zA-Z']/g, '');
    }
    var shownSentence = shown.join(' ');
    var answer = cleanOriginal;
    var opts = U.shuffle([answer].concat(distractors(answer, classify(original), words)));
    var clone = cloneItem(item, opts, opts.indexOf(answer), 'Correct word: ' + answer);

    showPhase('Read it carefully', shownSentence, shown, 'mistake', function () {
      ask(clone, 'Which word should replace the underlined one?', 'Correct the mistake', function (chosen, ok) {
        if (ok) { streak++; } else { streak = 0; }
        paintPlayers();
        return sentence;
      });
    }, setup.target);
  }

  function cloneItem(item, options, answerIndex, tag) {
    var c = {};
    for (var k in item) c[k] = item[k];
    c.options = options;
    c.answerIndex = answerIndex;
    c.answer = options[answerIndex];
    c.lead = tag;
    return c;
  }

  /* ---------------- rendering ---------------- */
  function showPhase(label, sentence, words, mistakeClass, afterMemorise, mistakeIndex) {
    var board = document.getElementById('board');
    board.innerHTML = '<div class="phase">' +
      '<span class="phase-lbl">' + U.esc(label) + '</span>' +
      '<div class="sentence" id="sentence">' + words.map(function (w, i) {
        var cls = 'w' + (mistakeClass && i === mistakeIndex ? ' ' + mistakeClass : '');
        return '<span class="' + cls + '">' + U.esc(w) + '</span>';
      }).join(' ') + '</div>' +
      '<div class="mem-bar"><i id="memBar"></i></div></div>';

    var bar = document.getElementById('memBar');
    var started = Date.now();
    clearInterval(memBarTimer);
    memBarTimer = setInterval(function () {
      var left = Math.max(0, 1 - (Date.now() - started) / memoriseMs);
      if (bar) bar.style.width = (left * 100) + '%';
      if (left <= 0) clearInterval(memBarTimer);
    }, 60);
    setTimeout(function () { clearInterval(memBarTimer); afterMemorise(); }, memoriseMs);
  }

  function sentenceWithGap(words, target, answer) {
    return words.map(function (w, i) {
      return i === target ? '___' : w;
    }).join(' ');
  }

  function ask(item, prompt, typeLabel, onResolve, finalSentence, changedIndex) {
    var board = document.getElementById('board');
    if (session) session._activeItem = item;
    var sentenceHtml;
    if (item.options && finalSentence && changedIndex != null) {
      /* changed-word round: show the sentence with the swapped word highlighted */
      var w = finalSentence.split(/\s+/);
      sentenceHtml = w.map(function (x, i) {
        return i === changedIndex ? '<span class="w changed">' + U.esc(x) + '</span>' : '<span class="w">' + U.esc(x) + '</span>';
      }).join(' ');
    } else {
      sentenceHtml = U.esc(finalSentence || '').replace(/___/, '<span class="w gap">?</span>');
    }
    board.innerHTML = '<div class="phase">' +
      '<span class="phase-lbl warn">' + U.esc(prompt) + '</span>' +
      '<div class="sentence">' + sentenceHtml + '</div>' +
      '<div class="wm-type">' + U.esc(typeLabel) + '</div>' +
      '<div class="opts" id="wmOpts">' + item.options.map(function (o, i) {
        return '<button class="opt-w" data-o="' + i + '" type="button">' + U.esc(o) + '</button>';
      }).join('') + '</div>' +
      '<div id="wmFb"></div>' +
      '</div>';

    var tw = document.getElementById('wmTimer');
    activeRing = cfg.seconds > 0 ? UI.countdownRing(tw, cfg.seconds) : null;
    if (!activeRing) tw.innerHTML = '<span class="ring-txt" style="position:static">\u221E</span>';
    session.remaining = cfg.seconds;
    session.startTimer();

    var answered = false;
    function finish(chosen) {
      if (answered) return;
      answered = true;
      session.stopTimer();
      var rec = session.answerItem(item, chosen);
      var ok = chosen === item.answerIndex;
      document.querySelectorAll('.opt-w').forEach(function (b) {
        var i = +b.dataset.o;
        if (i === item.answerIndex) b.classList.add('right');
        else if (i === chosen) b.classList.add('bad');
        else b.classList.add('gone');
      });
      var fb = document.getElementById('wmFb');
      if (fb) {
        fb.innerHTML = '<div class="feedback"><b>' + (ok ? 'Correct.' : 'The answer was "' + U.esc(item.answer) + '".') + '</b> ' +
          U.esc(item.explanation || '') + '</div>';
      }
      /* put the answer back into the sentence */
      var sent = document.querySelector('.sentence');
      if (sent && finalSentence) {
        var shown = (finalSentence || '').split(/\s+/);
        sent.innerHTML = shown.map(function (w, i) {
          if (w === '___') return '<span class="w gap">' + U.esc(item.answer) + '</span>';
          if (changedIndex != null && i === changedIndex) return '<span class="w changed">' + U.esc(w) + '</span>';
          return '<span class="w">' + U.esc(w) + '</span>';
        }).join(' ');
      }
      if (ok) UI.sound.correct(); else UI.sound.wrong();
      paintPlayers();
      idx++;
      setTimeout(function () { nextRound(); }, ok ? 1900 : 2800);
    }

    board.querySelector('#wmOpts').addEventListener('click', function (e) {
      var b = e.target.closest('.opt-w');
      if (!b) return;
      finish(+b.dataset.o);
    });
    session._timeoutHandler = function () { if (!answered) finish(-1); };
  }

  function showResults() {
    var stats = session.stats();
    stage.innerHTML = '<div id="resHost"></div>';
    UI.results(document.getElementById('resHost'), stats, {
      gameName: "What's Missing?",
      onAgain: function () { startGame({ items: U.shuffle(session.items), config: cfg }); },
      onSetup: showSetup
    });
  }

  var hooks = {
    pause: function () { if (session) { session.pause(); UI.toast('Paused'); } },
    resume: function () { if (session) { session.resume(); UI.toast('Running'); } },
    skip: function () {
      if (!session) return;
      session.stopTimer();
      idx++;
      UI.toast('Skipped');
      nextRound();
    },
    showAnswer: function () {
      var item = session.items[idx];
      if (!item) return;
      var b = document.querySelector('.opt-w[data-o="' + item.answerIndex + '"]');
      if (b) b.classList.add('right');
    },
    showExplanation: function () {
      var item = session.items[idx];
      if (!item) return;
      var fb = document.getElementById('wmFb');
      if (fb && !fb.querySelector('.feedback')) {
        fb.innerHTML = '<div class="feedback"><b>Why:</b> ' + U.esc(item.explanation || '') + '</div>';
      }
    },
    addSeconds: function (n) { if (session) session.addSeconds(n); },
    resetScores: function () {
      if (!session) return;
      session.players.forEach(function (p) { p.score = 0; p.correct = 0; p.wrong = 0; });
      session.records = [];
      paintPlayers();
      UI.toast('Scores reset');
    },
    changeSelection: function (v) {
      if (!session) return;
      var opts = v.indexOf('lv:') === 0
        ? { levels: v.slice(3) ? [v.slice(3)] : [], focus: 'all', topicId: 'all' }
        : { levels: cfg.levels, focus: 'grammar', topicId: v };
      var res = window.DLG.pool(opts);
      if (!res.items.length) { UI.toast('No questions in that selection', 'bad'); return; }
      var left = Math.max(1, session.items.length - idx);
      var fresh = U.shuffle(res.items).slice(0, left);
      session.items = session.items.slice(0, idx).concat(fresh);
      UI.toast('Remaining sentences replaced');
    },
    end: function () { if (session) showResults(); },
    restart: showSetup
  };

  showSetup();
})();
