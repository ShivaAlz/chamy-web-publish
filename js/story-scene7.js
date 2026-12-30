// Scene 7 (three knocks on the present) as a small animated puppet. No libraries.
// Uses window.ChamyEye, window.ChamyLips (story-scene1.js) and window.MilaPuppet (story-scene2.js).
// Also provides window.ChamyStage, the parts shared with the last scene (story-scene8.js).
(function () {
  'use strict';
  var BASE = document.documentElement.getAttribute('data-base') || '';
  var DE = document.documentElement.lang === 'de';
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SPRING = 'cubic-bezier(.34,1.56,.64,1)';
  var NS = 'http://www.w3.org/2000/svg';

  function anim(el, frames, opts) {
    var o = Object.assign({ duration: 600, easing: 'ease-in-out', fill: 'none' }, opts);
    if (calm) { o.duration = 1; o.delay = 0; o.iterations = 1; }
    return el.animate(frames, o);
  }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  var G = 'stroke="#1f4d1c" stroke-width="2" stroke-linejoin="round"';
  // the frog, drawn around its feet (0,0)
  var FROG = '<ellipse cx="-17" cy="-6" rx="11" ry="7" fill="#3f8c33" ' + G + '/><ellipse cx="17" cy="-6" rx="11" ry="7" fill="#3f8c33" ' + G + '/>' +
    '<ellipse cy="-17" rx="21" ry="17" fill="#55ad42" ' + G + '/><ellipse cy="-11" rx="12" ry="10" fill="#cfe9a0"/>' +
    '<circle cx="-11" cy="-33" r="9" fill="#55ad42" ' + G + '/><circle cx="11" cy="-33" r="9" fill="#55ad42" ' + G + '/>' +
    '<circle cx="-11" cy="-33" r="5.5" fill="#fff"/><circle cx="11" cy="-33" r="5.5" fill="#fff"/><circle cx="-10" cy="-32" r="3" fill="#111"/><circle cx="10" cy="-32" r="3" fill="#111"/>' +
    '<path d="M-10 -21Q0 -13 10 -21" fill="none" stroke="#1f4d1c" stroke-width="2.4" stroke-linecap="round"/>' +
    '<ellipse cx="-9" cy="-2" rx="6" ry="3.5" fill="#55ad42" ' + G + '/><ellipse cx="9" cy="-2" rx="6" ry="3.5" fill="#55ad42" ' + G + '/>';


  // the wind-up key in the frog's side, so it is clearly a toy and not a live frog in a box
  var KEY = '<g transform="translate(19 -21)"><g class="s7-key" style="transform-origin:left center;transform-box:fill-box"><path d="M0 0h10" stroke="#b98a10" stroke-width="4"/>' +
    '<circle cx="15" cy="-6" r="6" fill="none" stroke="#FFC928" stroke-width="4"/><circle cx="15" cy="6" r="6" fill="none" stroke="#FFC928" stroke-width="4"/></g></g>';

  function room() {
    var flags = '<path d="M0 14Q200 54 400 14" stroke="#5a3b22" stroke-width="2" fill="none"/>' + [28, 78, 128, 178, 228, 278, 328, 378].map(function (x, i) {
      var y = 34 - Math.floor(Math.abs(200 - x) / 14);
      return '<path d="M' + x + ' ' + y + 'l24 0l-12 22Z" fill="' + ['#FFC928', '#F5998C', '#9CCB5B', '#C9A6E8'][i % 4] + '" opacity=".45"/>';
    }).join('');
    // the garland goes on past the picture, for screens that are wider than it
    flags += [-400, 400].map(function (dx) { return '<g transform="translate(' + dx + ' 0)">' + flags + '</g>'; }).join('');
    return '<rect x="-800" y="-900" width="2000" height="2100" fill="#fbefd9"/><rect x="-800" y="215" width="2000" height="1000" fill="#e8d3b4"/>' + window.ChamyRoom + flags +
      // rug
      '<ellipse cx="200" cy="232" rx="185" ry="22" fill="#e3b7a0" opacity=".55"/>';
  }

  // Common helpers for a stage that has one Chamy, one Mila and some effects
  function stage(svg, p) {
    function $(s) { return svg.querySelector(s); }
    function all(s) { return Array.prototype.slice.call(svg.querySelectorAll(s)); }
    var react = $('.' + p + '-react'), fx = $('.' + p + '-fx');
    function alive() { return react.isConnected; }
    function lids(to, ms) {
      all('.s1-lid').forEach(function (l) {
        l.style.transition = 'transform ' + (calm ? 0 : ms || 200) + 'ms ease-in-out';
        l.style.transform = 'scaleY(' + to + ')';
      });
    }
    function look(x, y) {
      all('.s1-pupil').forEach(function (e) {
        e.style.transition = 'transform .35s ' + SPRING;
        e.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      });
    }
    function make(tag, attrs, ms) {
      var el = document.createElementNS(NS, tag);
      Object.keys(attrs).forEach(function (k) { el.setAttribute(k, attrs[k]); });
      fx.appendChild(el);
      if (ms) setTimeout(function () { el.remove(); }, ms);
      return el;
    }
    // a big word or number that pops up and fades
    function pop(text, x, y, size, colour) {
      var t = make('text', { x: x, y: y, 'font-size': size, 'font-weight': 700, 'text-anchor': 'middle', fill: colour || '#1f2a44', stroke: '#fff', 'stroke-width': 5, 'paint-order': 'stroke', style: 'transform-origin:' + x + 'px ' + y + 'px' }, 1500);
      t.textContent = text;
      anim(t, [{ opacity: 0, transform: 'scale(.3)' }, { opacity: 1, transform: 'scale(1.25)', offset: .25 }, { opacity: 1, transform: 'scale(1)', offset: .75 }, { opacity: 0, transform: 'translateY(-14px)' }], { duration: 1500 });
    }
    anim($('.' + p + '-breathe'), [{ transform: 'scale(1,1)' }, { transform: 'scale(1.018,.978)' }, { transform: 'scale(1,1)' }], { duration: 2600, iterations: Infinity });
    return { $: $, all: all, react: react, alive: alive, lids: lids, look: look, make: make, pop: pop };
  }

  function chamy(p, extra) {
    var eye = window.ChamyEye;
    return '<ellipse cx="96" cy="220" rx="52" ry="7" fill="#000" opacity=".12"/>' +
      '<g class="' + p + '-move"><g transform="translate(24 62) scale(.46)"><g class="' + p + '-react" style="transform-origin:160px 340px;transition:transform .5s ' + SPRING + '"><g class="' + p + '-breathe" style="transform-origin:160px 340px">' +
      '<image href="' + BASE + 'assets/story/chamy-calm.webp" width="300" height="350"/>' + eye(1, 114, 131, 34, 120, 134) + eye(2, 228, 130, 35, 222, 133) +
      window.ChamyLips + (extra || '') + window.ChamyHat + '</g></g></g></g>';
  }
  function milaAt(p, x) { return '<g class="' + p + '-mila" style="transform-origin:' + x + 'px 216px"><g transform="translate(' + x + ' 118)">' + window.MilaPuppet.markup() + '</g></g>'; }

  window.ChamyStage = { room: room, stage: stage, chamy: chamy, mila: milaAt, FROG: FROG, anim: anim, wait: wait, calm: calm, SPRING: SPRING, DE: DE };

  function markup() {
    return room() + chamy('s7', window.ChamyTongue.mouth('s7')) + milaAt('s7', 340) +
      '<g class="s7-carry"><ellipse cx="207" cy="222" rx="48" ry="6" fill="#000" opacity=".12"/>' +
      '<g transform="translate(172 160)"><g class="s7-box" style="transform-origin:35px 62px">' +
      '<rect y="16" width="70" height="46" rx="7" fill="#6DC3E3" stroke="#23566b" stroke-width="2"/><rect x="29" y="16" width="12" height="46" fill="#FFC928"/>' +
      // what shows when the lid lifts: darkness and one curious eye
      '<g class="s7-inside" style="opacity:0;transition:opacity .2s"><rect x="3" y="1" width="64" height="19" rx="3" fill="#1f2a44"/>' +
      '<g class="s7-eye" style="display:none;transform-origin:35px 11px"><circle cx="35" cy="11" r="9" fill="#55ad42"/><circle cx="35" cy="11" r="6" fill="#fff"/><circle class="s7-iris" cx="35" cy="11" r="3.2" fill="#111" style="transition:transform .25s"/></g></g>' +
      '<g class="s7-lid" style="transform-origin:35px 10px;transition:transform .35s ' + SPRING + '"><rect x="-5" y="4" width="80" height="16" rx="6" fill="#8fd3ee" stroke="#23566b" stroke-width="2"/>' +
      '<path d="M35 4C17 -18 4 4 35 4C66 4 53 -18 35 4" fill="#FFC928" stroke="#b98a10" stroke-width="2"/></g>' +
      '</g></g></g>' +
      window.ChamyTongue.markup('s7') +
      '<g class="s7-frog" style="display:none">' + KEY + FROG + '</g>' +
      '<g class="s7-fx"></g>';
  }

  window.ChamyScene7 = function (svg, sfx) {
    svg.innerHTML = markup();
    var s = stage(svg, 's7'), $ = s.$, alive = s.alive, lids = s.lids, look = s.look, react = s.react;
    var box = $('.s7-box'), lid = $('.s7-lid'), inside = $('.s7-inside'), eye = $('.s7-eye');
    var tongue = $('.s7-tongue'), mouth = $('.s7-mouth'), root = $('.s7-root'), frog = $('.s7-frog');
    var mila = window.MilaPuppet.control($('.s7-mila'));

    (function blinkLoop() {
      setTimeout(function () {
        if (!alive()) return;
        lids(1, 90); setTimeout(function () { if (alive()) lids(0, 110); }, 130);
        blinkLoop();
      }, 1600 + Math.random() * 1800);
    })();

    function open(deg, up) { lid.style.transform = up ? 'translateY(' + -up + 'px) rotate(' + deg + 'deg)' : ''; inside.style.opacity = up ? 1 : 0; }
    function shake() {
      anim(box, [{ transform: 'scale(1,1) rotate(0)' }, { transform: 'scale(1.12,.86)' }, { transform: 'scale(.94,1.08) rotate(-6deg)' }, { transform: 'rotate(6deg)' }, { transform: 'rotate(-3deg)' }, { transform: 'scale(1,1) rotate(0)' }], { duration: 600 });
    }

    var reach = 0;
    function drawTongue() {
      var pt = svg.createSVGPoint();
      pt.x = 170; pt.y = 212;
      var m = root.getScreenCTM(), o = svg.getScreenCTM();
      var at = m && o ? pt.matrixTransform(o.inverse().multiply(m)) : { x: 105, y: 165 };
      var ex = at.x + (196 - at.x) * reach, ey = at.y + (172 - at.y) * reach;
      window.ChamyTongue.draw(svg, 's7', at, { x: ex, y: ey }, -24 * reach);
    }
    function tween(ms, to) {
      var from = reach, t0 = performance.now();
      return new Promise(function (res) {
        (function step(t) {
          var k = calm ? 1 : Math.min(1, Math.max(0, (t - t0) / ms));
          reach = from + (to - from) * (k * k * (3 - 2 * k)); drawTongue();
          if (k < 1 && alive()) requestAnimationFrame(step); else res();
        })(t0);
      });
    }

    mila.face('happy'); mila.lean(-8); look(15, 7);
    anim($('.s7-carry'), [{ transform: 'translate(81px,-4px)' }, { transform: 'translate(0px,0px)' }], { duration: 1100 });
    return {
      // rings and a "knock!" where the child knocked
      box: box,
      knock: function () {
        sfx.knock(); shake();
        [0, 1].forEach(function (i) {
          var c = s.make('circle', { cx: 207, cy: 162, r: 14, fill: 'none', stroke: '#1f2a44', 'stroke-width': 2.5, opacity: 0, style: 'transform-origin:207px 162px' }, 900);
          anim(c, [{ opacity: .8, transform: 'scale(.4)' }, { opacity: 0, transform: 'scale(2.8)' }], { duration: 550, delay: i * 180 });
        });
      },
      // the lid lifts, one eye peeks out, looks around and hides again
      peek: function () {
        eye.style.display = '';
        setTimeout(function () {
          if (!alive()) return;
          open(-4, 15); sfx.plop(); mila.face('happy'); mila.lean(-14); look(15, 9);
          var iris = $('.s7-iris');
          anim(eye, [{ transform: 'scale(0)' }, { transform: 'scale(1.15)' }, { transform: 'scale(1)' }], { duration: 400 });
          setTimeout(function () { if (alive()) iris.style.transform = 'translate(-3px,0px)'; }, 450);
          setTimeout(function () { if (alive()) iris.style.transform = 'translate(3px,0px)'; }, 900);
          setTimeout(function () { if (!alive()) return; open(0, 0); mila.lean(-8); mila.raise(50, -50, 300); }, 1500);
          setTimeout(function () { if (alive()) mila.raise(0, 0); }, 2600);
        }, 300);
      },
      // something inside the present answers
      croak: function () {
        sfx.ribbit(); shake(); look(15, 7);
        s.pop(DE ? 'Quak!' : 'Ribbit!', 207, 138, 22, '#2f7d32');
      },
      // the frog jumps out and lands on Chamy's party hat
      jump: function () {
        sfx.windup(); sfx.hop(); eye.style.display = 'none'; open(34, 26); look(9, -6);
        // the key spins while the frog is on the move
        anim($('.s7-key'), [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.15)' }, { transform: 'scaleY(-1)' }, { transform: 'scaleY(.15)' }, { transform: 'scaleY(1)' }], { duration: 320, iterations: 9, easing: 'linear' });
        frog.style.display = '';
        var land = 'translate(126px,62px) scale(.85)';
        frog.style.transform = land;
        anim(frog, [{ transform: 'translate(207px,182px) scale(.5)' }, { transform: 'translate(190px,60px) scale(1.15) rotate(-14deg)', offset: .5 }, { transform: land }], { duration: 850, easing: 'ease-in-out' });
        mila.face('happy'); mila.lean(0);
        setTimeout(function () {
          if (!alive()) return;
          sfx.ribbit(); look(2, -11);
          anim($('.st-party-hat'), [{ transform: 'scale(1,1)' }, { transform: 'scale(1.2,.72)' }, { transform: 'scale(.95,1.06)' }, { transform: 'scale(1,1)' }], { duration: 450 });
          anim(react, [{ transform: 'scale(1,1)' }, { transform: 'scale(1.07,.9)' }, { transform: 'scale(1,1)' }], { duration: 450 });
        }, calm ? 0 : 850);
        // everybody laughs
        setTimeout(function () {
          if (!alive()) return;
          sfx.giggle(); setTimeout(function () { if (alive()) sfx.laugh(); }, 500); mila.raise(95, -95);
          sfx.jump(); anim($('.s7-mila'), [{ transform: 'translateY(0px)' }, { transform: 'translateY(-12px)' }, { transform: 'translateY(0px)' }], { duration: 380, iterations: 4 });
          anim($('.s7-move'), [{ transform: 'translateY(0px)' }, { transform: 'translateY(-5px)' }, { transform: 'translateY(0px)' }], { duration: 300, iterations: 4 });
          anim(frog, [{ transform: land }, { transform: 'translate(126px,57px) scale(.85)' }, { transform: land }], { duration: 300, iterations: 4 });
        }, calm ? 0 : 1300);
        setTimeout(function () { if (alive()) mila.raise(0, 0); }, 3000);
      },
      // it is Mila's present: the frog hops from the hat into her hands
      toMila: function () {
        var from = 'translate(126px,62px) scale(.85)', held = 'translate(340px,200px) scale(.85)';
        sfx.windup(); sfx.hop(); look(15, 7); mila.lean(0); mila.raise(-38, 38);
        frog.style.transform = held;
        anim(frog, [{ transform: from }, { transform: 'translate(235px,38px) scale(1.05) rotate(14deg)', offset: .5 }, { transform: held }], { duration: 900, easing: 'ease-in-out' });
        anim($('.s7-key'), [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.15)' }, { transform: 'scaleY(-1)' }, { transform: 'scaleY(.15)' }, { transform: 'scaleY(1)' }], { duration: 320, iterations: 7, easing: 'linear' });
        setTimeout(function () {
          if (!alive()) return;
          sfx.ribbit(); sfx.giggle();
          anim($('.s7-mila'), [{ transform: 'translateY(0px)' }, { transform: 'translateY(-9px)' }, { transform: 'translateY(0px)' }], { duration: 340, iterations: 2 });
        }, calm ? 0 : 900);
      }
    };
  };
})();
