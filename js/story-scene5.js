// Scene 5 (Chamy sings and waits, Mila makes her wish) as a small animated puppet. No libraries.
// Uses window.ChamyEye, window.ChamyLips (story-scene1.js) and window.MilaPuppet (story-scene2.js).
(function () {
  'use strict';
  var BASE = document.documentElement.getAttribute('data-base') || '';
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SPRING = 'cubic-bezier(.34,1.56,.64,1)';
  var NS = 'http://www.w3.org/2000/svg';

  function anim(el, frames, opts) {
    var o = Object.assign({ duration: 600, easing: 'ease-in-out', fill: 'none' }, opts);
    if (calm) { o.duration = 1; o.delay = 0; o.iterations = 1; }
    return el.animate(frames, o);
  }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function candleX(i) { return 183 + i * 16; }

  // closed, smiling eye that covers the open one while Chamy enjoys the song
  function joyEye(cx, cy, ry) {
    return '<g class="s5-joy" style="opacity:0;transition:opacity .18s"><ellipse cx="' + cx + '" cy="' + cy + '" rx="33" ry="' + (ry + 1.5) + '" fill="#b6d869"/>' +
      '<path d="M' + (cx - 25) + ' ' + (cy + 9) + 'Q' + cx + ' ' + (cy - 20) + ' ' + (cx + 25) + ' ' + (cy + 9) + '" fill="none" stroke="#3f5f12" stroke-width="7" stroke-linecap="round"/></g>';
  }

  // a short blink for the yellow drawing, which has its eyes painted in
  function yellowLid(cx, cy) {
    return '<g class="s5-ylid" style="opacity:0"><ellipse cx="' + cx + '" cy="' + cy + '" rx="32" ry="35.5" fill="#fdd021"/>' +
      '<path d="M' + (cx - 25) + ' ' + (cy + 6) + 'Q' + cx + ' ' + (cy + 24) + ' ' + (cx + 25) + ' ' + (cy + 6) + '" fill="none" stroke="#a96a06" stroke-width="6" stroke-linecap="round"/></g>';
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
        '<g class="s5-flame" style="transform-origin:' + x + 'px 149px;transition:transform .25s,opacity .25s"><g class="s5-flicker" style="transform-origin:' + x + 'px 149px"><path d="M' + x + ' 134q7 10 0 15q-7 -5 0 -15" fill="#FFC928"/><path d="M' + x + ' 141q3.5 5 0 8q-3.5 -3 0 -8" fill="#F2793F"/></g></g>' +
        '<path class="s5-smoke" d="M' + x + ' 147q6 -7 0 -14q-6 -7 0 -14" stroke="#a9a29a" stroke-width="2.5" fill="none" stroke-linecap="round" opacity="0"/></g>';
    }).join('');
    var eye = window.ChamyEye;
    // the yellow spreads from the tummy, the same way the blue does in scene 4
    function mask(id, inner) { return '<mask id="' + id + '" maskUnits="userSpaceOnUse" x="-40" y="-40" width="380" height="430">' + inner + '</mask>'; }
    function soft(id, c) { return '<radialGradient id="' + id + '"><stop offset=".72" stop-color="' + c + '"/><stop offset="1" stop-color="' + c + '" stop-opacity="0"/></radialGradient>'; }
    var masks = '<defs>' + soft('s5-white', '#fff') + soft('s5-black', '#000') +
      mask('s5-in', '<circle class="s5-wipe" cx="170" cy="250" r="0" fill="url(#s5-white)"/>') +
      mask('s5-out', '<rect x="-40" y="-40" width="380" height="430" fill="#fff"/><circle class="s5-wipe" cx="170" cy="250" r="0" fill="url(#s5-black)"/>') + '</defs>';
    return '<rect x="-800" y="-900" width="2000" height="2100" fill="#fbefd9"/><g class="s5-cam" style="transform-origin:0 0;transition:transform 1.3s cubic-bezier(.4,0,.2,1)">' +
      '<rect x="-800" y="215" width="2000" height="1000" fill="#e8d3b4"/>' + flags +
      '<ellipse cx="96" cy="220" rx="52" ry="7" fill="#000" opacity=".12"/>' +
      '<g class="s5-move"><g transform="translate(24 62) scale(.46)"><g class="s5-react" style="transform-origin:160px 340px;transition:transform .5s ' + SPRING + '"><g class="s5-breathe" style="transform-origin:160px 340px">' +
      masks + '<g mask="url(#s5-out)"><image href="' + BASE + 'assets/story/chamy-calm.webp" width="300" height="350"/>' +
      eye(1, 114, 131, 34, 120, 134) + eye(2, 228, 130, 35, 222, 133) + joyEye(114, 131, 34) + joyEye(228, 130, 35) + '</g>' +
      '<g mask="url(#s5-in)"><image href="' + BASE + 'assets/story/chamy-happy.webp" width="300" height="350"/>' + yellowLid(112, 131) + yellowLid(229, 128) + '</g>' +
      window.ChamyLips + window.ChamyHat +
      '</g></g></g></g>' +
      // cake
      '<rect x="145" y="212" width="140" height="10" rx="4" fill="#b98a5a"/>' +
      '<rect x="170" y="168" width="90" height="44" rx="9" fill="#F5998C" stroke="#5a3b22" stroke-width="2"/>' +
      '<path d="M170 177Q170 168 179 168L251 168Q260 168 260 177L260 180q-7 12 -15 0q-7 14 -15 0q-7 10 -15 0q-7 14 -15 0q-7 10 -15 0q-8 12 -15 0Z" fill="#fff5e6"/>' +
      '<circle cx="190" cy="198" r="3.5" fill="#FFC928"/><circle cx="215" cy="202" r="3.5" fill="#6DC3E3"/><circle cx="240" cy="198" r="3.5" fill="#C9A6E8"/>' +
      candles +
      '<g class="s5-mila" style="transform-origin:340px 216px"><g transform="translate(340 118)">' + window.MilaPuppet.markup() + '</g></g>' +
      // Mila's wish: grey until she blows
      '<g class="s5-wish" style="display:none;transform-origin:322px 64px"><circle cx="330" cy="68" r="4" fill="#fff" stroke="#1f2a44"/><ellipse cx="310" cy="42" rx="30" ry="22" fill="#fff" stroke="#1f2a44" stroke-width="2"/>' +
      '<path class="s5-star" d="M310 27L314.5 37.5L326 37.5L317 45L320.5 56L310 49L299.5 56L303 45L294 37.5L305.5 37.5Z" fill="#b9bcc4" stroke="#8d9099" stroke-width="1.5" stroke-linejoin="round"/></g>' +
      '<g class="s5-fx"></g></g>';
  }

  window.ChamyScene5 = function (svg, sfx) {
    svg.innerHTML = markup();
    function $(s) { return svg.querySelector(s); }
    function all(s) { return Array.prototype.slice.call(svg.querySelectorAll(s)); }
    var cam = $('.s5-cam'), react = $('.s5-react'), fx = $('.s5-fx');
    var mila = window.MilaPuppet.control(cam);
    function alive() { return cam.isConnected; }

    anim($('.s5-breathe'), [{ transform: 'scale(1,1)' }, { transform: 'scale(1.018,.978)' }, { transform: 'scale(1,1)' }], { duration: 2600, iterations: Infinity });
    all('.s5-flicker').forEach(function (f, i) {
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
    function joy(on) { all('.s5-joy').forEach(function (j) { j.style.opacity = on ? 1 : 0; }); }
    function make(tag, attrs) {
      var el = document.createElementNS(NS, tag);
      Object.keys(attrs).forEach(function (k) { el.setAttribute(k, attrs[k]); });
      fx.appendChild(el);
      return el;
    }

    // one music note that floats from Chamy's mouth towards Mila
    var notes = 0;
    function note() {
      var i = notes++;
      var n = make('text', { x: 122 + (i % 3) * 10, y: 138, 'font-size': 20 + (i % 2) * 6, fill: ['#8a5fc7', '#e2674f', '#2f8fb5', '#d39a00'][i % 4], opacity: 0 });
      n.textContent = i % 2 ? '♫' : '♪';
      var dx = 45 + (i % 4) * 22, dy = -55 - (i % 3) * 18;
      anim(n, [{ opacity: 0, transform: 'translate(0px,0px)' }, { opacity: 1, transform: 'translate(' + dx * .3 + 'px,' + dy * .5 + 'px)', offset: .25 }, { opacity: 0, transform: 'translate(' + dx + 'px,' + dy + 'px)' }], { duration: 1900 });
      setTimeout(function () { n.remove(); }, 1900);
    }

    var timers = [], loops = [];
    function every(ms, f) { timers.push(setInterval(function () { if (alive()) f(); else stopSinging(); }, ms)); }
    function stopSinging() {
      timers.forEach(clearInterval); timers = [];
      loops.forEach(function (a) { a.cancel(); }); loops = [];
      if (!alive()) return;
      joy(false); lids(0); react.style.transform = '';
    }

    function wind() {
      [136, 148, 160].forEach(function (y, i) {
        var p = make('path', { d: 'M316 ' + y + 'q-18 -9 -36 0t-36 0', fill: 'none', stroke: '#6DC3E3', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0 });
        anim(p, [{ opacity: 0, transform: 'translateX(18px)' }, { opacity: 1, transform: 'translateX(-18px)', offset: .4 }, { opacity: 0, transform: 'translateX(-75px)' }], { duration: 650, delay: i * 100, iterations: 2 });
        setTimeout(function () { p.remove(); }, 1700);
      });
    }
    function flamesOut() {
      all('.s5-flame').reverse().forEach(function (f, i) {
        setTimeout(function () { f.style.transform = 'rotate(-70deg) scale(1.3,.2)'; f.style.opacity = 0; }, calm ? 0 : i * 70);
      });
    }
    function smoke() {
      all('.s5-smoke').forEach(function (s, i) {
        anim(s, [{ opacity: 0, transform: 'translateY(6px)' }, { opacity: .9, transform: 'translateY(-4px)', offset: .3 }, { opacity: 0, transform: 'translateY(-24px)' }], { duration: 1600, delay: i * 90 });
      });
    }
    function confetti() {
      var colours = ['#FFC928', '#F5998C', '#9CCB5B', '#C9A6E8', '#6DC3E3'];
      for (var i = 0; i < 36; i++) {
        (function (i) {
          var c = make('rect', { x: 20 + (i * 97) % 360, y: -10, width: 6, height: 9, rx: 1.5, fill: colours[i % 5], opacity: 0, style: 'transform-box:fill-box;transform-origin:center' });
          anim(c, [{ opacity: 1, transform: 'translate(0px,0px) rotate(0deg)' }, { opacity: 1, transform: 'translate(' + ((i % 5) - 2) * 9 + 'px,170px) rotate(' + (i % 2 ? 300 : -300) + 'deg)', offset: .8 }, { opacity: 0, transform: 'translate(' + ((i % 5) - 2) * 11 + 'px,225px) rotate(' + (i % 2 ? 380 : -380) + 'deg)' }], { duration: 2100 + (i % 4) * 250, delay: (i % 9) * 80 });
          setTimeout(function () { c.remove(); }, 3800);
        })(i);
      }
    }

    // spreads (0 -> 1) or draws back (1 -> 0) the yellow colour
    var colour = 0;
    function wipe(to) {
      window.ChamyPoof($('.s5-move'), react, to ? 'happy' : 'calm', function () {
        if (!alive()) return;
        colour = to;
        all('.s5-wipe').forEach(function (c) { c.setAttribute('r', to ? 440 : 0); c.setAttribute('opacity', 1); });
      });
    }

    function blink() {
      lids(1, 90);
      all('.s5-ylid').forEach(function (l) { l.style.opacity = 1; });
      setTimeout(function () {
        if (!alive()) return;
        lids(0, 110);
        all('.s5-ylid').forEach(function (l) { l.style.opacity = 0; });
      }, 150);
    }
    (function blinkLoop() {
      setTimeout(function () { if (!alive()) return; blink(); blinkLoop(); }, 1300 + Math.random() * 1400);
    })();

    mila.face('happy'); look(12, 4);
    return {
      // Chamy sings to Mila: rocking to the beat, eyes closing with joy, notes flying
      sing: function () {
        stopSinging();
        loops = [
          anim($('.s5-move'), [{ transform: 'translateX(-7px)' }, { transform: 'translateX(7px)' }], { duration: 900, iterations: Infinity, direction: 'alternate' }),
          anim(react, [{ transform: 'rotate(-6deg) scale(1,1)' }, { transform: 'rotate(1deg) scale(.97,1.05)' }, { transform: 'rotate(8deg) scale(1,1)' }], { duration: 900, iterations: Infinity, direction: 'alternate' }),
          // Mila listens and sways the other way
          anim($('.s5-mila'), [{ transform: 'rotate(4deg)' }, { transform: 'rotate(-4deg)' }], { duration: 900, iterations: Infinity, direction: 'alternate' })
        ];
        note(); every(420, note);
        var beat = 0;
        every(700, function () { beat++; var shut = beat % 5 >= 3; joy(shut); });
      },
      stopSinging: stopSinging,
      // Mila closes her eyes, puts her hands together and wishes
      wish: function () {
        stopSinging(); look(14, 2);
        mila.face('dream'); mila.raise(-48, 48, 600);
        var w = $('.s5-wish');
        w.style.display = '';
        anim(w, [{ transform: 'scale(0)' }, { transform: 'scale(1)' }], { duration: 600, easing: SPRING });
        sfx.calm();
      },
      milaBlows: async function () {
        mila.lean(-14); mila.face('blow');
        await wait(550);
        if (!alive()) return;
        sfx.whoosh(); wind();
        await wait(200);
        flamesOut();
        await wait(550);
        if (!alive()) return;
        smoke();
        $('.s5-star').setAttribute('fill', '#FFC928'); $('.s5-star').setAttribute('stroke', '#b98a10');
        anim($('.s5-wish'), [{ transform: 'scale(1)' }, { transform: 'scale(1.3)' }, { transform: 'scale(1)' }], { duration: 600 });
        sfx.cheer(); confetti();
        mila.face('happy'); mila.lean(0); mila.raise(120, -120);
        sfx.jump(); anim($('.s5-mila'), [{ transform: 'translateY(0px)' }, { transform: 'translateY(-14px)' }, { transform: 'translateY(0px)' }], { duration: 480, iterations: 3 });
        anim($('.s5-move'), [{ transform: 'translateY(0px)' }, { transform: 'translateY(-12px)' }, { transform: 'translateY(0px)' }], { duration: 480, iterations: 3, delay: 120 });
      },
      // Chamy cheers for Mila with a big hop
      hooray: function () {
        anim($('.s5-move'), [{ transform: 'translateY(0px)' }, { transform: 'translateY(-26px)' }, { transform: 'translateY(0px)' }], { duration: 500, iterations: 2 });
        anim($('.s5-breathe'), [{ transform: 'scale(1,1)' }, { transform: 'scale(1.08,.9)' }, { transform: 'scale(.93,1.09)' }, { transform: 'scale(1,1)' }], { duration: 500, iterations: 2 });
      },
      // close-up on Mila, held still so the child can read the feeling
      closeUp: function () { cam.style.transform = 'translate(-446px,-99px) scale(1.9)'; },
      wideShot: function () { cam.style.transform = ''; },
      // Chamy turns yellow and hops for joy
      yellow: function () {
        if (!alive()) return;
        $('.s5-wish').style.display = 'none';
        mila.raise(0, 0);
        sfx.happy(); wipe(1, 1500);
        setTimeout(function () {
          if (!alive()) return;
          anim($('.s5-move'), [{ transform: 'translateY(0px)' }, { transform: 'translateY(-20px)' }, { transform: 'translateY(0px)' }], { duration: 520, iterations: 3 });
          anim($('.s5-breathe'), [{ transform: 'scale(1,1)' }, { transform: 'scale(1.07,.9)' }, { transform: 'scale(.94,1.08)' }, { transform: 'scale(1,1)' }], { duration: 520, iterations: 3 });
        }, calm ? 0 : 1100);
      },
      // back to green
      green: function () {
        if (!alive()) return;
        sfx.calm(); wipe(0, 1600); look(10, 2);
        anim($('.s5-breathe'), [{ transform: 'scale(1,1)' }, { transform: 'scale(.95,1.07)' }, { transform: 'scale(1,1)' }], { duration: 1600 });
      }
    };
  };
})();
