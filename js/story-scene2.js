// Scene 2 (hiding among the balloons) as a small animated puppet. No libraries.
// Uses window.ChamyEye from story-scene1.js. window.MilaPuppet is meant for later scenes too.
(function () {
  'use strict';
  var BASE = document.documentElement.getAttribute('data-base') || '';
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SPRING = 'cubic-bezier(.34,1.56,.64,1)';

  function anim(el, frames, opts) {
    var o = Object.assign({ duration: 600, easing: 'ease-in-out', fill: 'none' }, opts);
    if (calm) { o.duration = 1; o.delay = 0; o.iterations = 1; }
    return el.animate(frames, o);
  }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  /* ---------- Mila: head (0,0), feet at y=98 ---------- */
  var O = 'stroke="#5a3b22" stroke-width="2.2" stroke-linejoin="round"';
  var HAIR = '#8a5230', SKINM = '#fbd9b8';
  // mood is only used for the still pictures; the puppet switches faces itself
  function milaMarkup(mood) {
    function arm(cls, s, turn) {
      return '<g class="' + cls + '" style="transform-origin:' + s * 16 + 'px 43px"><g transform="rotate(' + turn + ' ' + s * 16 + ' 43)">' +
        '<path d="M' + s * 18 + ' 46Q' + s * 30 + ' 54 ' + s * 33 + ' 66" stroke="#5a3b22" stroke-width="11.5" stroke-linecap="round" fill="none"/>' +
        '<path d="M' + s * 18 + ' 46Q' + s * 30 + ' 54 ' + s * 33 + ' 66" stroke="' + SKINM + '" stroke-width="7.5" stroke-linecap="round" fill="none"/>' +
        '<circle cx="' + s * 33.5 + '" cy="68" r="6" fill="' + SKINM + '" ' + O + '/>' +
        '<ellipse cx="' + s * 19 + '" cy="45" rx="9" ry="8" fill="#B78BE0" ' + O + '/></g></g>';
    }
    function eye(x) {
      var big = mood === 'excited' ? 1.15 : 1;
      return '<g class="m-blink" style="transform-origin:' + x + 'px 2px">' +
        '<ellipse cx="' + x + '" cy="2" rx="' + 8.5 * big + '" ry="' + 10 * big + '" fill="#fff" stroke="#3d2314" stroke-width="1.6"/>' +
        '<circle cx="' + x + '" cy="3.5" r="' + 7 * big + '" fill="#6b3d1e"/><circle cx="' + x + '" cy="4" r="' + 4.4 * big + '" fill="#2a160a"/>' +
        '<circle cx="' + (x + 2.8) + '" cy="-.5" r="' + 2.8 * big + '" fill="#fff"/><circle cx="' + (x - 3) + '" cy="7" r="1.5" fill="#fff" opacity=".85"/>' +
        '<path d="M' + (x - 8.6 * big) + ' 0Q' + x + ' ' + -14.5 * big + ' ' + (x + 8.6 * big) + ' 0" stroke="#3d2314" stroke-width="1.8" fill="none" stroke-linecap="round"/></g>';
    }
    function tail(cls, s) {
      return '<g class="' + cls + '" style="transform-origin:' + s * 30 + 'px -14px">' +
        '<path d="M' + s * 30 + ' -18C' + s * 56 + ' -24 ' + s * 62 + ' 8 ' + s * 48 + ' 28C' + s * 46 + ' 16 ' + s * 36 + ' 10 ' + s * 30 + ' -6Z" fill="' + HAIR + '" ' + O + '/>' +
        '<path d="M' + s * 34 + ' -15l' + s * 12 + ' -9l' + s * 1 + ' 13ZM' + s * 34 + ' -15l' + s * -2 + ' -15l' + s * 13 + ' 5Z" fill="#F5998C" ' + O + '/>' +
        '<circle cx="' + s * 34.5 + '" cy="-15" r="4" fill="#F5998C" ' + O + '/></g>';
    }
    var sad = mood === 'sad', happy = mood === 'happy', wow = mood === 'excited';
    var turnL = happy ? 118 : wow ? -34 : 0;
    var hide = ' style="display:none"';
    var mouth = sad ? '<path d="M-8 25Q0 17 8 25" stroke="#a6402f" stroke-width="3" fill="none" stroke-linecap="round"/>'
      : wow ? '<ellipse cx="0" cy="23" rx="6" ry="7" fill="#a6402f" stroke="#5a3b22" stroke-width="1.6"/>'
      : '<path class="m-smile"' + (happy ? hide : '') + ' d="M-8 19Q0 27 8 19" stroke="#a6402f" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<g class="m-grin"' + (happy ? '' : hide) + '><path d="M-11 17Q0 19 11 17Q9 31 0 31Q-9 31 -11 17Z" fill="#a6402f" stroke="#5a3b22" stroke-width="1.6" stroke-linejoin="round"/><path d="M-5 28Q0 23 5 28Q0 32 -5 28Z" fill="#f27d93"/></g>';
    return '<g class="m-move"><ellipse cy="100" rx="34" ry="5" fill="#000" opacity=".12"/>' +
      '<g class="m-body" style="transform-origin:0px 98px">' +
      // legs and shoes
      '<path d="M-10 78L-11 92M10 78L11 92" stroke="#5a3b22" stroke-width="11"/><path d="M-10 78L-11 92M10 78L11 92" stroke="' + SKINM + '" stroke-width="7"/>' +
      '<ellipse cx="-13" cy="95" rx="10" ry="6" fill="#E8604C" ' + O + '/><ellipse cx="13" cy="95" rx="10" ry="6" fill="#E8604C" ' + O + '/>' +
      // dress
      '<path d="M-17 37Q0 32 17 37L31 78Q32 82 27 83Q0 90 -27 83Q-32 82 -31 78Z" fill="#C9A6E8" ' + O + '/>' +
      '<path d="M-27 72Q0 80 27 72" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="1 8"/>' +
      '<path d="M0 54c-5 -6 -12 1 0 9c12 -8 5 -15 0 -9Z" fill="#FFC928"/>' +
      arm('m-armL', -1, turnL) + arm('m-armR', 1, -turnL) +
      '<path d="M-14 36Q-10 48 0 39Q10 48 14 36Q0 31 -14 36Z" fill="#fff" ' + O + '/>' +
      // head
      '<g class="m-head" style="transform-origin:0px 30px">' +
      tail('m-tailL', -1) + tail('m-tailR', 1) +
      '<path d="M-39 8C-46 -30 -26 -45 0 -45C26 -45 46 -30 39 8C34 18 -34 18 -39 8Z" fill="' + HAIR + '" ' + O + '/>' +
      '<circle cx="-36" cy="8" r="6.5" fill="' + SKINM + '" ' + O + '/><circle cx="36" cy="8" r="6.5" fill="' + SKINM + '" ' + O + '/>' +
      '<path d="M0 -34C24 -34 36 -18 36 3C36 25 20 35 0 35C-20 35 -36 25 -36 3C-36 -18 -24 -34 0 -34Z" fill="' + SKINM + '" ' + O + '/>' +
      '<ellipse cx="-23" cy="16" rx="6.5" ry="4.5" fill="#F5998C" opacity=".65"/><ellipse cx="23" cy="16" rx="6.5" ry="4.5" fill="#F5998C" opacity=".65"/>' +
      '<g class="m-open">' + eye(-14) + eye(14) + '</g>' +
      '<path class="m-shut"' + hide + ' d="M-21 4Q-14 -5 -7 4M7 4Q14 -5 21 4" stroke="#3d2314" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M-2 13Q0 15.5 2.5 13" stroke="#c98a68" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<g class="m-talk" style="transform-origin:0px 19px">' + mouth +
      (mood ? '' : '<path class="m-frown" style="display:none" d="M-8 26Q0 17 8 26" stroke="#a6402f" stroke-width="3" fill="none" stroke-linecap="round"/>') + '</g>' +
      (mood ? '' : '<g class="m-blow" style="display:none">' +
        '<circle cx="-23" cy="16" r="10" fill="#f9b9a4" opacity=".85"/><circle cx="23" cy="16" r="10" fill="#f9b9a4" opacity=".85"/>' +
        '<ellipse cx="-3" cy="22" rx="5.5" ry="6.5" fill="#7d2b20" stroke="#d9695a" stroke-width="3.2"/>' +
        '<g class="m-gust" stroke="#8fc9e8" stroke-width="2.6" fill="none" stroke-linecap="round">' +
        '<path d="M-14 18q-9 -5 -18 -1"/><path d="M-15 24q-11 1 -21 6"/><path d="M-13 30q-7 6 -15 13"/></g></g>') +
      (mood ? '' : '<g class="m-sad" style="display:none"><path d="M-22 -9L-9 -14M22 -9L9 -14" stroke="#5a3b22" stroke-width="2.6" stroke-linecap="round"/><path d="M21 10q7 11 0 14q-7 -3 0 -14" fill="#6DC3E3"/></g>') +
      // fringe
      '<path d="M-37 1C-43 -30 -22 -44 2 -43C28 -42 43 -26 37 1C31 -6 26 -13 22 -21C12 -19 -8 -17 -24 -19C-27 -10 -31 -3 -37 1Z" fill="' + HAIR + '" ' + O + '/>' +
      '<path d="M-22 -31Q-8 -39 8 -36" stroke="#b9774a" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
      // the birthday crown: today is Mila's day
      '<path d="M-21 -35L-25 -59L-11 -49L0 -66L11 -49L25 -59L21 -35Q0 -43 -21 -35Z" fill="#FFC928" ' + O + '/>' +
      '<circle cx="-25" cy="-60" r="3.6" fill="#FFC928" ' + O + '/><circle cx="0" cy="-67" r="3.6" fill="#FFC928" ' + O + '/><circle cx="25" cy="-60" r="3.6" fill="#FFC928" ' + O + '/>' +
      '<circle cx="0" cy="-47" r="4" fill="#E8604C"/><circle cx="-13" cy="-43" r="2.6" fill="#6DC3E3"/><circle cx="13" cy="-43" r="2.6" fill="#6DC3E3"/>' +
      // round, raised eyebrows; the sad ones replace them
      (sad ? '' : '<path class="m-brow" d="M-21 -12Q-14.5 -18 -8 -13.5M21 -12Q14.5 -18 8 -13.5" stroke="#5a3b22" stroke-width="2.2" fill="none" stroke-linecap="round"/>') +
      (sad ? '<path d="M-22 -9L-9 -14M22 -9L9 -14" stroke="#5a3b22" stroke-width="2.6" stroke-linecap="round"/><path d="M21 10q7 11 0 14q-7 -3 0 -14" fill="#6DC3E3"/>' : '') +
      '</g></g></g>';
  }

  window.MilaPuppet = {
    markup: milaMarkup,
    still: function (x, y, mood) { return '<g transform="translate(' + x + ' ' + y + ')">' + milaMarkup(mood) + '</g>'; },
    control: function (root) {
      function $(s) { return root.querySelector(s); }
      var head = $('.m-head'), body = $('.m-body'), move = $('.m-move');
      anim(body, [{ transform: 'scale(1,1)' }, { transform: 'scale(1.012,.984)' }, { transform: 'scale(1,1)' }], { duration: 2900, iterations: Infinity });
      anim($('.m-tailL'), [{ transform: 'rotate(-7deg)' }, { transform: 'rotate(7deg)' }], { duration: 1700, iterations: Infinity, direction: 'alternate' });
      anim($('.m-tailR'), [{ transform: 'rotate(7deg)' }, { transform: 'rotate(-7deg)' }], { duration: 1700, iterations: Infinity, direction: 'alternate' });
      (function blink() {
        setTimeout(function () {
          if (!root.isConnected) return;
          root.querySelectorAll('.m-blink').forEach(function (e) {
            anim(e, [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.1)' }, { transform: 'scaleY(1)' }], { duration: 170 });
          });
          blink();
        }, 1600 + Math.random() * 2600);
      })();
      function show(sel, on) { $(sel).style.display = on ? '' : 'none'; }
      var arms = [];
      function raise(l, r, ms) {
        arms.forEach(function (a) { a.cancel(); });
        arms = [['.m-armL', l], ['.m-armR', r]].map(function (p) {
          return anim($(p[0]), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(' + p[1] + 'deg)' }], { duration: ms || 420, easing: SPRING, fill: 'forwards' });
        });
      }
      return {
        move: move,
        face: function (mood) {
          show('.m-open', mood !== 'dream' && mood !== 'blow'); show('.m-shut', mood === 'dream' || mood === 'blow');
          show('.m-grin', mood === 'happy'); show('.m-smile', mood !== 'happy' && mood !== 'sad' && mood !== 'blow');
          if ($('.m-blow')) {
            show('.m-blow', mood === 'blow');
            if (mood === 'blow') anim($('.m-gust'), [{ transform: 'translate(6px,0px)', opacity: 0 }, { transform: 'translate(-8px,1px)', opacity: 1 }, { transform: 'translate(-28px,4px)', opacity: 0 }], { duration: 420, iterations: 3 });
          }
          if ($('.m-sad')) { show('.m-brow', mood !== 'sad'); show('.m-sad', mood === 'sad'); show('.m-frown', mood === 'sad'); }
        },
        raise: raise,
        lean: function (deg) { anim(head, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(' + deg + 'deg)' }], { duration: 500, easing: SPRING, fill: 'forwards' }); },
        talk: function (ms) {
          anim($('.m-talk'), [{ transform: 'scaleY(1)' }, { transform: 'scaleY(1.7)' }, { transform: 'scaleY(1)' }], { duration: 260, iterations: Math.round(ms / 260) });
          anim(head, [{ transform: 'translateY(0px)' }, { transform: 'translateY(-3px)' }, { transform: 'translateY(0px)' }], { duration: 520, iterations: Math.max(1, Math.round(ms / 520)), composite: 'add' });
        }
      };
    }
  };

  // the quiet party room behind every indoor scene: a window and a few presents, nothing moves
  function present(x, y, w, h, fill, band) {
    var m = x + w / 2;
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="' + fill + '" ' + O + '/>' +
      '<rect x="' + (m - 3.5) + '" y="' + y + '" width="7" height="' + h + '" fill="' + band + '"/>' +
      '<path d="M' + m + ' ' + y + 'c-14 -16 -20 4 0 0c20 4 14 -16 0 0" fill="' + band + '" ' + O + '/>';
  }
  window.ChamyRoom = '<g class="room">' +
    '<rect x="166" y="58" width="68" height="62" rx="9" fill="#cfeaf6" stroke="#d3a875" stroke-width="5"/>' +
    '<path d="M200 60V118M168 89H232" stroke="#d3a875" stroke-width="3"/>' +
    '<path d="M175 80q6 -8 13 -2q9 -4 10 6h-25z" fill="#fff"/><rect x="160" y="119" width="80" height="7" rx="3" fill="#d3a875"/>' +
    present(-74, 184, 40, 34, '#F5998C', '#fff') + present(-36, 198, 26, 20, '#C9A6E8', '#FFC928') +
    present(424, 188, 34, 30, '#FFC928', '#E8604C') + present(461, 200, 24, 18, '#6DC3E3', '#fff') +
    '</g>';

  /* ---------- the scene ---------- */
  // x, y, radius, colour: the same colours as Chamy's dots
  var BALLOONS = [
    [62, 122, 27, '#C9A6E8'], [96, 78, 29, '#F5998C'], [146, 58, 27, '#FFC928'], [205, 46, 25, '#6DC3E3'],
    [258, 74, 29, '#C9A6E8'], [276, 134, 26, '#F5998C'], [106, 146, 31, '#6DC3E3'], [236, 138, 30, '#FFC928']
  ];

  function markup() {
    var flags = '<path d="M0 14Q200 54 400 14" stroke="#5a3b22" stroke-width="2" fill="none"/>' + [28, 78, 128, 178, 228, 278, 328, 378].map(function (x, i) {
      return '<g class="s2-flag" style="transform-origin:' + (x + 12) + 'px ' + (34 - Math.floor(Math.abs(200 - x) / 14)) + 'px"><path d="M' + x + ' ' + (34 - Math.floor(Math.abs(200 - x) / 14)) + 'l24 0l-12 22Z" fill="' + ['#FFC928', '#F5998C', '#9CCB5B', '#C9A6E8'][i % 4] + '"/></g>';
    }).join('');
    // the garland goes on past the picture, for screens that are wider than it
    flags += [-400, 400].map(function (dx) { return '<g transform="translate(' + dx + ' 0)">' + flags + '</g>'; }).join('');
    var balloons = BALLOONS.map(function (b) {
      var x = b[0], y = b[1], r = b[2];
      return '<g class="s2-away"><g class="s2-bob"><path d="M' + x + ' ' + (y + r * 1.2) + 'q-8 24 0 46" stroke="#a88f6a" fill="none"/>' +
        '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="' + r * 1.2 + '" fill="' + b[3] + '" stroke="#5a3b22" stroke-width="2"/>' +
        '<path d="M' + (x - 4) + ' ' + (y + r * 1.2) + 'l8 0l-4 7Z" fill="' + b[3] + '"/>' +
        '<ellipse cx="' + (x - r * .38) + '" cy="' + (y - r * .5) + '" rx="' + r * .18 + '" ry="' + r * .3 + '" fill="#fff" opacity=".55"/></g></g>';
    }).join('');
    var eye = window.ChamyEye;
    return '<rect x="-800" y="-900" width="2000" height="2100" fill="#fbefd9"/><rect x="-800" y="215" width="2000" height="1000" fill="#e8d3b4"/>' + window.ChamyRoom + flags + balloons +
      '<ellipse class="s2-shadow" cx="182" cy="220" rx="50" ry="7" fill="#000" opacity=".12" style="transform-origin:182px 220px"/>' +
      '<g class="s2-move"><g transform="translate(112 62) scale(.46)"><g class="s2-react" style="transform-origin:160px 340px;cursor:pointer"><g class="s2-breathe" style="transform-origin:160px 340px">' +
      '<image href="' + BASE + 'assets/story/chamy-calm.webp" width="300" height="350"/>' +
      '<image class="s2-dots" href="' + BASE + 'assets/story/chamy-dots.webp" width="300" height="350" style="opacity:0"/>' +
      eye(1, 114, 131, 34, 120, 134) + eye(2, 228, 130, 35, 222, 133) + window.ChamyLips +
      '<g transform="translate(176 -20) rotate(16 36 40) scale(2.3)"><g class="s2-hat" style="transform-origin:16px 34px"><path d="M0 34L16 0L32 34Q16 40 0 34Z" fill="#F2793F" stroke="#5a3b22" stroke-width="1.6" stroke-linejoin="round"/><circle cx="16" cy="0" r="5.5" fill="#FFC928"/><circle cx="12" cy="24" r="3" fill="#fff"/><circle cx="21" cy="17" r="3" fill="#fff"/></g></g>' +
      '</g></g></g></g>' +
      // present
      '<g transform="translate(262 158)"><g class="s2-box" style="transform-origin:30px 60px"><rect y="16" width="60" height="44" rx="8" fill="#6DC3E3" stroke="#23566b" stroke-width="2"/><rect x="25" y="16" width="10" height="44" fill="#FFC928"/>' +
      '<rect x="-5" y="6" width="70" height="15" rx="6" fill="#8fd3ee" stroke="#23566b" stroke-width="2"/><path d="M30 6C14 -14 2 6 30 6C58 6 46 -14 30 6" fill="#FFC928" stroke="#b98a10" stroke-width="2"/></g></g>' +
      '<g transform="translate(352 118)"><g class="s2-mila" style="transform:translateX(140px)">' + milaMarkup() + '</g></g>' +
      // wish bubble, above Mila and clear of Chamy's hat
      '<g class="s2-wish" style="display:none;transform-origin:350px 72px"><circle cx="348" cy="70" r="3.5" fill="#fff" stroke="#1f2a44"/><circle cx="338" cy="62" r="5.5" fill="#fff" stroke="#1f2a44"/>' +
      '<ellipse cx="322" cy="33" rx="34" ry="25" fill="#fff" stroke="#1f2a44" stroke-width="2"/><g transform="translate(42 -15)"><g class="s2-star" style="transform-origin:280px 48px"><path d="M280 31L285 43L298 43L288 51L292 64L280 56L268 64L272 51L262 43L275 43Z" fill="#FFC928" stroke="#b98a10" stroke-width="1.5" stroke-linejoin="round"/></g></g></g>' +
      '<g class="s2-fx"></g>';
  }

  window.ChamyScene2 = function (svg, sfx) {
    svg.innerHTML = markup();
    function $(s) { return svg.querySelector(s); }
    var move = $('.s2-move'), react = $('.s2-react'), hat = $('.s2-hat'), dots = $('.s2-dots'), shadow = $('.s2-shadow');
    var milaSlot = $('.s2-mila'), mila = window.MilaPuppet.control(milaSlot);
    var hidden = false;
    function alive() { return move.isConnected; }

    anim($('.s2-breathe'), [{ transform: 'scale(1,1)' }, { transform: 'scale(1.018,.978)' }, { transform: 'scale(1,1)' }], { duration: 2600, iterations: Infinity });
    svg.querySelectorAll('.s2-bob').forEach(function (b, i) {
      anim(b, [{ transform: 'translate(0px,-4px)' }, { transform: 'translate(' + (i % 2 ? 3 : -3) + 'px,5px)' }], { duration: 1700 + i * 190, iterations: Infinity, direction: 'alternate' });
    });
    svg.querySelectorAll('.s2-flag').forEach(function (f, i) {
      anim(f, [{ transform: 'rotate(-7deg)' }, { transform: 'rotate(7deg)' }], { duration: 1300 + (i % 3) * 240, iterations: Infinity, direction: 'alternate' });
    });

    function lid(n, ms) { anim($('.s1-l' + n), [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)', offset: .4 }, { transform: 'scaleY(1)', offset: .6 }, { transform: 'scaleY(0)' }], { duration: ms || 190 }); }
    function blink() { lid(1); lid(2); }
    (function blinkLoop() { setTimeout(function () { if (!alive()) return; blink(); blinkLoop(); }, 1700 + Math.random() * 2000); })();
    function look(x, y) {
      ['.s1-p1', '.s1-p2'].forEach(function (s) {
        var p = $(s);
        p.style.transition = 'transform .25s ' + SPRING;
        p.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      });
    }
    function jiggleHat() {
      anim(hat, [{ transform: 'rotate(0deg) scale(1,1)' }, { transform: 'rotate(-16deg) scale(1,1.12)' }, { transform: 'rotate(13deg)' }, { transform: 'rotate(-7deg)' }, { transform: 'rotate(0deg) scale(1,1)' }], { duration: 750 });
    }
    function hopTo(el, from, to, ms, n) {
      var frames = [];
      for (var i = 0; i <= n * 2; i++) {
        var k = i / (n * 2);
        frames.push({ transform: 'translate(' + (from + (to - from) * k) + 'px,' + (i % 2 ? -24 : 0) + 'px)' });
      }
      return anim(el, frames, { duration: ms, easing: 'linear', fill: 'forwards' });
    }
    function word(x, y, text, color, delay) {
      setTimeout(function () {
        if (!alive()) return;
        var t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        t.setAttribute('x', x); t.setAttribute('y', y); t.setAttribute('font-size', 26); t.setAttribute('font-weight', 700);
        t.setAttribute('text-anchor', 'middle'); t.setAttribute('fill', color); t.setAttribute('stroke', '#fff');
        t.setAttribute('stroke-width', 5); t.setAttribute('paint-order', 'stroke');
        t.style.transformOrigin = x + 'px ' + y + 'px';
        t.textContent = text;
        $('.s2-fx').appendChild(t);
        anim(t, [{ transform: 'scale(0) rotate(-20deg)' }, { transform: 'scale(1.3) rotate(5deg)', offset: .5 }, { transform: 'scale(1) rotate(0deg)' }], { duration: 420, fill: 'forwards' });
        setTimeout(function () { t.remove(); }, 1300);
      }, delay || 0);
    }
    function sparkles(x, y) {
      ['#FFC928', '#F5998C', '#6DC3E3', '#C9A6E8', '#9CCB5B', '#FFC928', '#F5998C', '#6DC3E3'].forEach(function (c, i) {
        var s = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        s.setAttribute('d', 'M0 -7L2 -2L7 0L2 2L0 7L-2 2L-7 0L-2 -2Z'); s.setAttribute('fill', c);
        $('.s2-fx').appendChild(s);
        var a = i / 8 * Math.PI * 2;
        anim(s, [{ transform: 'translate(' + x + 'px,' + y + 'px) scale(.3)', opacity: 1 },
          { transform: 'translate(' + (x + Math.cos(a) * 78) + 'px,' + (y + Math.sin(a) * 62) + 'px) scale(1.3) rotate(90deg)', opacity: 0 }], { duration: 800, easing: 'ease-out', fill: 'forwards' });
        setTimeout(function () { s.remove(); }, 850);
      });
    }
    function fadeDots(to, ms) {
      dots.style.transition = 'opacity ' + (calm ? 0 : ms) + 'ms ease-in-out';
      dots.style.opacity = to;
    }

    // see-through while hiding: the balloons show through, eyes and party hat stay solid
    function ghost(on, ms) {
      var t = 'opacity ' + (calm ? 0 : ms) + 'ms ease-in-out';
      var body = react.querySelector('image');
      body.style.transition = t; body.style.opacity = on ? 0 : 1;
      dots.style.transition = t; dots.style.opacity = on ? .38 : 1;
    }

    return {
      target: react,
      // Chamy hops in among the balloons
      enter: function () {
        hopTo(move, -250, 0, 1300, 3);
        anim(react, [{ transform: 'scale(1,1)' }, { transform: 'scale(.95,1.06)' }, { transform: 'scale(1.1,.9)' }, { transform: 'scale(.95,1.06)' }, { transform: 'scale(1.1,.9)' }, { transform: 'scale(.95,1.06)' }, { transform: 'scale(1,1)' }], { duration: 1300, easing: 'linear' });
        return wait(1350).then(function () { if (alive()) { look(0, -12); setTimeout(function () { look(0, 0); }, 900); } });
      },
      // dots appear one breath later; only the hat gives Chamy away
      hide: function () {
        if (!alive()) return;
        hidden = true;
        anim(react, [{ transform: 'scale(1,1)' }, { transform: 'scale(1.1,.88)' }, { transform: 'scale(.96,1.05)' }, { transform: 'scale(1,1)' }], { duration: 800 });
        sfx.shy();
        ghost(true, 1200);
        (function peek() {
          setTimeout(function () {
            if (!alive() || !hidden) return;
            jiggleHat(); look(9, 2);
            setTimeout(function () { if (hidden) look(-9, 2); }, 500);
            setTimeout(function () { if (hidden) look(0, 0); }, 1000);
            peek();
          }, 2400);
        })();
      },
      // jumps out: balloons swing aside
      reveal: async function () {
        hidden = false;
        ghost(false, 350);
        anim(react, [{ transform: 'scale(1,1)' }, { transform: 'scale(1.18,.78)' }], { duration: 260, fill: 'forwards' });
        await wait(280);
        if (!alive()) return;
        sfx.pop(); word(92, 70, 'Pop!', '#c23a5b'); word(300, 62, 'Pop!', '#c23a5b', 220);
        react.getAnimations().forEach(function (a) { a.cancel(); });
        anim(react, [{ transform: 'translateY(0px) scale(.9,1.14)' }, { transform: 'translateY(-90px) scale(1,1) rotate(-7deg)', offset: .4 }, { transform: 'translateY(0px) scale(1.2,.8)', offset: .75 }, { transform: 'translateY(-10px) scale(.96,1.05)', offset: .88 }, { transform: 'translateY(0px) scale(1,1)' }], { duration: 900 });
        anim(shadow, [{ transform: 'scale(1)' }, { transform: 'scale(.55)', offset: .4 }, { transform: 'scale(1)' }], { duration: 900 });
        anim(hat, [{ transform: 'translateY(0px) rotate(0deg)' }, { transform: 'translateY(-26px) rotate(160deg)', offset: .45 }, { transform: 'translateY(0px) rotate(360deg)' }], { duration: 900 });
        svg.querySelectorAll('.s2-away').forEach(function (b, i) {
          var dx = (BALLOONS[i][0] - 182) * .42, dy = (BALLOONS[i][1] - 130) * .35 - 8;
          anim(b, [{ transform: 'translate(0px,0px)' }, { transform: 'translate(' + dx + 'px,' + dy + 'px)', offset: .35 }, { transform: 'translate(' + dx * .55 + 'px,' + dy * .55 + 'px)' }], { duration: 900, easing: SPRING, fill: 'forwards' });
        });
        sparkles(182, 140);
        await wait(950);
        if (alive()) blink();
      },
      // Mila skips in from the right and points at the box
      milaIn: async function () {
        look(12, 2);
        mila.face('happy'); mila.raise(120, -120);
        hopTo(milaSlot, 140, 0, 1100, 3);
        await wait(1150);
        if (alive()) mila.raise(20, -20);
      },
      // who is speaking moves
      milaTalk: function (ms) { mila.talk(ms); },
      chamyTalk: function (ms) {
        anim(react, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-3deg) translateY(-7px)' }, { transform: 'rotate(2deg)' }, { transform: 'rotate(0deg)' }], { duration: 520, iterations: Math.max(1, Math.round(ms / 520)) });
      },
      milaPeek: function () { mila.lean(-13); mila.raise(95, 0); },
      // Chamy shakes the dots off and guards the present
      secret: function () {
        anim(react, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-11deg)' }, { transform: 'rotate(11deg)' }, { transform: 'rotate(-8deg)' }, { transform: 'rotate(5deg)' }, { transform: 'rotate(0deg)' }], { duration: 700 });
        fadeDots(0, 700);
        setTimeout(function () {
          if (!alive()) return;
          anim(move, [{ transform: 'translate(0px,0px)' }, { transform: 'translate(34px,-18px)', offset: .5 }, { transform: 'translate(62px,0px)' }], { duration: 550, fill: 'forwards' });
          anim(shadow, [{ transform: 'translateX(0px)' }, { transform: 'translateX(62px)' }], { duration: 550, fill: 'forwards' });
          mila.lean(0); mila.raise(0, 0);
          look(0, 0); lid(2, 900);
        }, 650);
      },
      // Mila closes her eyes and thinks of her wish
      dream: function () {
        mila.face('dream'); mila.raise(-48, 48); mila.lean(9);
        look(12, -8);
        var w = $('.s2-wish');
        w.style.display = '';
        anim(w, [{ transform: 'scale(0)' }, { transform: 'scale(1)' }], { duration: 650, easing: SPRING });
        anim($('.s2-star'), [{ transform: 'rotate(-14deg) scale(.9)' }, { transform: 'rotate(14deg) scale(1.12)' }], { duration: 900, iterations: Infinity, direction: 'alternate' });
        tinkle();
        function tinkle() { sfx.happy(); }
      }
    };
  };
})();
