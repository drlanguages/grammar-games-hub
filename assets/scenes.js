/* DR. LANGUAGES - illustration library for Picture Reveal.
   Hand-drawn SVG scenes, one per content family. No external images, so the
   games work offline in class. */
(function () {
  'use strict';

  function wrap(id, inner, sky1, sky2) {
    return '<svg class="scene-svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + id + '">' +
      '<defs><linearGradient id="sky-' + id + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="' + sky1 + '"/><stop offset="1" stop-color="' + sky2 + '"/></linearGradient></defs>' +
      '<rect width="800" height="500" fill="url(#sky-' + id + ')"/>' + inner + '</svg>';
  }

  var S = {};

  S.office = {
    label: 'the office',
    speaking: 'Describe this office: what is on the desk, what the person is doing, and one thing you would change about the room.',
    svg: wrap('office', [
      '<circle cx="660" cy="96" r="54" fill="#ffd98a" opacity=".55"/>',
      '<rect x="0" y="330" width="800" height="170" fill="#12203a"/>',
      '<rect x="60" y="150" width="240" height="180" rx="8" fill="#1b2f52"/>',
      '<rect x="74" y="164" width="100" height="72" rx="4" fill="#2f6bff" opacity=".55"/>',
      '<rect x="184" y="164" width="100" height="72" rx="4" fill="#3aa0ff" opacity=".45"/>',
      '<rect x="74" y="246" width="100" height="70" rx="4" fill="#3aa0ff" opacity=".3"/>',
      '<rect x="184" y="246" width="100" height="70" rx="4" fill="#2f6bff" opacity=".35"/>',
      '<rect x="360" y="190" width="380" height="140" rx="10" fill="#16233d"/>',
      '<rect x="380" y="120" width="150" height="96" rx="6" fill="#0b1120" stroke="#3aa0ff" stroke-width="3"/>',
      '<rect x="392" y="132" width="126" height="72" rx="3" fill="#3aa0ff" opacity=".22"/>',
      '<rect x="410" y="146" width="60" height="6" rx="3" fill="#6ff0d1" opacity=".8"/>',
      '<rect x="410" y="160" width="86" height="6" rx="3" fill="#3aa0ff" opacity=".6"/>',
      '<rect x="410" y="174" width="44" height="6" rx="3" fill="#3aa0ff" opacity=".4"/>',
      '<rect x="560" y="250" width="150" height="10" rx="5" fill="#ffc94d" opacity=".8"/>',
      '<circle cx="600" cy="222" r="16" fill="#ffc94d" opacity=".9"/>',
      '<path d="M520 190 q18 -26 36 0" stroke="#34d399" stroke-width="5" fill="none"/>',
      '<rect x="700" y="300" width="70" height="150" rx="6" fill="#1b2f52"/>',
      '<rect x="716" y="330" width="38" height="10" rx="5" fill="#ffc94d" opacity=".5"/>',
      '<circle cx="470" cy="360" r="26" fill="#ffd7b0"/>',
      '<path d="M420 500 q0 -110 50 -120 q50 10 50 120 Z" fill="#2f6bff" opacity=".9"/>'
    ].join(''), '#0b1836', '#1b2b4d')
  };

  S.classroom = {
    label: 'the classroom',
    speaking: 'Talk about a class you remember. What was on the board, who was in the room, and what you learned there?',
    svg: wrap('classroom', [
      '<rect x="0" y="360" width="800" height="140" fill="#141d2e"/>',
      '<rect x="90" y="80" width="420" height="220" rx="10" fill="#0f2a24" stroke="#34d399" stroke-width="4"/>',
      '<rect x="118" y="112" width="180" height="9" rx="4" fill="#6ff0d1" opacity=".8"/>',
      '<rect x="118" y="136" width="300" height="9" rx="4" fill="#6ff0d1" opacity=".45"/>',
      '<rect x="118" y="160" width="240" height="9" rx="4" fill="#6ff0d1" opacity=".6"/>',
      '<rect x="118" y="184" width="330" height="9" rx="4" fill="#6ff0d1" opacity=".3"/>',
      '<rect x="118" y="208" width="150" height="9" rx="4" fill="#ffc94d" opacity=".7"/>',
      '<g fill="#3aa0ff" opacity=".85">',
      '<rect x="556" y="120" width="26" height="86" rx="3"/><rect x="588" y="140" width="20" height="66" rx="3"/>',
      '<rect x="614" y="106" width="30" height="100" rx="3"/><rect x="650" y="150" width="18" height="56" rx="3"/>',
      '<rect x="674" y="128" width="24" height="78" rx="3"/></g>',
      '<rect x="548" y="206" width="160" height="8" rx="4" fill="#ffc94d" opacity=".7"/>',
      '<rect x="150" y="330" width="230" height="18" rx="6" fill="#243352"/>',
      '<rect x="176" y="348" width="12" height="60" fill="#1b2740"/><rect x="342" y="348" width="12" height="60" fill="#1b2740"/>',
      '<circle cx="620" cy="300" r="24" fill="#ffd7b0"/>',
      '<path d="M580 400 q0 -70 40 -74 q40 4 40 74 Z" fill="#9b6bff" opacity=".9"/>',
      '<circle cx="300" cy="286" r="20" fill="#ffd7b0"/>',
      '<path d="M268 360 q0 -56 32 -60 q32 4 32 60 Z" fill="#34d399" opacity=".85"/>'
    ].join(''), '#0a1a1e', '#101c2e')
  };

  S.party = {
    label: 'the celebration',
    speaking: 'Describe the party in the picture, then talk about a celebration you went to: who was there and what happened.',
    svg: wrap('party', [
      '<rect x="0" y="380" width="800" height="120" fill="#1a1230"/>',
      '<circle cx="140" cy="120" r="46" fill="#ff5fa2" opacity=".85"/><circle cx="220" cy="76" r="34" fill="#ffc94d" opacity=".9"/>',
      '<circle cx="620" cy="96" r="52" fill="#9b6bff" opacity=".8"/><circle cx="700" cy="150" r="30" fill="#3aa0ff" opacity=".85"/>',
      '<path d="M140 166 q0 60 -30 90" stroke="#ff5fa2" stroke-width="2" fill="none" opacity=".5"/>',
      '<rect x="330" y="280" width="180" height="110" rx="10" fill="#ffd7b0"/>',
      '<rect x="330" y="280" width="180" height="34" rx="10" fill="#ff8fb8"/>',
      '<path d="M330 300 q90 34 180 0" stroke="#ffc94d" stroke-width="6" fill="none"/>',
      '<rect x="404" y="248" width="8" height="34" fill="#ffc94d"/><path d="M412 244 q14 4 0 14 q-14 -10 0 -14Z" fill="#ffb03a"/>',
      '<circle cx="600" cy="330" r="20" fill="#34d399" opacity=".9"/><circle cx="660" cy="352" r="14" fill="#6ff0d1" opacity=".85"/>',
      '<circle cx="250" cy="340" r="16" fill="#ffc94d" opacity=".8"/>',
      '<g fill="#ffc94d" opacity=".75"><rect x="90" y="250" width="8" height="18" rx="2" transform="rotate(18 94 259)"/>',
      '<rect x="470" y="200" width="8" height="18" rx="2" transform="rotate(-24 474 209)"/>',
      '<rect x="540" y="250" width="8" height="18" rx="2" transform="rotate(40 544 259)"/>',
      '<rect x="710" y="260" width="8" height="18" rx="2" transform="rotate(-12 714 269)"/></g>',
      '<path d="M60 420 q40 -40 80 0 t80 0" stroke="#9b6bff" stroke-width="4" fill="none" opacity=".6"/>'
    ].join(''), '#1a0f2b', '#2a1440')
  };

  S.sports = {
    label: 'the match',
    speaking: 'Talk about this match: who is playing, how the game is going, and what the player should do next.',
    svg: wrap('sports', [
      '<circle cx="640" cy="90" r="48" fill="#ffd98a" opacity=".6"/>',
      '<rect x="0" y="330" width="800" height="170" fill="#123d2a"/>',
      '<ellipse cx="400" cy="352" rx="330" ry="66" fill="none" stroke="#6ff0d1" stroke-width="3" opacity=".5"/>',
      '<ellipse cx="400" cy="352" rx="120" ry="24" fill="none" stroke="#6ff0d1" stroke-width="3" opacity=".5"/>',
      '<path d="M400 286 v132" stroke="#6ff0d1" stroke-width="3" opacity=".5"/>',
      '<circle cx="300" cy="220" r="22" fill="#ffd7b0"/>',
      '<path d="M266 330 q4 -80 34 -84 q30 4 34 84 Z" fill="#ff5fa2"/>',
      '<path d="M280 330 l-16 70 M320 330 l18 66" stroke="#ffd7b0" stroke-width="10" stroke-linecap="round"/>',
      '<circle cx="520" cy="236" r="20" fill="#ffd7b0"/>',
      '<path d="M492 330 q2 -74 28 -78 q26 4 28 78 Z" fill="#3aa0ff"/>',
      '<path d="M500 330 l-14 64 M540 330 l16 60" stroke="#ffd7b0" stroke-width="9" stroke-linecap="round"/>',
      '<circle cx="410" cy="352" r="17" fill="#fff" stroke="#0b1120" stroke-width="3"/>',
      '<path d="M410 335 l10 8 -4 12 h-12 l-4 -12Z" fill="#0b1120"/>',
      '<rect x="60" y="150" width="10" height="200" fill="#243352"/><rect x="30" y="150" width="70" height="46" rx="4" fill="#243352"/>'
    ].join(''), '#08202a', '#0e3324')
  };

  S.home = {
    label: 'the flat',
    speaking: 'Describe the room: what has been done, what is still untidy, and who usually does the housework where you live.',
    svg: wrap('home', [
      '<rect x="0" y="0" width="800" height="500" fill="#1a2338"/>',
      '<rect x="0" y="340" width="800" height="160" fill="#2a2233"/>',
      '<rect x="80" y="120" width="240" height="200" rx="8" fill="#3aa0ff" opacity=".35" stroke="#5f8fd6" stroke-width="5"/>',
      '<path d="M200 120 v200 M80 220 h240" stroke="#5f8fd6" stroke-width="5"/>',
      '<circle cx="286" cy="160" r="26" fill="#ffd98a" opacity=".7"/>',
      '<rect x="420" y="250" width="300" height="90" rx="12" fill="#3d4a6b"/>',
      '<rect x="420" y="250" width="300" height="34" rx="12" fill="#516089"/>',
      '<rect x="450" y="212" width="80" height="40" rx="6" fill="#ff5fa2" opacity=".8"/>',
      '<rect x="560" y="204" width="60" height="48" rx="6" fill="#ffc94d" opacity=".85"/>',
      '<rect x="640" y="220" width="50" height="32" rx="6" fill="#6ff0d1" opacity=".8"/>',
      '<circle cx="250" cy="400" r="30" fill="#9b6bff" opacity=".5"/>',
      '<rect x="120" y="360" width="60" height="70" rx="10" fill="#ffc94d" opacity=".6"/>',
      '<path d="M340 400 q30 -60 70 -10 q-40 40 -70 10Z" fill="#34d399" opacity=".6"/>',
      '<rect x="700" y="120" width="14" height="120" rx="7" fill="#ffc94d" opacity=".5"/>',
      '<path d="M60 340 h680" stroke="#4a5573" stroke-width="6"/>'
    ].join(''), '#151d31', '#1c2135')
  };

  S.tech = {
    label: 'the clock and the circuit',
    speaking: 'Look at the clock and the circuit. Talk about how technology changes the way you spend your time.',
    svg: wrap('tech', [
      '<circle cx="400" cy="240" r="150" fill="none" stroke="#3aa0ff" stroke-width="6" opacity=".45"/>',
      '<circle cx="400" cy="240" r="112" fill="#0c1626" stroke="#6ff0d1" stroke-width="4"/>',
      '<path d="M400 240 v-70 M400 240 l58 34" stroke="#ffc94d" stroke-width="8" stroke-linecap="round"/>',
      '<circle cx="400" cy="240" r="9" fill="#ffc94d"/>',
      '<g stroke="#3aa0ff" stroke-width="3" opacity=".6" fill="none">',
      '<path d="M120 100 h140 v60 h120"/><path d="M680 100 h-140 v60 h-120"/>',
      '<path d="M120 400 h140 v-60 h120"/><path d="M680 400 h-140 v-60 h-120"/></g>',
      '<g fill="#6ff0d1" opacity=".8"><circle cx="120" cy="100" r="7"/><circle cx="680" cy="100" r="7"/>',
      '<circle cx="120" cy="400" r="7"/><circle cx="680" cy="400" r="7"/></g>',
      '<rect x="60" y="180" width="70" height="120" rx="10" fill="#16233d" stroke="#3aa0ff" stroke-width="3"/>',
      '<rect x="670" y="180" width="70" height="120" rx="10" fill="#16233d" stroke="#9b6bff" stroke-width="3"/>',
      '<g fill="#3aa0ff" opacity=".55"><rect x="78" y="200" width="34" height="6" rx="3"/><rect x="78" y="216" width="26" height="6" rx="3"/>',
      '<rect x="78" y="232" width="40" height="6" rx="3"/></g>',
      '<g fill="#9b6bff" opacity=".55"><rect x="688" y="200" width="34" height="6" rx="3"/><rect x="688" y="216" width="40" height="6" rx="3"/>',
      '<rect x="688" y="232" width="26" height="6" rx="3"/></g>'
    ].join(''), '#071426', '#0b1a2e')
  };

  S.town = {
    label: 'the town',
    speaking: 'Describe the town: what has changed recently, what is missing, and what you would add to it.',
    svg: wrap('town', [
      '<circle cx="150" cy="100" r="40" fill="#ffd98a" opacity=".55"/>',
      '<rect x="0" y="380" width="800" height="120" fill="#0e1a2b"/>',
      '<g fill="#1b2f52">',
      '<rect x="60" y="240" width="90" height="140"/><rect x="170" y="180" width="70" height="200"/>',
      '<rect x="260" y="270" width="110" height="110"/><rect x="390" y="150" width="80" height="230"/>',
      '<rect x="490" y="230" width="120" height="150"/><rect x="630" y="200" width="90" height="180"/></g>',
      '<g fill="#ffc94d" opacity=".75">',
      '<rect x="78" y="262" width="16" height="16"/><rect x="110" y="262" width="16" height="16"/><rect x="78" y="300" width="16" height="16"/>',
      '<rect x="186" y="200" width="14" height="14"/><rect x="212" y="200" width="14" height="14"/><rect x="186" y="236" width="14" height="14"/>',
      '<rect x="410" y="172" width="18" height="18"/><rect x="436" y="172" width="18" height="18"/><rect x="410" y="210" width="18" height="18"/>',
      '<rect x="650" y="222" width="16" height="16"/><rect x="676" y="222" width="16" height="16"/></g>',
      '<g fill="#3aa0ff" opacity=".5">',
      '<rect x="282" y="292" width="16" height="16"/><rect x="312" y="292" width="16" height="16"/><rect x="342" y="292" width="16" height="16"/>',
      '<rect x="512" y="252" width="18" height="18"/><rect x="546" y="252" width="18" height="18"/><rect x="512" y="288" width="18" height="18"/></g>',
      '<path d="M0 400 h800" stroke="#3aa0ff" stroke-width="3" opacity=".35"/>',
      '<g stroke="#6ff0d1" stroke-width="3" opacity=".6"><path d="M120 380 v-26"/><path d="M400 380 v-26"/><path d="M680 380 v-26"/></g>',
      '<g fill="#6ff0d1" opacity=".85"><circle cx="120" cy="350" r="7"/><circle cx="400" cy="350" r="7"/><circle cx="680" cy="350" r="7"/></g>'
    ].join(''), '#0a1526', '#14213a')
  };

  S.travel = {
    label: 'the journey',
    speaking: 'Describe the journey in the picture. Then talk about a trip you would like to take and what you would pack.',
    svg: wrap('travel', [
      '<circle cx="660" cy="110" r="46" fill="#ffc94d" opacity=".65"/>',
      '<path d="M0 400 L180 220 L300 330 L420 210 L600 400Z" fill="#1b2f52"/>',
      '<path d="M520 400 L650 260 L800 400Z" fill="#243f6b"/>',
      '<path d="M180 220 L230 268 L200 272Z" fill="#dfe9ff" opacity=".8"/>',
      '<path d="M420 210 L470 258 L440 262Z" fill="#dfe9ff" opacity=".8"/>',
      '<rect x="0" y="400" width="800" height="100" fill="#0c1727"/>',
      '<g transform="translate(300 330) rotate(-8)">',
      '<path d="M0 20 L150 0 L170 16 L40 40 Z" fill="#eaf2ff"/>',
      '<path d="M60 26 L110 6 L96 34 Z" fill="#3aa0ff" opacity=".8"/>',
      '<path d="M20 22 L60 16 L70 34 L40 40 Z" fill="#9b6bff" opacity=".6"/>',
      '<circle cx="132" cy="12" r="6" fill="#ffc94d"/></g>',
      '<rect x="80" y="330" width="90" height="70" rx="8" fill="#ff5fa2" opacity=".85"/>',
      '<rect x="104" y="316" width="42" height="16" rx="6" fill="#eaf2ff" opacity=".8"/>',
      '<path d="M80 356 h90" stroke="#0b1120" stroke-width="4" opacity=".5"/>',
      '<path d="M0 440 q200 -30 400 0 t400 0" stroke="#3aa0ff" stroke-width="4" fill="none" opacity=".4"/>'
    ].join(''), '#101b33', '#1c2a49')
  };

  S.transit = {
    label: 'the station',
    speaking: 'Describe the station: who is waiting, where the bus is going, and how you usually travel to work or school.',
    svg: wrap('transit', [
      '<rect x="0" y="0" width="800" height="500" fill="#0d1830"/>',
      '<rect x="0" y="120" width="800" height="10" fill="#243352"/>',
      '<path d="M60 130 v60 M740 130 v60" stroke="#3aa0ff" stroke-width="4" opacity=".6"/>',
      '<rect x="120" y="220" width="560" height="160" rx="22" fill="#2f6bff"/>',
      '<rect x="150" y="248" width="120" height="70" rx="8" fill="#0b1120" opacity=".8"/>',
      '<rect x="290" y="248" width="120" height="70" rx="8" fill="#0b1120" opacity=".8"/>',
      '<rect x="430" y="248" width="120" height="70" rx="8" fill="#0b1120" opacity=".8"/>',
      '<rect x="150" y="248" width="120" height="70" rx="8" fill="#6ff0d1" opacity=".25"/>',
      '<rect x="290" y="248" width="120" height="70" rx="8" fill="#6ff0d1" opacity=".18"/>',
      '<rect x="580" y="248" width="70" height="70" rx="8" fill="#0b1120" opacity=".7"/>',
      '<circle cx="200" cy="392" r="26" fill="#0b1120"/><circle cx="600" cy="392" r="26" fill="#0b1120"/>',
      '<circle cx="200" cy="392" r="10" fill="#3aa0ff"/><circle cx="600" cy="392" r="10" fill="#3aa0ff"/>',
      '<rect x="120" y="200" width="560" height="26" rx="13" fill="#ffc94d" opacity=".85"/>',
      '<rect x="0" y="430" width="800" height="70" fill="#0a1220"/>',
      '<circle cx="700" cy="170" r="18" fill="#ffd7b0"/><path d="M676 220 q0 -34 24 -36 q24 2 24 36Z" fill="#9b6bff"/>'
    ].join(''), '#08111f', '#101c33')
  };

  S.money = {
    label: 'the shop',
    speaking: 'Describe the shop and the money on the counter. Then talk about something you bought recently and whether it was worth it.',
    svg: wrap('money', [
      '<rect x="0" y="0" width="800" height="500" fill="#101a2b"/>',
      '<rect x="0" y="360" width="800" height="140" fill="#1c1526"/>',
      '<rect x="80" y="90" width="640" height="240" rx="14" fill="#16233d" stroke="#3aa0ff" stroke-width="3"/>',
      '<g fill="#ffc94d" opacity=".85">',
      '<circle cx="200" cy="180" r="46"/><circle cx="330" cy="180" r="46"/><circle cx="460" cy="180" r="46"/></g>',
      '<g fill="#101a2b"><text x="200" y="196" font-size="44" font-family="Arial" font-weight="bold" text-anchor="middle">$</text>',
      '<text x="330" y="196" font-size="44" font-family="Arial" font-weight="bold" text-anchor="middle">$</text>',
      '<text x="460" y="196" font-size="44" font-family="Arial" font-weight="bold" text-anchor="middle">$</text></g>',
      '<path d="M540 220 l40 -90 l40 90" fill="none" stroke="#34d399" stroke-width="6"/>',
      '<path d="M540 280 h90" stroke="#34d399" stroke-width="6" opacity=".5"/>',
      '<rect x="120" y="300" width="220" height="14" rx="7" fill="#3aa0ff" opacity=".5"/>',
      '<rect x="120" y="300" width="120" height="14" rx="7" fill="#6ff0d1"/>',
      '<rect x="470" y="330" width="240" height="20" rx="10" fill="#ffc94d" opacity=".35"/>',
      '<rect x="470" y="330" width="150" height="20" rx="10" fill="#ffc94d"/>',
      '<g fill="#ff5fa2" opacity=".8"><rect x="620" y="60" width="70" height="40" rx="6"/></g>',
      '<text x="655" y="88" font-size="20" font-family="Arial" font-weight="bold" fill="#101a2b" text-anchor="middle">SALE</text>'
    ].join(''), '#0d1524', '#191327')
  };

  S.stage = {
    label: 'the stage',
    speaking: 'Describe the stage and the audience. Then talk about a film, concert or show you enjoyed and why.',
    svg: wrap('stage', [
      '<rect x="0" y="0" width="800" height="500" fill="#150c22"/>',
      '<path d="M0 0 h800 v60 q-400 90 -800 0Z" fill="#2a1440"/>',
      '<ellipse cx="400" cy="300" rx="230" ry="120" fill="#ffc94d" opacity=".18"/>',
      '<ellipse cx="400" cy="330" rx="150" ry="70" fill="#ffc94d" opacity=".3"/>',
      '<rect x="0" y="360" width="800" height="140" fill="#0d0a17"/>',
      '<circle cx="400" cy="250" r="34" fill="#ffd7b0"/>',
      '<path d="M340 360 q0 -80 60 -84 q60 4 60 84Z" fill="#ff5fa2"/>',
      '<path d="M300 120 l40 220 M500 120 l-40 220" stroke="#9b6bff" stroke-width="4" opacity=".5"/>',
      '<g fill="#eaf2ff" opacity=".8"><circle cx="120" cy="420" r="14"/><circle cx="180" cy="436" r="12"/>',
      '<circle cx="620" cy="424" r="13"/><circle cx="690" cy="440" r="11"/><circle cx="60" cy="444" r="11"/></g>',
      '<g fill="#ffc94d" opacity=".7"><rect x="240" y="90" width="10" height="26" rx="3" transform="rotate(20 245 103)"/>',
      '<rect x="560" y="90" width="10" height="26" rx="3" transform="rotate(-18 565 103)"/></g>',
      '<path d="M0 340 h800" stroke="#3aa0ff" stroke-width="3" opacity=".3"/>'
    ].join(''), '#120a1d', '#1e1030')
  };

  S.talk = {
    label: 'the conversation',
    speaking: 'Describe the conversation in the picture: what the two people might be saying, and who you agree with.',
    svg: wrap('talk', [
      '<rect x="0" y="0" width="800" height="500" fill="#0c1729"/>',
      '<circle cx="220" cy="230" r="56" fill="#ffd7b0"/>',
      '<path d="M130 380 q0 -110 90 -116 q90 6 90 116Z" fill="#3aa0ff" opacity=".9"/>',
      '<circle cx="580" cy="230" r="56" fill="#ffd7b0"/>',
      '<path d="M490 380 q0 -110 90 -116 q90 6 90 116Z" fill="#9b6bff" opacity=".9"/>',
      '<path d="M100 100 h240 a20 20 0 0 1 20 20 v70 a20 20 0 0 1 -20 20 h-170 l-40 34 v-34 h-30 a20 20 0 0 1 -20 -20 v-70 a20 20 0 0 1 20 -20Z" fill="#16233d" stroke="#3aa0ff" stroke-width="3"/>',
      '<g fill="#3aa0ff" opacity=".7"><rect x="126" y="130" width="150" height="8" rx="4"/><rect x="126" y="150" width="190" height="8" rx="4"/>',
      '<rect x="126" y="170" width="110" height="8" rx="4"/></g>',
      '<path d="M700 190 h-200 a18 18 0 0 0 -18 18 v60 a18 18 0 0 0 18 18 h150 l36 30 v-30 h14 a18 18 0 0 0 18 -18 v-60 a18 18 0 0 0 -18 -18Z" fill="#1b1733" stroke="#9b6bff" stroke-width="3"/>',
      '<g fill="#9b6bff" opacity=".7"><rect x="510" y="220" width="160" height="8" rx="4"/><rect x="510" y="240" width="120" height="8" rx="4"/></g>',
      '<rect x="0" y="430" width="800" height="70" fill="#0a1220"/>'
    ].join(''), '#0a1424', '#101d33')
  };

  S.calm = {
    label: 'the quiet room',
    speaking: 'Describe this quiet room. Then talk about what you do to manage stress after a long week.',
    svg: wrap('calm', [
      '<rect x="0" y="0" width="800" height="500" fill="#0b1a1c"/>',
      '<circle cx="400" cy="210" r="140" fill="#6ff0d1" opacity=".12"/>',
      '<circle cx="400" cy="210" r="90" fill="#6ff0d1" opacity=".16"/>',
      '<circle cx="400" cy="210" r="44" fill="#6ff0d1" opacity=".28"/>',
      '<path d="M400 130 q40 40 0 80 q-40 -40 0 -80Z" fill="#34d399" opacity=".85"/>',
      '<circle cx="400" cy="300" r="34" fill="#ffd7b0"/>',
      '<path d="M330 430 q0 -90 70 -96 q70 6 70 96Z" fill="#2f6bff" opacity=".85"/>',
      '<path d="M330 380 q70 30 140 0" stroke="#3aa0ff" stroke-width="4" fill="none" opacity=".5"/>',
      '<rect x="0" y="430" width="800" height="70" fill="#08131a"/>',
      '<g stroke="#6ff0d1" stroke-width="3" opacity=".35" fill="none"><path d="M60 120 q40 -30 80 0 t80 0"/><path d="M580 120 q40 -30 80 0 t80 0"/></g>',
      '<g fill="#ffc94d" opacity=".6"><circle cx="120" cy="260" r="6"/><circle cx="680" cy="240" r="7"/><circle cx="640" cy="330" r="5"/></g>'
    ].join(''), '#07161a', '#0d2126')
  };

  S.climb = {
    label: 'the climb',
    speaking: 'Describe the climb in the picture. Then talk about a goal you set and what you did to reach it.',
    svg: wrap('climb', [
      '<circle cx="620" cy="110" r="52" fill="#ffc94d" opacity=".6"/>',
      '<path d="M0 420 L220 140 L420 420Z" fill="#1b2f52"/>',
      '<path d="M300 420 L520 100 L760 420Z" fill="#243f6b"/>',
      '<path d="M520 100 L600 250 L520 260 L470 210Z" fill="#dfe9ff" opacity=".85"/>',
      '<path d="M220 140 L280 240 L220 250 L180 200Z" fill="#dfe9ff" opacity=".75"/>',
      '<rect x="0" y="420" width="800" height="80" fill="#0c1727"/>',
      '<circle cx="470" cy="215" r="14" fill="#ffd7b0"/>',
      '<path d="M448 260 q0 -30 22 -32 q22 2 22 32Z" fill="#ff5fa2"/>',
      '<path d="M470 228 v-24" stroke="#ff5fa2" stroke-width="4"/>',
      '<path d="M470 204 l26 -14" stroke="#ff5fa2" stroke-width="4"/>',
      '<circle cx="498" cy="188" r="6" fill="#ffc94d"/>',
      '<g stroke="#6ff0d1" stroke-width="3" opacity=".55" fill="none"><path d="M60 400 q40 -40 80 0"/><path d="M660 400 q40 -40 80 0"/></g>'
    ].join(''), '#0d1a30', '#182642')
  };

  S.blueprint = {
    label: 'the grammar plan',
    speaking: 'Use the rule you practised today in three sentences of your own, then explain it to the class in one line.',
    svg: wrap('blueprint', [
      '<rect x="0" y="0" width="800" height="500" fill="#071a2e"/>',
      '<g stroke="#3aa0ff" stroke-width="1" opacity=".22">',
      '<path d="M0 60 h800 M0 120 h800 M0 180 h800 M0 240 h800 M0 300 h800 M0 360 h800 M0 420 h800"/>',
      '<path d="M60 0 v500 M140 0 v500 M220 0 v500 M300 0 v500 M380 0 v500 M460 0 v500 M540 0 v500 M620 0 v500 M700 0 v500"/></g>',
      '<rect x="120" y="130" width="260" height="110" rx="12" fill="none" stroke="#6ff0d1" stroke-width="3"/>',
      '<rect x="430" y="130" width="250" height="110" rx="12" fill="none" stroke="#ffc94d" stroke-width="3"/>',
      '<path d="M380 185 h50" stroke="#eaf2ff" stroke-width="3" marker-end="url(#arw)"/>',
      '<path d="M520 240 v60" stroke="#9b6bff" stroke-width="3"/>',
      '<rect x="430" y="300" width="250" height="90" rx="12" fill="none" stroke="#9b6bff" stroke-width="3"/>',
      '<g fill="#6ff0d1" opacity=".75"><rect x="146" y="160" width="120" height="9" rx="4"/><rect x="146" y="182" width="180" height="9" rx="4"/>',
      '<rect x="146" y="204" width="90" height="9" rx="4"/></g>',
      '<g fill="#ffc94d" opacity=".75"><rect x="456" y="160" width="140" height="9" rx="4"/><rect x="456" y="182" width="100" height="9" rx="4"/></g>',
      '<g fill="#9b6bff" opacity=".75"><rect x="456" y="330" width="160" height="9" rx="4"/><rect x="456" y="352" width="110" height="9" rx="4"/></g>',
      '<circle cx="700" cy="80" r="24" fill="none" stroke="#ffc94d" stroke-width="3"/><path d="M690 80 l8 8 l16 -18" stroke="#ffc94d" stroke-width="3" fill="none"/>'
    ].join(''), '#061627', '#0a2038')
  };

  var MAP = {
    'Work & Jobs': 'office',
    'Education': 'classroom',
    'Special Events': 'party',
    'Body Parts': 'sports',
    'Sports': 'sports',
    'Housework': 'home',
    'Technology & Time': 'tech',
    'Time & Plans': 'tech',
    'Town & Places': 'town',
    'A Town Facing Change': 'town',
    'Travelling': 'travel',
    'Transportation': 'transit',
    'Money & Consumer Awareness': 'money',
    'Which One Should I Buy': 'money',
    'The Bakery Deal': 'money',
    'Entertainment & Culture': 'stage',
    'Opinions & Preferences': 'talk',
    'A New Team': 'talk',
    'Leadership': 'talk',
    'Personal Life & Relationships': 'talk',
    'Managing Stress': 'calm',
    'Challenges & Achievements': 'climb'
  };

  function forItem(item) {
    var key = item && (item.topicName || item.ruleTitle) || '';
    var id = MAP[key] || 'blueprint';
    var scene = S[id] || S.blueprint;
    return { id: id, label: scene.label, svg: scene.svg, speaking: scene.speaking, topic: key };
  }
  function list() { return Object.keys(S); }

  window.DLG_SCENES = { forItem: forItem, list: list, all: S };
})();
