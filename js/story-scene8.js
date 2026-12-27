// Scene 8 (Chamy's turn with the wind-up frog) as a small animated puppet. No libraries.
// Uses window.ChamyStage (story-scene7.js) and window.MilaPuppet (story-scene2.js).
(function () {
  'use strict';
  var BASE = document.documentElement.getAttribute('data-base') || '';

  // where the frog stands: next to Mila, after hop 1, after hop 2, in front of Chamy
  var SPOTS = [[282, 220], [246, 222], [214, 218], [180, 222]];

  // where the last scene left the frog: on Chamy's party hat
  var ON_HAT = 'translate(126px,62px) scale(.85)';

  function markup() {
    var S = window.ChamyStage;
    function mask(id, inner) { return '<mask id="' + id + '" maskUnits="userSpaceOnUse" x="-40" y="-40" width="380" height="430">' + inner + '</mask>'; }
    function lid(cx, cy) {
      return '<g class="s8-ylid" style="opacity:0"><ellipse cx="' + cx + '" cy="' + cy + '" rx="37" ry="39" fill="#fdc81d"/>' +
        '<path d="M' + (cx - 26) + ' ' + cy + 'q26 19 52 0" stroke="#7a4a10" stroke-width="7" fill="none" stroke-linecap="round"/></g>';
    }
    // same colour change as in the other scenes: the yellow drawing fades in over the green one
    var colour = '<defs>' + mask('s8-in', '<rect class="s8-new" x="-40" y="-40" width="380" height="430" fill="#fff" opacity="0"/>') + '</defs>' +
      '<g mask="url(#s8-in)"><image class="s8-tail" href="' + BASE + 'assets/story/chamy-happy-tail.webp" width="300" height="350" style="transform-origin:80px 303px"/>' +
      '<image href="' + BASE + 'assets/story/chamy-happy-notail.webp" width="300" height="350"/>' + lid(112, 131) + lid(229, 128) +
      // the yellow drawing has its own, painted smile: these open it wider while Chamy talks
      '<path class="lips" data-face="happy" fill="#933c10" stroke="#933c10" stroke-width="4" stroke-linejoin="round" style="display:none"/>' +
      '<path class="lips" data-face="happy-tongue" fill="#f47352" style="display:none"/></g>';
    var key = '<g transform="translate(20 -22)"><g class="s8-key" style="transform-origin:0px 0px;transform-box:fill-box"><path d="M0 0h9" stroke="#b98a10" stroke-width="4"/>' +
      '<circle cx="14" cy="-6" r="6" fill="none" stroke="#FFC928" stroke-width="4"/><circle cx="14" cy="6" r="6" fill="none" stroke="#FFC928" stroke-width="4"/></g></g>';
    // the breathing mouth: a skin patch hides the drawn smile while the mouth is round
    var air = '<g class="s8-air" style="display:none">' +
      '<path d="M120 173Q170 221 220 173" fill="none" stroke="#b5d767" stroke-width="17" stroke-linecap="round"/>' +
      '<g class="s8-o" style="transform-origin:170px 190px"><ellipse cx="170" cy="190" rx="17" ry="18" fill="#6b2320" stroke="#3f5f12" stroke-width="6"/>' +
      '<ellipse cx="170" cy="199" rx="9" ry="5" fill="#e0707a"/></g></g>';
    // a drawn front leg that can bend, used while Chamy raises a paw
    var L2 = ' stroke="#486717" stroke-width="4.5" stroke-linejoin="round"';
    var LP = L2.replace('4.5', '3.5'); // the paw is scaled up
    var toes = [[-9, 8], [0, 11], [9, 8]];
    var paw = '<g class="s8-paw">' + toes.map(function (t) { return '<circle cx="' + t[0] + '" cy="' + t[1] + '" r="7"' + LP + ' fill="#b5d767"/>'; }).join('') +
      '<ellipse cx="0" cy="1" rx="15" ry="12"' + LP + ' fill="#b5d767"/><ellipse cx="0" cy="3" rx="12.5" ry="10" fill="#b5d767"/>' +
      '<path d="M-4.5 10v6M4.5 10v6" stroke="#486717" stroke-width="2.6" stroke-linecap="round" fill="none"/></g>';
    var arm = '<g class="s8-arm" style="display:none"><path class="s8-limb" fill="#b5d767"' + L2 + '/>' +
      '<ellipse cx="209" cy="248" rx="12.5" ry="13" fill="#b5d767"/>' + paw + '</g>';
    return S.room() + S.chamy('s8', colour + air + arm) + S.mila('s8', 338) +
      '<g class="s8-frog" style="transform:' + ON_HAT + '"><g class="s8-body" style="transform-origin:0px 0px">' + key + S.FROG + '</g></g>' +
      '<g class="s8-fx"></g>';
  }

  window.ChamyScene8 = function (svg, sfx) {
    var S = window.ChamyStage, anim = S.anim, calm = S.calm;
    svg.innerHTML = markup();
    var s = S.stage(svg, 's8'), $ = s.$, alive = s.alive, lids = s.lids, look = s.look, react = s.react;
    var frog = $('.s8-frog'), body = $('.s8-body'), key = $('.s8-key');
    var mila = window.MilaPuppet.control($('.s8-mila'));
    var yellow = false;

    function blink() {
      lids(1, 90);
      if (yellow) s.all('.s8-ylid').forEach(function (l) { l.style.opacity = 1; });
      setTimeout(function () {
        if (!alive()) return;
        lids(0, 110);
        s.all('.s8-ylid').forEach(function (l) { l.style.opacity = 0; });
      }, 150);
    }
    (function blinkLoop() {
      setTimeout(function () { if (!alive()) return; blink(); blinkLoop(); }, 1500 + Math.random() * 1700);
    })();

    function place(n) { return 'translate(' + SPOTS[n][0] + 'px,' + SPOTS[n][1] + 'px)'; }
    function turnKey(times, ms) {
      anim(key, [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.15)' }, { transform: 'scaleY(-1)' }, { transform: 'scaleY(.15)' }, { transform: 'scaleY(1)' }], { duration: ms, iterations: times, easing: 'linear' });
    }

    mila.face('happy'); look(14, 8);
    new Image().src = BASE + 'assets/story/chamy-calm-noarm.webp'; // ready before it is needed

    // the leg is redrawn every frame as a soft curve: shoulder, elbow, paw
    var SHOULDER = [208, 250];
    function drawArm(elbow, hand, turn) {
      var left = [], right = [];
      for (var i = 0; i <= 14; i++) {
        var t = i / 14, r = 1 - t;
        var x = r * r * SHOULDER[0] + 2 * r * t * elbow[0] + t * t * hand[0], y = r * r * SHOULDER[1] + 2 * r * t * elbow[1] + t * t * hand[1];
        var dx = 2 * r * (elbow[0] - SHOULDER[0]) + 2 * t * (hand[0] - elbow[0]), dy = 2 * r * (elbow[1] - SHOULDER[1]) + 2 * t * (hand[1] - elbow[1]);
        var len = Math.hypot(dx, dy) || 1, w = 13 + 3 * t; // like the drawn leg: wider towards the paw
        left.push((x - dy / len * w) + ' ' + (y + dx / len * w));
        right.unshift((x + dy / len * w) + ' ' + (y - dx / len * w));
      }
      $('.s8-limb').setAttribute('d', 'M' + left.join('L') + 'L' + right.join('L') + 'Z');
      $('.s8-paw').setAttribute('transform', 'translate(' + hand[0] + ' ' + hand[1] + ') rotate(' + turn + ') scale(1.32)');
    }
    // the happy tail swings behind the body
    function wag() {
      anim($('.s8-tail'), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-9deg)' }, { transform: 'rotate(6deg)' }, { transform: 'rotate(0deg)' }], { duration: 900, iterations: 4 });
    }
    function raiseArm() {
      var base = $('.s8-breathe > image'), arm = $('.s8-arm'), whole = base.getAttribute('href');
      var DOWN = { e: [209, 295], h: [200, 333], turn: 0 }, UP = { e: [262, 290], h: [262, 226], turn: 180 };
      var t0 = null, total = 2700;
      function mix(a, b, k) { return a + (b - a) * k; }
      function smooth(k) { return k * k * (3 - 2 * k); }
      drawArm(DOWN.e, DOWN.h, 0);
      base.setAttribute('href', BASE + 'assets/story/chamy-calm-noarm.webp');
      arm.style.display = '';
      react.style.transform = 'rotate(3deg)';
      requestAnimationFrame(function frame(now) {
        if (!alive()) return;
        if (t0 === null) t0 = now;
        var ms = Math.max(0, now - t0);
        // up with a little overshoot, wave, then softly down again
        var up = Math.min(1, ms / 600), down = Math.max(0, Math.min(1, (ms - (total - 600)) / 600));
        var k = down ? 1 - smooth(down) : smooth(up) + Math.sin(up * Math.PI) * 0.08;
        var wave = ms > 550 && !down ? Math.sin((ms - 550) / 130) * Math.min(1, (ms - 550) / 200) : 0;
        // the paw travels on an arc to the side, not straight through the body
        var arc = Math.sin(Math.min(1, k) * Math.PI) * 30;
        drawArm([mix(DOWN.e[0], UP.e[0], k), mix(DOWN.e[1], UP.e[1], k)],
          [mix(DOWN.h[0], UP.h[0], k) + arc + wave * 11, mix(DOWN.h[1], UP.h[1], k) + Math.abs(wave) * 3],
          -mix(DOWN.turn, UP.turn, Math.min(1, k)) + wave * 22);
        if (ms < total) requestAnimationFrame(frame);
        else { arm.style.display = 'none'; base.setAttribute('href', whole); react.style.transform = ''; }
      });
    }
    return {
      // Mila winds up her frog and it wiggles
      play: function () {
        // first the frog hops down from the hat to Mila
        sfx.hop(); look(8, -9);
        frog.style.transform = place(0);
        anim(frog, [{ transform: ON_HAT }, { transform: 'translate(212px,44px) scale(1.05) rotate(14deg)', offset: .45 }, { transform: place(0) }], { duration: 850, easing: 'ease-in-out' });
        anim($('.st-party-hat'), [{ transform: 'scale(1,1)' }, { transform: 'scale(1.15,.8)' }, { transform: 'scale(1,1)' }], { duration: 350 });
        setTimeout(function () {
          if (!alive()) return;
          look(14, 8); mila.lean(-10); turnKey(3, 420); sfx.windup();
          anim(body, [{ transform: 'rotate(0) translateY(0)' }, { transform: 'rotate(-7deg) translateY(-9px)' }, { transform: 'rotate(7deg)' }, { transform: 'rotate(0) translateY(0)' }], { duration: 500, iterations: 2 });
        }, calm ? 0 : 900);
      },
      // Mila has fun with her frog, so that there is something to want
      enjoy: function () {
        look(14, 9);
        [0, 800, 1600].forEach(function (t, i) {
          setTimeout(function () {
            if (!alive()) return;
            sfx.hop(); mila.raise(i % 2 ? 20 : 70, i % 2 ? -70 : -20, 260);
            anim(frog, [{ transform: place(0) }, { transform: 'translate(' + (SPOTS[0][0] - 34) + 'px,' + (SPOTS[0][1] - 58) + 'px) rotate(' + (i % 2 ? 14 : -14) + 'deg)' }, { transform: place(0) }], { duration: 650 });
            anim($('.s8-mila'), [{ transform: 'translateY(0px)' }, { transform: 'translateY(-12px)' }, { transform: 'translateY(0px)' }], { duration: 420 });
          }, calm ? 0 : t);
        });
        setTimeout(function () { if (alive()) mila.raise(0, 0); }, 2600);
      },
      // Chamy would love to play too: leans over, big eyes
      want: function () {
        look(16, 9); react.style.transform = 'rotate(7deg) scale(1.02,.98)';
      },
      // Chamy looks up at Mila and asks
      ask: function () {
        react.style.transform = ''; look(15, -2);
        if (!calm) raiseArm();
        anim($('.s8-move'), [{ transform: 'translateY(0px)' }, { transform: 'translateY(-12px)' }, { transform: 'translateY(0px)' }], { duration: 400 });
      },
      // Mila nods
      agree: function () {
        mila.lean(0); mila.raise(0, -70, 300);
        anim($('.s8-mila'), [{ transform: 'translateY(0px)' }, { transform: 'translateY(6px)' }, { transform: 'translateY(0px)' }], { duration: 320, iterations: 3 });
        setTimeout(function () { if (alive()) mila.raise(0, 0); }, 1400);
      },
      // hop n (1 to 3): the frog jumps one step closer, with the number
      hop: function (n) {
        sfx.hop(); turnKey(2, 300);
        var a = SPOTS[n - 1], b = SPOTS[n];
        frog.style.transform = place(n);
        anim(frog, [{ transform: place(n - 1) }, { transform: 'translate(' + (a[0] + b[0]) / 2 + 'px,' + (b[1] - 62) + 'px)' }, { transform: place(n) }], { duration: 650 });
        anim(body, [{ transform: 'scale(1,1)' }, { transform: 'scale(.88,1.18)', offset: .35 }, { transform: 'scale(.95,1.08)', offset: .7 }, { transform: 'scale(1.25,.72)', offset: .88 }, { transform: 'scale(1,1)' }], { duration: 760 });
        s.pop(String(n), SPOTS[n][0], 120, 46, ['#2f8fb5', '#8a5fc7', '#e2674f'][n - 1]);
        look(14, 9);
      },
      // Chamy's own turn: one more hop, on the spot
      bounce: function () {
        sfx.hop(); turnKey(2, 300);
        anim(frog, [{ transform: place(3) }, { transform: 'translate(' + SPOTS[3][0] + 'px,' + (SPOTS[3][1] - 70) + 'px)' }, { transform: place(3) }], { duration: 700 });
        anim(body, [{ transform: 'scale(1,1)' }, { transform: 'scale(.88,1.18)', offset: .35 }, { transform: 'scale(1.25,.72)', offset: .88 }, { transform: 'scale(1,1)' }], { duration: 800 });
      },
      // Chamy almost grabs the frog, then pulls back and waits
      resist: function () {
        look(16, 9); react.style.transform = 'rotate(11deg) scale(1.04,.96)';
        setTimeout(function () {
          if (!alive()) return;
          react.style.transform = 'rotate(-5deg) scale(.96,1.05)'; lids(1, 250); sfx.calm();
        }, 900);
        setTimeout(function () { if (!alive()) return; lids(0, 250); react.style.transform = ''; }, 1900);
      },
      // the spring runs out: the frog slumps
      stall: function () {
        sfx.shy(); body.style.transition = 'transform .5s'; body.style.transform = 'scale(1.14,.82)';
        mila.lean(-12); look(14, 9);
        s.pop('…', SPOTS[2][0], 158, 30, '#8d9099');
      },
      // Mila winds it up again
      windUp: function () {
        mila.raise(34, -20, 500); turnKey(6, 380);
        sfx.windup();
        setTimeout(function () {
          if (!alive()) return;
          body.style.transform = ''; mila.raise(0, 0); mila.lean(0);
        }, 2200);
      },
      // one slow breath out: a ring shrinks around Chamy
      breathe: function () {
        var ring = s.make('circle', { cx: 96, cy: 150, r: 66, fill: 'none', stroke: '#3F82B8', 'stroke-width': 5, opacity: 0, style: 'transform-origin:96px 150px' }, 5200);
        anim(ring, [{ opacity: 0, transform: 'scale(1.1)' }, { opacity: .7, transform: 'scale(1.3)', offset: .2 }, { opacity: .6, transform: 'scale(.7)', offset: .9 }, { opacity: 0, transform: 'scale(.65)' }], { duration: 5000, easing: 'ease-in-out' });
        anim(react, [{ transform: 'scale(1,1)' }, { transform: 'scale(.94,1.08)', offset: .2 }, { transform: 'scale(1.05,.94)', offset: .9 }, { transform: 'scale(1,1)' }], { duration: 5000 });
        lids(1, 900);
        // mouth: wide open to breathe in, then small and round while blowing out
        var mouth = $('.s8-air');
        mouth.style.display = '';
        anim($('.s8-o'), [{ transform: 'scale(.5,.3)' }, { transform: 'scale(1.35,1.5)', offset: .18 }, { transform: 'scale(.8,.8)', offset: .26 },
          { transform: 'scale(.68,.68)', offset: .5 }, { transform: 'scale(.8,.8)', offset: .7 }, { transform: 'scale(.66,.66)', offset: .92 }, { transform: 'scale(.9,.2)' }], { duration: 4900, fill: 'forwards' });
        setTimeout(function () { if (alive()) mouth.style.display = 'none'; }, 4900);
        // little puffs of air
        for (var i = 0; i < 6; i++) {
          var p = s.make('circle', { cx: 112, cy: 150, r: 4 + (i % 3), fill: '#fff', stroke: '#6DC3E3', 'stroke-width': 2, opacity: 0 }, 5200);
          anim(p, [{ opacity: 0, transform: 'translate(0px,0px)' }, { opacity: .9, transform: 'translate(34px,' + ((i % 3) - 1) * 8 + 'px)', offset: .4 }, { opacity: 0, transform: 'translate(74px,' + ((i % 3) - 1) * 18 + 'px)' }], { duration: 1500, delay: 1100 + i * 450 });
        }
        setTimeout(function () { if (alive()) lids(0, 300); }, calm ? 0 : 4800);
      },
      // Chamy's turn: yellow, hops for joy, Mila claps
      happy: function () {
        yellow = true; sfx.happy(); look(14, 6);
        window.ChamyPoof($('.s8-move'), react, 'happy', function () {
          if (!alive()) return;
          $('.s8-new').setAttribute('opacity', 1);
          $('.s8-breathe > image').style.visibility = 'hidden'; // or the green tail would show behind the wag
          wag();
        });
        anim($('.s8-move'), [{ transform: 'translateY(0px)' }, { transform: 'translateY(-20px)' }, { transform: 'translateY(0px)' }], { duration: 480, iterations: 3, delay: 800 });
        mila.raise(60, -60, 300);
        sfx.jump(); anim($('.s8-mila'), [{ transform: 'translateY(0px)' }, { transform: 'translateY(-10px)' }, { transform: 'translateY(0px)' }], { duration: 420, iterations: 3 });
        setTimeout(function () { if (alive()) mila.raise(0, 0); }, 1700);
      },
      // confetti for Mila
      party: function () {
        sfx.cheer(); mila.raise(110, -110); wag();
        var colours = ['#FFC928', '#F5998C', '#9CCB5B', '#C9A6E8', '#6DC3E3'];
        for (var i = 0; i < 40; i++) {
          var c = s.make('rect', { x: 15 + (i * 97) % 370, y: -12, width: 6, height: 9, rx: 1.5, fill: colours[i % 5], opacity: 0, style: 'transform-box:fill-box;transform-origin:center' }, 4200);
          anim(c, [{ opacity: 1, transform: 'translate(0px,0px) rotate(0deg)' }, { opacity: 1, transform: 'translate(' + ((i % 5) - 2) * 9 + 'px,190px) rotate(' + (i % 2 ? 300 : -300) + 'deg)', offset: .8 }, { opacity: 0, transform: 'translate(' + ((i % 5) - 2) * 11 + 'px,232px)' }], { duration: 2400 + (i % 6) * 220, delay: (i % 8) * 110 });
        }
        setTimeout(function () { if (alive()) mila.raise(0, 0); }, 2200);
      },
      // skipping ahead: put the frog where the story is
      put: function (n) { frog.style.transform = place(n); }
    };
  };
})();
