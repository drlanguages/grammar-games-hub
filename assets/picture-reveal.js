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

  var PHOTOS = [
    { file: 'photo-01.jpg', id: 'cat', name: 'a cat', category: 'animals', speaking: 'Describe the cat: what it looks like, what it is doing, and what it might do next.' },
    { file: 'photo-02.jpg', id: 'dog', name: 'a dog', category: 'animals', speaking: 'Describe the dog in the picture. Talk about a dog you know and what it likes doing.' },
    { file: 'photo-03.jpg', id: 'elephant', name: 'an elephant', category: 'animals', speaking: 'Describe the elephant. Where do elephants live, and what do they eat?' },
    { file: 'photo-04.jpg', id: 'horse', name: 'a horse', category: 'animals', speaking: 'Describe the horse. Have you ever ridden a horse? Tell the class about it.' },
    { file: 'photo-05.jpg', id: 'penguin', name: 'a penguin', category: 'animals', speaking: 'Describe the penguin. Why can a penguin live where it is so cold?' },
    { file: 'photo-06.jpg', id: 'pizza', name: 'pizza', category: 'food', speaking: 'Describe this pizza. Order a pizza for your family and say what is on it.' },
    { file: 'photo-07.jpg', id: 'apple', name: 'an apple', category: 'food', speaking: 'Describe the apple. What fruit do you eat every day, and when?' },
    { file: 'photo-08.jpg', id: 'banana', name: 'a banana', category: 'food', speaking: 'Describe the banana. Talk about a meal where you ate fruit.' },
    { file: 'photo-09.jpg', id: 'bread', name: 'bread', category: 'food', speaking: 'Describe the bread. How is bread made, and what do you eat with it?' },
    { file: 'photo-10.jpg', id: 'eggs', name: 'eggs', category: 'food', speaking: 'Describe the eggs. What do you eat for breakfast, and who makes it?' },
    { file: 'photo-11.jpg', id: 'bicycle', name: 'a bicycle', category: 'transport', speaking: 'Describe the bicycle. Talk about a journey you make by bicycle or on foot.' },
    { file: 'photo-12.jpg', id: 'car', name: 'a car', category: 'transport', speaking: 'Describe the car. Talk about the car your family has, or the one you would like.' },
    { file: 'photo-13.jpg', id: 'bus', name: 'a bus', category: 'transport', speaking: 'Describe the bus. Compare going to school by bus with going by car.' },
    { file: 'photo-14.jpg', id: 'train', name: 'a train', category: 'transport', speaking: 'Describe the train. Talk about a long journey you have made.' },
    { file: 'photo-15.jpg', id: 'airplane', name: 'an airplane', category: 'transport', speaking: 'Describe the airplane. Where would you fly to, and why?' },
    { file: 'photo-16.jpg', id: 'beach', name: 'a beach', category: 'places', speaking: 'Describe the beach. Talk about a day you spent by the sea.' },
    { file: 'photo-17.jpg', id: 'mountain', name: 'a mountain', category: 'places', speaking: 'Describe the mountain. Would you like to climb it? Say why or why not.' },
    { file: 'photo-18.jpg', id: 'pyramids', name: 'the pyramids', category: 'places', speaking: 'Describe the pyramids. What do you know about them, and why do visitors come?' },
    { file: 'photo-19.jpg', id: 'street', name: 'a street', category: 'places', speaking: 'Describe the street and the people in it. Give directions from here to the market.' },
    { file: 'photo-20.jpg', id: 'park', name: 'a park', category: 'places', speaking: 'Describe the park. What do people do there, and what would you do?' },
    { file: 'photo-21.jpg', id: 'chair', name: 'a chair', category: 'household', speaking: 'Describe the chair. Say what is in your room and where each thing is.' },
    { file: 'photo-22.jpg', id: 'kettle', name: 'a teapot', category: 'household', speaking: 'Describe the teapot. Explain how you make tea for a visitor.' },
    { file: 'photo-23.jpg', id: 'umbrella', name: 'an umbrella', category: 'household', speaking: 'Describe the umbrella. What do you do when it rains?' },
    { file: 'photo-24.jpg', id: 'clock', name: 'a clock', category: 'household', speaking: 'Describe the clock. What time do you get up, and what do you do first?' },
    { file: 'photo-25.jpg', id: 'sofa', name: 'a sofa', category: 'household', speaking: 'Describe the sofa and the room. Where do you sit at home, and why?' },
    { file: 'photo-26.jpg', id: 'doctor', name: 'a doctor', category: 'jobs', speaking: 'Describe the doctor. Talk about a time you visited a doctor.' },
    { file: 'photo-27.jpg', id: 'chef', name: 'a chef', category: 'jobs', speaking: 'Describe the chef. What is being cooked, and what is your favourite dish?' },
    { file: 'photo-28.jpg', id: 'student', name: 'a student', category: 'jobs', speaking: 'Describe the students in the picture. Talk about your own school day.' },
    { file: 'photo-29.jpg', id: 'farmer', name: 'a farmer', category: 'jobs', speaking: 'Describe the farmer and the field. What does a farmer do in a day?' },
    { file: 'photo-30.jpg', id: 'firefighter', name: 'a firefighter', category: 'jobs', speaking: 'Describe the firefighter. What should you do if there is a fire?' }
  ];

  /* the teacher's pick: a photo id, or '' for a different photo each round */
  var PICK_KEY = 'dl.pictureReveal.picture.v1';
  var chosenPhoto = pickLoad();

  function photoById(id) {
    for (var i = 0; i < PHOTOS.length; i++) if (PHOTOS[i].id === id) return PHOTOS[i];
    return null;
  }

  function pickLoad() {
    try {
      var o = JSON.parse(window.localStorage.getItem(PICK_KEY) || '{}');
      return photoById(o && o.id ? String(o.id) : '') ? String(o.id) : '';
    } catch (e) { return ''; }
  }

  function pickSave() {
    try { window.localStorage.setItem(PICK_KEY, JSON.stringify({ id: chosenPhoto })); } catch (e) {}
  }

  function photoScene(p) {
    return {
      id: p.id, label: p.name, photo: true, speaking: p.speaking,
      svg: '<img class="scene-img" src="../assets/images/photos/' + p.file + '" alt="' + p.name.replace(/"/g, '') + '">'
    };
  }

  function pickScene() {
    var picked = chosenPhoto ? photoById(chosenPhoto) : null;
    if (picked) return photoScene(picked);
    if (PHOTOS.length) return photoScene(PHOTOS[Math.floor(Math.random() * PHOTOS.length)]);
    return window.DLG_SCENES.forItem(null);
  }

  var SPEC = {
    name: 'Picture Reveal',
    tagline: 'Answer grammar questions to lift the tiles. Guess the picture early for a bonus, then finish with a speaking challenge.',
    defaultCount: 8,
    defaultSeconds: 30
  };

  /* ================= your own questions + your own picture =================
     The teacher can write any question and answer, not only pick from the
     ready list, and can put their own picture under the tiles. Everything is
     kept in this browser, so it is still there next lesson. */
  var CQ_KEY = 'dl.pictureReveal.custom.v1';
  var CQ = cqLoad();
  var customImage = CQ.image;

  function cqLoad() {
    var blank = { items: [], mode: 'mix', image: null };
    try {
      var raw = window.localStorage.getItem(CQ_KEY);
      if (!raw) return blank;
      var o = JSON.parse(raw);
      if (!o || !Array.isArray(o.items)) return blank;
      blank.items = o.items.filter(function (it) {
        return it && typeof it.q === 'string' && it.q.trim() && typeof it.a === 'string' && it.a.trim();
      }).map(function (it) {
        return { q: it.q, a: it.a, w: Array.isArray(it.w) ? it.w.filter(Boolean) : [], e: it.e || '' };
      }).slice(0, 200);
      blank.mode = o.mode === 'only' ? 'only' : 'mix';
      if (o.image && typeof o.image.src === 'string' && o.image.src) {
        blank.image = { src: o.image.src, label: o.image.label || '' };
      }
      return blank;
    } catch (e) { return blank; }
  }

  function cqSave() {
    try {
      window.localStorage.setItem(CQ_KEY, JSON.stringify(CQ));
      return 'ok';
    } catch (e) {
      try {
        window.localStorage.setItem(CQ_KEY, JSON.stringify({ items: CQ.items, mode: CQ.mode, image: null }));
        return 'no-image';
      } catch (e2) { return 'fail'; }
    }
  }

  /* turn the teacher's questions into game items; wrong options come from the
     ones typed, from the other answers, then from the questions in the game */
  function cqItems(builtinItems) {
    var raw = CQ.items.slice();
    if (!raw.length) return { items: [], dropped: 0 };
    var seen = {}, answers = [];
    raw.forEach(function (it) { if (!seen[it.a]) { seen[it.a] = 1; answers.push(it.a); } });
    var bank = [];
    (builtinItems || []).forEach(function (it) { (it.options || []).forEach(function (o) { bank.push(o); }); });
    var out = [], dropped = 0;
    raw.forEach(function (it) {
      var wrongs = (it.w || []).filter(function (w) { return w && w !== it.a; }).slice(0, 3);
      var spare = U.shuffle(answers.concat(bank)).filter(function (x) {
        return x !== it.a && wrongs.indexOf(x) < 0;
      });
      while (wrongs.length < 3 && spare.length) wrongs.push(spare.shift());
      if (!wrongs.length) { dropped++; return; }
      var opts = U.shuffle([it.a].concat(wrongs));
      out.push({
        stem: it.q, options: opts, answerIndex: opts.indexOf(it.a), answer: it.a,
        explanation: it.e || '', source: 'custom',
        topicName: 'My questions', ruleTitle: 'My questions', level: 'custom'
      });
    });
    return { items: out, dropped: dropped };
  }

  function cqShrink(file, cb) {
    var fr = new FileReader();
    fr.onload = function () {
      var img = new Image();
      img.onload = function () {
        try {
          var max = 1400, w = img.width, h = img.height;
          if (Math.max(w, h) > max) { var k = max / Math.max(w, h); w = Math.round(w * k); h = Math.round(h * k); }
          var cv = document.createElement('canvas');
          cv.width = w; cv.height = h;
          var g = cv.getContext('2d');
          g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
          g.drawImage(img, 0, 0, w, h);
          cb(cv.toDataURL('image/jpeg', 0.84));
        } catch (e) { cb(fr.result); }
      };
      img.onerror = function () { cb(null); };
      img.src = fr.result;
    };
    fr.onerror = function () { cb(null); };
    fr.readAsDataURL(file);
  }

  function cqInjectCss() {
    if (document.getElementById('cqCss')) return;
    var css = '' +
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
      '.cq-mode{margin-top:14px}' +
      '.cq-pic{margin-top:18px;padding-top:14px;border-top:1px solid var(--line)}' +
      '.cq-pick{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--line);background:#fff;color:var(--ink2);border-radius:11px;padding:9px 14px;font-weight:800;font-size:12.5px;cursor:pointer;margin-bottom:12px}' +
      '.cq-pick:hover{border-color:var(--accent);color:var(--ink)}' +
      '.cq-pick.has{border-color:var(--line2);color:var(--green)}' +
      '.cq-pic-prev{display:none;margin-top:2px;align-items:center;gap:12px}' +
      '.cq-pic-prev.on{display:flex}' +
      '.cq-pic-prev img{width:104px;height:65px;object-fit:cover;border-radius:10px;border:1px solid var(--line2)}' +
      '.cq-pic-prev button{border:1px solid var(--line);background:#fff;color:var(--red);border-radius:10px;padding:7px 11px;font-weight:800;font-size:12px;cursor:pointer}';
    var st = document.createElement('style');
    st.id = 'cqCss';
    st.textContent = css;
    document.head.appendChild(st);
  }

  function cqPanel() {
    var setupEl = stage.querySelector('.setup');
    if (!setupEl) return;
    cqInjectCss();

    var card = document.createElement('section');
    card.className = 'cq-card';
    card.id = 'cqCard';
    card.innerHTML =
      '<span class="kicker">Your own material</span>' +
      '<h2 class="cq-title">Add your own questions</h2>' +
      '<p class="hint">Type any question you like — it does not have to come from the ready list. Write ____ where a gap should show. Your questions stay saved in this browser.</p>' +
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
      '<div class="cq-list-head"><span class="lbl">My questions · <b id="cqCount">0</b></span>' +
        '<button class="cq-clear" id="cqClear" type="button">Remove all</button></div>' +
      '<div class="cq-list" id="cqList"></div>' +
      '<div class="cq-mode" id="cqMode"></div>' +
      '<div class="cq-pic">' +
        '<span class="lbl">Your own picture (optional)</span>' +
        '<p class="hint" style="margin:0 0 10px">This is the picture the tiles hide. Leave it empty to keep the ready pictures.</p>' +
        '<input id="cqPic" type="file" accept="image/*" hidden>' +
        '<label class="cq-pick" id="cqPick" for="cqPic">Choose a picture</label>' +
        '<input class="cq-input" id="cqPicLabel" placeholder="What is in the picture? (used for the guess bonus)">' +
        '<div class="cq-pic-prev" id="cqPicPrev"></div>' +
      '</div>';

    var foot = setupEl.querySelector('.setup-foot');
    setupEl.insertBefore(card, foot || null);

    var qEl = card.querySelector('#cqQ'), aEl = card.querySelector('#cqA');
    var wEl = card.querySelector('#cqW'), eEl = card.querySelector('#cqE');
    var listEl = card.querySelector('#cqList'), modeEl = card.querySelector('#cqMode');
    var countEl = card.querySelector('#cqCount'), clearBtn = card.querySelector('#cqClear');
    var pasteWrap = card.querySelector('#cqPasteWrap'), picPrev = card.querySelector('#cqPicPrev');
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
      var dup = CQ.items.some(function (it) { return it.q.toLowerCase() === q.toLowerCase(); });
      if (dup) {
        if (!quiet) UI.toast('That question is already in your list', 'bad');
        return false;
      }
      CQ.items.push({ q: q, a: a, w: w || [], e: (e || '').trim() });
      return true;
    }

    function syncStart() {
      if (startBtn && CQ.items.length && startBtn.disabled) {
        startBtn.disabled = false;
        startBtn.classList.remove('is-off');
      }
    }

    function render() {
      countEl.textContent = CQ.items.length;
      clearBtn.disabled = !CQ.items.length;
      if (!CQ.items.length) {
        listEl.innerHTML = '<p class="hint">Nothing of your own yet — the game plays the ready questions above.</p>';
        modeEl.innerHTML = '';
      } else {
        listEl.innerHTML = CQ.items.map(function (it, i) {
          return '<div class="cq-item"><div>' +
            '<div class="cq-item-q">' + U.esc(it.q) + '</div>' +
            '<div class="cq-item-a">' + U.esc(it.a) +
              (it.w && it.w.length ? ' <span>· ' + U.esc(it.w.join(' · ')) + '</span>' : '') +
            '</div></div>' +
            '<button class="cq-del" type="button" data-del="' + i + '" title="Remove">&times;</button></div>';
        }).join('');
        modeEl.innerHTML = '<span class="lbl">When the game starts</span><div class="chips">' +
          '<button type="button" class="chip' + (CQ.mode !== 'only' ? ' on' : '') + '" data-cqmode="mix">My questions + the selection</button>' +
          '<button type="button" class="chip' + (CQ.mode === 'only' ? ' on' : '') + '" data-cqmode="only">Only my questions</button>' +
          '</div><p class="hint">Your questions come first. With the first option the rest of the game fills up from the selection above.</p>';
      }
      syncStart();
    }

    function renderPic() {
      document.dispatchEvent(new Event('dl:picture'));
      var labelEl = card.querySelector('#cqPicLabel');
      if (!customImage) {
        picPrev.className = 'cq-pic-prev';
        picPrev.innerHTML = '';
        return;
      }
      if (document.activeElement !== labelEl) labelEl.value = customImage.label || '';
      var pick = card.querySelector('#cqPick');
      if (pick) { pick.classList.add('has'); pick.textContent = 'Change picture'; }
      picPrev.className = 'cq-pic-prev on';
      picPrev.innerHTML = '<img alt="your picture" src="' + customImage.src + '">' +
        '<button type="button" id="cqPicDel">Remove picture</button>';
    }

    card.querySelector('#cqAdd').addEventListener('click', function () {
      if (!addOne(qEl.value, aEl.value, splitWrongs(wEl.value), eEl.value)) return;
      qEl.value = ''; aEl.value = ''; wEl.value = ''; eEl.value = '';
      var saved = cqSave();
      render();
      UI.sound.tap();
      UI.toast('Question added', 'good');
      if (saved === 'fail') UI.toast('Kept for this lesson only — the browser storage is full', 'bad');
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
      if (!added) { UI.toast('Nothing added — write question | correct | wrong ; wrong', 'bad'); return; }
      box.value = '';
      cqSave();
      render();
      UI.toast(added + (added === 1 ? ' question added' : ' questions added'), 'good');
    });

    listEl.addEventListener('click', function (e) {
      var b = e.target.closest('[data-del]');
      if (!b) return;
      CQ.items.splice(+b.getAttribute('data-del'), 1);
      cqSave();
      render();
      UI.sound.tap();
    });

    clearBtn.addEventListener('click', function () {
      if (!CQ.items.length) return;
      CQ.items = [];
      cqSave();
      render();
      UI.toast('Your questions were removed');
    });

    modeEl.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cqmode]');
      if (!b) return;
      CQ.mode = b.getAttribute('data-cqmode') === 'only' ? 'only' : 'mix';
      cqSave();
      render();
    });

    card.querySelector('#cqPic').addEventListener('change', function () {
      var f = this.files && this.files[0];
      if (!f) return;
      var self = this;
      cqShrink(f, function (src) {
        if (!src) { UI.toast('That picture could not be read', 'bad'); return; }
        customImage = { src: src, label: (card.querySelector('#cqPicLabel').value || '').trim() };
        CQ.image = customImage;
        var saved = cqSave();
        renderPic();
        var pick = card.querySelector('#cqPick');
        if (pick) { pick.classList.add('has'); pick.textContent = 'Change picture'; }
        UI.toast(saved === 'ok' ? 'Your picture is ready' : 'Picture ready for this lesson only', saved === 'ok' ? 'good' : 'bad');
        self.value = '';
      });
    });

    card.querySelector('#cqPicLabel').addEventListener('input', function () {
      if (!customImage) return;
      customImage.label = this.value.trim();
      CQ.image = customImage;
      cqSave();
    });

    picPrev.addEventListener('click', function (e) {
      if (!e.target.closest('#cqPicDel')) return;
      customImage = null;
      CQ.image = null;
      cqSave();
      card.querySelector('#cqPicLabel').value = '';
      var pick = card.querySelector('#cqPick');
      if (pick) { pick.classList.remove('has'); pick.textContent = 'Choose a picture'; }
      renderPic();
    });

    if (window.MutationObserver && startBtn) {
      new MutationObserver(syncStart).observe(startBtn, { attributes: true, attributeFilter: ['disabled', 'class'] });
    }

    renderPic();
    render();
  }


  /* ================= the picture library =================
     Thirty real photos. The teacher can pick one, or leave it on random and
     every round gets a different photo. The pick is kept in this browser.
     An uploaded picture still wins over both. */
  var CAT_LABEL = { animals: 'Animals', food: 'Food', transport: 'Transport', places: 'Places', household: 'Household', jobs: 'Jobs' };

  function photoCss() {
    if (document.getElementById('ppCss')) return;
    var css = '' +
      '.pp-card{margin-top:22px;border:1px solid var(--line);background:#fff;border-radius:20px;padding:clamp(16px,2.2vw,24px);box-shadow:0 22px 46px -38px rgba(95,73,53,.5)}' +
      '.pp-title{font-size:clamp(18px,2.2vw,22px);font-weight:900;margin:6px 0 4px;color:var(--ink);letter-spacing:-.01em}' +
      '.pp-chips{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 12px}' +
      '.pp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;max-height:430px;overflow:auto;padding:2px}' +
      '.pp-tile{border:2px solid var(--line);background:var(--panel2);border-radius:14px;padding:0;cursor:pointer;overflow:hidden;text-align:left;font:inherit;display:block}' +
      '.pp-tile img{display:block;width:100%;height:auto;aspect-ratio:8/5;object-fit:cover;background:var(--line2)}' +
      '.pp-tile span{display:block;padding:7px 9px;font-size:12.5px;font-weight:800;color:var(--ink2)}' +
      '.pp-tile:hover{border-color:var(--line2)}' +
      '.pp-tile.on{border-color:var(--accent);box-shadow:0 0 0 3px rgba(120,93,67,.14)}' +
      '.pp-tile.on span{color:var(--ink)}' +
      '.pp-rand{display:flex;align-items:center;justify-content:center;min-height:104px;background:#fff;font-weight:900;color:var(--ink2);padding:14px;text-align:center;font-size:12.5px;line-height:1.45}' +
      '.pp-rand.on{color:var(--ink)}' +
      '.pp-now{margin:12px 0 0;font-weight:800;color:var(--ink2);font-size:13px}' +
      '.pp-now b{color:var(--ink)}';
    var st = document.createElement('style');
    st.id = 'ppCss';
    st.textContent = css;
    document.head.appendChild(st);
  }

  function photoPanel() {
    var setupEl = stage.querySelector('.setup');
    if (!setupEl || !PHOTOS.length) return;
    photoCss();

    var cats = [['all', 'All pictures']], seen = {};
    PHOTOS.forEach(function (p) {
      if (!seen[p.category]) { seen[p.category] = 1; cats.push([p.category, CAT_LABEL[p.category] || p.category]); }
    });

    var card = document.createElement('section');
    card.className = 'pp-card';
    card.id = 'ppCard';
    card.innerHTML =
      '<span class="kicker">The picture</span>' +
      '<h2 class="pp-title">Choose the picture behind the tiles</h2>' +
      '<p class="hint">Thirty ready photos. Pick one for this lesson, or leave it on random and every round gets a different picture. The guess options come from the same library, so the answer always matches what is under the tiles.</p>' +
      '<div class="pp-chips" id="ppChips"></div>' +
      '<div class="pp-grid" id="ppGrid"></div>' +
      '<p class="pp-now" id="ppNow"></p>';

    var foot = setupEl.querySelector('.setup-foot');
    setupEl.insertBefore(card, foot || null);

    var chipsEl = card.querySelector('#ppChips');
    var gridEl = card.querySelector('#ppGrid');
    var nowEl = card.querySelector('#ppNow');
    var filter = 'all';

    function render() {
      chipsEl.innerHTML = cats.map(function (c) {
        return '<button type="button" class="chip' + (filter === c[0] ? ' on' : '') + '" data-cat="' + c[0] + '">' + U.esc(c[1]) + '</button>';
      }).join('');
      var list = PHOTOS.filter(function (p) { return filter === 'all' || p.category === filter; });
      var html = '<button type="button" class="pp-tile pp-rand' + (chosenPhoto ? '' : ' on') + '" data-pick="" aria-pressed="' + (chosenPhoto ? 'false' : 'true') + '">Random<br>a different photo each round</button>';
      html += list.map(function (p) {
        return '<button type="button" class="pp-tile' + (chosenPhoto === p.id ? ' on' : '') + '" data-pick="' + p.id + '" aria-pressed="' + (chosenPhoto === p.id ? 'true' : 'false') + '">' +
          '<img loading="lazy" width="1080" height="675" src="../assets/images/photos/' + p.file + '" alt="' + U.esc(p.name) + '">' +
          '<span>' + U.esc(p.name) + '</span></button>';
      }).join('');
      gridEl.innerHTML = html;
      var now = chosenPhoto
        ? 'This picture will be used: <b>' + U.esc(photoById(chosenPhoto).name) + '</b>.'
        : 'Random: the game picks a different photo each round.';
      if (customImage) now += ' <span style="color:var(--accent)">Your uploaded picture is used instead.</span>';
      nowEl.innerHTML = now;
    }

    chipsEl.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cat]');
      if (!b) return;
      filter = b.getAttribute('data-cat');
      render();
    });

    gridEl.addEventListener('click', function (e) {
      var b = e.target.closest('[data-pick]');
      if (!b) return;
      var id = b.getAttribute('data-pick');
      chosenPhoto = id && photoById(id) ? id : '';
      pickSave();
      render();
      UI.sound.tap();
      if (chosenPhoto) UI.toast('Picture: ' + photoById(chosenPhoto).name, 'good');
      else UI.toast('Random picture each round');
    });

    document.addEventListener('dl:picture', function () {
      if (document.body.contains(card)) render();
    });

    render();
  }

  /* ---------------- setup ---------------- */
  function showSetup() {
    session = null; finished = false;
    stage.innerHTML = '<div id="setupHost"></div>';
    UI.setup(document.getElementById('setupHost'), SPEC, startWithOwn);
    photoPanel();
    cqPanel();
  }

  /* start with the teacher's questions in front of the ready ones */
  function startWithOwn(res) {
    var own = cqItems(res.items);
    if (own.items.length) {
      var room = CQ.mode === 'only' ? 0 : Math.max(0, (res.config.count || res.items.length) - own.items.length);
      res.items = U.shuffle(own.items).concat(res.items.slice(0, room));
      res.config.count = res.items.length;
      if (own.dropped) {
        UI.toast(own.dropped + (own.dropped === 1 ? ' question needs' : ' questions need') + ' a wrong answer', 'bad');
      }
    }
    startGame(res);
  }


  /* ---------------- start ---------------- */
  function startGame(res) {
    cfg = res.config;
    finished = false; guessing = false; guessUsed = false; revealed = 0;
    session = new window.DLG.Session({
      items: res.items, players: cfg.players, mode: cfg.mode, seconds: cfg.seconds
    });
    UI.sound.set(cfg.sound !== false);
    scene = customImage ? {
      id: 'custom', label: customImage.label || '', photo: true,
      speaking: customImage.label
        ? 'Describe this picture, then use "' + customImage.label + '" in a sentence.'
        : 'Describe this picture in English.',
      svg: '<img class="scene-img" src="' + customImage.src + '" alt="' + (customImage.label || 'your picture').replace(/"/g, '') + '">'
    } : pickScene();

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
    if (!scene.label) document.getElementById('guessBtn').style.display = 'none';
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
      if (gb && !guessUsed && scene.label) gb.disabled = false;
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
    var labels = PHOTOS.length
      ? PHOTOS.map(function (p) { return { id: p.id, label: p.name }; })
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
