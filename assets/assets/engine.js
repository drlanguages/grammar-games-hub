/* DR. LANGUAGES - Grammar Games Hub
   Shared grammar engine. One question model, one session model, five games.
   Sources:
     window.DLG_BANK  - the original 470-question bank (unmodified)
     window.DL_DATA   - grammar curriculum A1-B2 (41 rules, curated items)
     window.DL_SPECS + window.DL_GEN - the curriculum's own item generator
*/
(function () {
  'use strict';

  var BANK = window.DLG_BANK || [];
  var DATA = window.DL_DATA || { levels: [] };
  var GEN = window.DL_GEN || null;

  var LEVEL_NAMES = { A1: 'Beginner', A2: 'Elementary', B1: 'Intermediate', B2: 'Upper intermediate', C1: 'Advanced' };
  var LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1'];
  var DIFF_OF_LEVEL = { A1: 'easy', A2: 'easy', B1: 'medium', B2: 'hard', C1: 'hard' };

  /* ---------------- small helpers ---------------- */
  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function hash(str) {
    var h = 5381;
    for (var i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36);
  }
  function slug(s) {
    return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  }
  function uniq(list) {
    var seen = {}, out = [];
    list.forEach(function (x) { if (!seen[x]) { seen[x] = 1; out.push(x); } });
    return out;
  }
  function fillGap(sentence, word) {
    if (!sentence) return '';
    if (sentence.indexOf('______') >= 0) return sentence.replace(/_{3,}/g, word);
    if (sentence.indexOf('____') >= 0) return sentence.replace(/_{2,}/g, word);
    return sentence;
  }
  function hasGap(s) { return /_{2,}/.test(s || ''); }

  /* ---------------- curriculum items ---------------- */
  var ruleCache = {};   // ruleId|difficulty -> items
  var ruleMeta = {};    // ruleId -> rule object

  function rulePool(rule, difficulty) {
    var key = rule.id + '|' + (difficulty || 'all');
    if (ruleCache[key]) return ruleCache[key];
    var out = [];
    var level = rule.level || (rule.id.split('-')[0] || '').toUpperCase();

    /* 1. the curriculum's own generator (his specs + gen.js) */
    if (GEN && GEN.pool) {
      try {
        var gen = GEN.pool(rule, difficulty === 'all' ? 'mixed' : difficulty);
        gen.forEach(function (g) {
          if (!g || !g.sentence || !g.options || !g.answer) return;
          out.push({
            id: 'r:' + rule.id + ':' + hash(g.sentence + '|' + g.answer),
            source: 'grammar',
            origin: 'generated',
            level: level,
            topicId: 'r:' + rule.id,
            topicName: rule.title,
            ruleId: rule.id,
            ruleTitle: rule.title,
            note: rule.note,
            kind: 'mcq',
            lead: 'Choose the correct form',
            stem: g.sentence,
            sentence: fillGap(g.sentence, g.answer),
            options: g.options.slice(),
            answerIndex: g.options.indexOf(g.answer),
            answer: g.answer,
            explanation: rule.note + '  \u2192  ' + fillGap(g.sentence, g.answer),
            difficulty: g.level || 'medium',
            type: 'grammar'
          });
        });
      } catch (e) { /* generator has no spec for this rule; curated items still work */ }
    }

    /* 2. curated items written in the curriculum */
    function pushCurated(obj) {
      out.push(obj);
    }
    (rule.quiz || []).forEach(function (q) {
      if (!q.sentence || !q.options || !q.answer) return;
      pushCurated({
        id: 'r:' + rule.id + ':q:' + hash(q.sentence),
        source: 'grammar', origin: 'curated', level: level,
        topicId: 'r:' + rule.id, topicName: rule.title, ruleId: rule.id, ruleTitle: rule.title, note: rule.note,
        kind: 'mcq', lead: 'Complete the sentence',
        stem: q.sentence, sentence: fillGap(q.sentence, q.answer),
        options: q.options.slice(), answerIndex: q.options.indexOf(q.answer), answer: q.answer,
        explanation: rule.note + '  \u2192  ' + fillGap(q.sentence, q.answer),
        difficulty: 'medium', type: 'grammar'
      });
    });
    (rule.lines || []).forEach(function (l) {
      if (!l.options || !l.answer) return;
      var stem = (l.before || '') + ' ______ ' + (l.after || '');
      pushCurated({
        id: 'r:' + rule.id + ':l:' + hash(stem),
        source: 'grammar', origin: 'curated', level: level,
        topicId: 'r:' + rule.id, topicName: rule.title, ruleId: rule.id, ruleTitle: rule.title, note: rule.note,
        kind: 'mcq', lead: 'Finish the line',
        stem: stem, sentence: (l.before || '') + ' ' + l.answer + ' ' + (l.after || ''),
        options: l.options.slice(), answerIndex: l.options.indexOf(l.answer), answer: l.answer,
        explanation: rule.note + '  \u2192  ' + ((l.before || '') + ' ' + l.answer + ' ' + (l.after || '')),
        difficulty: 'medium', type: 'grammar'
      });
    });
    (rule.errors || []).forEach(function (e) {
      if (!e.text || !e.correct) return;
      var opts = (e.options || [e.correct, e.wrong]).slice();
      if (opts.indexOf(e.correct) < 0) opts.push(e.correct);
      pushCurated({
        id: 'r:' + rule.id + ':e:' + hash(e.text),
        source: 'grammar', origin: 'curated', level: level,
        topicId: 'r:' + rule.id, topicName: rule.title, ruleId: rule.id, ruleTitle: rule.title, note: rule.note,
        kind: 'error', lead: 'Correct the mistake',
        stem: e.text, sentence: e.text.replace(e.wrong, e.correct),
        wrongWord: e.wrong,
        options: opts, answerIndex: opts.indexOf(e.correct), answer: e.correct,
        explanation: rule.note + '  \u2192  ' + e.text.replace(e.wrong, e.correct),
        difficulty: 'medium', type: 'grammar'
      });
    });
    (rule.pairs || []).forEach(function (p) {
      if (!p.sentence || !p.answer) return;
      var pool = uniq((rule.quiz || []).map(function (q) { return q.answer; })
        .concat((rule.pairs || []).map(function (x) { return x.answer; }))
        .concat((rule.errors || []).map(function (x) { return x.correct; }))
        .concat((rule.lines || []).map(function (x) { return x.answer; })));
      var distract = shuffle(pool.filter(function (x) { return x !== p.answer; })).slice(0, 2);
      var opts = shuffle([p.answer].concat(distract));
      if (opts.length < 2) return;
      pushCurated({
        id: 'r:' + rule.id + ':p:' + hash(p.sentence),
        source: 'grammar', origin: 'curated', level: level,
        topicId: 'r:' + rule.id, topicName: rule.title, ruleId: rule.id, ruleTitle: rule.title, note: rule.note,
        kind: 'mcq', lead: 'Complete the sentence',
        stem: p.sentence, sentence: fillGap(p.sentence, p.answer),
        options: opts, answerIndex: opts.indexOf(p.answer), answer: p.answer,
        explanation: rule.note + '  \u2192  ' + fillGap(p.sentence, p.answer),
        difficulty: 'medium', type: 'grammar'
      });
    });

    /* de-duplicate by completed sentence + answer */
    var seen = {}, final = [];
    out.forEach(function (it) {
      var k = it.kind + '|' + (it.sentence || it.stem) + '|' + it.answer;
      if (seen[k]) return;
      seen[k] = 1;
      if (difficulty && difficulty !== 'all' && it.difficulty !== difficulty && it.origin === 'generated') return;
      final.push(it);
    });
    ruleCache[key] = final;
    return final;
  }

  /* ---------------- bank items ---------------- */
  var bankItems = null;
  function bankPool() {
    if (bankItems) return bankItems;
    bankItems = BANK.map(function (q) {
      var answer = q.options[q.correctIndex];
      var def = q.definition || '';
      var stem = def ? '\u201c' + def + '\u201d' : q.question;
      var lead = def ? 'Which expression means this?' : (hasGap(q.question) ? 'Complete the sentence' : q.question);
      var explanation;
      if (def) {
        explanation = '\u201c' + def + '\u201d = ' + answer + '.';
      } else if (hasGap(q.question)) {
        explanation = 'Correct sentence: ' + fillGap(q.question, answer);
      } else {
        explanation = 'Correct answer: ' + answer + '.';
      }
      if (q.type === 'grammar' && !def) {
        explanation = (hasGap(q.question) ? 'Correct sentence: ' + fillGap(q.question, answer) : 'Correct answer: ' + answer + '.');
      }
      return {
        id: 'b:' + q.id,
        source: 'bank', origin: 'bank',
        level: q.level,
        topicId: 't:' + q.topic,
        topicName: q.topic,
        ruleId: null, ruleTitle: null, note: '',
        kind: 'mcq',
        type: q.type,
        lead: lead,
        stem: stem,
        definition: def,
        sentence: def ? null : (hasGap(q.question) ? fillGap(q.question, answer) : q.question),
        options: q.options.slice(),
        answerIndex: q.correctIndex,
        answer: answer,
        explanation: explanation,
        difficulty: DIFF_OF_LEVEL[q.level] || 'medium'
      };
    }).filter(function (it) { return it.options.length >= 2 && it.answerIndex >= 0; });
    return bankItems;
  }

  /* ---------------- catalog ---------------- */
  var catalogCache = null;
  function catalog() {
    if (catalogCache) return catalogCache;
    var rules = [], levels = [];
    (DATA.levels || []).forEach(function (lv) {
      var lvRules = (lv.rules || []).map(function (r) {
        var meta = { id: r.id, title: r.title, note: r.note || '', level: lv.id, levelName: lv.name, count: 0 };
        ruleMeta[r.id] = meta;
        rules.push(meta);
        return meta;
      });
      levels.push({ id: lv.id, name: lv.name, blurb: lv.blurb || LEVEL_NAMES[lv.id] || '', rules: lvRules, count: 0 });
    });
    var topics = [];
    var tmap = {};
    bankPool().forEach(function (it) {
      var t = tmap[it.topicId];
      if (!t) {
        t = tmap[it.topicId] = { id: it.topicId, name: it.topicName, family: 'conversation', levels: [], count: 0, types: {} };
        topics.push(t);
      }
      t.count++;
      t.types[it.type] = (t.types[it.type] || 0) + 1;
      if (t.levels.indexOf(it.level) < 0) t.levels.push(it.level);
    });
    topics.forEach(function (t) { t.levels.sort(function (a, b) { return LEVEL_ORDER.indexOf(a) - LEVEL_ORDER.indexOf(b); }); });
    topics.sort(function (a, b) { return a.name.localeCompare(b.name); });
    catalogCache = {
      levels: levels, rules: rules, topics: topics,
      bankCount: bankPool().length,
      ruleCount: rules.length,
      levelOrder: LEVEL_ORDER,
      levelNames: LEVEL_NAMES
    };
    return catalogCache;
  }

  /* count items a selection would produce (cheap, cached per rule) */
  function countFor(opts) {
    return pool(opts).items.length;
  }

  /* ---------------- pool builder ----------------
     opts = {
       levels: ['A2','B1'] | [] (all),
       focus: 'all' | 'grammar' | 'vocab',
       topicId: 'all' | 't:<topic>' | 'r:<rule>',
       difficulty: 'all' | 'easy' | 'medium' | 'hard'
     }
  */
  function pool(opts) {
    opts = opts || {};
    var levels = opts.levels && opts.levels.length ? opts.levels : null;
    var focus = opts.focus || 'all';
    var topicId = opts.topicId || 'all';
    var diff = opts.difficulty || 'all';
    var items = [];
    var warnings = [];

    var wantBank = focus === 'all' || focus === 'vocab';
    var wantGrammar = focus === 'all' || focus === 'grammar';

    if (wantBank) {
      bankPool().forEach(function (it) {
        if (levels && levels.indexOf(it.level) < 0) return;
        if (topicId !== 'all' && it.topicId !== topicId) return;
        if (topicId === 'all' && focus === 'vocab' && it.type === 'grammar') { /* keep: it is still bank content */ }
        if (diff !== 'all' && it.difficulty !== diff) return;
        items.push(it);
      });
    }

    if (wantGrammar) {
      var chosen = [];
      if (topicId.indexOf('r:') === 0) {
        var rid = topicId.slice(2);
        var rm = ruleMeta[rid];
        if (rm) chosen.push(rm);
      } else if (topicId === 'all') {
        catalog().rules.forEach(function (r) {
          if (levels && levels.indexOf(r.level) < 0) return;
          chosen.push(r);
        });
      }
      chosen.forEach(function (r) {
        rulePool(r, diff).forEach(function (it) { items.push(it); });
      });
    }

    if (topicId.indexOf('r:') === 0 && !items.length) {
      warnings.push({ level: 'warn', text: 'That grammar rule has no questions at this difficulty. Try "Any difficulty".' });
    }
    return { items: items, warnings: warnings };
  }

  /* ---------------- session ---------------- */
  function Session(cfg) {
    cfg = cfg || {};
    this.items = (cfg.items || []).slice();
    this.players = (cfg.players && cfg.players.length ? cfg.players : [{ name: 'Player 1' }]).map(function (p, i) {
      return { name: p.name || ('Player ' + (i + 1)), score: 0, correct: 0, wrong: 0, streak: 0, best: 0 };
    });
    this.mode = cfg.mode || (this.players.length > 1 ? 'competitive' : 'private');
    this.seconds = cfg.seconds == null ? 30 : cfg.seconds;   // 0 = no timer
    this.turn = 0;
    this.index = -1;
    this.records = [];
    this.startedAt = Date.now();
    this.endedAt = null;
    this.paused = false;
    this.remaining = this.seconds;
    this._listeners = {};
    this._timer = null;
    window.__dlgSession = this;
  }
  Session.prototype.on = function (evt, fn) {
    (this._listeners[evt] = this._listeners[evt] || []).push(fn);
    return this;
  };
  Session.prototype.emit = function (evt, data) {
    (this._listeners[evt] || []).forEach(function (fn) { try { fn(data); } catch (e) { console.error(e); } });
  };
  Session.prototype.player = function () { return this.players[this.turn]; };
  Session.prototype._expose = function () { window.__dlgSession = this; };
  Session.prototype.current = function () { return this.items[this.index] || null; };
  Session.prototype.done = function () { return this.index >= this.items.length - 1; };
  Session.prototype.progress = function () { return { index: Math.max(0, this.index), total: this.items.length }; };

  Session.prototype.start = function () {
    this._expose();
    this.startedAt = Date.now();
    this.index = -1;
    this.next();
  };
  Session.prototype.next = function () {
    this.stopTimer();
    this.index++;
    if (this.index >= this.items.length) { this.end(); return null; }
    if (this.players.length > 1) this.turn = this.index % this.players.length;
    this.remaining = this.seconds;
    this.emit('question', { item: this.current(), index: this.index, total: this.items.length, player: this.player(), turn: this.turn });
    if (this.seconds > 0) this.startTimer();
    return this.current();
  };
  Session.prototype.startTimer = function () {
    var self = this;
    this.stopTimer();
    this.emit('tick', this.remaining);
    this._timer = setInterval(function () {
      if (self.paused) return;
      self.remaining--;
      self.emit('tick', self.remaining);
      if (self.remaining <= 0) {
        self.stopTimer();
        self.emit('timeout', { item: self.current(), player: self.player() });
      }
    }, 1000);
  };
  Session.prototype.stopTimer = function () {
    if (this._timer) { clearInterval(this._timer); this._timer = null; }
  };
  Session.prototype.addSeconds = function (n) {
    this.remaining = Math.max(1, this.remaining + n);
    this.emit('tick', this.remaining);
  };
  Session.prototype.pause = function () {
    this.paused = true; this.stopTimer();
    this.emit('paused', true);
  };
  Session.prototype.resume = function () {
    this.paused = false;
    this.emit('paused', false);
    if (this.seconds > 0 && this.remaining > 0 && this.current()) this.startTimer();
  };
  Session.prototype.answer = function (optionIndex, meta) {
    var item = this.current();
    if (!item) return null;
    return this._score(item, optionIndex, meta);
  };
  /* score one explicit item (games that pull questions out of order) */
  Session.prototype.answerItem = function (item, optionIndex, meta) {
    if (!item) return null;
    return this._score(item, optionIndex, meta);
  };
  Session.prototype._score = function (item, optionIndex, meta) {
    meta = meta || {};
    var player = this.player();
    var correct = optionIndex === item.answerIndex;
    var points = 0;
    if (correct) {
      var base = meta.base == null ? 100 : meta.base;
      var speed = this.seconds > 0 ? Math.round(50 * (this.remaining / this.seconds)) : 0;
      var streakBonus = Math.min(100, player.streak * 20);
      points = Math.round((base + speed + streakBonus) * (meta.mult || 1));
      player.score += points;
      player.correct++;
      player.streak++;
      player.best = Math.max(player.best, player.streak);
    } else {
      player.wrong++;
      player.streak = 0;
    }
    var rec = {
      item: item, playerIndex: this.turn, playerName: player.name,
      chosen: optionIndex, correct: correct, points: points,
      ms: this.seconds > 0 ? (this.seconds - this.remaining) * 1000 : 0,
      at: Date.now()
    };
    this.records.push(rec);
    this.stopTimer();
    this.emit('answered', rec);
    return rec;
  };
  Session.prototype.award = function (points, reason) {
    var p = this.player();
    p.score += points;
    this.emit('award', { player: p, points: points, reason: reason || '' });
  };
  Session.prototype.skip = function () {
    var item = this.current();
    if (!item) return;
    this.records.push({ item: item, playerIndex: this.turn, playerName: this.player().name, chosen: -1, correct: false, points: 0, ms: 0, skipped: true, at: Date.now() });
    this.stopTimer();
    this.emit('skipped', { item: item });
  };
  Session.prototype.resetScores = function () {
    this.players.forEach(function (p) { p.score = 0; p.correct = 0; p.wrong = 0; p.streak = 0; p.best = 0; });
    this.records = [];
    this.emit('reset', {});
  };
  Session.prototype.end = function () {
    this.stopTimer();
    this.endedAt = Date.now();
    this.emit('end', this.stats());
  };
  Session.prototype.elapsed = function () {
    return Math.round(((this.endedAt || Date.now()) - this.startedAt) / 1000);
  };
  Session.prototype.stats = function () {
    var records = this.records;
    var answered = records.filter(function (r) { return !r.skipped; });
    var correct = answered.filter(function (r) { return r.correct; }).length;
    var topics = {};
    answered.forEach(function (r) {
      var name = r.item.topicName || r.item.ruleTitle || 'Mixed';
      var t = topics[name] || (topics[name] = { name: name, correct: 0, total: 0 });
      t.total++;
      if (r.correct) t.correct++;
    });
    var topicList = Object.keys(topics).map(function (k) {
      var t = topics[k];
      t.pct = Math.round((t.correct / t.total) * 100);
      return t;
    }).sort(function (a, b) { return b.pct - a.pct || b.total - a.total; });
    var ranking = this.players.map(function (p, i) { return { name: p.name, score: p.score, correct: p.correct, wrong: p.wrong, index: i }; })
      .sort(function (a, b) { return b.score - a.score; });
    return {
      players: this.players, ranking: ranking,
      total: records.length, answered: answered.length,
      correct: correct, wrong: answered.length - correct,
      skipped: records.length - answered.length,
      accuracy: answered.length ? Math.round((correct / answered.length) * 100) : 0,
      seconds: this.elapsed(),
      topics: topicList,
      strongest: topicList.slice(0, 2),
      weakest: topicList.slice().reverse().slice(0, 2),
      records: records
    };
  };

  /* ---------------- misc ---------------- */
  function fmtClock(sec) {
    sec = Math.max(0, Math.round(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  window.DLG = {
    catalog: catalog,
    pool: pool,
    countFor: countFor,
    rulePool: rulePool,
    bankPool: bankPool,
    Session: Session,
    util: {
      shuffle: shuffle, esc: esc, slug: slug, uniq: uniq, hash: hash,
      fillGap: fillGap, hasGap: hasGap, fmtClock: fmtClock,
      LEVEL_ORDER: LEVEL_ORDER, LEVEL_NAMES: LEVEL_NAMES, DIFF_OF_LEVEL: DIFF_OF_LEVEL
    }
  };
})();
