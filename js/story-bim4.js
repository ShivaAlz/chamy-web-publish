// "Chamy and the Tram", last scene: the fogged window the child wipes, and the Giant Ferris Wheel. No libraries.
// Uses window.ChamySvg, window.ChamyLips and window.ChamyPoof.
(function () {
  'use strict';
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var O = 'stroke="#b08e74" stroke-width="2.4" stroke-linejoin="round"';
  var WIN = { x: 40, y: 22, w: 320, h: 180 };
  var WHEEL = { x: 236, y: 106, r: 66 };
  var CARS = 12;

  function anim(el, frames, opts) {
    var o = Object.assign({ duration: 600, easing: 'ease-in-out', fill: 'none' }, opts);
    if (calm) { o.duration = 1; o.delay = 0; o.iterations = 1; }
    return el.animate(frames, o);
  }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, calm ? 0 : ms); }); }
  function spot(i, turn) {
    var a = (i / CARS + turn) * Math.PI * 2;
    return [WHEEL.x + Math.cos(a) * WHEEL.r, WHEEL.y + Math.sin(a) * WHEEL.r];
  }

  // what is outside: the city, the trees of the Prater and the wheel with its red cabins
  function outside() {
    var spokes = '', cars = '';
    for (var i = 0; i < CARS; i++) {
      var p = spot(i, 0);
      spokes += '<path d="M' + WHEEL.x + ' ' + WHEEL.y + 'L' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + '"/>';
      cars += '<g class="b4-car" style="transform:translate(' + p[0].toFixed(1) + 'px,' + p[1].toFixed(1) + 'px)">' +
        '<rect x="-9" y="-6" width="18" height="14" rx="3" fill="#E8604C" ' + O + '/><rect x="-10.5" y="-9" width="21" height="5" rx="2.5" fill="#a23b2c" ' + O + '/>' +
        '<rect x="-5.5" y="-2" width="4.5" height="5" fill="#fff5c9"/><rect x="1" y="-2" width="4.5" height="5" fill="#fff5c9"/></g>';
    }
    var houses = [[40, 140, '#F6D7C3'], [86, 122, '#E4D4F1'], [124, 148, '#FBE7B5'], [306, 138, '#F6D7C3']].map(function (h) {
      return '<rect x="' + h[0] + '" y="' + h[1] + '" width="44" height="80" rx="4" fill="' + h[2] + '"/>' +
        '<rect x="' + (h[0] + 8) + '" y="' + (h[1] + 10) + '" width="10" height="10" rx="2" fill="#fff"/><rect x="' + (h[0] + 26) + '" y="' + (h[1] + 10) + '" width="10" height="10" rx="2" fill="#fff"/>';
    }).join('');
    var trees = [46, 84, 122, 160, 196, 270, 306, 344].map(function (x, i) {
      return '<circle cx="' + x + '" cy="' + (192 - (i % 2) * 7) + '" r="24" fill="' + (i % 2 ? '#8cc04f' : '#9CCB5B') + '"/>';
    }).join('');
    var x = WHEEL.x, y = WHEEL.y;
    return '<rect x="' + WIN.x + '" y="' + WIN.y + '" width="' + WIN.w + '" height="' + WIN.h + '" fill="#bfe3f5"/>' +
      '<g fill="#fff"><ellipse cx="92" cy="58" rx="28" ry="12"/><ellipse cx="110" cy="50" rx="17" ry="12"/><ellipse cx="330" cy="46" rx="22" ry="10"/></g>' + houses +
      '<path d="M' + x + ' ' + y + 'L' + (x - 34) + ' 196M' + x + ' ' + y + 'L' + (x + 34) + ' 196" stroke="#5d6478" stroke-width="7" stroke-linecap="round"/>' +
      '<g fill="none" stroke="#5d6478" stroke-width="2"><g class="b4-spokes" style="transform-origin:' + x + 'px ' + y + 'px">' + spokes + '</g>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + WHEEL.r + '" stroke-width="4"/><circle cx="' + x + '" cy="' + y + '" r="' + (WHEEL.r - 9) + '"/></g>' +
      '<circle cx="' + x + '" cy="' + y + '" r="9" fill="#FFC928" ' + O + '/>' + cars + trees;
  }

  function markup() {
    function rect(extra) { return '<rect x="' + WIN.x + '" y="' + WIN.y + '" width="' + WIN.w + '" height="' + WIN.h + '" rx="22" ' + extra + '/>'; }
    function lips(face) { return window.ChamyLips.replace('class="lips"', 'class="lips" data-face="' + face + '"').replace(/stroke="[^"]*"/, 'stroke="#8a5206"'); }
    return '<rect x="-800" y="-900" width="2000" height="2100" fill="#fff5e6"/>' +
      '<rect x="-800" y="248" width="2000" height="1000" fill="#b9b2a8"/>' +
      '<clipPath id="b4-glass">' + rect('') + '</clipPath>' +
      '<mask id="b4-wipe" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="260"><rect width="400" height="260" fill="#fff"/><g class="b4-strokes" fill="#000"></g></mask>' +
      '<g clip-path="url(#b4-glass)">' + outside() +
      // a dusty pane: something big and round can be guessed, but not seen; wiping takes it off with the fog
      '<g class="b4-dirt" mask="url(#b4-wipe)">' + rect('fill="#cfc4ad" opacity=".9"') +
      '<g fill="#b3a07e" opacity=".55"><ellipse cx="128" cy="58" rx="42" ry="20"/><ellipse cx="318" cy="168" rx="50" ry="26"/><ellipse cx="250" cy="92" rx="26" ry="16"/><ellipse cx="170" cy="150" rx="30" ry="18"/><ellipse cx="236" cy="104" rx="52" ry="40"/><ellipse cx="270" cy="150" rx="44" ry="24"/></g>' +
      '<g fill="none" stroke="#f4efe2" stroke-width="7" stroke-linecap="round" opacity=".55"><path d="M196 46q18 22 8 52M338 44q-14 16-12 40M92 120q26-6 44 8M236 172q22-12 46-6"/></g>' +
      '<g fill="#a8957a" opacity=".5"><circle cx="96" cy="92" r="3"/><circle cx="214" cy="62" r="2.5"/><circle cx="296" cy="118" r="3.5"/><circle cx="182" cy="112" r="2"/><circle cx="342" cy="132" r="2.5"/></g></g>' +
      // the fog on the glass: what the finger touches is cut out of it
      '<g class="b4-fog" opacity="0" style="transform-origin:110px 150px" mask="url(#b4-wipe)">' + rect('fill="#eef3f6"') +
      '<g fill="#fff"><circle cx="110" cy="80" r="46" opacity=".8"/><circle cx="220" cy="130" r="62" opacity=".7"/><circle cx="300" cy="70" r="40" opacity=".8"/></g>' +
      '<g fill="#cfdde6"><circle cx="86" cy="52" r="3"/><circle cx="188" cy="66" r="2.5"/><circle cx="262" cy="96" r="3.5"/><circle cx="322" cy="150" r="3"/><circle cx="160" cy="160" r="2.5"/></g></g></g>' +
      rect('fill="none" stroke="#b08e74" stroke-width="11"') + rect('fill="none" stroke="#E8604C" stroke-width="6"') +
      '<rect class="b4-hit" x="' + WIN.x + '" y="' + WIN.y + '" width="' + WIN.w + '" height="' + WIN.h + '" fill="transparent" style="touch-action:none;cursor:pointer"/>' +
      // Chamy in front, never in the way of the finger
      '<g pointer-events="none">' + window.ChamySvg.defs() +
      '<rect x="36" y="140" width="100" height="86" rx="22" fill="#3f5f8d" ' + O + '/>' +
      '<path d="M46 232V254M128 232V254" stroke="#b08e74" stroke-width="7" stroke-linecap="round"/>' +
      '<rect x="24" y="212" width="126" height="24" rx="12" fill="#4a6fa5" ' + O + '/>' +
      '<g class="b4-move"><g transform="translate(32 94) scale(.36)"><g class="b4-react" style="transform-origin:160px 340px">' +
      '<g class="b4-green">' + window.ChamySvg.draw('green') + window.ChamyLips +
      // the open mouth for the warm breath, in place of the smile
      '<g class="b4-haa" style="display:none;transform-origin:170px 190px"><ellipse cx="170" cy="192" rx="24" ry="27" fill="#6b2320" stroke="#3f5f12" stroke-width="6"/>' +
      '<ellipse cx="170" cy="207" rx="13" ry="7" fill="#e0707a"/></g></g>' +
      '<g class="b4-happy" style="display:none">' + window.ChamySvg.draw('happy') + lips('happy') + '</g></g></g></g>' +
      [0, 1, 2].map(function () { return '<circle class="b4-air" cx="93" cy="163" r="11" fill="#fff" stroke="#9fc3d8" stroke-width="2" opacity="0" style="transform-box:fill-box;transform-origin:center"/>'; }).join('') +
      '</g>';
  }

  window.ChamyBim4 = function (svg, sfx) {
    svg.innerHTML = markup();
    function $(s) { return svg.querySelector(s); }
    var fog = $('.b4-fog'), strokes = $('.b4-strokes'), hit = $('.b4-hit'), react = $('.b4-react'), move = $('.b4-move');

    // the wheel turns slowly; the cabins stay upright
    var turn = { duration: 40000, iterations: Infinity, easing: 'linear' };
    anim($('.b4-spokes'), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], turn);
    svg.querySelectorAll('.b4-car').forEach(function (car, i) {
      var frames = [];
      for (var k = 0; k <= CARS * 2; k++) {
        var p = spot(i, k / (CARS * 2));
        frames.push({ transform: 'translate(' + p[0].toFixed(1) + 'px,' + p[1].toFixed(1) + 'px)' });
      }
      anim(car, frames, turn);
    });
    svg.querySelectorAll('.b1-tail').forEach(function (t) {
      anim(t, [{ transform: 'rotate(-6deg)' }, { transform: 'rotate(8deg)' }], { duration: 700, iterations: Infinity, direction: 'alternate' });
    });
    function lids(to) { svg.querySelectorAll('.s1-lid').forEach(function (l) { l.style.transform = 'scaleY(' + to + ')'; }); }
    (function blink() {
      setTimeout(function () {
        if (!react.isConnected) return;
        lids(1); setTimeout(function () { lids(0); }, 130); blink();
      }, 2200 + Math.random() * 2200);
    })();
    svg.querySelectorAll('.s1-pupil').forEach(function (e) { e.style.transform = 'translate(14px,-8px)'; });

    // the glass is divided into patches, to know when enough of it is clear
    var patches = [];
    for (var row = 0; row < 5; row++) {
      for (var col = 0; col < 8; col++) {
        var x = WIN.x + 20 + col * 40, y = WIN.y + 18 + row * 36;
        if (x > 150 || y < 100) patches.push({ x: x, y: y, clear: false }); // not the ones behind Chamy
      }
    }
    function point(e) {
      var p = svg.createSVGPoint();
      p.x = e.clientX; p.y = e.clientY;
      return p.matrixTransform(svg.getScreenCTM().inverse());
    }
    function draw(tag, attrs) {
      var el = document.createElementNS('http://www.w3.org/2000/svg', tag);
      Object.keys(attrs).forEach(function (k) { el.setAttribute(k, attrs[k]); });
      strokes.appendChild(el);
    }
    function mark(p, radius) {
      patches.forEach(function (q) { if (Math.hypot(q.x - p.x, q.y - p.y) < radius) q.clear = true; });
      return patches.filter(function (q) { return q.clear; }).length / patches.length;
    }

    return {
      // Chamy leans in, opens wide and says "haa": warm air reaches the glass and the fog spreads from there
      breathe: async function () {
        var mouth = $('.b4-haa'), smile = $('.b4-green .cs-mouth');
        anim(react, [{ transform: 'rotate(0deg) scale(1)' }, { transform: 'rotate(7deg) scale(1.07,1.04)', offset: .2 }, { transform: 'rotate(7deg) scale(1.07,1.04)', offset: .8 }, { transform: 'rotate(0deg) scale(1)' }], { duration: 2400 });
        await wait(350);
        smile.style.display = 'none'; mouth.style.display = '';
        anim(mouth, [{ transform: 'scale(.3,.2)' }, { transform: 'scale(1.15,1.2)', offset: .2 }, { transform: 'scale(1,1)', offset: .8 }, { transform: 'scale(.6,.3)' }], { duration: 1700 });
        sfx.haa();
        svg.querySelectorAll('.b4-air').forEach(function (puff, i) {
          anim(puff, [{ transform: 'translate(0px,0px) scale(.3)', opacity: 0 }, { opacity: .95, offset: .3 }, { transform: 'translate(' + (54 + i * 16) + 'px,' + (-18 - i * 12) + 'px) scale(' + (2.4 + i * .5) + ')', opacity: 0 }],
            { duration: 900, delay: i * 260, easing: 'ease-out' });
        });
        await wait(500); // the air arrives
        fog.setAttribute('opacity', 1);
        anim(fog, [{ transform: 'scale(.05)', opacity: .3 }, { transform: 'scale(.45)', opacity: .9, offset: .45 }, { transform: 'scale(1)', opacity: 1 }], { duration: 1500, easing: 'ease-out' });
        await wait(1200);
        mouth.style.display = 'none'; smile.style.display = '';
        await wait(400);
      },
      // the child wipes: onTouch at the first touch, done when enough is clear
      onWipe: function (onTouch, done) {
        var last = null, over = false, squeak = 0;
        function rub(p, radius) {
          if (over) return;
          if (mark(p, radius) >= .55) { over = true; done(); }
        }
        hit.onpointerdown = function (e) {
          e.preventDefault();
          hit.setPointerCapture(e.pointerId);
          last = point(e);
          onTouch(); sfx.pop();
          draw('circle', { cx: last.x, cy: last.y, r: 34 });
          rub(last, 42);
        };
        hit.onpointermove = function (e) {
          if (!last) return;
          var p = point(e);
          draw('line', { x1: last.x, y1: last.y, x2: p.x, y2: p.y, stroke: '#000', 'stroke-width': 52, 'stroke-linecap': 'round' });
          last = p;
          if (Date.now() - squeak > 650) { squeak = Date.now(); sfx.squeak(); }
          rub(p, 34);
        };
        hit.onpointerup = hit.onpointercancel = function () { last = null; };
      },
      // the rest of the fog goes by itself
      clear: function () {
        hit.onpointerdown = hit.onpointermove = null;
        hit.style.cursor = '';
        sfx.sparkle();
        anim(fog, [{ opacity: 1 }, { opacity: 0 }], { duration: 700 });
        fog.setAttribute('opacity', 0);
        var dirt = $('.b4-dirt');
        anim(dirt, [{ opacity: 1 }, { opacity: 0 }], { duration: 700 });
        dirt.setAttribute('opacity', 0);
      },
      // sparkling star eyes: they sit on the pupils, so they look and blink with them
      stars: function (on) {
        svg.querySelectorAll('.b4-star').forEach(function (s) { s.remove(); });
        if (!on) return;
        var d = '';
        for (var i = 0; i < 10; i++) {
          var a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 23 : 52;
          d += (i ? 'L' : 'M') + (Math.cos(a) * r).toFixed(1) + ' ' + (Math.sin(a) * r).toFixed(1);
        }
        svg.querySelectorAll('.b4-happy .s1-pupil > g').forEach(function (p) {
          var star = document.createElementNS('http://www.w3.org/2000/svg', 'g');
          star.setAttribute('class', 'b4-star');
          star.innerHTML = '<path d="' + d + 'Z" fill="#fff3a0" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>';
          p.appendChild(star);
          anim(star, [{ transform: 'scale(.85) rotate(-8deg)' }, { transform: 'scale(1.12) rotate(8deg)' }], { duration: 650, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
        });
      },
      happy: function () {
        sfx.happy();
        window.ChamyPoof(move, react, 'happy', function () {
          $('.b4-green').style.display = 'none';
          $('.b4-happy').style.display = '';
        });
        anim(move, [{ transform: 'translateY(0px)' }, { transform: 'translateY(-16px)' }, { transform: 'translateY(0px)' }], { duration: 420, iterations: 3 });
      }
    };
  };
})();
