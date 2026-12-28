// "Chamy and the Swing": scene 1 (the way into the Prater playground) and scene 2 (the swing). No libraries.
// Uses window.ChamySvg, window.ChamyLips and window.ChamyTongue (the tongue comes out of the throat).
(function () {
  'use strict';
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var O = 'stroke="#c2a68e" stroke-width="2" stroke-linejoin="round"'; // background lines are lighter than Chamy's
  var AT = { x: 62, y: 114, s: .36 };   // where Chamy stands
  var LEAF = { x: 208, y: 128 };        // where the leaf hovers
  var WHEEL = { x: 78, y: 80, r: 54 };
  var CARS = 10;

  function anim(el, frames, opts) {
    var o = Object.assign({ duration: 600, easing: 'ease-in-out', fill: 'none' }, opts);
    if (calm) { o.duration = 1; o.delay = 0; o.iterations = 1; }
    return el.animate(frames, o);
  }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, calm ? 0 : ms); }); }
  // runs step(0..1) over ms, for things CSS cannot animate (the camera, the tongue)
  function tween(ms, step) {
    if (calm) { step(1); return Promise.resolve(); }
    return new Promise(function (done) {
      var t0 = performance.now();
      (function frame(now) {
        var k = Math.min(1, Math.max(0, (now - t0) / ms));
        step(k);
        if (k < 1) requestAnimationFrame(frame); else done();
      })(t0);
    });
  }
  function ease(k) { return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }

  function car(i, turn) {
    var a = (i / CARS + turn) * Math.PI * 2;
    return 'translate(' + (WHEEL.x + Math.cos(a) * WHEEL.r).toFixed(1) + 'px,' + (WHEEL.y + Math.sin(a) * WHEEL.r).toFixed(1) + 'px)';
  }
  function wheel() {
    var x = WHEEL.x, y = WHEEL.y, spokes = '', cars = '';
    for (var i = 0; i < CARS; i++) {
      var a = i / CARS * Math.PI * 2;
      spokes += '<path d="M' + x + ' ' + y + 'L' + (x + Math.cos(a) * WHEEL.r).toFixed(1) + ' ' + (y + Math.sin(a) * WHEEL.r).toFixed(1) + '"/>';
      cars += '<g class="sw-car" style="transform:' + car(i, 0) + '"><rect x="-7" y="-4" width="14" height="11" rx="3" fill="#ee8a7a" ' + O + '/><rect x="-8" y="-7" width="16" height="4" rx="2" fill="#c9695c"/></g>';
    }
    return '<path d="M' + x + ' ' + y + 'L' + (x - 30) + ' 190M' + x + ' ' + y + 'L' + (x + 30) + ' 190" stroke="#9aa0b2" stroke-width="5" stroke-linecap="round"/>' +
      '<g fill="none" stroke="#9aa0b2" stroke-width="1.6"><g class="sw-spokes" style="transform-origin:' + x + 'px ' + y + 'px">' + spokes + '</g>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + WHEEL.r + '" stroke-width="3.4"/></g><circle cx="' + x + '" cy="' + y + '" r="7" fill="#FFD86b" ' + O + '/>' + cars;
  }
  function tree(x, y, r, fill) {
    return '<rect x="' + (x - 4) + '" y="' + y + '" width="8" height="' + (200 - y) + '" fill="#b79574"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"/><circle cx="' + (x - r * .6) + '" cy="' + (y + r * .45) + '" r="' + r * .65 + '" fill="' + fill + '"/><circle cx="' + (x + r * .65) + '" cy="' + (y + r * .4) + '" r="' + r * .7 + '" fill="' + fill + '"/>';
  }
  function fence(from, to) {
    var s = '<path d="M' + from + ' 188H' + to + 'M' + from + ' 202H' + to + '" stroke="#d6a86a" stroke-width="5"/>';
    for (var x = from + 8; x < to; x += 20) s += '<rect x="' + (x - 4) + '" y="176" width="9" height="36" rx="4.5" fill="#f0c889" ' + O + '/>';
    return s;
  }

  function far() {
    return '<rect x="-800" y="-900" width="2000" height="1100" fill="#cfeaf7"/>' +
      '<g class="sw-clouds" fill="#fff"><ellipse cx="190" cy="42" rx="30" ry="12"/><ellipse cx="210" cy="34" rx="18" ry="12"/><ellipse cx="352" cy="62" rx="24" ry="10"/></g>' +
      wheel() +
      [[-70, 150], [6, 162], [150, 150], [196, 164], [372, 146], [440, 160]].map(function (t, i) { return tree(t[0], t[1], 30, i % 2 ? '#a9d177' : '#b8da89'); }).join('') +
      '<rect x="-800" y="196" width="2000" height="1100" fill="#c6e09a"/>';
  }
  function background() {
    return far() +
      // the playground behind the gate: sand, and far away a swing
      '<ellipse cx="290" cy="208" rx="74" ry="15" fill="#f6dfa8"/>' +
      '<path d="M258 206L272 146H308L322 206" fill="none" stroke="#c9695c" stroke-width="5" stroke-linecap="round"/>' +
      '<g class="sw-swing" style="transform-origin:290px 147px"><path d="M282 147V188M298 147V188" stroke="#8d93a6" stroke-width="1.6"/><rect x="278" y="187" width="24" height="6" rx="3" fill="#4a6fa5"/></g>' +
      fence(-160, 236) + fence(344, 580) +
      // the way in, and the gate
      '<path d="M-800 224H244L270 204H310L330 224H1200V256H-800Z" fill="#eadbc2"/>' +
      '<g fill="#d79a62" ' + O + '><rect x="234" y="112" width="14" height="112" rx="5"/><rect x="332" y="112" width="14" height="112" rx="5"/></g>' +
      '<path d="M241 118Q290 62 339 118" fill="none" stroke="#c2854f" stroke-width="12" stroke-linecap="round"/>' +
      '<g ' + O + '><circle cx="262" cy="96" r="7" fill="#FFC928"/><circle cx="290" cy="88" r="8" fill="#ee8a7a"/><circle cx="318" cy="96" r="7" fill="#C9A6E8"/></g>';
  }

  // a little closed bag: round, so nothing tells what is inside
  function bag() {
    return '<g class="sw-bag" style="transform-origin:236px 262px">' +
      '<path d="M222 268C194 292 190 342 236 344C282 342 278 292 250 268Z" fill="#E8604C" stroke="#8c2f2a" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M222 268C214 250 226 248 236 258C246 248 258 250 250 268Z" fill="#f08a78" stroke="#8c2f2a" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M218 268Q236 276 254 268" fill="none" stroke="#FFC928" stroke-width="7" stroke-linecap="round"/>' +
      '<circle cx="236" cy="312" r="12" fill="#FFC928"/></g>';
  }
  function leaf() {
    return '<g class="sw-leaf" style="opacity:0;transform:translate(250px,-40px)"><g class="sw-leafin">' +
      '<path d="M-15 3C-8 -15 10 -15 17 -7C12 10 -3 15 -15 3Z" fill="#f0a93a" stroke="#a5651a" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M-21 7L12 -6M-5 1L-3 -7M2 -2L7 4" fill="none" stroke="#a5651a" stroke-width="2" stroke-linecap="round"/></g></g>';
  }

  // the talking mouth of the other colours (story.js opens it with the voice)
  function lips(face) {
    var edge = face === 'shy' ? '#155a7a' : '#8a5206';
    return window.ChamyLips.replace('class="lips"', 'class="lips" data-face="' + face + '"').replace(/stroke="[^"]*"/, 'stroke="' + edge + '"');
  }
  function chamy(at) {
    return window.ChamySvg.defs() +
      '<g class="sw-move"><g transform="translate(' + at.x + ' ' + at.y + ') scale(' + at.s + ')"><g class="sw-react" style="transform-origin:160px 340px">' +
      '<g class="sw-green">' + window.ChamySvg.draw('green') + window.ChamyTongue.mouth('sw') + window.ChamyLips + '</g>' +
      '<g class="sw-shy" style="display:none">' + window.ChamySvg.draw('shy') + '<g transform="translate(-17 0)">' + lips('shy') + '</g></g>' +
      '<g class="sw-happy" style="display:none">' + window.ChamySvg.draw('happy') + window.ChamyTongue.mouth('sw') + lips('happy') + '</g>' + bag() +
      '</g></g></g>';
  }
  function tongueAndLeaf() { return window.ChamyTongue.markup('sw') + leaf(); }

  // everything Chamy can do, wherever Chamy stands and wherever the leaf hovers
  function rig(svg, sfx, hover) {
    function $(s) { return svg.querySelector(s); }
    var move = $('.sw-move'), react = $('.sw-react'), leafEl = $('.sw-leaf'), leafIn = $('.sw-leafin'), tongue = $('.sw-tongue');
    // the drawing of the colour Chamy has now: the tongue comes out of that one
    function now() { var y = $('.sw-happy'); return y.style.display === 'none' ? '.sw-green' : '.sw-happy'; }

    var turn = { duration: 46000, iterations: Infinity, easing: 'linear' };
    anim($('.sw-spokes'), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], turn);
    svg.querySelectorAll('.sw-car').forEach(function (el, i) {
      var frames = [];
      for (var k = 0; k <= CARS * 2; k++) frames.push({ transform: car(i, k / (CARS * 2)) });
      anim(el, frames, turn);
    });
    svg.querySelectorAll('.b1-tail').forEach(function (t) {
      anim(t, [{ transform: 'rotate(-6deg)' }, { transform: 'rotate(8deg)' }], { duration: 700, iterations: Infinity, direction: 'alternate' });
    });
    anim(react, [{ transform: 'scale(1,1)' }, { transform: 'scale(1.012,.985)' }], { duration: 1300, iterations: Infinity, direction: 'alternate', composite: 'add' });
    function lids(to) { svg.querySelectorAll('.s1-lid').forEach(function (l) { l.style.transform = 'scaleY(' + to + ')'; }); }
    (function blink() {
      setTimeout(function () {
        if (!react.isConnected) return;
        lids(1); setTimeout(function () { lids(0); }, 130); blink();
      }, 2200 + Math.random() * 2200);
    })();
    function look(x, y) { svg.querySelectorAll('.s1-pupil').forEach(function (e) { e.style.transition = 'transform .35s'; e.style.transform = 'translate(' + x + 'px,' + y + 'px)'; }); }
    function place(x, y) { leafEl.style.transform = 'translate(' + x + 'px,' + y + 'px)'; }
    function steps(n) {
      svg.querySelectorAll('.b1-stepA, .b1-stepB').forEach(function (leg) {
        var late = leg.classList.contains('b1-stepB') ? 220 : 0;
        anim(leg, [{ transform: 'translateY(0px)' }, { transform: 'translateY(-34px)' }, { transform: 'translateY(0px)' }], { duration: 440, iterations: n, delay: late });
      });
    }
    // where the throat is right now, in picture coordinates
    function throat() {
      var root = $(now() + ' .sw-root'), p = svg.createSVGPoint();
      p.x = root.cx.baseVal.value; p.y = root.cy.baseVal.value;
      return p.matrixTransform(svg.getScreenCTM().inverse().multiply(root.getScreenCTM()));
    }
    function openMouth(open) {
      var mouth = $(now() + ' .sw-mouth'), smile = $(now() + ' .cs-mouth');
      if (open) {
        smile.style.display = 'none';
        mouth.style.display = '';
        mouth.getBoundingClientRect(); // so that it grows from shut
        mouth.style.transform = 'scale(1,1)';
      } else {
        mouth.style.display = 'none';
        mouth.style.transform = 'scaleY(.1)';
        smile.style.display = '';
      }
    }
    // reach: 0 in the throat .. 1 at the leaf; bend: how far the middle arcs (up is negative)
    function stretchTongue(reach, bend) {
      var a = throat();
      var tip = { x: a.x + (hover.x - a.x) * reach, y: a.y + (hover.y - a.y) * reach };
      tongue.style.display = reach > .001 ? '' : 'none';
      if (reach > .001) window.ChamyTongue.draw(svg, 'sw', a, tip, bend);
      return tip;
    }

    return {
      move: move, react: react, leaf: leafEl, look: look, steps: steps,
      // the tongue sets off for the leaf and can be stopped just before it
      reachOut: async function () {
        look(12, -10);
        openMouth(true);
        await wait(420);
        sfx.whistle();
        await tween(1100, function (k) { if (tongue.isConnected) stretchTongue(.78 * ease(k), -36); });
      },
      pullBack: async function () {
        sfx.unstick();
        await tween(420, function (k) { if (tongue.isConnected) stretchTongue(.78 * (1 - k), -36 * (1 - k)); });
        stretchTongue(0, 0);
        openMouth(false);
        // it snaps back: Chamy wobbles and goes cross-eyed for a moment
        sfx.sproing();
        anim(react, [{ transform: 'rotate(0deg) scale(1,1)' }, { transform: 'rotate(-10deg) scale(1.1,.9)' }, { transform: 'rotate(8deg) scale(.92,1.08)' }, { transform: 'rotate(-5deg)' }, { transform: 'rotate(0deg) scale(1,1)' }], { duration: 800, composite: 'add' });
        svg.querySelectorAll('.s1-pupil').forEach(function (e, i) { e.style.transition = 'transform .15s'; e.style.transform = 'translate(' + (i % 2 ? -11 : 11) + 'px,3px)'; });
        await wait(900);
        look(0, 0);
      },
      // Chamy walks in from the left, bouncing
      walkIn: async function () {
        steps(4);
        sfx.hop();
        anim(move, [{ transform: 'translateX(-190px)' }, { transform: 'translateX(0px)' }], { duration: 1800, easing: 'ease-out' });
        await wait(1900);
      },
      fall: async function () {
        leafEl.style.transition = '';
        leafEl.style.opacity = 1;
        sfx.whoosh();
        look(12, -12);
        anim(leafEl, [[250, -40, 0], [hover.x - 22, 20, -40], [hover.x + 24, hover.y * .55, 35], [hover.x - 16, hover.y * .82, -20], [hover.x, hover.y, 0]].map(function (p) {
          return { transform: 'translate(' + p[0] + 'px,' + p[1] + 'px) rotate(' + p[2] + 'deg)' };
        }), { duration: 2200 });
        place(hover.x, hover.y);
        await wait(2250);
        anim(leafIn, [{ transform: 'rotate(-12deg)' }, { transform: 'rotate(12deg)' }], { duration: 700, iterations: Infinity, direction: 'alternate' });
      },
      // the tongue is faster than the finger: a breath, the mouth opens wide, and it
      // shoots out of the throat in a high arc and pulls the leaf in
      snatch: async function () {
        // caught on the way down: it glides the rest of the way first
        var falling = getComputedStyle(leafEl).transform;
        leafEl.getAnimations().forEach(function (a) { a.cancel(); });
        anim(leafEl, [{ transform: falling }, { transform: 'translate(' + hover.x + 'px,' + hover.y + 'px)' }], { duration: 300, easing: 'ease-out' });
        look(12, -6);
        var back = anim(react, [{ transform: 'rotate(0deg) scale(1,1)' }, { transform: 'rotate(-7deg) scale(.96,1.05)' }], { duration: 380, fill: 'forwards' });
        openMouth(true);
        await wait(420);
        back.cancel();
        anim(react, [{ transform: 'rotate(-7deg) scale(.96,1.05)' }, { transform: 'rotate(5deg) scale(1.05,.95)', offset: .35 }, { transform: 'rotate(-2deg)', offset: .7 }, { transform: 'rotate(0deg)' }], { duration: 520 });
        sfx.whistle();
        await tween(240, function (k) { stretchTongue(ease(k), -40); });
        sfx.plop();
        await tween(420, function (k) { stretchTongue(1, -40 + 56 * k - Math.sin(k * 12) * 14 * (1 - k)); }); // it wobbles and sags
        await wait(250);
        sfx.unstick();
        await tween(480, function (k) {
          var tip = stretchTongue(1 - k * k, 16 - 40 * Math.sin(k * Math.PI));
          place(tip.x, tip.y);
        });
        stretchTongue(0, 0);
        sfx.sproing();
        anim(react, [{ transform: 'scale(1,1)' }, { transform: 'scale(1.1,.9)' }, { transform: 'scale(.96,1.05)' }, { transform: 'scale(1,1)' }], { duration: 450, composite: 'add' });
        look(0, 10);
        await wait(600);
      },
      // "hehe": eyes squeezed shut, mouth wide, shoulders bouncing, tail wagging
      laugh: async function () {
        // yellow already has a wide laughing mouth of its own, so that one quivers
        var yellow = now() === '.sw-happy', mouth = $(now() + (yellow ? ' .cs-mouth' : ' .sw-mouth'));
        if (yellow) { mouth.style.transformBox = 'fill-box'; mouth.style.transformOrigin = '50% 0%'; }
        else openMouth(true);
        lids(1);
        anim(mouth, [{ transform: 'scale(1,1)' }, { transform: 'scale(1.06,.65)' }, { transform: 'scale(1,1)' }], { duration: 300, iterations: 4 });
        anim(react, [{ transform: 'translateY(0px) rotate(0deg) scale(1,1)' }, { transform: 'translateY(-16px) rotate(-6deg) scale(.96,1.05)' }, { transform: 'translateY(0px) rotate(0deg) scale(1.07,.92)' },
          { transform: 'translateY(-14px) rotate(6deg) scale(.96,1.05)' }, { transform: 'translateY(0px) rotate(0deg) scale(1,1)' }], { duration: 600, iterations: 2, composite: 'add' });
        anim($(now() + ' .b1-tail'), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-24deg)' }, { transform: 'rotate(20deg)' }, { transform: 'rotate(0deg)' }], { duration: 400, iterations: 3 });
        await wait(1200);
        if (!yellow) openMouth(false);
        lids(0);
      },
      // "Pfff!": the leaf flies away again
      spit: async function () {
        var from = throat();
        openMouth(false);
        sfx.pop();
        anim(react, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-7deg)' }, { transform: 'rotate(6deg)' }, { transform: 'rotate(0deg)' }], { duration: 500, composite: 'add' });
        anim(leafEl, [{ transform: 'translate(' + from.x + 'px,' + from.y + 'px) rotate(0deg)', opacity: 1 }, { transform: 'translate(' + (from.x + 60) + 'px,' + (from.y - 70) + 'px) rotate(220deg)', opacity: 1, offset: .45 }, { transform: 'translate(' + (from.x + 100) + 'px,246px) rotate(420deg)', opacity: 1 }], { duration: 1300, easing: 'ease-out' });
        place(from.x + 100, 246);
        leafEl.style.transition = 'opacity .3s 1.1s';
        leafEl.style.opacity = 0;
        look(8, 0);
        await wait(700);
        look(0, 0);
      }
    };
  }

  window.ChamySwingParts = { anim: anim, wait: wait, tween: tween, ease: ease, far: far, fence: fence, chamy: chamy, tongueAndLeaf: tongueAndLeaf, rig: rig };

  window.ChamySwing1 = function (svg, sfx) {
    // the gate can be touched: a see-through field over the whole arch
    svg.innerHTML = background() + '<rect class="sw-gate" x="234" y="82" width="112" height="142" fill="transparent"/>' + chamy(AT) + tongueAndLeaf();
    var me = rig(svg, sfx, LEAF), sack = svg.querySelector('.sw-bag'), move = me.move;
    anim(svg.querySelector('.sw-swing'), [{ transform: 'rotate(16deg)' }, { transform: 'rotate(-16deg)' }], { duration: 1100, iterations: Infinity, direction: 'alternate' });
    return {
      leaf: me.leaf,
      gate: svg.querySelector('.sw-gate'),
      enter: me.walkIn,
      fall: me.fall,
      snatch: me.snatch,
      spit: me.spit,
      laugh: me.laugh,
      // "something secret": Chamy looks down at the bag and it gets a little hug
      secret: function () {
        sfx.jingle();
        me.look(8, 14);
        anim(sack, [0, -12, 10, -7, 4, 0].map(function (d) { return { transform: 'rotate(' + d + 'deg)' }; }), { duration: 1100 });
        setTimeout(function () { me.look(0, 0); }, 2200);
      },
      // Chamy walks to the gate and the camera goes through it to the swing
      toGate: async function () {
        me.steps(4);
        sfx.hop();
        me.look(12, 0);
        anim(move, [{ transform: 'translate(0px,0px)' }, { transform: 'translate(128px,-4px)' }], { duration: 1700 });
        move.style.transform = 'translate(128px,-4px)';
        await wait(1500);
        sfx.whoosh();
        await tween(1600, function (k) {
          if (!move.isConnected) return; // the scene was left meanwhile
          var e = ease(k);
          svg.setAttribute('viewBox', [225 * e, 100 * e, 400 - 270 * e, 260 - 175.5 * e].join(' '));
          move.style.opacity = 1 - Math.min(1, k * 1.8);
        });
      }
    };
  };
})();
