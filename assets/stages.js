/* DR. LANGUAGES - drawn stage scenes.
   Each game gets a real illustrated set behind its play area, in the light palette. */
(function () {
  'use strict';

  function g(id, stops) {
    var s = '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">';
    stops.forEach(function (st) { s += '<stop offset="' + st[0] + '" stop-color="' + st[1] + '"/>'; });
    return s + '</linearGradient>';
  }

  var ENVS = {
    cellar: {
      wall: ['#EAF2FF', '#CFE3FF'], floor: ['#C6DAF7', '#AEC9EF'],
      accent: '#1C6EEE', warm: '#D5931E', motif: 'stone'
    },
    library: {
      wall: ['#FFF7E4', '#FFF3D9'], floor: ['#F0DFBC', '#E0C79B'],
      accent: '#B9761A', warm: '#C4801A', motif: 'wood'
    },
    lab: {
      wall: ['#EDF4FF', '#E3D8FF'], floor: ['#D8CCFA', '#C4B4F0'],
      accent: '#194CA7', warm: '#17AAA0', motif: 'tile'
    },
    attic: {
      wall: ['#FFF1E6', '#FFF1E6'], floor: ['#F0C8B8', '#DDAE97'],
      accent: '#D64C3F', warm: '#D5931E', motif: 'plank'
    },
    vault: {
      wall: ['#EEFAF3', '#CFF0E0'], floor: ['#BEE6D3', '#A6D9C2'],
      accent: '#1F8B5A', warm: '#D5931E', motif: 'steel'
    }
  };

  function texture(kind, c) {
    var out = '';
    if (kind === 'stone') {
      out += '<g stroke="' + c + '" stroke-opacity=".22" stroke-width="2" fill="none">';
      for (var y = 40; y < 340; y += 46) {
        out += '<path d="M0 ' + y + 'H1000"/>';
        for (var x = (y / 46 % 2 ? 60 : 0); x < 1000; x += 120) out += '<path d="M' + x + ' ' + y + 'v46"/>';
      }
      return out + '</g>';
    }
    if (kind === 'wood') {
      out += '<g stroke="' + c + '" stroke-opacity=".22" stroke-width="2" fill="none">';
      for (var i = 0; i < 1000; i += 86) out += '<path d="M' + i + ' 0V340"/>';
      for (var y2 = 60; y2 < 340; y2 += 96) out += '<path d="M0 ' + y2 + 'H1000"/>';
      return out + '</g>';
    }
    if (kind === 'tile') {
      out += '<g stroke="' + c + '" stroke-opacity=".2" stroke-width="2" fill="none">';
      for (var x2 = 0; x2 < 1000; x2 += 74) out += '<path d="M' + x2 + ' 0V340"/>';
      for (var y3 = 0; y3 < 340; y3 += 74) out += '<path d="M0 ' + y3 + 'H1000"/>';
      return out + '</g>';
    }
    if (kind === 'plank') {
      out += '<g stroke="' + c + '" stroke-opacity=".24" stroke-width="3" fill="none">';
      for (var y4 = 30; y4 < 340; y4 += 58) out += '<path d="M0 ' + y4 + 'L1000 ' + (y4 - 10) + '"/>';
      return out + '</g>';
    }
    out += '<g stroke="' + c + '" stroke-opacity=".18" stroke-width="2" fill="none">';
    for (var x3 = 0; x3 < 1000; x3 += 110) out += '<path d="M' + x3 + ' 0V340"/>';
    for (var y5 = 0; y5 < 340; y5 += 110) out += '<path d="M0 ' + y5 + 'H1000"/>';
    return out + '</g>';
  }

  /* ---------- one escape room ---------- */
  function escape(envId) {
    var e = ENVS[envId] || ENVS.cellar;
    var id = 'esc-' + envId;
    var s = '<svg class="room-scene" viewBox="0 0 1000 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs>' + g(id + '-wall', [[0, e.wall[0]], [1, e.wall[1]]]) +
      g(id + '-floor', [[0, e.floor[0]], [1, e.floor[1]]]) +
      '<radialGradient id="' + id + '-beam" cx=".5" cy="0" r=".9">' +
      '<stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + id + '-vign" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#0A3A72" stop-opacity=".10"/><stop offset=".45" stop-color="#0A3A72" stop-opacity="0"/>' +
      '<stop offset="1" stop-color="#0A3A72" stop-opacity=".14"/></linearGradient></defs>' +
      /* wall */
      '<rect x="0" y="0" width="1000" height="360" fill="url(#' + id + '-wall)"/>' +
      texture(e.motif, e.accent) +
      /* skirting + floor */
      '<rect x="0" y="352" width="1000" height="14" fill="' + e.accent + '" opacity=".18"/>' +
      '<rect x="0" y="366" width="1000" height="194" fill="url(#' + id + '-floor)"/>' +
      '<g stroke="' + e.accent + '" stroke-opacity=".2" stroke-width="2">' +
      '<path d="M0 366H1000M120 560L330 366M400 560L470 366M600 560L530 366M880 560L670 366"/>' +
      '<path d="M0 430H1000" stroke-opacity=".12"/><path d="M0 500H1000" stroke-opacity=".1"/></g>' +
      /* rug */
      '<ellipse cx="470" cy="486" rx="240" ry="58" fill="' + e.accent + '" opacity=".16"/>' +
      '<ellipse cx="470" cy="486" rx="190" ry="42" fill="none" stroke="' + e.accent + '" stroke-opacity=".3" stroke-width="3"/>' +
      /* window with light */
      '<g>' +
      '<rect x="628" y="86" width="168" height="180" rx="10" fill="#fff" opacity=".75"/>' +
      '<rect x="628" y="86" width="168" height="180" rx="10" fill="none" stroke="' + e.accent + '" stroke-opacity=".45" stroke-width="5"/>' +
      '<path d="M712 86v180M628 176h168" stroke="' + e.accent + '" stroke-opacity=".4" stroke-width="4"/>' +
      '<path d="M628 266 L560 560 L860 560 L796 266Z" fill="url(#' + id + '-beam)" opacity=".5"/>' +
      '</g>' +
      /* frames on the wall */
      '<g fill="#fff" stroke="' + e.accent + '" stroke-opacity=".45" stroke-width="4">' +
      '<rect x="92" y="96" width="104" height="78" rx="6"/>' +
      '<rect x="214" y="120" width="70" height="54" rx="5"/></g>' +
      '<g fill="' + e.accent + '" opacity=".28"><rect x="106" y="112" width="76" height="8" rx="4"/><rect x="106" y="130" width="52" height="8" rx="4"/>' +
      '<rect x="226" y="136" width="46" height="7" rx="3.5"/></g>' +
      /* shelf with books */
      '<rect x="330" y="120" width="230" height="10" rx="4" fill="' + e.accent + '" opacity=".35"/>' +
      '<g fill="' + e.warm + '" opacity=".8"><rect x="344" y="86" width="14" height="34" rx="2"/><rect x="364" y="92" width="12" height="28" rx="2"/>' +
      '<rect x="382" y="80" width="16" height="40" rx="2"/><rect x="404" y="94" width="12" height="26" rx="2"/>' +
      '<rect x="422" y="86" width="14" height="34" rx="2"/></g>' +
      '<g fill="' + e.accent + '" opacity=".35"><rect x="452" y="92" width="12" height="28" rx="2"/><rect x="470" y="84" width="16" height="36" rx="2"/>' +
      '<rect x="492" y="96" width="12" height="24" rx="2"/><rect x="510" y="88" width="14" height="32" rx="2"/></g>' +
      /* table + chair */
      '<g>' +
      '<rect x="150" y="380" width="220" height="16" rx="6" fill="' + e.accent + '" opacity=".55"/>' +
      '<rect x="166" y="396" width="14" height="86" fill="' + e.accent + '" opacity=".4"/>' +
      '<rect x="340" y="396" width="14" height="86" fill="' + e.accent + '" opacity=".4"/>' +
      '<rect x="410" y="404" width="16" height="70" rx="6" fill="' + e.accent + '" opacity=".35"/>' +
      '<rect x="404" y="436" width="86" height="12" rx="5" fill="' + e.accent + '" opacity=".45"/>' +
      '<rect x="470" y="404" width="14" height="70" rx="6" fill="' + e.accent + '" opacity=".35"/>' +
      '</g>' +
      /* shadows + vignette */
      '<ellipse cx="260" cy="486" rx="150" ry="26" fill="#0A3A72" opacity=".10"/>' +
      '<rect x="0" y="0" width="1000" height="560" fill="url(#' + id + '-vign)"/>' +
      '</svg>';
    return s;
  }

  /* ---------- millionaire studio ---------- */
  function millionaire() {
    var id = 'mil-stage';
    return '<svg class="stage-scene" viewBox="0 0 1000 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs><radialGradient id="' + id + '" cx=".5" cy="0" r=".95">' +
      '<stop offset="0" stop-color="#FFF3D9" stop-opacity=".95"/><stop offset="1" stop-color="#F2F7FD" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + id + '-2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EAF1FB"/><stop offset="1" stop-color="#F2F7FD"/></linearGradient></defs>' +
      '<rect width="1000" height="420" fill="url(#' + id + '-2)"/>' +
      '<path d="M330 0 L250 420 L750 420 L670 0Z" fill="url(#' + id + ')"/>' +
      '<g fill="#D5931E" opacity=".5"><circle cx="120" cy="60" r="9"/><circle cx="200" cy="34" r="6"/><circle cx="880" cy="54" r="9"/><circle cx="800" cy="30" r="6"/></g>' +
      '<g fill="#194CA7" opacity=".22"><rect x="40" y="250" width="18" height="170" rx="9"/><rect x="942" y="250" width="18" height="170" rx="9"/></g>' +
      '<g fill="#0A3A72" opacity=".10"><circle cx="150" cy="392" r="26"/><circle cx="230" cy="404" r="30"/><circle cx="760" cy="400" r="28"/><circle cx="850" cy="390" r="24"/></g>' +
      '<path d="M0 420 h1000 v-40 q-500 -50 -1000 0Z" fill="#FFFFFF" opacity=".55"/>' +
      '</svg>';
  }

  /* ---------- mystery boxes table ---------- */
  function mystery() {
    var id = 'mb-stage';
    return '<svg class="stage-scene" viewBox="0 0 1000 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs><radialGradient id="' + id + '" cx=".5" cy=".1" r=".9">' +
      '<stop offset="0" stop-color="#FFF1E6" stop-opacity=".95"/><stop offset="1" stop-color="#F4F9FF" stop-opacity="0"/></radialGradient></defs>' +
      '<rect width="1000" height="420" fill="#F4F9FF"/>' +
      '<rect width="1000" height="420" fill="url(#' + id + ')"/>' +
      '<g fill="#D64C3F" opacity=".12"><circle cx="90" cy="80" r="40"/><circle cx="910" cy="110" r="52"/></g>' +
      '<g fill="#D5931E" opacity=".35"><circle cx="180" cy="60" r="7"/><circle cx="820" cy="48" r="8"/><circle cx="500" cy="30" r="6"/></g>' +
      '<path d="M0 300 h1000 v120 H0Z" fill="#FFF1E6"/>' +
      '<path d="M0 300 h1000" stroke="#D64C3F" stroke-opacity=".25" stroke-width="4"/>' +
      '</svg>';
  }

  /* ---------- what's missing memory screen ---------- */
  function memory() {
    var id = 'wm-stage';
    return '<svg class="stage-scene" viewBox="0 0 1000 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs><radialGradient id="' + id + '" cx=".5" cy=".2" r=".85">' +
      '<stop offset="0" stop-color="#DFF7EA" stop-opacity=".95"/><stop offset="1" stop-color="#F4F9FF" stop-opacity="0"/></radialGradient></defs>' +
      '<rect width="1000" height="420" fill="#F4F9FF"/>' +
      '<rect width="1000" height="420" fill="url(#' + id + ')"/>' +
      '<g stroke="#2E9E63" stroke-opacity=".18" stroke-width="2" fill="none">' +
      '<path d="M0 90h1000M0 180h1000M0 270h1000M0 360h1000"/></g>' +
      '<g fill="#1C6EEE" opacity=".18"><circle cx="110" cy="120" r="34"/><circle cx="900" cy="150" r="26"/></g>' +
      '<g fill="#D5931E" opacity=".5"><circle cx="160" cy="330" r="8"/><circle cx="860" cy="320" r="6"/></g>' +
      '<g stroke="#17AAA0" stroke-opacity=".35" stroke-width="3" fill="none">' +
      '<circle cx="860" cy="86" r="30"/><path d="M860 66v22l16 10"/></g>' +
      '</svg>';
  }

  window.DLG_STAGES = { escape: escape, millionaire: millionaire, mystery: mystery, memory: memory };
})();
