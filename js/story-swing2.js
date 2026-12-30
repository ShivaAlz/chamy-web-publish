// "Chamy and the Swing", scene 2: Samira swings, Emil waits, and the question. No libraries.
// Uses window.ChamySwingParts from story-swing.js.
(function () {
  'use strict';
  var P = window.ChamySwingParts;
  var anim = P.anim, wait = P.wait;
  var LINE = '#8a6650'; // the children's outlines are lighter than Chamy's
  var O = 'stroke="' + LINE + '" stroke-width="2" stroke-linejoin="round"';
  var AT = { x: 34, y: 122, s: .34 };  // where Chamy stands: behind Emil
  var LEAF = { x: 156, y: 84 };
  var SWING = { x: 304, y: 58 };

  var EMIL = { skin: '#f6d3b0', hair: '#c0622a', brow: '#94481c', shirt: '#3fa7a0', pants: '#5d6478', shoe: '#e8604c', iris: '#4c8c5a', glasses: true, cls: 'sw-emil' };
  var SAMIRA = { skin: '#b57a52', hair: '#33201a', brow: '#33201a', shirt: '#ee7f9b', pants: '#7a5ba8', shoe: '#FFC928', iris: '#6a3b1c', puffs: true, cls: 'sw-samira' };

  // a child: head at (0,0), feet at y = 98. pose 'sit' holds the ropes of a swing
  function kid(c, pose) {
    function limb(d, fill, w) {
      return '<path d="' + d + '" stroke="' + LINE + '" stroke-width="' + (w + 3.5) + '" stroke-linecap="round" fill="none"/>' +
        '<path d="' + d + '" stroke="' + fill + '" stroke-width="' + w + '" stroke-linecap="round" fill="none"/>';
    }
    function arm(s) {
      var sit = pose === 'sit';
      var d = sit ? 'M' + s * 17 + ' 46Q' + s * 33 + ' 44 ' + s * 31 + ' 28' : 'M' + s * 17 + ' 46Q' + s * 29 + ' 54 ' + s * 31 + ' 66';
      return '<g class="k-arm' + (s < 0 ? 'L' : 'R') + '" style="transform-origin:' + s * 16 + 'px 44px">' + limb(d, c.skin, 7) +
        '<circle cx="' + s * 31.5 + '" cy="' + (sit ? 27 : 68) + '" r="5.5" fill="' + c.skin + '" ' + O + '/>' +
        // a sleeve that grows out of the shirt: outlined only along its outer edge
        '<path d="M' + s * 12 + ' 38Q' + s * 25 + ' 39 ' + s * 27 + ' 51L' + s * 19 + ' 55L' + s * 14 + ' 48Z" fill="' + c.shirt + '"/>' +
        '<path d="M' + s * 15 + ' 37.5Q' + s * 25 + ' 39.5 ' + s * 27 + ' 51L' + s * 19 + ' 55" fill="none" ' + O + ' stroke-linecap="round"/></g>';
    }
    function eye(x) {
      return '<g class="k-blink" style="transform-origin:' + x + 'px 2px"><ellipse cx="' + x + '" cy="2" rx="8" ry="9.5" fill="#fff" stroke="#3d2314" stroke-width="1.4"/>' +
        '<g class="k-pupil" style="transition:transform .35s ease-out"><circle cx="' + x + '" cy="3.5" r="5.8" fill="' + c.iris + '"/><circle cx="' + x + '" cy="4" r="3.6" fill="#24140b"/>' +
        '<circle cx="' + (x + 2.2) + '" cy="0.5" r="2.4" fill="#fff"/><circle cx="' + (x - 2.4) + '" cy="6.5" r="1.3" fill="#fff" opacity=".85"/></g></g>';
    }
    var legs = limb('M-9 76L-10 92', c.skin, 7) + limb('M9 76L10 92', c.skin, 7) +
      '<ellipse cx="-12" cy="95" rx="10" ry="6" fill="' + c.shoe + '" ' + O + '/><ellipse cx="12" cy="95" rx="10" ry="6" fill="' + c.shoe + '" ' + O + '/>';
    var puffs = c.puffs ? '<circle cx="-30" cy="-30" r="17" fill="' + c.hair + '"/><circle cx="30" cy="-30" r="17" fill="' + c.hair + '"/>' +
      '<circle cx="-22" cy="-24" r="5" fill="#FFC928" ' + O + '/><circle cx="22" cy="-24" r="5" fill="#FFC928" ' + O + '/>' : '';
    var hair = c.puffs
      ? '<path d="M-35 4C-40 -26 -20 -38 0 -38C20 -38 40 -26 35 4C28 -12 18 -20 0 -20C-18 -20 -28 -12 -35 4Z" fill="' + c.hair + '"/>'
      : '<path d="M-36 2C-42 -28 -16 -42 4 -39C16 -48 28 -38 24 -33C36 -28 41 -14 36 2C30 -14 22 -20 12 -19C4 -12 -14 -14 -20 -20C-28 -14 -32 -8 -36 2Z" fill="' + c.hair + '"/>';
    var mouths = '<path class="m-smile" d="M-9 19Q0 28 9 19" stroke="#8a2f22" stroke-width="2.8" fill="none" stroke-linecap="round"/>' +
      '<g class="m-grin" style="display:none"><path d="M-10 18Q0 20 10 18Q8 30 0 30Q-8 30 -10 18Z" fill="#a6402f" stroke="#5a3b22" stroke-width="1.4" stroke-linejoin="round"/><ellipse cy="26.5" rx="5" ry="2.6" fill="#f27d93"/></g>' +
      '<g class="k-o" style="display:none"><ellipse cy="23" rx="5.5" ry="7" fill="#a6402f" stroke="#5a3b22" stroke-width="1.4"/></g>' +
      // waiting and hoping: a small round mouth, a little open
      '<ellipse class="m-hope" style="display:none" cy="22.5" rx="4.2" ry="3.4" fill="#a6402f" stroke="#5a3b22" stroke-width="1.3"/>' +
      // sad: mouth turned down, nothing under it that could read as a smile
      '<g class="k-frown" style="display:none;transform-origin:0px 23px"><path d="M-10 27Q0 15 10 27" stroke="#8a2f22" stroke-width="2.8" fill="none" stroke-linecap="round"/></g>' +
      // very happy: a huge open smile
      '<g class="k-big" style="display:none;transform-origin:0px 17px"><path d="M-15 17Q0 20 15 17Q12 34 0 34Q-12 34 -15 17Z" fill="#a6402f" stroke="#5a3b22" stroke-width="1.6" stroke-linejoin="round"/><ellipse cy="29.5" rx="7" ry="3.4" fill="#f27d93"/></g>';
    var feelings = '<g class="k-wet" style="display:none" fill="#fff"><circle cx="-16.5" cy="7" r="2.6"/><circle cx="9.5" cy="7" r="2.6"/><circle cx="-9" cy="8.5" r="1.6"/><circle cx="17" cy="8.5" r="1.6"/></g>' +
      // happy crescent eyes cover the open ones
      '<g class="k-joy" style="display:none"><ellipse cx="-13" cy="2" rx="9" ry="10.5" fill="' + c.skin + '"/><ellipse cx="13" cy="2" rx="9" ry="10.5" fill="' + c.skin + '"/>' +
      '<path d="M-20 5Q-13 -6 -6 5M6 5Q13 -6 20 5" stroke="#3d2314" stroke-width="3" fill="none" stroke-linecap="round"/></g>';
    var tears = '<g class="k-tears" style="display:none" fill="#bfe6ff" stroke="#4a94cc" stroke-width="1.3">' +
      '<path class="k-tear" d="M-22 13Q-28 23 -22 25Q-16 23 -22 13Z"/><path class="k-tear" d="M22 13Q16 23 22 25Q28 23 22 13Z"/></g>';
    var fog = '<g class="k-fog" style="display:none" fill="#fff" opacity=".55"><path d="M-24 7Q-13 2 -2 7Q-5 15 -13 15Q-21 15 -24 7Z"/><path d="M2 7Q13 2 24 7Q21 15 13 15Q5 15 2 7Z"/></g>';
    return '<g class="' + c.cls + '"><g class="k-body" style="transform-origin:0px 98px">' + legs +
      '<path d="M-19 62H19L21 80H3L0 73L-3 80H-21Z" fill="' + c.pants + '" ' + O + '/>' +
      '<path d="M-18 37Q0 32 18 37L21 66Q0 71 -21 66Z" fill="' + c.shirt + '" ' + O + '/>' +
      (pose === 'sit' ? '' : arm(-1) + arm(1)) +
      '<g class="k-head" style="transform-origin:0px 30px">' + puffs +
      '<circle cx="-34" cy="7" r="6.5" fill="' + c.skin + '" ' + O + '/><circle cx="34" cy="7" r="6.5" fill="' + c.skin + '" ' + O + '/>' +
      '<path d="M0 -33C23 -33 34 -17 34 3C34 24 19 35 0 35C-19 35 -34 24 -34 3C-34 -17 -23 -33 0 -33Z" fill="' + c.skin + '" ' + O + '/>' + hair +
      '<ellipse cx="-22" cy="17" rx="6" ry="4" fill="#e8706f" opacity=".45"/><ellipse cx="22" cy="17" rx="6" ry="4" fill="#e8706f" opacity=".45"/>' +
      eye(-13) + eye(13) + feelings +
      '<path class="k-browsad" style="display:none" d="M-22 -9Q-13 -11 -6 -17M6 -17Q13 -11 22 -9" stroke="' + c.brow + '" stroke-width="2.8" fill="none" stroke-linecap="round"/>' +
      '<g class="k-brows" style="transition:transform .3s"><path d="M-21 -11Q-13 -15 -6 -11M6 -11Q13 -15 21 -11" stroke="' + c.brow + '" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>' +
      '<path d="M-2.5 13Q0 15 2.5 13" stroke="#a8694a" stroke-width="2" fill="none" stroke-linecap="round"/>' + mouths +
      (c.glasses ? '<g fill="none" stroke="#2f4858" stroke-width="2.4"><circle cx="-13" cy="3" r="12.5"/><circle cx="13" cy="3" r="12.5"/><path d="M-1 2Q0 0 1 2M-25 1L-34 4M25 1L34 4"/></g>' + fog : '') + tears +
      '</g>' + (pose === 'sit' ? arm(-1) + arm(1) : '') + '</g></g>';
  }

  function swing() {
    var x = SWING.x, y = SWING.y;
    return '<ellipse cx="' + x + '" cy="232" rx="86" ry="17" fill="#f6dfa8"/>' +
      '<path d="M' + (x - 80) + ' 232L' + (x - 58) + ' ' + y + 'H' + (x + 58) + 'L' + (x + 80) + ' 232" fill="none" stroke="' + LINE + '" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M' + (x - 80) + ' 232L' + (x - 58) + ' ' + y + 'H' + (x + 58) + 'L' + (x + 80) + ' 232" fill="none" stroke="#dd7a6c" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<g class="sw-swinging" style="transform-origin:' + x + 'px ' + y + 'px">' +
      '<path d="M' + (x - 27) + ' ' + y + 'V180M' + (x + 27) + ' ' + y + 'V180" stroke="#8d93a6" stroke-width="3"/>' +
      '<rect x="' + (x - 33) + '" y="178" width="66" height="11" rx="5" fill="#4a6fa5" ' + O + '/>' +
      '<g class="sw-seated" transform="translate(' + x + ' 121) scale(.86)">' + kid(SAMIRA, 'sit') + '</g>' +
      // Emil on the swing (scene 4)
      '<g class="sw-rider" style="display:none" transform="translate(' + x + ' 121) scale(.86)">' + kid(EMIL, 'sit') + '</g></g>' +
      // where the child touches to push: it stands still while the swing moves
      '<rect class="sw-target" x="' + (x - 40) + '" y="150" width="80" height="70" fill="none"/>';
  }
  function pebbles() {
    return [[219, 216, 5], [216, 224, 6], [213, 233, 7], [209, 243, 8]].map(function (s, i) {
      return '<ellipse cx="' + s[0] + '" cy="' + s[1] + '" rx="' + s[2] + '" ry="' + s[2] * .65 + '" fill="' + (i % 2 ? '#c9c2b8' : '#b9b2a8') + '" ' + O + '/>';
    }).join('');
  }

  // the two choices as pictures: Chamy jumping onto the swing, or standing behind Emil
  function little(x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + window.ChamySvg.draw('green') + '</g>'; }
  function miniSwing(x) {
    return '<path d="M' + (x - 24) + ' 30L' + (x - 16) + ' -24H' + (x + 16) + 'L' + (x + 24) + ' 30" fill="none" stroke="#dd7a6c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M' + (x - 9) + ' -24V14M' + (x + 9) + ' -24V14" stroke="#8d93a6" stroke-width="1.6"/><rect x="' + (x - 12) + '" y="13" width="24" height="5" rx="2" fill="#4a6fa5"/>';
  }
  function card(cls, x, inner, label) {
    return '<g transform="translate(' + x + ' 50)"><g class="' + cls + ' st-guide" style="display:none;cursor:pointer;transform-origin:0px 0px"><title>' + label + '</title>' +
      '<rect x="-54" y="-40" width="108" height="80" rx="20" fill="#fff" stroke="#1f2a44" stroke-width="3"/>' + inner + '</g></g>';
  }
  function cards() {
    // Chamy in the air over the seat, coming from the side in one big hop
    var jump = miniSwing(20) + little(-6, -42, .17) +
      '<path d="M-44 26Q-42 -28 -12 -24" fill="none" stroke="#1f2a44" stroke-width="3.4" stroke-dasharray="1 8" stroke-linecap="round"/><path d="M-19 -31L-10 -24L-19 -18" fill="none" stroke="#1f2a44" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>';
    var queue = little(-52, -26, .17) + '<g transform="translate(6 -12) scale(.42)">' + kid(EMIL).replace('sw-emil', 'sw-mini') + '</g>' + miniSwing(34).replace(/stroke-width="4"/, 'stroke-width="3"');
    // go on: one big arrow
    var next = '<circle r="30" fill="#9CCB5B" stroke="#1f2a44" stroke-width="3"/><path d="M-10 -16L18 0L-10 16Z" fill="#fff" stroke="#1f2a44" stroke-width="3" stroke-linejoin="round"/>';
    return card('sw-jump', 96, jump, 'jump') + card('sw-queue', 220, queue, 'queue') + card('sw-next', 220, next, 'next');
  }

  function slide() {
    return '<g opacity=".8" stroke="#9a8f86" stroke-width="1.6" stroke-linejoin="round" fill="none">' +
      '<path d="M128 198V150M142 198V150M128 186H142M128 174H142M128 162H142" />' +
      '<path d="M126 150H146V158H126Z" fill="#8fb8d8"/><path d="M146 150C160 156 164 186 186 194L184 201C158 194 156 164 146 158Z" fill="#f2c14e"/></g>';
  }
  function fallen() {
    return [[14, 248, -20], [152, 246, 35], [168, 251, -50], [250, 247, 15], [330, 252, -30], [128, 232, 60]].map(function (l, i) {
      return '<g transform="translate(' + l[0] + ' ' + l[1] + ') rotate(' + l[2] + ') scale(.42)"><path d="M-15 3C-8 -15 10 -15 17 -7C12 10 -3 15 -15 3Z" fill="' + ['#f0a93a', '#e07a3c', '#d9b23c'][i % 3] + '" stroke="#a5651a" stroke-width="3"/></g>';
    }).join('');
  }
  function sandbox() {
    return '<g ' + O + '><path d="M334 244H396L402 256H328Z" fill="#c89364"/><ellipse cx="365" cy="245" rx="29" ry="5" fill="#f6dfa8"/>' +
      '<path d="M344 230H360L357 245H347Z" fill="#4a90c8"/><path d="M344 231Q352 220 360 231" fill="none"/>' +
      '<path d="M372 243L386 230" stroke-width="4" stroke-linecap="round"/><path d="M366 241Q374 236 377 244Q370 250 366 241Z" fill="#E8604C"/></g>';
  }
  // two footprints: the place behind Emil, where one waits
  function prints() {
    return '<g fill="#c9ae85" opacity=".75"><ellipse cx="76" cy="238" rx="8" ry="4.5"/><ellipse cx="100" cy="238" rx="8" ry="4.5"/>' +
      '<circle cx="84" cy="233" r="1.8"/><circle cx="88" cy="236" r="1.8"/><circle cx="108" cy="233" r="1.8"/><circle cx="112" cy="236" r="1.8"/></g>';
  }
  function butterfly() {
    return '<g class="sw-butterfly" transform="translate(120 96)"><g class="sw-fly"><g class="sw-wings" style="transform-origin:0px 0px" stroke="#8a6650" stroke-width="1">' +
      '<path d="M0 0C-12 -14 -18 2 0 3C-14 6 -8 14 0 5ZM0 0C12 -14 18 2 0 3C14 6 8 14 0 5Z" fill="#C9A6E8"/></g><path d="M0 -2V8" stroke="#5a3b22" stroke-width="2" stroke-linecap="round"/></g></g>';
  }

  function markup() {
    return P.far() + P.fence(-160, 210) + P.fence(394, 580) +
      slide() +
      '<path d="M-800 226H1200V256H-800Z" fill="#eadbc2"/>' +
      fallen() + sandbox() + prints() + butterfly() +
      '<ellipse class="sw-shadow" cx="' + SWING.x + '" cy="232" rx="30" ry="5" fill="#000" opacity=".13"/>' +
      swing() +
      '<g class="sw-off" style="display:none"><g transform="translate(' + SWING.x + ' 136) scale(.95)">' + kid(SAMIRA) + '</g></g>' +
      pebbles() +
      '<g class="sw-step"><g transform="translate(174 138) scale(.95)"><ellipse cy="100" rx="30" ry="5" fill="#000" opacity=".12"/>' + kid(EMIL) + '</g></g>' +
      '<g class="sw-place" style="display:none;cursor:pointer"><ellipse cx="88" cy="237" rx="44" ry="11" fill="#FFC928" opacity=".45" stroke="#b97f05" stroke-width="3" stroke-dasharray="7 6"/></g>' +
      P.chamy(AT) +
      // the colour-change glow is drawn here, over Chamy
      '<g transform="translate(85 182) scale(.75) translate(-94 -142)"><g class="sw-poof"></g></g>' +
      cards() + P.tongueAndLeaf();
  }

  window.ChamySwing2 = function (svg, sfx) {
    // a new picture starts wide, also after a skip from a close-up
    svg.setAttribute('viewBox', '0 0 400 260');
    svg.innerHTML = markup();
    function $(s) { return svg.querySelector(s); }
    var hover = { x: LEAF.x, y: LEAF.y }; // where a falling leaf waits
    var me = P.rig(svg, sfx, hover);
    var riding = false, pin = null, spinning = null;
    var emil = $('.sw-step .sw-emil'), body = emil.querySelector('.k-body'), swinging = $('.sw-swinging'), off = $('.sw-off');
    var cardA = $('.sw-jump'), cardB = $('.sw-queue'), cardNext = $('.sw-next');

    function show(el, on) { el.style.display = on ? '' : 'none'; }
    // 'smile', 'wow', 'sad' or 'joy'; story.js moves the mouth that belongs to the face
    function face(who, name) {
      who.setAttribute('data-face', name);
      show(who.querySelector('.k-o'), name === 'wow');
      show(who.querySelector('.m-smile'), name === 'smile');
      show(who.querySelector('.m-grin'), false);
      show(who.querySelector('.m-hope'), name === 'hope');
      show(who.querySelector('.k-frown'), name === 'sad');
      show(who.querySelector('.k-big'), name === 'joy');
      show(who.querySelector('.k-joy'), name === 'joy');
      show(who.querySelector('.k-wet'), name === 'sad');
      show(who.querySelector('.k-browsad'), name === 'sad');
      show(who.querySelector('.k-brows'), name !== 'sad');
      var fog = who.querySelector('.k-fog');
      if (fog) show(fog, name === 'sad');
    }
    function eyes(who, x, y) { who.querySelectorAll('.k-pupil').forEach(function (p) { p.style.transform = 'translate(' + x + 'px,' + y + 'px)'; }); }
    function brows(who, up) { who.querySelector('.k-brows').style.transform = 'translateY(' + (up ? -3.5 : 0) + 'px)'; }
    function blink(who) {
      setTimeout(function () {
        if (!who.isConnected) return;
        who.querySelectorAll('.k-blink').forEach(function (e) { anim(e, [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.1)' }, { transform: 'scaleY(1)' }], { duration: 150 }); });
        blink(who);
      }, 1800 + Math.random() * 2400);
    }
    blink(emil); blink($('.sw-seated .sw-samira')); blink($('.sw-rider .sw-emil'));
    // life in the background; all of it holds still during a question or a close-up
    var ambient = [
      anim($('.sw-clouds'), [{ transform: 'translateX(0px)' }, { transform: 'translateX(34px)' }], { duration: 16000, iterations: Infinity, direction: 'alternate' }),
      anim($('.sw-fly'), [{ transform: 'translate(0px,0px)' }, { transform: 'translate(30px,-18px)' }, { transform: 'translate(58px,6px)' }, { transform: 'translate(24px,20px)' }, { transform: 'translate(0px,0px)' }], { duration: 7000, iterations: Infinity, easing: 'ease-in-out' }),
      anim($('.sw-wings'), [{ transform: 'scaleX(1)' }, { transform: 'scaleX(.25)' }], { duration: 160, iterations: Infinity, direction: 'alternate' })
    ];
    function calmDown(on) {
      ambient.forEach(function (a) { if (on) a.pause(); else a.play(); });
      $('.sw-butterfly').style.display = on ? 'none' : '';
    }
    anim(body, [{ transform: 'scale(1,1)' }, { transform: 'scale(1.012,.982)' }], { duration: 1200, iterations: Infinity, direction: 'alternate', composite: 'add' });
    var samira = $('.sw-seated .sw-samira'), shadow = $('.sw-shadow'), last = 0, rising = 0;
    face(samira, 'joy'); // swinging is fun
    face(emil, 'hope'); brows(emil, true);
    // the shadow follows the swing, and the swing creaks each time it turns back
    (function follow() {
      if (!swinging.isConnected) return;
      var m = getComputedStyle(swinging).transform, angle = 0;
      if (m && m !== 'none') { var v = m.slice(m.indexOf('(') + 1).split(','); angle = Math.atan2(+v[1], +v[0]); }
      shadow.style.transform = 'translateX(' + (-Math.sin(angle) * 122).toFixed(1) + 'px)';
      // Chamy sits on the seat and goes where it goes
      if (riding) me.move.style.transform = 'translate(' + SWING.x + 'px,' + SWING.y + 'px) rotate(' + angle.toFixed(4) + 'rad) translate(' + -SWING.x + 'px,' + -SWING.y + 'px) translate(216px,-53px)';
      var way = angle > last + .002 ? 1 : angle < last - .002 ? -1 : rising;
      if (way !== rising && rising && Math.abs(angle) > .1 && way > 0 && svg.getClientRects().length) sfx.creak();
      rising = way; last = angle;
      requestAnimationFrame(follow);
    })();
    // a pinwheel: stick, four blades, a pin
    function pinwheel(x, y, foot) {
      var g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.innerHTML = '<path d="M' + x + ' ' + y + 'L' + foot[0] + ' ' + foot[1] + '" stroke="#a5754a" stroke-width="3.5" stroke-linecap="round"/>' +
        '<g transform="translate(' + x + ' ' + y + ')"><g class="sw-blades" style="transform-origin:0px 0px" stroke="#8a6650" stroke-width="1.4" stroke-linejoin="round">' +
        ['#E8604C', '#FFC928', '#4a90c8', '#7cbf5a'].map(function (c, i) { return '<path transform="rotate(' + i * 90 + ')" d="M0 0L0 -22Q17 -17 10 -5Z" fill="' + c + '"/>'; }).join('') +
        '</g><circle r="3" fill="#fff" stroke="#8a6650" stroke-width="1.4"/></g>';
      return g;
    }
    function spin(g, turns) {
      if (spinning) spinning.cancel();
      spinning = anim(g.querySelector('.sw-blades'), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 1000 / turns, iterations: Infinity, easing: 'linear' });
    }
    function wheelSpeed(n) {
      svg.querySelectorAll('.sw-spokes, .sw-car').forEach(function (e) { e.getAnimations().forEach(function (a) { a.playbackRate = n; }); });
    }
    // the swing goes this many degrees each way, starting from where it is
    function swingTo(high) {
      var now = getComputedStyle(swinging).transform;
      going.cancel();
      going = anim(swinging, [{ transform: now === 'none' ? 'rotate(0deg)' : now }, { transform: 'rotate(' + -high + 'deg)' }], { duration: 550, easing: 'ease-out' });
      var mine = going;
      setTimeout(function () {
        if (going !== mine || !swinging.isConnected) return;
        mine.cancel();
        going = high ? anim(swinging, [{ transform: 'rotate(' + -high + 'deg)' }, { transform: 'rotate(' + high + 'deg)' }], { duration: 1150, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' })
          : anim(swinging, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(0deg)' }], { duration: 10 });
      }, 540);
    }
    var going = anim(swinging, [{ transform: 'rotate(20deg)' }, { transform: 'rotate(-20deg)' }], { duration: 1150, iterations: Infinity, direction: 'alternate' });
    eyes(emil, 2.5, 0);

    // whoever laughs shakes all over; Samira joins Emil when she is there to see it
    function laugh(who) {
      if (who === 'chamy') { me.laugh(); return; }
      face(emil, 'joy');
      var kids = [body];
      if (off.style.display !== 'none') kids.push(off.querySelector('.sw-samira .k-body'));
      kids.forEach(function (kid, i) {
        anim(kid, [{ transform: 'translateY(0px) rotate(0deg) scale(1,1)' }, { transform: 'translateY(-11px) rotate(-5deg) scale(.96,1.05)' }, { transform: 'translateY(0px) rotate(0deg) scale(1.08,.9)' },
          { transform: 'translateY(-9px) rotate(5deg) scale(.96,1.05)' }, { transform: 'translateY(0px) rotate(0deg) scale(1,1)' }], { duration: 560, iterations: 3, delay: i * 130, composite: 'add' });
      });
    }

    return {
      leaf: me.leaf,
      emil: emil.querySelector('.k-head'), // the face: it is what the close-up shows
      cards: [cardA, cardB, cardNext],
      enter: me.walkIn,
      fall: me.fall,
      snatch: me.snatch,
      spit: me.spit,
      // Emil hops on the spot: nearly my turn!
      excited: function () {
        eyes(emil, 0, 0); brows(emil, true); face(emil, 'wow');
        anim(body, [{ transform: 'translateY(0px)' }, { transform: 'translateY(-10px)' }, { transform: 'translateY(0px)' }], { duration: 360, iterations: 3, composite: 'add' });
        setTimeout(function () { if (emil.getAttribute('data-face') === 'wow') face(emil, 'hope'); }, 1000);
      },
      love: function () {
        me.look(12, -4);
        anim(me.move, [{ transform: 'translateY(0px)' }, { transform: 'translateY(-14px)' }, { transform: 'translateY(0px)' }], { duration: 380, iterations: 3 });
      },
      // the swing slows down, stands still, and Samira gets off and walks away
      stop: async function () {
        var now = getComputedStyle(swinging).transform;
        going.cancel();
        anim(swinging, [{ transform: now }, { transform: 'rotate(-10deg)' }, { transform: 'rotate(6deg)' }, { transform: 'rotate(-2deg)' }, { transform: 'rotate(0deg)' }], { duration: 2000 });
        await wait(2200);
        show($('.sw-seated'), false);
        show(off, true);
        sfx.hop();
        setTimeout(function () { sfx.pebbles(); }, 350);
        anim(off, [{ transform: 'translate(0px,0px)' }, { transform: 'translate(34px,-16px)' }, { transform: 'translate(70px,4px)' }, { transform: 'translate(110px,-10px)' }, { transform: 'translate(170px,0px)' }], { duration: 1500, easing: 'linear' });
        off.style.transform = 'translate(170px,0px)';
        await wait(1500);
      },
      // Emil steps forward and reaches for the swing: clearly Emil's turn
      reach: function () {
        var step = $('.sw-step'), hand = emil.querySelector('.k-armR');
        anim(step, [{ transform: 'translateX(0px)' }, { transform: 'translateX(20px)' }], { duration: 600 });
        step.style.transform = 'translateX(20px)';
        sfx.pebbles();
        face(emil, 'smile'); brows(emil, false);
        hand.style.transition = 'transform .5s';
        hand.style.transform = 'rotate(-68deg)';
        eyes(emil, 3, 0);
        me.look(12, 0);
      },
      // each picture pops up as its words are said
      offer: function (i) {
        var c = [cardA, cardB, cardNext][i];
        calmDown(true);
        window.ChamyVeil(svg, cardA.parentNode);
        show(c, true);
        sfx.pop();
        anim(c, [{ transform: 'scale(.3)' }, { transform: 'scale(1.12)', offset: .7 }, { transform: 'scale(1)' }], { duration: 420 });
      },
      hideCards: function () { svg.querySelectorAll('.st-veil').forEach(function (v) { v.remove(); }); [cardA, cardB, cardNext].forEach(function (c) { show(c, false); }); },
      // the end of the question, set up at once (after a skip, or to try the other way)
      ready: function () {
        going.cancel();
        show($('.sw-seated'), false);
        face(emil, 'smile'); brows(emil, false);
        $('.sw-step').style.transform = 'translateX(20px)';
        emil.querySelector('.k-armR').style.transform = 'rotate(-68deg)';
        eyes(emil, 3, 0);
      },
      place: $('.sw-place'),
      // Chamy hops over to the still swing
      jumpOn: async function () {
        me.look(12, -4);
        me.steps(2);
        sfx.jump();
        anim(me.move, [{ transform: 'translate(0px,0px)' }, { transform: 'translate(70px,-120px)', offset: .4 }, { transform: 'translate(216px,-53px)' }], { duration: 900 });
        me.move.style.transform = 'translate(216px,-53px)';
        await wait(900);
        sfx.plop();
        anim(me.react, [{ transform: 'scale(1,1)' }, { transform: 'scale(1.12,.86)' }, { transform: 'scale(1,1)' }], { duration: 350, composite: 'add' });
        me.look(-12, 6);
        await wait(500);
      },
      // and back again, to the place behind Emil
      jumpBack: async function () {
        show($('.sw-place'), false);
        sfx.jump();
        anim(me.move, [{ transform: 'translate(216px,-53px)' }, { transform: 'translate(90px,-120px)', offset: .55 }, { transform: 'translate(0px,0px)' }], { duration: 1000 });
        me.move.style.transform = '';
        await wait(1000);
        me.look(12, -2);
      },
      showPlace: function () {
        var p = $('.sw-place');
        show(p, true);
        anim(p, [{ opacity: .6 }, { opacity: 1 }], { duration: 700, iterations: Infinity, direction: 'alternate' });
      },
      // waiting is hard: the tail will not keep still
      fidget: function () {
        me.look(12, -2);
        svg.querySelectorAll('.b1-tail').forEach(function (t) {
          anim(t, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-14deg)' }, { transform: 'rotate(14deg)' }, { transform: 'rotate(0deg)' }], { duration: 500, iterations: 5 });
        });
      },
      // 'green', 'shy' or 'happy', changed behind a glow
      colour: function (name) {
        if (name === 'shy') sfx.shy(); else if (name === 'happy') sfx.happy(); else sfx.calm();
        window.ChamyPoof($('.sw-poof'), me.react, name === 'green' ? 'calm' : name, function () {
          ['green', 'shy', 'happy'].forEach(function (n) { show($('.sw-' + n), n === name); });
          if (name !== 'shy') return;
          var sorry = $('.sw-shy');
          sorry.querySelector('.cs-mouth').innerHTML = '<path d="M478 556Q496 540 514 551Q532 562 550 548" fill="none" stroke="#155a7a" stroke-width="14" stroke-linecap="round"/>';
          sorry.querySelectorAll('.s1-pupil').forEach(function (p) { p.style.transform = 'translate(-3px,13px)'; });
        });
      },
      cry: function () {
        calmDown(true);
        setTimeout(function () { sfx.sniff(); }, 700);
        face(emil, 'sad');
        eyes(emil, 2.5, 1);
        body.style.transition = 'transform .9s';
        body.style.transform = 'scale(1.02,.95)';
        emil.querySelector('.k-armR').style.transform = '';
        emil.querySelector('.k-head').style.transition = 'transform .9s';
        emil.querySelector('.k-head').style.transform = 'translateY(5px) rotate(-5deg)';
        show(emil.querySelector('.k-tears'), true);
        emil.querySelectorAll('.k-tear').forEach(function (t, i) {
          anim(t, [{ transform: 'translateY(-4px)', opacity: 0 }, { transform: 'translateY(0px)', opacity: 1, offset: .25 }, { transform: 'translateY(14px)', opacity: 1, offset: .85 }, { transform: 'translateY(17px)', opacity: 0 }],
            { duration: 2200, delay: 900 + i * 700, iterations: Infinity, fill: 'backwards' });
        });
      },
      dry: function () { show(emil.querySelector('.k-tears'), false); },
      // one hand wipes the eyes, then a small smile
      wipe: async function () {
        var hand = emil.querySelector('.k-armL');
        hand.style.transition = 'transform .5s';
        hand.style.transform = 'rotate(150deg)';
        await wait(700);
        hand.style.transform = '';
        body.style.transform = '';
        emil.querySelector('.k-head').style.transform = '';
        face(emil, 'smile');
        eyes(emil, -2.5, 1);
      },
      // arms up, huge smile, crescent eyes
      joy: function () {
        face(emil, 'joy');
        sfx.sparkle();
        var l = emil.querySelector('.k-armL'), r = emil.querySelector('.k-armR');
        l.style.transition = r.style.transition = 'transform .4s';
        l.style.transform = 'rotate(115deg)';
        r.style.transform = 'rotate(-115deg)';
        anim(body, [{ transform: 'translateY(0px)' }, { transform: 'translateY(-12px)' }, { transform: 'translateY(0px)' }], { duration: 380, iterations: 3, composite: 'add' });
      },
      target: $('.sw-target'),
      // Emil hops onto the swing, Chamy walks up beside it, ready to push
      takeSeats: async function () {
        var step = $('.sw-step'), rider = $('.sw-rider');
        face(emil, 'joy'); sfx.hop();
        emil.querySelector('.k-armR').style.transform = '';
        emil.querySelector('.k-armL').style.transform = '';
        anim(step, [{ transform: 'translate(20px,0px)' }, { transform: 'translate(78px,-46px)', offset: .5 }, { transform: 'translate(130px,-18px)' }], { duration: 800 });
        step.style.transform = 'translate(130px,-18px)';
        await wait(800);
        show(step, false); show(rider, true); sfx.plop(); sfx.pebbles();
        calmDown(false);
        face(rider.querySelector('.sw-emil'), 'joy');
        going.cancel();
        me.look(12, -2);
        me.steps(3);
        anim(me.move, [{ transform: 'translateX(0px)' }, { transform: 'translateX(112px)' }], { duration: 1200 });
        me.move.style.transform = 'translateX(112px)';
        await wait(1300);
      },
      // one push: Chamy leans in and the swing goes higher each time (n = 1, 2, 3)
      push: function (n) {
        sfx.push(n);
        anim(me.move, [{ transform: 'translateX(112px)' }, { transform: 'translateX(130px)', offset: .35 }, { transform: 'translateX(112px)' }], { duration: 500 });
        swingTo([0, 9, 16, 23][n]);
      },
      // scene 5: Emil gets off and stands behind the swing, Chamy hops on
      chamyOn: async function (colour) {
        ['green', 'happy'].forEach(function (c) { show($('.sw-' + c), c === colour); });
        show($('.sw-shy'), false);
        swingTo(0);
        var step = $('.sw-step');
        show($('.sw-rider'), false); show(step, true);
        anim(step, [{ transform: 'translate(70px,-10px)' }, { transform: 'translate(40px,0px)' }], { duration: 600 });
        step.style.transform = 'translate(40px,0px)';
        emil.querySelector('.k-armL').style.transform = '';
        emil.querySelector('.k-armR').style.transform = 'rotate(-30deg)';
        face(emil, 'smile'); brows(emil, false); eyes(emil, 3, 0);
        sfx.pebbles();
        sfx.jump(); sfx.whistle();
        var from = me.move.style.transform || 'translate(0px,0px)';
        anim(me.move, [{ transform: from }, { transform: 'translate(170px,-120px)', offset: .5 }, { transform: 'translate(216px,-53px)' }], { duration: 900 });
        me.move.style.transform = 'translate(216px,-53px)';
        await wait(900);
        sfx.plop();
        riding = true;
        me.look(-8, 4);
        await wait(500);
      },
      // the secret comes out of the bag; it does not turn yet
      reveal: function () {
        pin = pinwheel(152, 196, [118, 232]);
        me.move.appendChild(pin);
        sfx.jingle(); sfx.sparkle();
        anim(pin, [{ opacity: 0, transform: 'translateY(30px)' }, { opacity: 1, transform: 'translateY(0px)' }], { duration: 600 });
        me.look(6, 2);
      },
      // Emil pushes (n = 1, 2): higher, the pinwheel faster, the big wheel too
      pushChamy: function (n) {
        var step = $('.sw-step');
        anim(step, [{ transform: 'translate(40px,0px)' }, { transform: 'translate(58px,0px)', offset: .35 }, { transform: 'translate(40px,0px)' }], { duration: 500 });
        sfx.push(n + 1);
        setTimeout(function () { if (n === 1) sfx.chamyLaugh(); else sfx.wheee(); me.laugh(); }, 350);
        swingTo([0, 12, 21][n]);
        spin(pin, n === 1 ? .8 : 2.2);
        wheelSpeed(n === 1 ? 5 : 11);
      },
      laugh: laugh,
      // Samira comes back to watch; both of them: oooh!
      ooh: async function () {
        var samira = off.querySelector('.sw-samira');
        show(off, true);
        off.style.transform = 'translate(-196px,0px)';
        anim(off, [{ transform: 'translate(-360px,0px)' }, { transform: 'translate(-196px,0px)' }], { duration: 700 });
        sfx.pebbles();
        await wait(700);
        face(samira, 'wow'); face(emil, 'wow'); brows(samira, true); brows(emil, true); eyes(samira, 3, -2);
        setTimeout(function () { face(samira, 'joy'); face(emil, 'smile'); brows(emil, false); }, 2200);
      },
      // the swing comes to rest for the tongue
      settle: async function () {
        swingTo(0);
        wheelSpeed(1);
        spin(pin, .35);
        await wait(700);
        hover.x = 196; hover.y = 66;
      },
      reachOut: me.reachOut,
      tongue: $('.sw-tongue'),
      pullBack: async function () {
        await me.pullBack();
        // the leaf sails on
        var leaf = $('.sw-leaf');
        anim(leaf, [{ transform: 'translate(' + hover.x + 'px,' + hover.y + 'px) rotate(0deg)', opacity: 1 }, { transform: 'translate(150px,246px) rotate(300deg)', opacity: 1, offset: .9 }, { transform: 'translate(150px,246px) rotate(300deg)', opacity: 0 }], { duration: 2400 });
        leaf.style.opacity = 0;
      },
      // Chamy passes the pinwheel to Emil
      give: async function () {
        spinning.cancel();
        pin.remove();
        // the stick goes through his hand, and it sits on the arm so it moves with him
        var arm = emil.querySelector('.k-armR'), tilt = /rotate\((-?[\d.]+)deg\)/.exec(arm.style.transform);
        var upright = document.createElementNS('http://www.w3.org/2000/svg', 'g'), skin = arm.querySelector('circle');
        upright.setAttribute('transform', 'rotate(' + (tilt ? -tilt[1] : 0) + ' 31.5 68)');
        pin = pinwheel(45, 42, [27, 81]);
        var fingers = skin.cloneNode();
        fingers.setAttribute('cx', 32.4); fingers.setAttribute('r', 4.6);
        pin.insertBefore(fingers, pin.lastChild);
        upright.appendChild(pin);
        arm.appendChild(upright);
        svg.appendChild($('.sw-step')); // Emil steps in front, or the swing would hide it
        eyes(emil, 3, 1); face(emil, 'joy');
        sfx.pop();
        anim(pin, [{ transform: 'translate(96px,-44px)' }, { transform: 'translate(40px,-60px)', offset: .5 }, { transform: 'translate(0px,0px)' }], { duration: 800 });
        await wait(900);
        face(emil, 'smile');
        me.look(-12, 4);
      },
      pinwheel: function () { return pin; },
      // at the end: every touch on the pinwheel and Emil blows again, as often as the child likes
      playOn: function () {
        var NS = 'http://www.w3.org/2000/svg', toy = pin, rest = null, last = 0, count = 0;
        function circle(r, more) {
          var c = document.createElementNS(NS, 'circle');
          c.setAttribute('cx', 45); c.setAttribute('cy', 42); c.setAttribute('r', r);
          Object.keys(more).forEach(function (k) { c.setAttribute(k, more[k]); });
          toy.appendChild(c);
          return c;
        }
        // a ring that breathes around it shows where to touch
        var ring = circle(27, { fill: 'none', stroke: '#fff', 'stroke-width': 3, 'class': 'sw-ring' });
        ring.style.transformOrigin = '45px 42px';
        anim(ring, [{ transform: 'scale(.85)', opacity: 1 }, { transform: 'scale(1.25)', opacity: 0 }], { duration: 1100, iterations: Infinity });
        circle(36, { fill: 'transparent', 'class': 'sw-touch' });
        toy.style.cursor = 'pointer';
        toy.addEventListener('pointerdown', function () {
          if (Date.now() - last < 450) return;
          last = Date.now();
          ring.remove();
          face(emil, 'wow');
          anim(body, [{ transform: 'scale(1,1)' }, { transform: 'scale(1.06,1.03)' }, { transform: 'scale(.97,1)' }, { transform: 'scale(1,1)' }], { duration: 600, composite: 'add' });
          sfx.wind();
          spin(toy, 3.5);
          if (++count % 3 === 0) {
            sfx.emilLaugh();
            laugh('emil');
          }
          clearTimeout(rest);
          rest = setTimeout(function () { if (toy.isConnected) { spin(toy, .5); face(emil, 'joy'); } }, 1500);
        });
      },
      blow: async function () {
        face(emil, 'wow');
        anim(body, [{ transform: 'scale(1,1)' }, { transform: 'scale(1.05,1.03)' }, { transform: 'scale(.97,1)' }, { transform: 'scale(1,1)' }], { duration: 900, composite: 'add' });
        sfx.wind();
        spin(pin, 3.5);
        await wait(1800);
        spin(pin, .5);
        face(emil, 'joy');
      },
      // the camera: 'emil', 'chamy', 'beside' or 'wide', always slowly enough to watch
      camera: function (on) {
        var to = on === 'emil' ? [132, 99, 124, 86] : on === 'chamy' ? [16, 108, 144, 94] : on === 'beside' ? [128, 108, 144, 94] : on === 'seat' ? [256, 72, 140, 92] : [0, 0, 400, 260];
        calmDown(on !== 'wide');
        var from = svg.getAttribute('viewBox').split(' ').map(Number);
        return P.tween(1000, function (k) {
          if (!swinging.isConnected) return; // the scene was left meanwhile
          var e = P.ease(k);
          svg.setAttribute('viewBox', from.map(function (v, i) { return v + (to[i] - v) * e; }).join(' '));
        });
      },
      picked: async function (i) {
        var chosen = [cardA, cardB][i];
        show([cardA, cardB][1 - i], false);
        sfx.sparkle();
        anim(chosen, [{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }], { duration: 500 });
        await wait(900);
      }
    };
  };
})();
