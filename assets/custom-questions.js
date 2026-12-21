/* Your own questions - shared by the games in the hub
   The teacher types any question, the correct answer and up to three wrong
   options, and the game plays them like the ready ones. Everything is kept
   in this browser, so it is still there next lesson. */
(function () {
  'use strict';
  var U = window.DLG.util, UI = window.DLUI;

  var CSS =
    '.cq-card{margin-top:22px;border:1px solid var(--line);background:#fff;border-radius:20px;padding:clamp(16px,2.2vw,24px);box-shadow:0 22px 46px -38px rgba(95,73,53,.5)}' +
    '.cq-title{font-size:clamp(18px,2.2vw,22px);font-weight:900;margin:6px 0 4px;color:var(--ink);letter-spacing:-.01em}' +
    '.cq-form{margin-top:14px}' +
    '.cq-input{width:100%;box-sizing:border-box;background:#fff;border:1px solid var(--line);border-radius:12px;padding:11px 13px;font:inherit;font-size:14px;color:var(--ink);margin-bottom:12px}' +
    '.cq-input:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 3px rgba(120,93,67,.12)}' +
    'textarea.cq-input{resize:vertical;line-height:1.5;min-height:58px}' +
    '.cq-two{display:grid;grid-template-columns:1fr 1fr;gap:14px}' +
    '@media(max-width:700px){.cq-two{grid-template-columns:1fr}}' +
    '.cq-actions{display:flex;gap:10px;flex-wrap:wrap;align-items:center}' +
    '.cq-actions .primary-btn{padding:12px 22px;font-size:14px}' +
    '.cq-paste{margin-top:12px;padding-top:12px;border-top:1px dashed var(--line2)}' +
    '.cq-list-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:18px;padding-top:14px;border-top:1px solid var(--line)}' +
    '.cq-list-head .lbl{margin:0}' +
    '.cq-clear{border:1px solid var(--line);background:#fff;color:var(--red);border-radius:11px;padding:7px 12px;font-weight:800;font-size:12px;cursor:pointer}' +
    '.cq-clear:disabled{opacity:.45;cursor:not-allowed}' +
    '.cq-list{margin-top:10px;display:flex;flex-direction:column;gap:8px;max-height:270px;overflow:auto}' +
    '.cq-item{display:flex;align-items:flex-start;gap:10px;border:1px solid var(--line);border-radius:14px;padding:10px 12px;background:var(--panel2)}' +
    '.cq-item>div{flex:1;min-width:0}' +
    '.cq-item-q{font-weight:800;color:var(--ink);font-size:13.5px;line-height:1.45;word-wrap:break-word}' +
    '.cq-item-a{color:var(--green);font-weight:900;font-size:12.5px;margin-top:3px}' +
    '.cq-item-a span{color:var(--ink3);font-weight:700}' +
    '.cq-del{border:1px solid var(--line2);background:#fff;color:var(--ink3);border-radius:9px;width:27px;height:27px;line-height:1;font-size:16px;font-weight:900;cursor:pointer;flex:none}' +
    '.cq-del:hover{color:var(--red);border-color:var(--red)}' +
    '.cq-mode{margin-top:14px}';

  function injectCss() {
    if (document.getElementById('cqCss')) return;
    var st = document.createElement('style');
    st.id = 'cqCss';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function create(opts) {
    opts = opts || {};
    var KEY = opts.key || 'dl.custom.v1';
    var hintText = opts.hint || 'Type any question you like \u2014 it does not have to come from the ready list. Write ____ where a gap should show. Your questions stay saved in this browser.';
    var state = load();

    function load() {
      var blank = { items: [], mode: 'mix' };
      try {
        var raw = window.localStorage.getItem(KEY);
        if (!raw) return blank;
        var o = JSON.parse(raw);
        if (!o || !Array.isArray(o.items)) return blank;
        blank.items = o.items.filter(function (it) {
          return it && typeof it.q === 'string' && it.q.trim() && typeof it.a === 'string' && it.a.trim();
        }).map(function (it) {
          return { q: it.q, a: it.a, w: Array.isArray(it.w) ? it.w.filter(Boolean) : [], e: it.e || '' };
        }).slice(0, 200);
        blank.mode = o.mode === 'only' ? 'only' : 'mix';
        return blank;
      } catch (e) { return blank; }
    }

    function save() {
      try {
        window.localStorage.setItem(KEY, JSON.stringify({ items: state.items, mode: state.mode }));
        return 'ok';
      } catch (e) { return 'fail'; }
    }

    /* turn the teacher's questions into game items; wrong options come from the
       ones typed, then from the other answers, then from the questions in the game */
    function buildItems(builtinItems) {
      var raw = state.items.slice();
      if (!raw.length) return { items: [], dropped: 0 };
      var seen = {}, answers = [];
      raw.forEach(function (it) { if (!seen[it.a]) { seen[it.a] = 1; answers.push(it.a); } });
      var bank = [];
      (builtinItems || []).forEach(function (it) { (it.options || []).forEach(function (o) { bank.push(o); }); });
      var out = [], dropped = 0;
      raw.forEach(function (it, n) {
        var wrongs = (it.w || []).filter(function (w) { return w && w !== it.a; }).slice(0, 3);
        var spare = U.shuffle(answers.concat(bank)).filter(function (x) {
          return x !== it.a && wrongs.indexOf(x) < 0;
        });
        while (wrongs.length < 3 && spare.length) wrongs.push(spare.shift());
        if (!wrongs.length) { dropped++; return; }
        var o = U.shuffle([it.a].concat(wrongs));
        var sentence = U.fillGap(it.q, it.a);
        var gap = U.hasGap(it.q);
        out.push({
          id: 'cq:' + n,
          source: 'custom', origin: 'custom', custom: true,
          kind: 'mcq', type: 'grammar',
          lead: '',
          stem: it.q,
          sentence: sentence,
          options: o,
          answerIndex: o.indexOf(it.a),
          answer: it.a,
          explanation: it.e || (gap ? 'Correct sentence: ' + sentence : 'Correct answer: ' + it.a + '.'),
          note: '',
          topicName: 'My questions', ruleTitle: 'My questions',
          level: 'custom', difficulty: 'medium',
          customTarget: it.a.indexOf(' ') < 0 ? it.a : ''
        });
      });
      return { items: out, dropped: dropped };
    }

    /* mix the teacher's questions in front of the ready ones */
    function apply(res) {
      var own = buildItems(res.items);
      if (own.items.length) {
        var room = state.mode === 'only' ? 0 : Math.max(0, (res.config.count || res.items.length) - own.items.length);
        res.items = U.shuffle(own.items).concat(res.items.slice(0, room));
        res.config.count = res.items.length;
        res.config.customOnly = state.mode === 'only';
        if (own.dropped) {
          UI.toast(own.dropped + (own.dropped === 1 ? ' question needs' : ' questions need') + ' a wrong answer', 'bad');
        }
      }
      return res;
    }

    function panel(stageEl) {
      var setupEl = stageEl.querySelector('.setup');
      if (!setupEl) return;
      injectCss();

      var card = document.createElement('section');
      card.className = 'cq-card';
      card.id = 'cqCard';
      card.innerHTML =
        '<span class="kicker">Your own material</span>' +
        '<h2 class="cq-title">Add your own questions</h2>' +
        '<p class="hint">' + U.esc(hintText) + '</p>' +
        '<div class="cq-form">' +
          '<label class="lbl" for="cqQ">Question</label>' +
          '<textarea class="cq-input" id="cqQ" rows="2" placeholder="She ____ to school every day."></textarea>' +
          '<div class="cq-two">' +
            '<div><label class="lbl" for="cqA">Correct answer</label>' +
              '<input class="cq-input" id="cqA" placeholder="goes"></div>' +
            '<div><label class="lbl" for="cqW">Wrong answers (optional, up to 3, split with ;)</label>' +
              '<input class="cq-input" id="cqW" placeholder="go ; going ; gone"></div>' +
          '</div>' +
          '<label class="lbl" for="cqE">Why (optional)</label>' +
          '<input class="cq-input" id="cqE" placeholder="Third person singular takes -es.">' +
          '<div class="cq-actions">' +
            '<button class="primary-btn" id="cqAdd" type="button">Add question</button>' +
            '<button class="toggle" id="cqPasteBtn" type="button"><span class="dot"></span>Paste a list</button>' +
          '</div>' +
          '<div class="cq-paste" id="cqPasteWrap" hidden>' +
            '<label class="lbl" for="cqPaste">One question per line: question | correct | wrong ; wrong</label>' +
            '<textarea class="cq-input" id="cqPaste" rows="4" placeholder="He ____ a doctor. | is | are ; am"></textarea>' +
            '<button class="primary-btn" id="cqImport" type="button">Add these questions</button>' +
          '</div>' +
        '</div>' +
        '<div class="cq-list-head"><span class="lbl">My questions \u00b7 <b id="cqCount">0</b></span>' +
          '<button class="cq-clear" id="cqClear" type="button">Remove all</button></div>' +
        '<div class="cq-list" id="cqList"></div>' +
        '<div class="cq-mode" id="cqMode"></div>';

      var foot = setupEl.querySelector('.setup-foot');
      setupEl.insertBefore(card, foot || null);

      var qEl = card.querySelector('#cqQ'), aEl = card.querySelector('#cqA');
      var wEl = card.querySelector('#cqW'), eEl = card.querySelector('#cqE');
      var listEl = card.querySelector('#cqList'), modeEl = card.querySelector('#cqMode');
      var countEl = card.querySelector('#cqCount'), clearBtn = card.querySelector('#cqClear');
      var pasteWrap = card.querySelector('#cqPasteWrap');
      var startBtn = setupEl.querySelector('#startBtn');

      function splitWrongs(s) {
        return (s || '').split(';').map(function (x) { return x.trim(); }).filter(Boolean).slice(0, 3);
      }

      function addOne(q, a, w, e, quiet) {
        q = (q || '').trim(); a = (a || '').trim();
        if (!q || !a) {
          if (!quiet) UI.toast('Write the question and the correct answer first', 'bad');
          return false;
        }
        var dup = state.items.some(function (it) { return it.q.toLowerCase() === q.toLowerCase(); });
        if (dup) {
          if (!quiet) UI.toast('That question is already in your list', 'bad');
          return false;
        }
        state.items.push({ q: q, a: a, w: w || [], e: (e || '').trim() });
        return true;
      }

      function syncStart() {
        if (startBtn && state.items.length && startBtn.disabled) {
          startBtn.disabled = false;
          startBtn.classList.remove('is-off');
        }
      }

      function render() {
        countEl.textContent = state.items.length;
        clearBtn.disabled = !state.items.length;
        if (!state.items.length) {
          listEl.innerHTML = '<p class="hint">Nothing of your own yet \u2014 the game plays the ready questions above.</p>';
          modeEl.innerHTML = '';
        } else {
          listEl.innerHTML = state.items.map(function (it, i) {
            return '<div class="cq-item"><div>' +
              '<div class="cq-item-q">' + U.esc(it.q) + '</div>' +
              '<div class="cq-item-a">' + U.esc(it.a) +
                (it.w && it.w.length ? ' <span>\u00b7 ' + U.esc(it.w.join(' \u00b7 ')) + '</span>' : '') +
              '</div></div>' +
              '<button class="cq-del" type="button" data-del="' + i + '" title="Remove">&times;</button></div>';
          }).join('');
          modeEl.innerHTML = '<span class="lbl">When the game starts</span><div class="chips">' +
            '<button type="button" class="chip' + (state.mode !== 'only' ? ' on' : '') + '" data-cqmode="mix">My questions + the selection</button>' +
            '<button type="button" class="chip' + (state.mode === 'only' ? ' on' : '') + '" data-cqmode="only">Only my questions</button>' +
            '</div><p class="hint">Your questions come first. With the first option the rest of the game fills up from the selection above.</p>';
        }
        syncStart();
      }

      card.querySelector('#cqAdd').addEventListener('click', function () {
        if (!addOne(qEl.value, aEl.value, splitWrongs(wEl.value), eEl.value)) return;
        qEl.value = ''; aEl.value = ''; wEl.value = ''; eEl.value = '';
        var saved = save();
        render();
        UI.sound.tap();
        UI.toast('Question added', 'good');
        if (saved === 'fail') UI.toast('Kept for this lesson only \u2014 the browser storage is full', 'bad');
        qEl.focus();
      });

      card.querySelector('#cqPasteBtn').addEventListener('click', function () {
        var opening = pasteWrap.hasAttribute('hidden');
        if (opening) pasteWrap.removeAttribute('hidden');
        else pasteWrap.setAttribute('hidden', '');
        this.classList.toggle('off', !opening);
        if (opening) card.querySelector('#cqPaste').focus();
      });

      card.querySelector('#cqImport').addEventListener('click', function () {
        var box = card.querySelector('#cqPaste');
        var added = 0;
        box.value.split(/\r?\n/).forEach(function (line) {
          if (!line.trim()) return;
          var parts = line.split('|');
          if (parts.length < 2) return;
          if (addOne(parts[0], parts[1], splitWrongs(parts[2] || ''), parts[3] || '', true)) added++;
        });
        if (!added) { UI.toast('Nothing added \u2014 write question | correct | wrong ; wrong', 'bad'); return; }
        box.value = '';
        save();
        render();
        UI.toast(added + (added === 1 ? ' question added' : ' questions added'), 'good');
      });

      listEl.addEventListener('click', function (e) {
        var b = e.target.closest('[data-del]');
        if (!b) return;
        state.items.splice(+b.getAttribute('data-del'), 1);
        save();
        render();
        UI.sound.tap();
      });

      clearBtn.addEventListener('click', function () {
        if (!state.items.length) return;
        state.items = [];
        save();
        render();
        UI.toast('Your questions were removed');
      });

      modeEl.addEventListener('click', function (e) {
        var b = e.target.closest('[data-cqmode]');
        if (!b) return;
        state.mode = b.getAttribute('data-cqmode') === 'only' ? 'only' : 'mix';
        save();
        render();
      });

      if (window.MutationObserver && startBtn) {
        new MutationObserver(syncStart).observe(startBtn, { attributes: true, attributeFilter: ['disabled', 'class'] });
      }

      render();
    }

    return {
      panel: panel,
      apply: apply,
      count: function () { return state.items.length; },
      items: function () { return state.items.slice(); }
    };
  }

  window.DLCQ = { create: create };
})();
