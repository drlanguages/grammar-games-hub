/* The picture - shared by the games in the hub
   Thirty ready photos with category filters, plus the teacher's own uploaded
   picture. The pick is kept in this browser, so it is still there next lesson.
   An uploaded picture wins over the library. Same look and same behaviour as
   the picker in Picture Reveal. */
(function () {
  'use strict';
  var U = window.DLG.util, UI = window.DLUI;

  var CAT_LABEL = { animals: 'Animals', food: 'Food', transport: 'Transport', places: 'Places', household: 'Household', jobs: 'Jobs' };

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

  var CSS =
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
    '.pp-now b{color:var(--ink)}' +
    '.pp-pic{margin-top:18px;padding-top:14px;border-top:1px solid var(--line)}' +
    '.pp-pick{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--line);background:#fff;color:var(--ink2);border-radius:11px;padding:9px 14px;font-weight:800;font-size:12.5px;cursor:pointer;margin-bottom:12px}' +
    '.pp-pick:hover{border-color:var(--accent);color:var(--ink)}' +
    '.pp-pick.has{border-color:var(--line2);color:var(--green)}' +
    '.pp-pic-prev{display:none;margin-top:2px;align-items:center;gap:12px}' +
    '.pp-pic-prev.on{display:flex}' +
    '.pp-pic-prev img{width:104px;height:65px;object-fit:cover;border-radius:10px;border:1px solid var(--line2)}' +
    '.pp-pic-prev button{border:1px solid var(--line);background:#fff;color:var(--red);border-radius:10px;padding:7px 11px;font-weight:800;font-size:12px;cursor:pointer}';

  function injectCss() {
    if (document.getElementById('ppCss')) return;
    var st = document.createElement('style');
    st.id = 'ppCss';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function shrink(file, cb) {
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

  function create(opts) {
    opts = opts || {};
    var KEY = opts.key || 'dl.picture.v1';
    var kicker = opts.kicker || 'The picture';
    var title = opts.title || 'Choose the picture for this game';
    var hintText = opts.hint || 'Thirty ready photos. Pick one for this lesson, and it shows in the game. Your own uploaded picture wins over the library.';
    var noneLabel = opts.noneLabel || 'No photo<br>the game plays as it always does';
    var uploadHint = opts.uploadHint || 'This is the picture the game shows. Leave it empty to use the photo library above.';

    var state = load();

    function photoById(id) {
      for (var i = 0; i < PHOTOS.length; i++) if (PHOTOS[i].id === id) return PHOTOS[i];
      return null;
    }

    function load() {
      var blank = { id: '', image: null };
      try {
        var o = JSON.parse(window.localStorage.getItem(KEY) || '{}');
        if (o && o.id && photoById(String(o.id))) blank.id = String(o.id);
        if (o && o.image && typeof o.image.src === 'string' && o.image.src) blank.image = { src: o.image.src };
        return blank;
      } catch (e) { return blank; }
    }

    function save() {
      try {
        window.localStorage.setItem(KEY, JSON.stringify(state));
        return 'ok';
      } catch (e) {
        try {
          window.localStorage.setItem(KEY, JSON.stringify({ id: state.id, image: null }));
          return 'no-image';
        } catch (e2) { return 'fail'; }
      }
    }

    /* what the game should show: the uploaded picture first, then the picked
       photo, then nothing (the game keeps its own scene) */
    function current() {
      if (state.image && state.image.src) return { kind: 'upload', src: state.image.src };
      var p = state.id ? photoById(state.id) : null;
      if (p) return { kind: 'photo', src: '../assets/images/photos/' + p.file, name: p.name, id: p.id };
      return null;
    }

    function panel(stageEl) {
      var setupEl = stageEl.querySelector('.setup');
      if (!setupEl || !PHOTOS.length) return;
      injectCss();

      var cats = [['all', 'All pictures']], seen = {};
      PHOTOS.forEach(function (p) {
        if (!seen[p.category]) { seen[p.category] = 1; cats.push([p.category, CAT_LABEL[p.category] || p.category]); }
      });

      var card = document.createElement('section');
      card.className = 'pp-card';
      card.id = 'ppCard';
      card.innerHTML =
        '<span class="kicker">' + U.esc(kicker) + '</span>' +
        '<h2 class="pp-title">' + U.esc(title) + '</h2>' +
        '<p class="hint">' + U.esc(hintText) + '</p>' +
        '<div class="pp-chips" id="ppChips"></div>' +
        '<div class="pp-grid" id="ppGrid"></div>' +
        '<p class="pp-now" id="ppNow"></p>' +
        '<div class="pp-pic">' +
          '<span class="lbl">Your own picture (optional)</span>' +
          '<p class="hint" style="margin:0 0 10px">' + U.esc(uploadHint) + '</p>' +
          '<input id="ppFile" type="file" accept="image/*" hidden>' +
          '<label class="pp-pick" id="ppPick" for="ppFile">Choose a picture</label>' +
          '<div class="pp-pic-prev" id="ppPrev"></div>' +
        '</div>';

      var foot = setupEl.querySelector('.setup-foot');
      setupEl.insertBefore(card, foot || null);

      var chipsEl = card.querySelector('#ppChips');
      var gridEl = card.querySelector('#ppGrid');
      var nowEl = card.querySelector('#ppNow');
      var prevEl = card.querySelector('#ppPrev');
      var filter = 'all';

      function render() {
        chipsEl.innerHTML = cats.map(function (c) {
          return '<button type="button" class="chip' + (filter === c[0] ? ' on' : '') + '" data-cat="' + c[0] + '">' + U.esc(c[1]) + '</button>';
        }).join('');
        var list = PHOTOS.filter(function (p) { return filter === 'all' || p.category === filter; });
        var html = '<button type="button" class="pp-tile pp-rand' + (state.id ? '' : ' on') + '" data-pick="" aria-pressed="' + (state.id ? 'false' : 'true') + '">' + noneLabel + '</button>';
        html += list.map(function (p) {
          return '<button type="button" class="pp-tile' + (state.id === p.id ? ' on' : '') + '" data-pick="' + p.id + '" aria-pressed="' + (state.id === p.id ? 'true' : 'false') + '">' +
            '<img loading="lazy" width="1080" height="675" src="../assets/images/photos/' + p.file + '" alt="' + U.esc(p.name) + '">' +
            '<span>' + U.esc(p.name) + '</span></button>';
        }).join('');
        gridEl.innerHTML = html;
        var p = state.id ? photoById(state.id) : null;
        var now = p
          ? 'This picture will be used: <b>' + U.esc(p.name) + '</b>.'
          : 'No photo chosen: the game plays exactly as it always does.';
        if (state.image) now += ' <span style="color:var(--accent)">Your uploaded picture is used instead.</span>';
        nowEl.innerHTML = now;
        renderPic();
      }

      function renderPic() {
        var pick = card.querySelector('#ppPick');
        if (!state.image) {
          prevEl.className = 'pp-pic-prev';
          prevEl.innerHTML = '';
          if (pick) { pick.classList.remove('has'); pick.textContent = 'Choose a picture'; }
          return;
        }
        if (pick) { pick.classList.add('has'); pick.textContent = 'Change picture'; }
        prevEl.className = 'pp-pic-prev on';
        prevEl.innerHTML = '<img alt="your picture" src="' + state.image.src + '">' +
          '<button type="button" id="ppPicDel">Remove picture</button>';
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
        state.id = id && photoById(id) ? id : '';
        save();
        render();
        UI.sound.tap();
        var p = state.id ? photoById(state.id) : null;
        if (p) UI.toast('Picture: ' + p.name, 'good');
        else UI.toast('No photo: the game plays as it always does');
      });

      card.querySelector('#ppFile').addEventListener('change', function () {
        var f = this.files && this.files[0];
        if (!f) return;
        var self = this;
        shrink(f, function (src) {
          if (!src) { UI.toast('That picture could not be read', 'bad'); return; }
          state.image = { src: src };
          var saved = save();
          render();
          UI.toast(saved === 'ok' ? 'Your picture is ready' : 'Picture ready for this lesson only', saved === 'ok' ? 'good' : 'bad');
          self.value = '';
        });
      });

      prevEl.addEventListener('click', function (e) {
        if (!e.target.closest('#ppPicDel')) return;
        state.image = null;
        save();
        render();
        UI.toast('Your picture was removed');
      });

      render();
    }

    return {
      panel: panel,
      current: current,
      photoName: function () { var p = state.id ? photoById(state.id) : null; return p ? p.name : ''; },
      hasUpload: function () { return !!(state.image && state.image.src); }
    };
  }

  window.DLPP = { create: create };
})();
