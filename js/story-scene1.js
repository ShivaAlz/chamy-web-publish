// Scene 1 (the wiggling box) as a small animated puppet. No libraries.
// Chamy is the flat calm drawing; eyes, lids and open mouth are drawn on top so they can move.
(function () {
  'use strict';
  var BASE = document.documentElement.getAttribute('data-base') || '';
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SKIN = '#b6d869', LINE = '#3f5f12';

  function eye(n, cx, cy, ry, px, py) {
    return '<clipPath id="s1-clip' + n + '"><ellipse cx="' + cx + '" cy="' + cy + '" rx="31" ry="' + ry + '"/></clipPath>' +
      '<g clip-path="url(#s1-clip' + n + ')"><ellipse cx="' + cx + '" cy="' + cy + '" rx="32" ry="' + (ry + 1) + '" fill="#fff"/>' +
      '<g class="s1-pupil s1-p' + n + '"><ellipse cx="' + px + '" cy="' + py + '" rx="21" ry="24" fill="#4a2a12" stroke="#22120a" stroke-width="2"/>' +
      '<circle cx="' + px + '" cy="' + (py + 1) + '" r="13" fill="#22120a"/><circle cx="' + (px + (n === 1 ? 9 : -8)) + '" cy="' + (py - 11) + '" r="6" fill="#fff"/><circle cx="' + (px - 7) + '" cy="' + (py + 10) + '" r="3" fill="#fff" opacity=".8"/></g>' +
      '<g class="s1-lid s1-l' + n + '" style="transform-origin:' + cx + 'px ' + (cy - ry - 2) + 'px;transform:scaleY(0)"><rect x="' + (cx - 34) + '" y="' + (cy - ry - 2) + '" width="68" height="' + (ry * 2 + 4) + '" fill="' + SKIN + '"/>' +
      '<path d="M' + (cx - 27) + ' ' + (cy + 8) + 'Q' + cx + ' ' + (cy + 26) + ' ' + (cx + 27) + ' ' + (cy + 8) + '" fill="none" stroke="' + LINE + '" stroke-width="6" stroke-linecap="round"/></g></g>';
  }

  function markup() {
    return '<rect x="-800" y="-900" width="2000" height="2100" fill="#fbefd9"/><rect x="-800" y="215" width="2000" height="1000" fill="#e8d3b4"/>' +
      '<g class="s1-door" style="cursor:pointer"><rect x="262" y="42" width="100" height="173" rx="10" fill="#ffe7a3" stroke="#5a3b22" stroke-width="3"/>' +
      '<path d="M264 62Q312 82 360 62" stroke="#5a3b22" stroke-width="1.5" fill="none"/><path d="M272 66l13 3l-9 12ZM298 72l14 0l-7 13ZM326 71l13 -2l-4 13Z" fill="#F5998C"/><path d="M285 70l13 2l-8 12ZM312 72l14 -1l-6 13ZM340 68l12 -3l-3 13Z" fill="#9CCB5B"/>' +
      '<rect x="288" y="170" width="48" height="28" rx="6" fill="#F5998C"/><rect x="288" y="166" width="48" height="10" rx="5" fill="#fff"/><path d="M300 166v-14M312 166v-14M324 166v-14" stroke="#6DC3E3" stroke-width="4"/><g fill="#FFC928"><circle cx="300" cy="147" r="3.5"/><circle cx="312" cy="147" r="3.5"/><circle cx="324" cy="147" r="3.5"/></g>' +
      '<g class="s1-panel" style="transform-origin:362px 128px"><rect x="262" y="42" width="100" height="173" rx="10" fill="#c58a55" stroke="#5a3b22" stroke-width="3"/><rect x="276" y="58" width="72" height="62" rx="8" fill="none" stroke="#a9703f" stroke-width="4"/><circle cx="280" cy="138" r="6" fill="#FFC928"/></g></g>' +
      '<g class="s1-balloon" style="transform-origin:280px 138px"><path d="M280 138Q296 106 314 84" stroke="#5a3b22" fill="none"/><ellipse cx="318" cy="62" rx="20" ry="25" fill="#F5998C" stroke="#5a3b22" stroke-width="2"/><ellipse cx="311" cy="52" rx="5" ry="8" fill="#fff" opacity=".55"/></g>' +
      '<ellipse class="s1-shadow" cx="112" cy="220" rx="52" ry="7" fill="#000" opacity=".12" style="transform-origin:112px 220px"/>' +
      '<ellipse class="s1-boxshadow" cx="232" cy="219" rx="34" ry="5" fill="#000" opacity=".14" style="transform-origin:232px 219px"/>' +
      // Chamy
      '<g class="s1-move"><g transform="translate(44 64) scale(.46)"><g class="s1-react" style="transform-origin:160px 340px"><g class="s1-breathe" style="transform-origin:160px 340px">' +
      '<image href="' + BASE + 'assets/story/chamy-calm.webp" width="300" height="350"/>' +
      eye(1, 114, 131, 34, 120, 134) + eye(2, 228, 130, 35, 222, 133) + window.ChamyLips +
      '<g class="s1-mouth" style="display:none;transform-origin:170px 180px"><path d="M121 174Q170 216 219 174Q208 228 170 228Q132 228 121 174Z" fill="#8c2f2a" stroke="' + LINE + '" stroke-width="5" stroke-linejoin="round"/><ellipse cx="170" cy="210" rx="25" ry="11" fill="#4a1512"/></g>' +
      '<circle class="s1-lips" cx="170" cy="212" r="1" fill="none"/></g></g></g></g>' +
      // present
      '<g transform="translate(202 156)"><g class="s1-box" style="transform-origin:30px 60px;cursor:pointer"><rect y="16" width="60" height="44" rx="8" fill="#6DC3E3" stroke="#23566b" stroke-width="2"/><rect x="25" y="16" width="10" height="44" fill="#FFC928"/>' +
      '<g class="s1-lid-box" style="transform-origin:30px 20px"><rect x="-5" y="6" width="70" height="15" rx="6" fill="#8fd3ee" stroke="#23566b" stroke-width="2"/><path d="M30 6C14 -14 2 6 30 6C58 6 46 -14 30 6" fill="#FFC928" stroke="#b98a10" stroke-width="2"/></g>' +
      '<circle class="s1-stick" cx="3" cy="36" r="1" fill="none"/></g></g>' +
      // tongue: outlined and tapered like the rest of the drawing
      '<defs><linearGradient id="s1-fill" class="s1-grad" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#4a1512"/><stop offset=".45" stop-color="#c04a60"/><stop offset="1" stop-color="#f27d93"/></linearGradient>' +
      '<linearGradient id="s1-edge" class="s1-grad" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#8c2f45" stop-opacity="0"/><stop offset="1" stop-color="#8c2f45"/></linearGradient></defs>' +
      '<g class="s1-tongue" style="display:none"><path class="s1-t-body" fill="url(#s1-fill)" stroke="url(#s1-edge)" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<path class="s1-t-shine" fill="none" stroke="#ffc2cd" stroke-width="2.2" stroke-linecap="round"/>' +
      '<ellipse class="s1-t-pad" fill="#f27d93" stroke="#8c2f45" stroke-width="2.6"/><ellipse class="s1-t-gloss" fill="#ffc2cd"/></g><g class="s1-fx"></g>';
  }

  // The wide mouth and the tongue of scene 1, shared with the later scenes so that
  // there is only one tongue and it comes out of the throat everywhere.
  window.ChamyTongue = {
    // goes inside Chamy's drawing; <p>-root is the point in the throat where the tongue starts
    mouth: function (p) {
      return '<g class="' + p + '-mouth s1-mouth" style="display:none;transform-origin:170px 180px;transform:scaleY(.1);transition:transform .22s cubic-bezier(.34,1.56,.64,1)">' +
        '<path d="M121 174Q170 216 219 174Q208 228 170 228Q132 228 121 174Z" fill="#8c2f2a" stroke="' + LINE + '" stroke-width="5" stroke-linejoin="round"/>' +
        '<ellipse cx="170" cy="210" rx="25" ry="11" fill="#4a1512"/></g><circle class="' + p + '-root" cx="170" cy="212" r="1" fill="none"/>';
    },
    markup: function (p) {
      return '<defs><linearGradient id="' + p + '-fill" class="' + p + '-grad" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#4a1512"/><stop offset=".45" stop-color="#c04a60"/><stop offset="1" stop-color="#f27d93"/></linearGradient>' +
        '<linearGradient id="' + p + '-edge" class="' + p + '-grad" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#8c2f45" stop-opacity="0"/><stop offset="1" stop-color="#8c2f45"/></linearGradient></defs>' +
        '<g class="' + p + '-tongue" style="display:none"><path class="' + p + '-t-body" fill="url(#' + p + '-fill)" stroke="url(#' + p + '-edge)" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<path class="' + p + '-t-shine" fill="none" stroke="#ffc2cd" stroke-width="2.2" stroke-linecap="round"/>' +
        '<ellipse class="' + p + '-t-pad" fill="#f27d93" stroke="#8c2f45" stroke-width="2.6"/><ellipse class="' + p + '-t-gloss" fill="#ffc2cd"/></g>';
    },
    // from a (throat) to e (tip), the middle bent by bend
    draw: function (svg, p, a, e, bend) {
      function $(s) { return svg.querySelector('.' + p + '-' + s); }
      var cx = (a.x + e.x) / 2, cy = (a.y + e.y) / 2 + bend;
      var stretch = Math.max(1, Math.hypot(e.x - a.x, e.y - a.y) / 95);
      var left = [], right = [], mid = [];
      for (var i = 0; i <= 16; i++) {
        var s = i / 16, r = 1 - s;
        var x = r * r * a.x + 2 * r * s * cx + s * s * e.x, y = r * r * a.y + 2 * r * s * cy + s * s * e.y;
        var dx = 2 * r * (cx - a.x) + 2 * s * (e.x - cx), dy = 2 * r * (cy - a.y) + 2 * s * (e.y - cy);
        var len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len;
        var w = (3 * r * r + 3.4 + 2.2 * s * s) / Math.sqrt(stretch);
        left.push((x + nx * w) + ' ' + (y + ny * w));
        right.unshift((x - nx * w) + ' ' + (y - ny * w));
        if (i > 4 && i < 13) mid.push((x - nx * w * .4) + ' ' + (y - ny * w * .4));
      }
      svg.querySelectorAll('.' + p + '-grad').forEach(function (g) {
        g.setAttribute('x1', a.x); g.setAttribute('y1', a.y);
        g.setAttribute('x2', a.x + (cx - a.x) * .75); g.setAttribute('y2', a.y + (cy - a.y) * .75);
      });
      $('t-body').setAttribute('d', 'M' + left.join('L') + 'L' + right.join('L') + 'Z');
      $('t-shine').setAttribute('d', 'M' + mid.join('L'));
      var pad = $('t-pad'), gloss = $('t-gloss');
      pad.setAttribute('cx', e.x); pad.setAttribute('cy', e.y); pad.setAttribute('rx', 10); pad.setAttribute('ry', 9);
      gloss.setAttribute('cx', e.x - 3); gloss.setAttribute('cy', e.y - 3.5); gloss.setAttribute('rx', 2.6); gloss.setAttribute('ry', 2);
    }
  };
  // Colour change: a soft glow in the new colour covers Chamy, the drawing is swapped
  // underneath, and the glow opens again. So two drawings are never seen at once.
  window.ChamyPoof = function (move, react, mood, swap) {
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still) { swap(); return; }
    var NS = 'http://www.w3.org/2000/svg';
    var colour = { sad: '#7fb4e6', shy: '#9fdcf5', happy: '#ffdd5c', calm: '#bfe07a' }[mood];
    var gentle = mood === 'shy' || mood === 'sad'; // embarrassed: no party stars, a little slower
    var ms = gentle ? 950 : 750;
    function make(tag, attrs, parent) {
      var el = document.createElementNS(NS, tag);
      Object.keys(attrs).forEach(function (k) { el.setAttribute(k, attrs[k]); });
      parent.appendChild(el);
      return el;
    }
    var layer = document.createElementNS(NS, 'g');
    layer.setAttribute('pointer-events', 'none');
    move.parentNode.insertBefore(layer, move.nextSibling);
    var id = 'poof-' + mood;
    var grad = make('radialGradient', { id: id }, layer);
    make('stop', { offset: '.7', 'stop-color': colour }, grad);
    make('stop', { offset: '1', 'stop-color': colour, 'stop-opacity': 0 }, grad);
    var glow = make('ellipse', { cx: 94, cy: 142, rx: 104, ry: 116, fill: 'url(#' + id + ')', opacity: 0, style: 'transform-origin:94px 142px' }, layer);
    glow.animate([{ opacity: 0, transform: 'scale(.35)' }, { opacity: 1, transform: 'scale(1)', offset: .38 },
      { opacity: 1, transform: 'scale(1.02)', offset: .55 }, { opacity: 0, transform: 'scale(1.18)' }], { duration: ms, easing: 'ease-in-out' });
    if (!gentle) {
      for (var i = 0; i < 9; i++) {
        var a = i / 9 * Math.PI * 2;
        var star = make('path', { d: 'M0 -8L2.3 -2.3L8 0L2.3 2.3L0 8L-2.3 2.3L-8 0L-2.3 -2.3Z', fill: i % 2 ? '#fff' : colour, stroke: '#e0a800', 'stroke-width': 1, opacity: 0 }, layer);
        star.animate([{ opacity: 0, transform: 'translate(' + (94 + Math.cos(a) * 30) + 'px,' + (142 + Math.sin(a) * 34) + 'px) scale(.3)' },
          { opacity: 1, transform: 'translate(' + (94 + Math.cos(a) * 66) + 'px,' + (142 + Math.sin(a) * 72) + 'px) scale(1.2) rotate(70deg)', offset: .5 },
          { opacity: 0, transform: 'translate(' + (94 + Math.cos(a) * 92) + 'px,' + (142 + Math.sin(a) * 98) + 'px) scale(.6) rotate(160deg)' }], { duration: ms + 150, easing: 'ease-out' });
      }
    }
    // a little squeeze before, a little bounce after
    react.animate([{ transform: 'scale(1,1)' }, { transform: 'scale(1.06,.93)', offset: .3 }, { transform: 'scale(.95,1.07)', offset: .65 }, { transform: 'scale(1,1)' }],
      { duration: ms + 100, composite: 'add' });
    setTimeout(swap, ms * 0.45);
    setTimeout(function () { layer.remove(); }, ms + 200);
  };
  // the party hat Chamy wears in every party scene
  window.ChamyHat = '<g transform="translate(176 -20) rotate(16 36 40) scale(2.3)"><g class="st-party-hat" style="transform-origin:16px 34px">' +
    '<path d="M0 34L16 0L32 34Q16 40 0 34Z" fill="#F2793F" stroke="#5a3b22" stroke-width="1.6" stroke-linejoin="round"/><circle cx="16" cy="0" r="5.5" fill="#FFC928"/>' +
    '<circle cx="12" cy="24" r="3" fill="#fff"/><circle cx="21" cy="17" r="3" fill="#fff"/></g></g>';
  window.ChamyEye = eye;
  // Chamy's talking mouth: story.js opens it along with the voice
  window.ChamyLips = '<path class="lips" fill="#8c2f2a" stroke="' + LINE + '" stroke-width="5" stroke-linejoin="round" style="display:none"/>';
  window.ChamyScene1 = function (svg, sfx) {
    svg.innerHTML = markup();
    function $(s) { return svg.querySelector(s); }
    var move = $('.s1-move'), react = $('.s1-react'), box = $('.s1-box'), boxShadow = $('.s1-boxshadow');
    var tongue = $('.s1-tongue'), mouth = $('.s1-mouth');
    function alive() { return move.isConnected; }
    function anim(el, frames, opts) {
      var o = Object.assign({ duration: 600, easing: 'ease-in-out', fill: 'none' }, opts);
      if (calm) { o.duration = 1; o.iterations = 1; }
      return el.animate(frames, o);
    }
    function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

    anim($('.s1-breathe'), [{ transform: 'scale(1,1)' }, { transform: 'scale(1.018,.978)' }, { transform: 'scale(1,1)' }], { duration: 2600, iterations: Infinity });
    anim($('.s1-balloon'), [{ transform: 'rotate(-5deg)' }, { transform: 'rotate(6deg)' }], { duration: 2400, iterations: Infinity, direction: 'alternate' });

    function lid(n, ms) { anim($('.s1-l' + n), [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)', offset: .4 }, { transform: 'scaleY(1)', offset: .6 }, { transform: 'scaleY(0)' }], { duration: ms || 190 }); }
    function blink() { lid(1); lid(2); }
    (function blinkLoop() { setTimeout(function () { if (!alive()) return; blink(); blinkLoop(); }, 1800 + Math.random() * 2200); })();

    function look(x1, y1, x2, y2) {
      [[$('.s1-p1'), x1, y1], [$('.s1-p2'), x2 === undefined ? x1 : x2, y2 === undefined ? y1 : y2]].forEach(function (p) {
        p[0].style.transition = 'transform .25s cubic-bezier(.34,1.56,.64,1)';
        p[0].style.transform = 'translate(' + p[1] + 'px,' + p[2] + 'px)';
      });
    }

    // the present hops by itself until someone touches it
    var idle = true;
    function hop() {
      sfx.boing();
      anim(box, [
        { transform: 'translate(0,0) scale(1,1)' }, { transform: 'translate(0,0) scale(1.18,.8)', offset: .15 },
        { transform: 'translate(0,-34px) scale(.88,1.16) rotate(-8deg)', offset: .42 }, { transform: 'translate(0,-30px) scale(1,1) rotate(8deg)', offset: .55 },
        { transform: 'translate(0,0) scale(1.22,.76)', offset: .78 }, { transform: 'translate(0,-6px) scale(.95,1.06)', offset: .88 }, { transform: 'translate(0,0) scale(1,1)' }
      ], { duration: 850 });
      anim(boxShadow, [{ transform: 'scale(1)' }, { transform: 'scale(.55)', offset: .5 }, { transform: 'scale(1)' }], { duration: 850 });
      anim($('.s1-lid-box'), [{ transform: 'translateY(0)' }, { transform: 'translateY(-9px) rotate(9deg)', offset: .5 }, { transform: 'translateY(0)' }], { duration: 850 });
    }
    (function hopLoop() {
      setTimeout(function () {
        if (!alive() || !idle) return;
        hop(); look(7, 6);
        setTimeout(function () { if (idle) look(0, 0); }, 1300);
        hopLoop();
      }, 2300);
    })();

    // where mouth and present are right now, in picture coordinates
    function point(el) {
      var p = svg.createSVGPoint();
      p.x = el.cx.baseVal.value; p.y = el.cy.baseVal.value;
      return p.matrixTransform(svg.getScreenCTM().inverse().multiply(el.getScreenCTM()));
    }
    // reach: 0 in the mouth .. 1 at the present. bend: how far the middle arcs (up is negative).
    var reach = 0, bend = 14, hitAt = 0, pad = 0;
    function drawTongue(now) {
      if (!alive()) return;
      requestAnimationFrame(drawTongue);
      tongue.style.display = reach > 0.001 ? '' : 'none';
      if (reach <= 0.001) return;
      var a = point($('.s1-lips')), b = point($('.s1-stick'));
      var ex = a.x + (b.x - a.x) * reach, ey = a.y + (b.y - a.y) * reach;
      // after it lands it wobbles and settles
      var age = hitAt ? now - hitAt : 0;
      var wobble = hitAt && !calm ? Math.exp(-age / 260) * Math.cos(age / 58) : 0;
      var cx = (a.x + ex) / 2, cy = (a.y + ey) / 2 + bend - wobble * 34;
      var stretch = Math.max(1, Math.hypot(ex - a.x, ey - a.y) / 95);
      var left = [], right = [], mid = [];
      for (var i = 0; i <= 16; i++) {
        var s = i / 16, r = 1 - s;
        var x = r * r * a.x + 2 * r * s * cx + s * s * ex, y = r * r * a.y + 2 * r * s * cy + s * s * ey;
        var dx = 2 * r * (cx - a.x) + 2 * s * (ex - cx), dy = 2 * r * (cy - a.y) + 2 * s * (ey - cy);
        var len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len;
        // wide at the mouth, thin in the middle, a little thicker at the end
        var w = (3 * r * r + 3.4 + 2.2 * s * s) / Math.sqrt(stretch);
        left.push((x + nx * w) + ' ' + (y + ny * w));
        right.unshift((x - nx * w) + ' ' + (y - ny * w));
        if (i > 4 && i < 13) mid.push((x - nx * w * .4) + ' ' + (y - ny * w * .4));
      }
      svg.querySelectorAll('.s1-grad').forEach(function (g) {
        g.setAttribute('x1', a.x); g.setAttribute('y1', a.y);
        g.setAttribute('x2', a.x + (cx - a.x) * .75); g.setAttribute('y2', a.y + (cy - a.y) * .75);
      });
      $('.s1-t-body').setAttribute('d', 'M' + left.join('L') + 'L' + right.join('L') + 'Z');
      $('.s1-t-shine').setAttribute('d', 'M' + mid.join('L'));
      var p = $('.s1-t-pad'), g = $('.s1-t-gloss');
      p.setAttribute('cx', ex); p.setAttribute('cy', ey);
      p.setAttribute('rx', 10 - 3 * pad + wobble * 2); p.setAttribute('ry', 9 + 3 * pad - wobble * 2);
      g.setAttribute('cx', ex - 3); g.setAttribute('cy', ey - 3.5); g.setAttribute('rx', 2.6); g.setAttribute('ry', 2);
    }
    requestAnimationFrame(drawTongue);
    function tween(ms, ease, set) {
      return new Promise(function (res) {
        var t0 = performance.now();
        (function step(t) {
          var k = calm ? 1 : Math.min(1, Math.max(0, (t - t0) / ms));
          set(ease(k));
          if (k < 1) requestAnimationFrame(step); else res();
        })(t0);
      });
    }
    function out(k) { return 1 - Math.pow(1 - k, 3); }
    function openMouth(from, to, ms) {
      mouth.style.display = '';
      return anim(mouth, [{ transform: 'scale(' + (0.6 + 0.4 * from) + ',' + from + ')' }, { transform: 'scale(' + (0.6 + 0.4 * to) + ',' + to + ')' }],
        { duration: ms, fill: 'forwards', easing: 'cubic-bezier(.34,1.56,.64,1)' });
    }
    function word(x, y, text, color) {
      var fx = $('.s1-fx');
      fx.innerHTML = '<g style="transform-origin:' + x + 'px ' + y + 'px"><text x="' + x + '" y="' + y + '" font-size="26" font-weight="700" text-anchor="middle" fill="' + color + '" stroke="#fff" stroke-width="5" paint-order="stroke">' + text + '</text></g>';
      anim(fx.firstChild, [{ transform: 'scale(0) rotate(-20deg)' }, { transform: 'scale(1.3) rotate(4deg)', offset: .5 }, { transform: 'scale(1) rotate(0)' }], { duration: 450, fill: 'forwards' });
      setTimeout(function () { if (alive()) fx.innerHTML = ''; }, 1400);
    }
    function sparkles(x, y) {
      var fx = $('.s1-fx');
      ['#FFC928', '#F5998C', '#6DC3E3', '#C9A6E8', '#9CCB5B', '#FFC928', '#F5998C'].forEach(function (c, i) {
        var s = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        s.setAttribute('d', 'M0 -7L2 -2L7 0L2 2L0 7L-2 2L-7 0L-2 -2Z'); s.setAttribute('fill', c);
        fx.appendChild(s);
        var ang = i / 7 * Math.PI * 2;
        anim(s, [{ transform: 'translate(' + x + 'px,' + y + 'px) scale(.3)', opacity: 1 },
          { transform: 'translate(' + (x + Math.cos(ang) * 46) + 'px,' + (y + Math.sin(ang) * 38) + 'px) scale(1.2) rotate(90deg)', opacity: 0 }], { duration: 750, easing: 'ease-out', fill: 'forwards' });
        setTimeout(function () { s.remove(); }, 800);
      });
    }

    return {
      box: box,
      door: $('.s1-door'),
      // knock, the door swings open and we go in through it
      openDoor: async function () {
        var door = $('.s1-door'), panel = $('.s1-panel');
        door.style.cursor = 'default';
        look(14, 0);
        for (var i = 0; i < 2; i++) {
          sfx.knock();
          anim(door, [{ transform: 'translateX(0px)' }, { transform: 'translateX(3px)' }, { transform: 'translateX(-2px)' }, { transform: 'translateX(0px)' }], { duration: 220 });
          await wait(330);
          if (!alive()) return;
        }
        await wait(300);
        sfx.door();
        anim($('.s1-balloon'), [{ transform: 'translate(0px,0px)', opacity: 1 }, { transform: 'translate(14px,-46px)', opacity: 0 }], { duration: 900, fill: 'forwards' });
        anim(panel, [{ transform: 'scaleX(1)' }, { transform: 'scaleX(.16)' }], { duration: 800, fill: 'forwards' });
        await wait(1000);
        if (!alive()) return;
        sfx.cheer();
        // the view moves into the doorway
        var from = [0, 0, 400, 260], to = [281, 100, 66, 43], t0 = null, ms = calm ? 1 : 1100;
        await new Promise(function (done) {
          requestAnimationFrame(function step(now) {
            if (!alive()) return done();
            if (t0 === null) t0 = now;
            var k = Math.max(0, Math.min(1, (now - t0) / ms)); k = k * k * (3 - 2 * k);
            svg.setAttribute('viewBox', from.map(function (v, i) { return (v + (to[i] - v) * k).toFixed(1); }).join(' '));
            if (k < 1) requestAnimationFrame(step); else done();
          });
        });
      },
      // Chamy hops in from the left
      enter: function () {
        sfx.door();
        anim(move, [{ transform: 'translate(-200px,0)' }, { transform: 'translate(-135px,-28px)', offset: .2 }, { transform: 'translate(-90px,0)', offset: .38 },
          { transform: 'translate(-45px,-22px)', offset: .58 }, { transform: 'translate(-10px,0)', offset: .76 }, { transform: 'translate(0,-8px)', offset: .88 }, { transform: 'translate(0,0)' }], { duration: 1300, easing: 'linear' });
        anim(react, [{ transform: 'scale(1,1)' }, { transform: 'scale(.94,1.07)', offset: .2 }, { transform: 'scale(1.1,.9)', offset: .38 }, { transform: 'scale(.95,1.05)', offset: .58 },
          { transform: 'scale(1.08,.92)', offset: .76 }, { transform: 'scale(.98,1.02)', offset: .88 }, { transform: 'scale(1,1)' }], { duration: 1300, easing: 'linear' });
        return wait(1300).then(function () { if (alive()) { blink(); hop(); look(7, 6); } });
      },
      // the tongue: take a breath, flick, stick, wobble
      stick: async function () {
        idle = false; box.style.cursor = 'default';
        look(7, 6);
        var back = anim(react, [{ transform: 'rotate(0) scale(1,1)' }, { transform: 'rotate(-7deg) scale(.96,1.05)' }], { duration: 420, fill: 'forwards' });
        openMouth(.1, 1, 420);
        await wait(460);
        if (!alive()) return;
        back.cancel();
        anim(react, [{ transform: 'rotate(-7deg) scale(.96,1.05)' }, { transform: 'rotate(5deg) scale(1.05,.95)', offset: .35 }, { transform: 'rotate(-2deg)', offset: .7 }, { transform: 'rotate(0)' }], { duration: 520 });
        bend = -46; // flicks out in a high arc
        // one laugh, at the same moment the tongue stretches out: Chamy giggles and shakes all over
        sfx.giggle();
        react.animate([{ transform: 'translateY(0) rotate(0) scale(1,1)' }, { transform: 'translateY(0) rotate(-4deg) scale(1.06,.93)' },
          { transform: 'translateY(-13px) rotate(3deg) scale(.96,1.06)' }, { transform: 'translateY(0) rotate(0) scale(1,1)' }], { duration: 260, iterations: calm ? 0 : 6, composite: 'add' });
        await tween(190, function (k) { return k * k * (3 - 2 * k); }, function (v) { reach = v; });
        hitAt = performance.now();
        sfx.plop(); word(120, 52, 'PLOP!', '#c23a5b');
        anim(box, [{ transform: 'translateX(0) scale(1,1)' }, { transform: 'translateX(9px) scale(.8,1.15) rotate(7deg)' }, { transform: 'translateX(-4px) scale(1.12,.9) rotate(-4deg)' }, { transform: 'translateX(0) scale(1,1)' }], { duration: 520 });
        tween(260, out, function (v) { pad = Math.sin(v * Math.PI); bend = -46 + 68 * v; }); // then it sags
        await wait(500);
        look(14, 2, -14, 2); // cross-eyed
        await wait(900); // let the giggle finish before Chamy speaks
      },
      // the child pulls: everything stretches, then lets go
      // while the child drags: f goes from 0 (resting) to 1 (pulled tight)
      drag: function (f) {
        box.style.transition = react.style.transition = f ? 'none' : 'transform .25s';
        box.style.transform = f ? 'translateX(' + 58 * f + 'px) scale(' + (1 + .14 * f) + ',' + (1 - .1 * f) + ')' : '';
        react.style.transform = f ? 'rotate(' + -9 * f + 'deg) scale(' + (1 + .04 * f) + ',' + (1 - .04 * f) + ')' : '';
        bend = 22 - 20 * f;
      },
      pull: async function (dragged) {
        if (dragged) { // the child has already stretched it
          box.style.transform = react.style.transform = '';
          hitAt = 0;
        } else {
          var stretch = { duration: 900, fill: 'forwards', easing: 'cubic-bezier(.3,0,.3,1)' };
          lid(1, 900); lid(2, 900);
          var a = anim(box, [{ transform: 'translateX(0) scale(1,1)' }, { transform: 'translateX(58px) scale(1.14,.9)' }], stretch);
          var b = anim(react, [{ transform: 'rotate(0)' }, { transform: 'rotate(-9deg) scale(1.04,.96)' }], stretch);
          sfx.stretch();
          hitAt = 0;
          tween(900, out, function (v) { bend = 22 - 20 * v; }); // pulled tight
          await wait(960);
          if (!alive()) return;
          a.cancel(); b.cancel();
        }
        sfx.unstick();
        tween(280, function (k) { return k * k; }, function (v) { reach = 1 - v; bend = 2 - 40 * Math.sin(v * Math.PI); }).then(function () {
          openMouth(1, .1, 160); setTimeout(function () { mouth.style.display = 'none'; }, calm ? 1 : 170);
        });
        sparkles(206, 178);
        anim(box, [{ transform: 'translateX(58px)' }, { transform: 'translateX(-14px) rotate(-12deg)' }, { transform: 'translateX(8px) rotate(8deg)' }, { transform: 'translateX(0) rotate(0)' }], { duration: 650 });
        anim(react, [{ transform: 'rotate(-9deg)' }, { transform: 'rotate(8deg) scale(1.08,.92)' }, { transform: 'rotate(-5deg)' }, { transform: 'rotate(2deg)' }, { transform: 'rotate(0)' }], { duration: 900 });
        look(0, 0);
        await wait(500);
        if (alive()) blink();
      },
      // a wink for the secret
      wink: function () {
        sfx.sparkle();
        look(0, 0); lid(2, 800);
        anim(react, [{ transform: 'rotate(0)' }, { transform: 'rotate(6deg)' }, { transform: 'rotate(0)' }], { duration: 800 });
        idle = true;
        setTimeout(function () { if (alive()) hop(); }, 250); // the secret present jumps again
      }
    };
  };
})();
