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
    var A = e.accent, W = e.warm;
    var s = '<svg class="room-scene" viewBox="0 0 1000 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs>' + g(id + '-wall', [[0, e.wall[0]], [1, e.wall[1]]]) +
      g(id + '-floor', [[0, e.floor[0]], [1, e.floor[1]]]) +
      '<radialGradient id="' + id + '-beam" cx=".5" cy="0" r=".9">' +
      '<stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + id + '-lamp" cx=".5" cy=".5" r=".5">' +
      '<stop offset="0" stop-color="#FFF3D9" stop-opacity=".95"/><stop offset="1" stop-color="#FFF3D9" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + id + '-vign" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#0A3A72" stop-opacity=".10"/><stop offset=".45" stop-color="#0A3A72" stop-opacity="0"/>' +
      '<stop offset="1" stop-color="#0A3A72" stop-opacity=".14"/></linearGradient></defs>' +

      '<rect x="0" y="0" width="1000" height="360" fill="url(#' + id + '-wall)"/>' +
      texture(e.motif, A) +

      '<g stroke="' + A + '" fill="none">' +
      '<path d="M0 58H1000" stroke-opacity=".16" stroke-width="3"/>' +
      '<path d="M0 212H1000" stroke-opacity=".26" stroke-width="5"/>' +
      '<path d="M0 226H1000" stroke-opacity=".14" stroke-width="2"/>' +
      '</g>' +
      '<g stroke="' + A + '" stroke-opacity=".13" stroke-width="2">' +
      '<path d="M90 226V352M180 226V352M270 226V352M360 226V352M450 226V352M540 226V352M630 226V352M720 226V352M810 226V352M900 226V352"/>' +
      '</g>' +

      '<rect x="0" y="350" width="1000" height="16" fill="' + A + '" opacity=".2"/>' +
      '<rect x="0" y="366" width="1000" height="194" fill="url(#' + id + '-floor)"/>' +
      '<g stroke="' + A + '" stroke-opacity=".22" stroke-width="2">' +
      '<path d="M0 366H1000M120 560L330 366M400 560L470 366M600 560L530 366M880 560L670 366"/>' +
      '<path d="M0 430H1000" stroke-opacity=".13"/><path d="M0 500H1000" stroke-opacity=".11"/>' +
      '<path d="M0 548H1000" stroke-opacity=".1"/></g>' +

      '<path d="M296 424 L648 424 L716 528 L228 528Z" fill="' + A + '" opacity=".13"/>' +
      '<path d="M310 432 L636 432 L694 520 L252 520Z" fill="none" stroke="' + A + '" stroke-opacity=".26" stroke-width="3"/>' +
      '<g stroke="' + W + '" stroke-opacity=".3" stroke-width="3" fill="none">' +
      '<path d="M330 440l28 32-28 32-28-32z"/><path d="M596 440l28 32-28 32-28-32z"/></g>' +

      '<g>' +
      '<rect x="628" y="86" width="168" height="180" rx="10" fill="#fff" opacity=".8"/>' +
      '<rect x="628" y="86" width="168" height="180" rx="10" fill="none" stroke="' + A + '" stroke-opacity=".45" stroke-width="5"/>' +
      '<path d="M712 86v180M628 176h168" stroke="' + A + '" stroke-opacity=".4" stroke-width="4"/>' +
      '<path d="M628 266 L560 560 L860 560 L796 266Z" fill="url(#' + id + '-beam)" opacity=".45"/>' +
      '<rect x="616" y="262" width="192" height="12" rx="5" fill="#fff" opacity=".9"/>' +
      '<rect x="616" y="262" width="192" height="12" rx="5" fill="none" stroke="' + A + '" stroke-opacity=".3" stroke-width="2"/>' +
      '<path d="M606 74h34v192h-34z" fill="' + A + '" opacity=".14"/>' +
      '<path d="M784 74h34v192h-34z" fill="' + A + '" opacity=".14"/>' +
      '</g>' +

      '<g fill="#fff" stroke="' + A + '" stroke-opacity=".45" stroke-width="4">' +
      '<rect x="92" y="96" width="104" height="78" rx="6"/>' +
      '<rect x="214" y="120" width="70" height="54" rx="5"/>' +
      '<rect x="700" y="300" width="64" height="46" rx="4"/>' +
      '<rect x="872" y="120" width="88" height="66" rx="5"/></g>' +
      '<g fill="' + A + '" opacity=".28"><rect x="106" y="112" width="76" height="8" rx="4"/><rect x="106" y="130" width="52" height="8" rx="4"/>' +
      '<rect x="226" y="136" width="46" height="7" rx="3.5"/><rect x="712" y="312" width="40" height="6" rx="3"/>' +
      '<rect x="884" y="136" width="62" height="6" rx="3"/><rect x="884" y="150" width="44" height="6" rx="3"/><rect x="884" y="164" width="54" height="6" rx="3"/></g>' +

      '<g><circle cx="326" cy="118" r="27" fill="#fff" opacity=".95"/>' +
      '<circle cx="326" cy="118" r="27" fill="none" stroke="' + A + '" stroke-opacity=".4" stroke-width="4"/>' +
      '<path d="M326 118V100M326 118l13 9" stroke="' + A + '" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/></g>' +

      '<rect x="352" y="120" width="230" height="10" rx="4" fill="' + A + '" opacity=".35"/>' +
      '<g fill="' + W + '" opacity=".8"><rect x="366" y="86" width="14" height="34" rx="2"/><rect x="386" y="92" width="12" height="28" rx="2"/>' +
      '<rect x="404" y="80" width="16" height="40" rx="2"/><rect x="426" y="94" width="12" height="26" rx="2"/>' +
      '<rect x="444" y="86" width="14" height="34" rx="2"/></g>' +
      '<g fill="' + A + '" opacity=".35"><rect x="474" y="92" width="12" height="28" rx="2"/><rect x="492" y="84" width="16" height="36" rx="2"/>' +
      '<rect x="514" y="96" width="12" height="24" rx="2"/><rect x="532" y="88" width="14" height="32" rx="2"/></g>' +

      '<g><rect x="10" y="236" width="150" height="112" rx="8" fill="#fff" opacity=".9"/>' +
      '<rect x="10" y="236" width="150" height="112" rx="8" fill="none" stroke="' + A + '" stroke-opacity=".35" stroke-width="3"/>' +
      '<path d="M14 272H156M14 308H156" stroke="' + A + '" stroke-opacity=".28" stroke-width="3"/>' +
      '<g fill="' + W + '" opacity=".7"><rect x="24" y="244" width="10" height="26" rx="2"/><rect x="38" y="248" width="9" height="22" rx="2"/>' +
      '<rect x="51" y="242" width="12" height="28" rx="2"/></g>' +
      '<g fill="' + A + '" opacity=".3"><rect x="70" y="248" width="10" height="22" rx="2"/><rect x="84" y="244" width="11" height="26" rx="2"/>' +
      '<rect x="100" y="250" width="9" height="20" rx="2"/></g>' +
      '<g fill="' + A + '" opacity=".26"><rect x="26" y="280" width="10" height="26" rx="2"/><rect x="40" y="284" width="9" height="22" rx="2"/>' +
      '<rect x="53" y="278" width="12" height="28" rx="2"/></g>' +
      '<g fill="' + W + '" opacity=".55"><rect x="74" y="284" width="10" height="22" rx="2"/><rect x="88" y="280" width="11" height="26" rx="2"/></g>' +
      '<rect x="112" y="284" width="30" height="22" rx="4" fill="' + A + '" opacity=".16"/></g>' +

      '<circle cx="566" cy="322" r="86" fill="url(#' + id + '-lamp)" opacity=".5"/>' +
      '<g><path d="M536 336h60l-9-38h-42z" fill="' + W + '" opacity=".55"/>' +
      '<path d="M536 336h60l-9-38h-42z" fill="none" stroke="' + W + '" stroke-opacity=".6" stroke-width="3"/>' +
      '<rect x="562" y="336" width="8" height="146" rx="4" fill="' + A + '" opacity=".45"/>' +
      '<ellipse cx="566" cy="484" rx="26" ry="8" fill="' + A + '" opacity=".4"/></g>' +

      '<g><rect x="700" y="424" width="108" height="12" rx="5" fill="' + A + '" opacity=".45"/>' +
      '<rect x="712" y="436" width="10" height="76" fill="' + A + '" opacity=".32"/>' +
      '<rect x="786" y="436" width="10" height="76" fill="' + A + '" opacity=".32"/>' +
      '<rect x="744" y="400" width="26" height="24" rx="5" fill="#fff" opacity=".95"/>' +
      '<rect x="744" y="400" width="26" height="24" rx="5" fill="none" stroke="' + A + '" stroke-opacity=".35" stroke-width="2"/>' +
      '<path d="M770 406h9a7 7 0 0 1 0 13h-9" fill="none" stroke="' + A + '" stroke-opacity=".35" stroke-width="2"/></g>' +

      '<g><path d="M600 512h52l-7-44h-38z" fill="' + W + '" opacity=".45"/>' +
      '<path d="M626 468c-14 0-22-12-24-24 12 0 22 8 24 24zM626 468c14 0 22-12 24-24-12 0-22 8-24 24zM626 468v-34" fill="none" stroke="' + A + '" stroke-opacity=".45" stroke-width="3"/></g>' +

      '<g>' +
      '<rect x="150" y="380" width="220" height="16" rx="6" fill="' + A + '" opacity=".55"/>' +
      '<rect x="166" y="396" width="14" height="86" fill="' + A + '" opacity=".4"/>' +
      '<rect x="340" y="396" width="14" height="86" fill="' + A + '" opacity=".4"/>' +
      '<rect x="400" y="376" width="12" height="96" rx="5" fill="' + A + '" opacity=".4"/>' +
      '<rect x="470" y="376" width="12" height="96" rx="5" fill="' + A + '" opacity=".4"/>' +
      '<rect x="400" y="372" width="82" height="16" rx="6" fill="' + A + '" opacity=".5"/>' +
      '<rect x="396" y="428" width="90" height="14" rx="6" fill="' + A + '" opacity=".5"/>' +
      '<rect x="402" y="442" width="10" height="34" rx="4" fill="' + A + '" opacity=".32"/>' +
      '<rect x="472" y="442" width="10" height="34" rx="4" fill="' + A + '" opacity=".32"/>' +
      '</g>' +

      '<g fill="#0A3A72" opacity=".08"><ellipse cx="260" cy="486" rx="150" ry="26"/>' +
      '<ellipse cx="86" cy="352" rx="86" ry="12"/><ellipse cx="754" cy="516" rx="64" ry="12"/>' +
      '<ellipse cx="626" cy="518" rx="42" ry="10"/></g>' +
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
      '<path d="M300 0 L200 420 L400 420Z" fill="url(#' + id + ')" opacity=".55"/>' +
      '<path d="M700 0 L600 420 L800 420Z" fill="url(#' + id + ')" opacity=".55"/>' +
      '<g fill="#194CA7" opacity=".14"><rect x="292" y="0" width="16" height="26" rx="6"/><rect x="692" y="0" width="16" height="26" rx="6"/></g>' +
      '<g fill="#0A3A72" opacity=".14">' +
      '<circle cx="70" cy="404" r="22"/><circle cx="160" cy="412" r="24"/><circle cx="250" cy="404" r="20"/>' +
      '<circle cx="760" cy="408" r="22"/><circle cx="850" cy="404" r="20"/><circle cx="930" cy="412" r="23"/></g>' +
      '<g fill="#D5931E" opacity=".35"><circle cx="120" cy="330" r="4"/><circle cx="300" cy="336" r="4"/><circle cx="700" cy="336" r="4"/><circle cx="880" cy="330" r="4"/></g>' +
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
      '<path d="M0 46 q250 40 500 6 q250 -34 500 4" fill="none" stroke="#D64C3F" stroke-opacity=".28" stroke-width="3"/>' +
      '<g fill="#D5931E" opacity=".35"><path d="M120 56l12 22-24 0z"/><path d="M320 66l12 22-24 0z"/><path d="M520 62l12 22-24 0z"/><path d="M720 58l12 22-24 0z"/><path d="M900 58l12 22-24 0z"/></g>' +
      '<g><rect x="16" y="210" width="150" height="14" rx="5" fill="#D64C3F" opacity=".22"/>' +
      '<rect x="34" y="176" width="40" height="34" rx="6" fill="#fff" opacity=".9" stroke="#D64C3F" stroke-opacity=".3" stroke-width="3"/>' +
      '<rect x="84" y="184" width="32" height="26" rx="6" fill="#fff" opacity=".9" stroke="#D5931E" stroke-opacity=".45" stroke-width="3"/>' +
      '<rect x="126" y="172" width="34" height="38" rx="6" fill="#fff" opacity=".9" stroke="#D64C3F" stroke-opacity=".3" stroke-width="3"/>' +
      '<rect x="16" y="264" width="150" height="12" rx="5" fill="#D64C3F" opacity=".16"/>' +
      '<rect x="40" y="238" width="30" height="26" rx="5" fill="#fff" opacity=".85" stroke="#D5931E" stroke-opacity=".4" stroke-width="3"/>' +
      '<rect x="88" y="234" width="38" height="30" rx="6" fill="#fff" opacity=".85" stroke="#D64C3F" stroke-opacity=".28" stroke-width="3"/></g>' +
      '<g><path d="M840 0v70" stroke="#D5931E" stroke-opacity=".45" stroke-width="4"/>' +
      '<path d="M806 112h68l-14-42h-40z" fill="#D5931E" opacity=".4"/>' +
      '<circle cx="840" cy="120" r="46" fill="#FFF3D9" opacity=".55"/></g>' +
      '<ellipse cx="500" cy="360" rx="300" ry="34" fill="#D64C3F" opacity=".1"/>' +
      '<g stroke="#D64C3F" stroke-opacity=".12" stroke-width="2"><path d="M0 340h1000M0 380h1000M0 410h1000"/></g>' +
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
      '<g><rect x="18" y="200" width="132" height="160" rx="8" fill="#fff" opacity=".75" stroke="#2E9E63" stroke-opacity=".28" stroke-width="3"/>' +
      '<path d="M22 254H146M22 306H146" stroke="#2E9E63" stroke-opacity=".22" stroke-width="3"/>' +
      '<g fill="#2E9E63" opacity=".22"><rect x="30" y="212" width="10" height="40" rx="2"/><rect x="44" y="218" width="9" height="34" rx="2"/><rect x="57" y="208" width="12" height="44" rx="2"/><rect x="73" y="216" width="10" height="36" rx="2"/><rect x="87" y="210" width="11" height="42" rx="2"/></g>' +
      '<g fill="#D5931E" opacity=".3"><rect x="34" y="262" width="10" height="42" rx="2"/><rect x="48" y="268" width="9" height="36" rx="2"/><rect x="61" y="260" width="12" height="44" rx="2"/><rect x="77" y="266" width="10" height="38" rx="2"/></g>' +
      '<g fill="#1C6EEE" opacity=".2"><rect x="38" y="314" width="10" height="40" rx="2"/><rect x="52" y="320" width="9" height="34" rx="2"/><rect x="65" y="312" width="12" height="42" rx="2"/></g></g>' +
      '<g><path d="M928 356h44l-6-34h-32z" fill="#D5931E" opacity=".32"/>' +
      '<path d="M950 322c-12 0-19-10-20-20 10 0 18 7 20 20zM950 322c12 0 19-10 20-20-10 0-18 7-20 20zM950 322v-28" fill="none" stroke="#2E9E63" stroke-opacity=".45" stroke-width="3"/></g>' +
      '<path d="M0 366h1000v54H0z" fill="#2E9E63" opacity=".08"/>' +
      '<ellipse cx="500" cy="392" rx="280" ry="26" fill="#2E9E63" opacity=".1"/>' +
      '<g stroke="#2E9E63" stroke-opacity=".14" stroke-width="2"><path d="M0 392h1000M0 408h1000"/></g>' +
      '</svg>';
  }

  window.DLG_STAGES = { escape: escape, millionaire: millionaire, mystery: mystery, memory: memory };
})();
