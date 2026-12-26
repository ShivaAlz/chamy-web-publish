// Scene 6 (guess what is in the present) as a small animated puppet. No libraries.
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

  var O = 'stroke="#1f2a44" stroke-width="2" stroke-linejoin="round"';
  // what the child can guess: ball, fish, frog
  var THINGS = [
    '<circle r="15" fill="#F2793F" ' + O + '/><path d="M-15 0Q0 8 15 0M0 -15Q-9 0 0 15" fill="none" stroke="#fff" stroke-width="2.4"/>',
    '<path d="M-17 0Q-4 -15 10 0Q-4 15 -17 0Z" fill="#6DC3E3" ' + O + '/><path d="M8 0L18 -9L18 9Z" fill="#6DC3E3" ' + O + '/><circle cx="-9" cy="-3" r="2.4" fill="#1f2a44"/>',
    '<ellipse cy="4" rx="17" ry="12" fill="#4f9e3f" ' + O + '/><circle cx="-9" cy="-8" r="6.5" fill="#4f9e3f" ' + O + '/><circle cx="9" cy="-8" r="6.5" fill="#4f9e3f" ' + O + '/><circle cx="-9" cy="-8" r="2.8" fill="#111"/><circle cx="9" cy="-8" r="2.8" fill="#111"/><path d="M-8 6Q0 13 8 6" fill="none" stroke="#1f2a44" stroke-width="2"/>'
  ];
  var BUBBLE_X = [130, 200, 270];

  function markup() {
    var flags = '<path d="M0 14Q200 54 400 14" stroke="#5a3b22" stroke-width="2" fill="none"/>' + [28, 78, 128, 178, 228, 278, 328, 378].map(function (x, i) {
      var y = 34 - Math.floor(Math.abs(200 - x) / 14);
      return '<path d="M' + x + ' ' + y + 'l24 0l-12 22Z" fill="' + ['#FFC928', '#F5998C', '#9CCB5B', '#C9A6E8'][i % 4] + '" opacity=".45"/>';
    }).join('');
    // the garland goes on past the picture, for screens that are wider than it
    flags += [-400, 400].map(function (dx) { return '<g transform="translate(' + dx + ' 0)">' + flags + '</g>'; }).join('');
    var bubbles = THINGS.map(function (t, i) {
      return '<g transform="translate(' + BUBBLE_X[i] + ' 56)"><g class="s6-bubble" style="cursor:pointer;opacity:0"><g class="s6-float">' +
        '<circle class="s6-ring" r="29" fill="#fff" stroke="#1f2a44" stroke-width="2"/>' + t + '</g></g></g>';
    }).join('');
    var eye = window.ChamyEye;
    return '<rect x="-800" y="-900" width="2000" height="2100" fill="#fbefd9"/><rect x="-800" y="215" width="2000" height="1000" fill="#e8d3b4"/>' + window.ChamyRoom + flags +
      '<ellipse cx="200" cy="232" rx="185" ry="22" fill="#e3b7a0" opacity=".55"/>' +
      '<ellipse cx="96" cy="220" rx="52" ry="7" fill="#000" opacity=".12"/>' +
      '<g class="s6-move"><g transform="translate(24 62) scale(.46)"><g class="s6-react" style="transform-origin:160px 340px;transition:transform .6s ' + SPRING + '"><g class="s6-breathe" style="transform-origin:160px 340px">' +
      '<image href="' + BASE + 'assets/story/chamy-calm.webp" width="300" height="350"/>' + eye(1, 114, 131, 34, 120, 134) + eye(2, 228, 130, 35, 222, 133) +
      window.ChamyLips + window.ChamyHat +
      window.ChamyTongue.mouth('s6') +
      '</g></g></g></g>' +
      '<g class="s6-mila" style="transform-origin:340px 216px"><g transform="translate(340 118)">' + window.MilaPuppet.markup() + '</g></g>' +
      bubbles +
      // the present
      '<ellipse class="s6-shadow" cx="200" cy="218" rx="34" ry="5" fill="#000" opacity=".12"/>' +
      '<g class="s6-carry" style="transition:transform .9s cubic-bezier(.4,0,.2,1)"><g transform="translate(170 162)"><g class="s6-box" style="transform-origin:30px 56px">' +
      '<rect y="16" width="60" height="40" rx="6" fill="#6DC3E3" stroke="#23566b" stroke-width="2"/><rect x="25" y="16" width="10" height="40" fill="#FFC928"/>' +
      '<g class="s6-lid" style="transform-origin:30px 14px"><rect x="-5" y="6" width="70" height="15" rx="6" fill="#8fd3ee" stroke="#23566b" stroke-width="2"/><path d="M30 6C14 -14 2 6 30 6C58 6 46 -14 30 6" fill="#FFC928" stroke="#b98a10" stroke-width="2"/></g>' +
      '</g></g></g>' +
      // tongue, drawn from the throat to the present
      window.ChamyTongue.markup('s6') +
      '<g class="s6-fx"></g>';
  }

  window.ChamyScene6 = function (svg, sfx) {
    svg.innerHTML = markup();
    function $(s) { return svg.querySelector(s); }
    function all(s) { return Array.prototype.slice.call(svg.querySelectorAll(s)); }
    var box = $('.s6-box'), carry = $('.s6-carry'), react = $('.s6-react'), tongue = $('.s6-tongue'), fx = $('.s6-fx');
    var mila = window.MilaPuppet.control($('.s6-mila'));
    function alive() { return box.isConnected; }

    anim($('.s6-breathe'), [{ transform: 'scale(1,1)' }, { transform: 'scale(1.018,.978)' }, { transform: 'scale(1,1)' }], { duration: 2600, iterations: Infinity });

    function lids(to, ms) {
      all('.s1-lid').forEach(function (l) {
        l.style.transition = 'transform ' + (calm ? 0 : ms || 200) + 'ms ease-in-out';
        l.style.transform = 'scaleY(' + to + ')';
      });
    }
    function look(x1, y1, x2, y2) {
      [['.s1-p1', x1, y1], ['.s1-p2', x2 === undefined ? x1 : x2, y2 === undefined ? y1 : y2]].forEach(function (p) {
        var el = $(p[0]);
        el.style.transition = 'transform .35s ' + SPRING;
        el.style.transform = 'translate(' + p[1] + 'px,' + p[2] + 'px)';
      });
    }
    (function blinkLoop() {
      setTimeout(function () {
        if (!alive()) return;
        lids(1, 90); setTimeout(function () { if (alive()) lids(0, 110); }, 130);
        blinkLoop();
      }, 1500 + Math.random() * 1800);
    })();

    // something alive is in the present: it jumps now and then
    var quiet = false;
    function hop() {
      sfx.boing();
      anim(box, [{ transform: 'translateY(0) scale(1,1) rotate(0)' }, { transform: 'scale(1.15,.84)', offset: .15 }, { transform: 'translateY(-22px) scale(.92,1.12) rotate(-8deg)', offset: .45 },
        { transform: 'translateY(-14px) rotate(8deg)', offset: .62 }, { transform: 'scale(1.14,.86)', offset: .82 }, { transform: 'translateY(0) scale(1,1) rotate(0)' }], { duration: 800 });
      anim($('.s6-lid'), [{ transform: 'translateY(0)' }, { transform: 'translateY(-8px) rotate(9deg)' }, { transform: 'translateY(0)' }], { duration: 800 });
    }
    (function hopLoop() {
      setTimeout(function () { if (!alive()) return; if (!quiet) hop(); hopLoop(); }, 2600);
    })();

    // the tongue: reach 0 (in the mouth) .. 1 (on the present); sag bends the middle
    var reach = 0, sag = 0, pulled = 0; // pulled: how far the child has dragged the present
    var mouth = $('.s6-mouth'), root = $('.s6-root');
    function openMouth(on) {
      if (on) { mouth.style.display = ''; mouth.getBoundingClientRect(); mouth.style.transform = 'scaleY(1)'; return; }
      mouth.style.transform = 'scaleY(.1)';
      setTimeout(function () { mouth.style.display = 'none'; }, calm ? 1 : 230);
    }
    function drawTongue() {
      var pt = svg.createSVGPoint();
      pt.x = 170; pt.y = 212;
      var m = root.getScreenCTM(), o = svg.getScreenCTM();
      var at = m && o ? pt.matrixTransform(o.inverse().multiply(m)) : { x: 105, y: 165 };
      var ax = at.x, ay = at.y, bx = 178 + pulled, by = 188;
      var ex = ax + (bx - ax) * reach, ey = ay + (by - ay) * reach;
      window.ChamyTongue.draw(svg, 's6', at, { x: ex, y: ey }, sag);
    }
    function tween(ms, set) {
      return new Promise(function (res) {
        var t0 = performance.now();
        (function step(t) {
          var k = calm ? 1 : Math.min(1, Math.max(0, (t - t0) / ms));
          set(k * k * (3 - 2 * k)); drawTongue();
          if (k < 1 && alive()) requestAnimationFrame(step); else res();
        })(t0);
      });
    }
    function sparkles(x, y) {
      ['#FFC928', '#F5998C', '#6DC3E3', '#C9A6E8', '#9CCB5B', '#FFC928', '#F5998C'].forEach(function (c, i) {
        var s = document.createElementNS(NS, 'path');
        s.setAttribute('d', 'M0 -7L2 -2L7 0L2 2L0 7L-2 2L-7 0L-2 -2Z'); s.setAttribute('fill', c); s.setAttribute('opacity', 0);
        fx.appendChild(s);
        var a = i / 7 * Math.PI * 2;
        anim(s, [{ transform: 'translate(' + x + 'px,' + y + 'px) scale(.3)', opacity: 1 },
          { transform: 'translate(' + (x + Math.cos(a) * 44) + 'px,' + (y + Math.sin(a) * 36) + 'px) scale(1.2) rotate(90deg)', opacity: 0 }], { duration: 750, easing: 'ease-out' });
        setTimeout(function () { s.remove(); }, 800);
      });
    }

    // keep the tongue in the mouth while the head moves
    (function follow() {
      if (!alive()) return;
      if (tongue.style.display !== 'none') drawTongue();
      requestAnimationFrame(follow);
    })();

    var bubbles = all('.s6-bubble');
    mila.face('happy'); mila.lean(-8); look(14, 7);
    return {
      bubbles: bubbles,
      box: box,
      drag: function (f) {
        box.style.transition = f ? 'none' : 'transform .25s';
        box.style.transform = f ? 'translateX(' + 45 * f + 'px) scale(' + (1 + .14 * f) + ',' + (1 - .1 * f) + ')' : '';
        react.style.transform = f ? 'rotate(' + -10 * f + 'deg) scale(1.04,.96)' : '';
        pulled = 45 * f; sag = 18 - 18 * f; drawTongue();
      },
      // the three guesses pop up one after the other
      show: function () {
        bubbles.forEach(function (b, i) {
          setTimeout(function () {
            if (!alive()) return;
            b.style.opacity = 1; sfx.hop(); look(5 + i * 5, -9);
            anim(b, [{ transform: 'scale(0)' }, { transform: 'scale(1.18)', offset: .7 }, { transform: 'scale(1)' }], { duration: 500 });
            anim(b.firstChild, [{ transform: 'translateY(-3px)' }, { transform: 'translateY(4px)' }], { duration: 1100 + i * 140, iterations: Infinity, direction: 'alternate' });
          }, calm ? 0 : 900 + i * 700);
        });
      },
      // the chosen guess grows, the others step back
      pick: function (n) {
        quiet = true; sfx.happy();
        bubbles.forEach(function (b, i) {
          b.style.cursor = 'default';
          b.style.transition = 'transform .4s ' + SPRING + ',opacity .4s';
          b.style.transform = i === n ? 'scale(1.3)' : 'scale(.8)';
          b.style.opacity = i === n ? 1 : .35;
        });
        bubbles[n].querySelector('.s6-ring').setAttribute('fill', '#fdf0bf');
        look(5 + n * 5, -8); mila.raise(-34, 34, 400);
      },
      // too curious: the tongue shoots out and sticks
      stick: async function () {
        quiet = true; mila.raise(0, 0); look(16, 8);
        bubbles.forEach(function (b) { b.style.transition = 'opacity .5s'; b.style.opacity = 0; });
        react.style.transform = 'rotate(-6deg) scale(.96,1.05)';
        await wait(450);
        if (!alive()) return;
        openMouth(true);
        await wait(200);
        if (!alive()) return;
        react.style.transform = 'rotate(6deg) scale(1.04,.96)';
        tongue.style.display = ''; sag = -26;
        await tween(220, function (k) { reach = k; });
        sfx.plop();
        anim(box, [{ transform: 'scale(1,1)' }, { transform: 'scale(.82,1.14) rotate(7deg)' }, { transform: 'scale(1.1,.9) rotate(-4deg)' }, { transform: 'scale(1,1)' }], { duration: 500 });
        await tween(260, function (k) { sag = -26 + 44 * k; });
        look(15, 8, -15, 8); react.style.transform = '';
      },
      // the child pulls: stretch, then it lets go
      pull: async function (dragged) {
        if (dragged) box.style.transform = '';
        else {
          sfx.stretch(); lids(1, 500);
          react.style.transform = 'rotate(-10deg) scale(1.04,.96)';
          anim(box, [{ transform: 'translateX(0) scale(1,1)' }, { transform: 'translateX(-12px) scale(1.14,.9)' }], { duration: 700, fill: 'forwards' });
          await tween(700, function (k) { sag = 18 - 18 * k; });
          await wait(120);
          if (!alive()) return;
          box.getAnimations().forEach(function (a) { a.cancel(); });
        }
        sfx.unstick(); sparkles(188, 180);
        await tween(240, function (k) { reach = 1 - k; });
        tongue.style.display = 'none'; pulled = 0;
        openMouth(false);
        react.style.transform = ''; lids(0, 150); look(10, 6);
        anim(box, [{ transform: 'rotate(-12deg)' }, { transform: 'rotate(8deg)' }, { transform: 'rotate(0)' }], { duration: 600 });
        await wait(500);
      },
      // Chamy gives the present to Mila
      give: function () {
        quiet = true;
        bubbles.forEach(function (b) { b.style.transition = 'opacity .5s'; b.style.opacity = 0; });
        look(15, 4); react.style.transform = 'rotate(7deg)';
        setTimeout(function () { if (alive()) react.style.transform = ''; }, 900);
        sfx.hop();
        carry.style.transform = 'translate(86px,0px)';
        $('.s6-shadow').style.transition = 'transform .9s cubic-bezier(.4,0,.2,1)';
        $('.s6-shadow').style.transform = 'translate(86px,0px)';
        anim(box, [{ transform: 'translateY(0) rotate(0)' }, { transform: 'translateY(-34px) rotate(10deg)' }, { transform: 'translateY(0) rotate(0)' }], { duration: 900 });
        mila.lean(0); mila.raise(-50, 50, 700);
      },
      // Mila jumps for joy: open it together
      thanks: function () {
        quiet = false; mila.raise(110, -110); hop();
        sfx.jump(); anim($('.s6-mila'), [{ transform: 'translateY(0px)' }, { transform: 'translateY(-14px)' }, { transform: 'translateY(0px)' }], { duration: 450, iterations: 3 });
        setTimeout(function () { if (alive()) mila.raise(0, 0); }, 1800);
      }
    };
  };
})();
