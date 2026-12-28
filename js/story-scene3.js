// Scene 3 (cake and candles): Chamy is tempted. No libraries.
// Uses window.ChamyEye (story-scene1.js) and window.MilaPuppet (story-scene2.js).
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
  function candleX(i) { return 183 + i * 16; }

  // a half-closed lid that slides down over one eye (opacity and position are set by lids())
  function halfLid(n, cx, cy, rx, ry) {
    var edge = 'Q' + cx + ' ' + (cy + 4) + ' ' + (cx + rx + 3) + ' ' + (cy - 8);
    return '<g clip-path="url(#s1-clip' + n + ')"><g class="s3-half" style="transform:translateY(-' + (ry + 8) + 'px);transition:transform .5s ease-in-out">' +
      '<path d="M' + (cx - rx - 3) + ' ' + (cy - 8) + edge + 'V' + (cy - ry - 8) + 'H' + (cx - rx - 3) + 'Z" fill="#b6d869"/>' +
      '<path d="M' + (cx - rx - 3) + ' ' + (cy - 8) + edge + '" fill="none" stroke="#3f5f12" stroke-width="5"/></g></g>' +
      '<ellipse class="s3-rim" cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="#5d821c" stroke-width="2.2"/>';
  }

  function markup() {
    var flags = '<path d="M0 14Q200 54 400 14" stroke="#5a3b22" stroke-width="2" fill="none"/>' + [28, 78, 128, 178, 228, 278, 328, 378].map(function (x, i) {
      var y = 34 - Math.floor(Math.abs(200 - x) / 14);
      return '<g class="s3-flag" style="transform-origin:' + (x + 12) + 'px ' + y + 'px"><path d="M' + x + ' ' + y + 'l24 0l-12 22Z" fill="' + ['#FFC928', '#F5998C', '#9CCB5B', '#C9A6E8'][i % 4] + '"/></g>';
    }).join('');
    // the garland goes on past the picture, for screens that are wider than it
    flags += [-400, 400].map(function (dx) { return '<g transform="translate(' + dx + ' 0)">' + flags + '</g>'; }).join('');
    var candles = [0, 1, 2, 3, 4].map(function (i) {
      var x = candleX(i);
      return '<g class="s3-candle" style="transform-origin:' + x + 'px 168px"><circle class="s3-glow" cx="' + x + '" cy="142" r="13" fill="#FFC928" opacity="0"/>' +
        '<rect x="' + (x - 2.5) + '" y="150" width="5" height="18" rx="1.5" fill="#6DC3E3"/>' +
        '<g class="s3-flame" style="transform-origin:' + x + 'px 149px"><path d="M' + x + ' 134q7 10 0 15q-7 -5 0 -15" fill="#FFC928"/><path d="M' + x + ' 141q3.5 5 0 8q-3.5 -3 0 -8" fill="#F2793F"/></g></g>';
    }).join('');
    var eye = window.ChamyEye;
    return '<rect x="-800" y="-900" width="2000" height="2100" fill="#fbefd9"/><rect x="-800" y="215" width="2000" height="1000" fill="#e8d3b4"/>' + window.ChamyRoom + flags +
      '<ellipse class="s3-shadow" cx="92" cy="220" rx="52" ry="7" fill="#000" opacity=".12"/>' +
      '<g class="s3-move"><g transform="translate(20 62) scale(.46)"><g class="s3-react" style="transform-origin:160px 340px"><g class="s3-breathe" style="transform-origin:160px 340px">' +
      '<image href="' + BASE + 'assets/story/chamy-calm.webp" width="300" height="350"/>' +
      eye(1, 114, 131, 34, 120, 134) + eye(2, 228, 130, 35, 222, 133) +
      // stronger blush while tempted
      '<g class="s3-blush" style="opacity:0;transition:opacity .5s"><ellipse cx="82" cy="175" rx="20" ry="12" fill="#f4807a" opacity=".55"/><ellipse cx="258" cy="172" rx="20" ry="12" fill="#f4807a" opacity=".55"/></g>' +
      window.ChamyLips + window.ChamyHat +
      // heavy half-closed lids: the edge runs from rim to rim, inside the eye's own outline
      halfLid(1, 114, 130.5, 31, 34.5) + halfLid(2, 227.5, 129.5, 31.5, 35.5) +
      // little tongue hanging from the smile line, right of the middle
      '<g class="s3-tongue" style="transform-origin:193px 193px;transform:scale(0)">' +
      '<path d="M180 196Q192 198 207 186Q224 204 213 218Q200 231 187 217Q180 208 180 196Z" fill="#f27d93" stroke="#8c2f45" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<path d="M194 199Q200 207 201 217" stroke="#c04a60" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="211" cy="204" rx="3" ry="5" fill="#ffc2cd"/></g>' +
      // the smile again on top, so the tongue comes out from under it
      '<path d="M123 175Q171 221 219 175" stroke="#34540d" stroke-width="5.5" fill="none" stroke-linecap="round"/>' +
      '</g></g></g></g>' +
      // cake
      '<rect x="145" y="212" width="140" height="10" rx="4" fill="#b98a5a"/>' +
      '<rect x="170" y="168" width="90" height="44" rx="9" fill="#F5998C" stroke="#5a3b22" stroke-width="2"/>' +
      '<path d="M170 177Q170 168 179 168L251 168Q260 168 260 177L260 180q-7 12 -15 0q-7 14 -15 0q-7 10 -15 0q-7 14 -15 0q-7 10 -15 0q-8 12 -15 0Z" fill="#fff5e6"/>' +
      '<circle cx="190" cy="198" r="3.5" fill="#FFC928"/><circle cx="215" cy="202" r="3.5" fill="#6DC3E3"/><circle cx="240" cy="198" r="3.5" fill="#C9A6E8"/>' +
      candles +
      '<g transform="translate(340 118)"><g class="s3-mila">' + window.MilaPuppet.markup() + '</g></g>' +
      '<g class="s3-fx"></g>';
  }

  // The two choices as pictures, like in the swing story: Chamy blowing the candles out, or
  // singing while Mila stands behind the cake. They are laid over whatever is drawn.
  function littleChamy(x, y) { return '<g transform="translate(' + x + ' ' + y + ') scale(.18)">' + window.ChamySvg.draw('green') + '</g>'; }
  function littleCake(x, blown) {
    var candles = [-10, 0, 10].map(function (d) {
      var c = x + d;
      return '<rect x="' + (c - 1.6) + '" y="-2" width="3.2" height="11" rx="1" fill="#6DC3E3"/>' +
        // blown at: the flames lie flat, away from Chamy
        '<path d="M' + c + ' -13q4.5 6 0 10q-4.5 -3 0 -10" fill="#FFC928" stroke="#F2793F" stroke-width="1"' + (blown ? ' transform="rotate(78 ' + c + ' -4)"' : '') + '/>';
    }).join('');
    return candles + '<rect x="' + (x - 20) + '" y="9" width="40" height="23" rx="6" fill="#F5998C" stroke="#5a3b22" stroke-width="1.6"/>' +
      '<path d="M' + (x - 20) + ' 15q0 -6 6 -6h28q6 0 6 6q-5 8 -10 0q-5 8 -10 0q-5 8 -10 0q-5 8 -10 0Z" fill="#fff5e6"/>';
  }
  function note(x, y) {
    return '<g fill="#8a5bb5" stroke="#8a5bb5" stroke-width="2.2" stroke-linecap="round"><ellipse cx="' + x + '" cy="' + y + '" rx="4" ry="3"/><path d="M' + (x + 3.6) + ' ' + y + 'v-13l6 4" fill="none"/></g>';
  }
  function choicePicture(i) {
    if (i === 0) {
      return littleChamy(-59, -27) + littleCake(34, true) +
        '<path d="M-6 -2q9 -5 17 -2M-5 6q9 -1 16 1M-7 -10q9 -8 18 -5" fill="none" stroke="#6DA9C9" stroke-width="2.6" stroke-linecap="round"/>';
    }
    return littleChamy(-59, -22) + '<g transform="translate(34 -21) scale(.34)">' + window.MilaPuppet.markup() + '</g><g transform="translate(0 8)">' +
      littleCake(34, false) + '</g>' + note(-12, -14) + note(2, -24);
  }
  // a blowing face for the little Chamy: eyes squeezed shut, cheeks puffed, mouth round
  function blowingFace(g) {
    // the lids leave the scene's blinking alone, or it would open these eyes again
    g.querySelectorAll('.s1-lid').forEach(function (l) { l.classList.remove('s1-lid'); l.style.transform = 'scaleY(1)'; });
    function puff(x) {
      return '<ellipse cx="' + x + '" cy="525" rx="92" ry="78" fill="#b6d967" stroke="#46701a" stroke-width="15"/>' +
        '<ellipse cx="' + x + '" cy="522" rx="50" ry="36" fill="#ff9d92"/>';
    }
    g.querySelector('.cs-mouth').innerHTML = puff(300) + puff(735) +
      '<ellipse cx="535" cy="568" rx="42" ry="48" fill="#8c2f2a" stroke="#3f6414" stroke-width="18"/>';
  }
  window.ChamyCandleCard = function (svg, i, x) {
    var g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('transform', 'translate(' + x + ' 56)');
    g.innerHTML = '<g class="st-guide" style="cursor:pointer;transform-origin:0px 0px">' +
      window.ChamySvg.defs() + '<rect x="-64" y="-46" width="128" height="92" rx="22" fill="#fff" stroke="#1f2a44" stroke-width="3"/>' + choicePicture(i) + '</g>';
    window.ChamyVeil(svg);
    svg.appendChild(g);
    if (i === 0) blowingFace(g);
    anim(g.firstChild, [{ transform: 'scale(.3)' }, { transform: 'scale(1.12)', offset: .7 }, { transform: 'scale(1)' }], { duration: 420 });
    return g;
  };

  window.ChamyScene3 = function (svg, sfx) {
    svg.innerHTML = markup();
    function $(s) { return svg.querySelector(s); }
    var move = $('.s3-move'), react = $('.s3-react'), tongue = $('.s3-tongue'), shadow = $('.s3-shadow');
    var milaSlot = $('.s3-mila'), mila = window.MilaPuppet.control(milaSlot);
    var tempted = false; var asking = false;
    function alive() { return move.isConnected; }

    mila.face('happy');
    anim($('.s3-breathe'), [{ transform: 'scale(1,1)' }, { transform: 'scale(1.018,.978)' }, { transform: 'scale(1,1)' }], { duration: 2600, iterations: Infinity });
    svg.querySelectorAll('.s3-flag').forEach(function (f, i) {
      anim(f, [{ transform: 'rotate(-7deg)' }, { transform: 'rotate(5deg)' }], { duration: 1300 + (i % 3) * 240, iterations: Infinity, direction: 'alternate' });
    });
    svg.querySelectorAll('.s3-flame').forEach(function (f, i) {
      anim(f, [{ transform: 'scale(1,1) rotate(-6deg)' }, { transform: 'scale(.85,1.18) rotate(6deg)' }], { duration: 420 + i * 70, iterations: Infinity, direction: 'alternate' });
    });

    function lids(to, ms) {
      svg.querySelectorAll('.s1-lid').forEach(function (l) {
        l.style.transition = 'transform ' + (calm ? 0 : ms || 300) + 'ms ease-in-out';
        l.style.transform = 'scaleY(' + to + ')';
      });
    }
    function halfLids(on) {
      all('.s3-half').forEach(function (g) { g.style.transform = on ? 'translateY(0px)' : 'translateY(-44px)'; });
    }
    function all(s) { return Array.prototype.slice.call(svg.querySelectorAll(s)); }
    function blink() { lids(1, 90); setTimeout(function () { if (alive()) lids(0, 110); }, 110); }
    (function blinkLoop() { setTimeout(function () { if (!alive()) return; if (!tempted || asking) blink(); blinkLoop(); }, 1800 + Math.random() * 2000); })();
    function look(x, y) {
      ['.s1-p1', '.s1-p2'].forEach(function (s) {
        var p = $(s);
        p.style.transition = 'transform .45s ' + SPRING;
        p.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      });
    }
    function show(k, ms) { tongue.style.transition = 'transform ' + (calm ? 0 : ms || 450) + 'ms ' + SPRING; tongue.style.transform = 'scale(' + k + ')'; }
    function number(text) {
      var fx = $('.s3-fx');
      fx.innerHTML = '<text x="215" y="110" font-size="44" font-weight="700" text-anchor="middle" fill="#c23a5b" stroke="#fff" stroke-width="7" paint-order="stroke" style="transform-origin:215px 96px">' + text + '</text>';
      anim(fx.firstChild, [{ transform: 'scale(0) rotate(-18deg)' }, { transform: 'scale(1.3) rotate(5deg)', offset: .55 }, { transform: 'scale(1) rotate(0deg)' }], { duration: 450 });
    }

    look(9, 6);
    return {
      // one candle jumps and glows, everybody watches it
      count: function (n) {
        var c = svg.querySelectorAll('.s3-candle')[n - 1];
        anim(c, [{ transform: 'translateY(0px) scale(1,1)' }, { transform: 'translateY(-16px) scale(.9,1.15)', offset: .4 }, { transform: 'translateY(0px) scale(1.15,.85)', offset: .75 }, { transform: 'translateY(0px) scale(1,1)' }], { duration: 550 });
        c.querySelector('.s3-glow').setAttribute('opacity', '.35');
        number(n);
        look(7 + n, 5);
        mila.raise(n % 2 ? -34 : -10, n % 2 ? 34 : 10, 300);
        anim(milaSlot, [{ transform: 'translateY(0px)' }, { transform: 'translateY(-12px)' }, { transform: 'translateY(0px)' }], { duration: 400 });
      },
      // side eye at the cake, heavy lids, tongue sneaks out and licks, Chamy creeps closer
      tempt: function () {
        if (!alive()) return;
        tempted = true;
        $('.s3-fx').innerHTML = '';
        mila.raise(0, 0);
        look(-6, 0);
        setTimeout(function () { if (tempted && alive()) { halfLids(true); look(17, 5); } }, 450);
        setTimeout(function () {
          if (!tempted || !alive()) return;
          show(1);
          $('.s3-blush').style.opacity = 1;
          anim(move, [{ transform: 'translateX(0px)' }, { transform: 'translateX(12px)' }], { duration: 2200, fill: 'forwards' });
          anim(shadow, [{ transform: 'translateX(0px)' }, { transform: 'translateX(12px)' }], { duration: 2200, fill: 'forwards' });
          anim(react, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(5deg)' }], { duration: 900, fill: 'forwards' });
        }, 900);
        setTimeout(function () {
          if (!tempted || !alive()) return;
          // lick: along the lip and back again
          anim(tongue, [{ transform: 'scale(1) translate(0px,0px) rotate(0deg)' }, { transform: 'scale(1) translate(-40px,1px) rotate(32deg)', offset: .35 }, { transform: 'scale(1) translate(-40px,1px) rotate(32deg)', offset: .5 }, { transform: 'scale(1.12) translate(4px,-3px) rotate(-22deg)', offset: .85 }, { transform: 'scale(1) translate(0px,0px) rotate(0deg)' }], { duration: 1500, iterations: 2 });
        }, 1500);
      },
      // the question: the tempted face stays, but holds still so nothing distracts
      ask: function () {
        if (!alive()) return;
        tongue.getAnimations().forEach(function (a) { a.cancel(); });
        asking = true;
        setTimeout(function () { if (alive()) blink(); }, 600);
      }
    };
  };
})();
