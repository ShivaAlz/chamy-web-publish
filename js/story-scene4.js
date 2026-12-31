// Scene 4 (Chamy blows out the candles) as a small animated puppet. No libraries.
// Uses window.ChamyEye, window.ChamyLips (story-scene1.js) and window.MilaPuppet (story-scene2.js).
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
  function candleX(i) { return 183 + i * 16; }

  // moving eyes, placed exactly over the eyes of the blue drawing (chamy-shy.webp)
  // e: white centre and radii; p: pupil centre and radii; h: highlight
  function shyEye(n, e, p, h) {
    var cx = e[0], cy = e[1], rx = e[2], ry = e[3];
    return '<clipPath id="s4-clip' + n + '"><ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '"/></clipPath>' +
      '<g clip-path="url(#s4-clip' + n + ')"><ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (rx + 1) + '" ry="' + (ry + 1) + '" fill="#fff"/>' +
      '<g class="s4-shyp" style="transform-origin:' + p[0] + 'px ' + p[1] + 'px"><ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + p[2] + '" ry="' + p[3] + '" fill="#5b3318" stroke="#2a1708" stroke-width="1.5"/>' +
      '<ellipse cx="' + (p[0] - 3) + '" cy="' + (p[1] - 3) + '" rx="' + p[2] * .68 + '" ry="' + p[3] * .72 + '" fill="#3c1f08"/>' +
      '<circle cx="' + h[0] + '" cy="' + h[1] + '" r="' + h[2] + '" fill="#fff"/><circle cx="' + (p[0] - 6) + '" cy="' + (p[1] + 10) + '" r="2.6" fill="#fff" opacity=".8"/></g>' +
      '<g class="s4-shyl" style="transform-origin:' + cx + 'px ' + (cy - ry - 2) + 'px;transform:scaleY(0)"><rect x="' + (cx - rx - 3) + '" y="' + (cy - ry - 2) + '" width="' + (rx * 2 + 6) + '" height="' + (ry * 2 + 4) + '" fill="#6dc6e7"/>' +
      '<path d="M' + (cx - rx + 5) + ' ' + (cy + 8) + 'Q' + cx + ' ' + (cy + 24) + ' ' + (cx + rx - 5) + ' ' + (cy + 8) + '" fill="none" stroke="#12688f" stroke-width="5" stroke-linecap="round"/></g></g>' +
      '<g clip-path="url(#s4-clip' + n + ')"><g class="s4-half" style="transform:translateY(-' + (ry + 8) + 'px);transition:transform .35s ease-in-out">' +
      '<path d="M' + (cx - rx - 3) + ' ' + (cy - 8) + 'Q' + cx + ' ' + (cy + 4) + ' ' + (cx + rx + 3) + ' ' + (cy - 8) + 'V' + (cy - ry - 8) + 'H' + (cx - rx - 3) + 'Z" fill="#6dc6e7"/>' +
      '<path d="M' + (cx - rx - 3) + ' ' + (cy - 8) + 'Q' + cx + ' ' + (cy + 4) + ' ' + (cx + rx + 3) + ' ' + (cy - 8) + '" fill="none" stroke="#12688f" stroke-width="4.5"/></g></g>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="#1c789f" stroke-width="2"/>';
  }

  function markup() {
    var flags = '<path d="M0 14Q200 54 400 14" stroke="#5a3b22" stroke-width="2" fill="none"/>' + [28, 78, 128, 178, 228, 278, 328, 378].map(function (x, i) {
      var y = 34 - Math.floor(Math.abs(200 - x) / 14);
      return '<path d="M' + x + ' ' + y + 'l24 0l-12 22Z" fill="' + ['#FFC928', '#F5998C', '#9CCB5B', '#C9A6E8'][i % 4] + '"/>';
    }).join('');
    // the garland goes on past the picture, for screens that are wider than it
    flags += [-400, 400].map(function (dx) { return '<g transform="translate(' + dx + ' 0)">' + flags + '</g>'; }).join('');
    var candles = [0, 1, 2, 3, 4].map(function (i) {
      var x = candleX(i);
      return '<g><rect x="' + (x - 2.5) + '" y="150" width="5" height="18" rx="1.5" fill="#6DC3E3"/>' +
        '<g class="s4-flame" style="transform-origin:' + x + 'px 149px;transition:transform .25s,opacity .25s"><g class="s4-flicker" style="transform-origin:' + x + 'px 149px"><path d="M' + x + ' 134q7 10 0 15q-7 -5 0 -15" fill="#FFC928"/><path d="M' + x + ' 141q3.5 5 0 8q-3.5 -3 0 -8" fill="#F2793F"/></g></g>' +
        '<path class="s4-smoke" d="M' + x + ' 147q6 -7 0 -14q-6 -7 0 -14" stroke="#a9a29a" stroke-width="2.5" fill="none" stroke-linecap="round" opacity="0"/></g>';
    }).join('');
    var eye = window.ChamyEye;
    // colour change: one mask fades the blue drawing in, the other fades the green one out
    function mask(id, inner) { return '<mask id="' + id + '" maskUnits="userSpaceOnUse" x="-40" y="-40" width="380" height="430">' + inner + '</mask>'; }
    function soft(id, c) { return '<radialGradient id="' + id + '"><stop offset=".72" stop-color="' + c + '"/><stop offset="1" stop-color="' + c + '" stop-opacity="0"/></radialGradient>'; }
    var masks = '<defs>' + soft('s4-white', '#fff') + soft('s4-black', '#000') +
      mask('s4-in', '<circle class="s4-wipe" cx="170" cy="250" r="0" fill="url(#s4-white)"/>') +
      mask('s4-out', '<rect x="-40" y="-40" width="380" height="430" fill="#fff"/><circle class="s4-wipe" cx="170" cy="250" r="0" fill="url(#s4-black)"/>') + '</defs>';
    return '<rect x="-800" y="-900" width="2000" height="2100" fill="#fbefd9"/><g class="s4-cam" style="transform-origin:0 0;transition:transform 1.3s cubic-bezier(.4,0,.2,1)">' +
      '<rect x="-800" y="215" width="2000" height="1000" fill="#e8d3b4"/>' + window.ChamyRoom + flags +
      '<ellipse cx="96" cy="220" rx="52" ry="7" fill="#000" opacity=".12"/>' +
      '<g class="s4-move"><g transform="translate(24 62) scale(.46)"><g class="s4-react" style="transform-origin:160px 340px;transition:transform .7s ' + SPRING + '"><g class="s4-breathe" style="transform-origin:160px 340px">' +
      masks + '<g mask="url(#s4-out)"><image href="' + BASE + 'assets/story/chamy-calm.webp" width="300" height="350"/>' +
      eye(1, 114, 131, 34, 120, 134) + eye(2, 228, 130, 35, 222, 133) + '</g>' +
      '<g mask="url(#s4-in)"><image href="' + BASE + 'assets/story/chamy-shy.webp" width="300" height="350"/>' +
      shyEye(1, [134, 135, 32, 34], [122, 141, 20, 24], [127, 129, 6.5]) +
      shyEye(2, [230, 125, 28, 31], [219, 130, 17, 22], [221, 118, 5.5]) +
      // the blush glows while Chamy is embarrassed
      '<g class="s4-blush" opacity="0"><ellipse cx="103" cy="175" rx="21" ry="13" fill="#f4807a" opacity=".6"/><ellipse cx="247" cy="164" rx="19" ry="12" fill="#f4807a" opacity=".6"/></g></g>' +
      window.ChamyLips + window.ChamyHat +
      // puffed cheeks, only while blowing
      '<g class="s4-puff" style="transform-origin:170px 178px;transform:scale(0)"><circle cx="92" cy="182" r="30" fill="#b6d869" stroke="#3f5f12" stroke-width="5"/><circle cx="250" cy="180" r="30" fill="#b6d869" stroke="#3f5f12" stroke-width="5"/>' +
      '<ellipse cx="86" cy="184" rx="14" ry="10" fill="#f4807a" opacity=".6"/><ellipse cx="256" cy="182" rx="14" ry="10" fill="#f4807a" opacity=".6"/><ellipse cx="174" cy="194" rx="10" ry="12" fill="#8c2f2a" stroke="#3f5f12" stroke-width="5"/></g>' +
      '</g></g></g></g>' +
      // cake
      '<rect x="145" y="212" width="140" height="10" rx="4" fill="#b98a5a"/>' +
      '<rect x="170" y="168" width="90" height="44" rx="9" fill="#F5998C" stroke="#5a3b22" stroke-width="2"/>' +
      '<path d="M170 177Q170 168 179 168L251 168Q260 168 260 177L260 180q-7 12 -15 0q-7 14 -15 0q-7 10 -15 0q-7 14 -15 0q-7 10 -15 0q-8 12 -15 0Z" fill="#fff5e6"/>' +
      '<circle cx="190" cy="198" r="3.5" fill="#FFC928"/><circle cx="215" cy="202" r="3.5" fill="#6DC3E3"/><circle cx="240" cy="198" r="3.5" fill="#C9A6E8"/>' +
      candles +
      '<g transform="translate(340 118)">' + window.MilaPuppet.markup() + '</g>' +
      // Mila's wish: grey until she gets to blow
      '<g class="s4-wish" style="display:none;transform-origin:322px 64px"><circle cx="330" cy="68" r="4" fill="#fff" stroke="#1f2a44"/><ellipse cx="310" cy="42" rx="30" ry="22" fill="#fff" stroke="#1f2a44" stroke-width="2"/>' +
      '<path class="s4-star" d="M310 27L314.5 37.5L326 37.5L317 45L320.5 56L310 49L299.5 56L303 45L294 37.5L305.5 37.5Z" fill="#b9bcc4" stroke="#8d9099" stroke-width="1.5" stroke-linejoin="round"/></g>' +
      '<g class="s4-fx"></g></g>';
  }

  window.ChamyScene4 = function (svg, sfx) {
    svg.innerHTML = markup();
    function $(s) { return svg.querySelector(s); }
    var cam = $('.s4-cam'), react = $('.s4-react'), puff = $('.s4-puff'), lips = react.querySelector('.lips');
    var mila = window.MilaPuppet.control(cam);
    function alive() { return cam.isConnected; }
    function all(s) { return Array.prototype.slice.call(svg.querySelectorAll(s)); }

    anim($('.s4-breathe'), [{ transform: 'scale(1,1)' }, { transform: 'scale(1.018,.978)' }, { transform: 'scale(1,1)' }], { duration: 2600, iterations: Infinity });
    all('.s4-flicker').forEach(function (f, i) {
      anim(f, [{ transform: 'scale(1,1) rotate(-6deg)' }, { transform: 'scale(.85,1.18) rotate(6deg)' }], { duration: 420 + i * 70, iterations: Infinity, direction: 'alternate' });
    });

    function lids(to, ms) {
      all('.s1-lid').forEach(function (l) {
        l.style.transition = 'transform ' + (calm ? 0 : ms || 200) + 'ms ease-in-out';
        l.style.transform = 'scaleY(' + to + ')';
      });
    }
    function look(x, y) {
      all('.s1-pupil').forEach(function (p) {
        p.style.transition = 'transform .4s ' + SPRING;
        p.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      });
    }
    function scalePuff(k, ms) { puff.style.transition = 'transform ' + (calm ? 0 : ms) + 'ms ' + SPRING; puff.style.transform = 'scale(' + k + ')'; }
    function flames(on) {
      all('.s4-flame').forEach(function (f, i) {
        setTimeout(function () {
          f.style.transform = on ? 'scale(1)' : 'rotate(70deg) scale(1.3,.2)';
          f.style.opacity = on ? 1 : 0;
          if (on) sfx.hop();
        }, calm ? 0 : i * (on ? 260 : 70));
      });
    }
    function smoke() {
      all('.s4-smoke').forEach(function (s, i) {
        anim(s, [{ opacity: 0, transform: 'translateY(6px)' }, { opacity: .9, transform: 'translateY(-4px)', offset: .3 }, { opacity: 0, transform: 'translateY(-24px)' }], { duration: 1600, delay: i * 90 });
      });
    }
    function wind() {
      var fx = $('.s4-fx');
      [138, 150, 162].forEach(function (y, i) {
        var p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        p.setAttribute('d', 'M128 ' + y + 'q18 -9 36 0t36 0'); p.setAttribute('fill', 'none'); p.setAttribute('stroke', '#6DC3E3');
        p.setAttribute('stroke-width', 4); p.setAttribute('stroke-linecap', 'round'); p.setAttribute('opacity', 0);
        fx.appendChild(p);
        anim(p, [{ opacity: 0, transform: 'translateX(-20px)' }, { opacity: 1, transform: 'translateX(20px)', offset: .4 }, { opacity: 0, transform: 'translateX(85px)' }], { duration: 650, delay: i * 110, iterations: 2 });
        setTimeout(function () { p.remove(); }, 1700);
      });
    }
    function camera(t) { cam.style.transform = t; }
    function star(gold) {
      var s = $('.s4-star');
      s.setAttribute('fill', gold ? '#FFC928' : '#b9bcc4'); s.setAttribute('stroke', gold ? '#b98a10' : '#8d9099');
    }
    function bubble() {
      var w = $('.s4-wish');
      w.style.display = '';
      anim(w, [{ transform: 'scale(0)' }, { transform: 'scale(1)' }], { duration: 600, easing: SPRING });
    }

    // spreads (0 -> 1) or draws back (1 -> 0) the blue colour
    var colour = 0;
    function wipe(to) {
      window.ChamyPoof($('.s4-move'), react, to ? 'shy' : 'calm', function () {
        if (!alive()) return;
        colour = to;
        all('.s4-wipe').forEach(function (c) { c.setAttribute('r', to ? 440 : 0); c.setAttribute('opacity', 1); });
        if (to) { lips.setAttribute('data-face', 'shy'); lips.setAttribute('stroke', '#12688f'); lips.setAttribute('stroke-width', 3.5); }
        else { lips.removeAttribute('data-face'); lips.setAttribute('stroke', '#3f5f12'); lips.setAttribute('stroke-width', 5); }
      });
    }
    function sway(deg, ms) {
      anim($('.s4-move'), [{ transform: 'translateX(0px)' }, { transform: 'translateX(' + -deg + 'px)' }, { transform: 'translateX(' + deg + 'px)' }, { transform: 'translateX(' + -deg / 2 + 'px)' }, { transform: 'translateX(0px)' }], { duration: ms });
    }

    // embarrassed eyes: down and away, a quick peek at Mila, away again, shy blinks
    var shyRun = 0, shyTimers = [];
    function shyLook(x, y, k) {
      all('.s4-shyp').forEach(function (p) {
        p.style.transition = 'transform .35s ' + SPRING;
        p.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + (k || 1) + ')';
      });
    }
    // .3 means half closed (its own drawing), 1 is a full blink, 0 is open
    function shyLids(to, ms) {
      all('.s4-half').forEach(function (g) { g.style.transform = to > 0 && to < 1 ? 'translateY(0px)' : 'translateY(-44px)'; });
      if (to > 0 && to < 1) to = 0;
      all('.s4-shyl').forEach(function (l) {
        l.style.transition = 'transform ' + (calm ? 0 : ms || 130) + 'ms ease-in-out';
        l.style.transform = 'scaleY(' + to + ')';
      });
    }
    function later(ms, run, f) { shyTimers.push(setTimeout(function () { if (alive() && run === shyRun) f(); }, ms)); }
    function stopShy() { shyRun++; shyTimers.forEach(clearTimeout); shyTimers = []; }
    function shyEyes() {
      stopShy();
      var run = shyRun;
      (function cycle() {
        shyLook(-3, 9); shyLids(.3, 400);                       // looks down
        later(1100, run, function () { shyLids(1, 90); });
        later(1230, run, function () { shyLids(.3, 110); });
        later(1900, run, function () { shyLids(0, 200); shyLook(17, -3, 1.08); });  // peeks at Mila
        later(2900, run, function () { shyLids(.3, 200); shyLook(-9, 6); });        // quickly away
        later(3600, run, function () { shyLids(1, 90); });
        later(3730, run, function () { shyLids(.3, 110); });
        later(3920, run, function () { shyLids(1, 90); });
        later(4050, run, function () { shyLids(.3, 110); });
        later(4600, run, cycle);
      })();
      anim($('.s4-blush'), [{ opacity: .15 }, { opacity: .9 }], { duration: 900, iterations: Infinity, direction: 'alternate' });
    }

    // green Chamy blinks now and then (the blue eyes have their own blinks)
    var busy = false;
    (function blinkLoop() {
      setTimeout(function () {
        if (!alive()) return;
        if (!busy && colour === 0) { lids(1, 90); setTimeout(function () { if (alive() && !busy) lids(0, 110); }, 130); }
        blinkLoop();
      }, 1500 + Math.random() * 1500);
    })();

    mila.face('happy'); look(10, 5);
    return {
      // deep breath, big cheeks, whoosh
      blow: async function () {
        busy = true;
        look(12, 8);
        react.style.transform = 'rotate(-9deg) scale(.96,1.06)';
        scalePuff(1, 700); sfx.stretch();
        await wait(850);
        if (!alive()) return;
        react.style.transform = 'rotate(11deg) scale(1.04,.96)';
        lids(.5, 120); wind(); sfx.whoosh();
        await wait(250);
        flames(false);
        await wait(500);
        if (!alive()) return;
        smoke(); scalePuff(0, 300); lids(0);
        react.style.transform = '';
        await wait(500);
      },
      face: cam.querySelector('.m-head'), // Mila's, to touch
      // Mila's face falls
      milaSad: function () { mila.face('sad'); mila.raise(-16, 16, 700); mila.lean(9); },
      // close-up, held still so the child can read the feeling
      closeUp: function () { camera('translate(-446px,-99px) scale(1.9)'); },
      wideShot: function () { camera(''); },
      wishLost: function () { bubble(); star(false); mila.talk(2800); },
      // Chamy turns light blue: eyes down, shoulders in
      shy: function () {
        if (!alive()) return;
        $('.s4-wish').style.display = 'none';
        sfx.shy();
        // first the eyes drop and the shoulders sink, then the colour creeps up
        look(-5, 11); lids(.4, 600);
        react.style.transform = 'rotate(-4deg) scale(1.04,.93)';
        setTimeout(function () {
          if (!alive()) return;
          wipe(1, 1700);
          react.style.transform = 'scale(1.07,.9)';
        }, calm ? 0 : 650);
        setTimeout(function () {
          if (!alive()) return;
          sway(9, 1300);
          anim($('.s4-breathe'), [{ transform: 'scale(1,1)' }, { transform: 'scale(.95,1.05)' }, { transform: 'scale(1.02,.97)' }, { transform: 'scale(1,1)' }], { duration: 700 });
        }, calm ? 0 : 2300);
        setTimeout(function () { if (alive()) shyEyes(); }, calm ? 0 : 1500);
      },
      // a small bow towards Mila
      sorry: function () {
        react.style.transform = 'rotate(9deg) scale(1.02,.94)';
        // big round eyes up at Mila while saying sorry, then the shy eyes go on
        stopShy();
        var run = shyRun;
        shyLids(0, 250); shyLook(15, -4, 1.18);
        later(1500, run, function () { shyLids(1, 110); });
        later(1660, run, function () { shyLids(0, 130); });
        later(3600, run, shyEyes);
      },
      // Dad lights the candles again
      // the candles burn again, so the child sees and hears that she is happy
      milaHappy: function () { mila.face('happy'); },
      relight: function () {
        sfx.light();
        mila.face('calm'); mila.raise(0, 0); mila.lean(0);
        react.style.transform = 'scale(1,.97)';
        flames(true); bubble(); star(false);
      },
      // this time it is Mila's turn
      milaBlows: async function () {
        mila.face('dream'); mila.lean(-14); mila.raise(-48, 48);
        await wait(700);
        if (!alive()) return;
        mila.face('blow'); sfx.whoosh();
        await wait(250);
        flames(false);
        await wait(650);
        if (!alive()) return;
        smoke(); star(true); sfx.happy();
        mila.face('happy'); mila.lean(0); mila.raise(120, -120);
        anim($('.s4-wish'), [{ transform: 'scale(1)' }, { transform: 'scale(1.3)' }, { transform: 'scale(1)' }], { duration: 600 });
      },
      // back to green
      calmAgain: function () {
        if (!alive()) return;
        sfx.calm();
        stopShy(); shyLids(0, 200);
        wipe(0, 1600); lids(0, 700); busy = false;
        react.style.transform = '';
        anim($('.s4-breathe'), [{ transform: 'scale(1,1)' }, { transform: 'scale(.95,1.07)' }, { transform: 'scale(1,1)' }], { duration: 1600 });
        look(10, 2); mila.raise(0, 0);
      }
    };
  };
})();
