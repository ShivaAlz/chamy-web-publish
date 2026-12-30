// Interactive story "Mila's Birthday" (prototype, story v9). English and German.
// Starts only on click. Stores and sends nothing about the child.
(function () {
  'use strict';
  var DE = document.documentElement.lang === 'de';
  var BASE = document.documentElement.getAttribute('data-base') || '';
  var grid = document.querySelector('#stories .story-grid');
  if (!grid) return;

  // the Persian page (fa/) looks its words up by the English ones: see story-fa.js
  var FA = document.documentElement.lang === 'fa' && window.CHAMY_FA;
  function L(en, de) { return FA ? FA[en] || en : DE ? de : en; }

  /* ---------- card in the Stories section ---------- */
  var card = document.createElement('article');
  card.className = 'clay story';
  card.style.setProperty('--c', '#C9A6E8');
  card.innerHTML =
    '<div class="cover cover-img" aria-hidden="true" style="background-image:url(' + BASE + 'assets/story/cover-birthday.webp?v=3);background-position:center"></div><div class="body">' +
    '<h3>' + L('Mila’s birthday', 'Milas Geburtstag') + '</h3>' +
    '<p>' + L('Someone else’s big moment: waiting, asking and taking turns.', 'Der große Moment von jemand anderem: warten, fragen, sich abwechseln.') + '</p>' +
    '<button type="button" class="clay-btn primary st-open">▶ ' + L('Play', 'Spielen') + '</button></div>';
  grid.insertBefore(card, grid.firstChild);

  /* ---------- player ---------- */
  var player = document.createElement('div');
  player.className = 'st-overlay';
  player.hidden = true;
  player.setAttribute('role', 'dialog');
  player.setAttribute('aria-modal', 'true');
  player.setAttribute('aria-label', L('Story: Mila’s birthday', 'Geschichte: Milas Geburtstag'));
  player.innerHTML =
    '<div class="st-box"><div class="st-bar"><span class="st-note"></span>' +
    '<button type="button" class="st-skip">' + L('Next scene', 'Nächste Szene') + ' ⏭</button>' +
    '<button type="button" class="st-mute" aria-pressed="false">🔊</button><button type="button" class="st-close" aria-label="' + L('Close', 'Schließen') + '">✕</button></div>' +
    '<svg class="st-stage" viewBox="0 0 400 260" aria-hidden="true"></svg>' +
    '<p class="st-caption" aria-live="polite"></p><div class="st-actions"></div><div class="st-turn" aria-hidden="true"><span>📱</span></div></div>';
  document.body.appendChild(player);
  var svg = player.querySelector('.st-stage');
  var caption = player.querySelector('.st-caption');
  var actions = player.querySelector('.st-actions');
  var muteBtn = player.querySelector('.st-mute');
  var skipBtn = player.querySelector('.st-skip');
  var muted = false, run = 0, opener = null, ac = null;

  /* ---------- sound and voice ---------- */
  function tone(freqs, step, type) {
    if (muted || !ac) return;
    freqs.forEach(function (f, i) {
      var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * (step || 0.12);
      o.type = type || 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + 0.25);
    });
  }
  var SFX = {
    boing: function () { tone([180, 320, 240], 0.08, 'triangle'); },
    plop: function () { tone([420, 160], 0.07); },
    pop: function () { tone([660, 740, 880], 0.14, 'square'); },
    knock: function () { tone([120], 0.1, 'square'); },
    giggle: function () {},
    laugh: function () {},
    cheer: function () { tone([523, 659, 784], 0.12); },
    light: function () { tone([660], 0.1); },
    sparkle: function () { tone([880, 1175], 0.08); },
    door: function () { tone([660, 523], 0.3); },
    wind: function () { tone([120, 120, 120], 0.3, 'square'); },
    haa: function () {}, // Chamy's warm breath on the window
    ribbit: function () { tone([150, 130, 170], 0.09, 'sawtooth'); },
    whoosh: function () { tone([500, 380, 260, 180], 0.05, 'triangle'); },
    hop: function () { tone([300, 600], 0.09); },
    jump: function () { tone([300, 500, 800], 0.09); },
    windup: function () { tone([200, 230, 260, 290, 320, 350], 0.09, 'square'); },
    unstick: function () { tone([180, 420, 700], 0.07); },
    stretch: function () { tone([200, 240, 290, 350, 420, 500], 0.14, 'triangle'); },
    calm: function () { tone([392, 330], 0.18); },
    happy: function () { tone([523, 659, 784], 0.12); },
    shy: function () { tone([440, 370, 311], 0.2); },
    snore: function () { tone([90, 80], 0.35, 'sawtooth'); },
    squeak: function () { tone([900, 1300], 0.06, 'triangle'); },
    // the playground: silent if the recording is missing
    birds: function () {},
    jingle: function () {},
    bell: function () { SFX.bim(); }, // the tram's bell
    creak: function () {},
    pebbles: function () {},
    sniff: function () {},
    // the funny ones: two laughs, a call from the swing, a slide whistle and a springy snap
    emilLaugh: function () {},
    chamyLaugh: function () {},
    wheee: function () {},
    whistle: function () {},
    sproing: function () {},
    intro: function () {} // Chamy's own little tune at the start of every story
  };
  var SOFT = { birds: 0.45, creak: 0.25, pebbles: 0.5, jingle: 0.6 };

  // Recorded effects (assets/story/sfx); the beeps above are only the fallback if a file is missing
  var clips = {};
  Object.keys(SFX).forEach(function (name) {
    var beep = SFX[name];
    SFX[name] = function () {
      if (muted || (name === 'creak' && speaking)) return; // no creaking over a voice
      var sound = clips[name] || (clips[name] = new Audio(BASE + 'assets/story/sfx/' + name + '.mp3'));
      sound.volume = SOFT[name] || 0.85; // clearly heard, the music makes room for voices and effects
      sound.currentTime = 0;
      var playing = sound.play();
      if (playing) playing.catch(function (e) { if (e.name === 'NotSupportedError') beep(); });
    };
  });

  // one push of the swing: each one higher than the one before
  SFX.push = function (n) {
    if (muted) return;
    var sound = new Audio(BASE + 'assets/story/sfx/whoosh.mp3');
    sound.preservesPitch = false;
    sound.playbackRate = 0.85 + n * 0.18;
    var playing = sound.play(); if (playing) playing.catch(function () {});
  };

  SFX.beep = function () { [0, 260, 520].forEach(function (ms) { setTimeout(function () { tone([1400], 0.12); }, ms); }); };
  SFX.bim = function () { tone([988, 784], 0.16); setTimeout(function () { tone([988, 784], 0.16); }, 420); };

  // Background music: very quiet, quieter still while someone speaks, and silent
  // during decisions, explanations and feelings (no music() = silence)
  var LEVEL = { calm: 0.2, party: 0.11 };
  var SCENE_MUSIC = { door: 'calm', party: 'party', candles: 'party', guess: 'party', knock: 'party', turn: 'calm', bim1: 'calm', bim2: 'calm', bim3: 'calm', bim4: 'calm', swing1: 'calm', swing2: 'calm', swing4: 'calm', swing5: 'calm' };
  var tracks = {}, playing = null, speaking = false, line = 0, fader = null;
  function music(name) {
    playing = name || null;
    if (playing && !muted) {
      var t = tracks[playing];
      if (!t) {
        t = tracks[playing] = new Audio(BASE + 'assets/story/music/' + playing + '.mp3');
        t.loop = true;
        route(t);
      }
      if (ac && ac.state === 'suspended') ac.resume();
      var p = t.play(); if (p) p.catch(function () {});
    }
    if (!fader) fader = setInterval(fade, 60);
  }
  // iPhone and iPad ignore an audio element's volume, so the music goes through a
  // Web Audio gain control, which works everywhere
  function route(t) {
    var Ctx = window.AudioContext || window.webkitAudioContext;
    try {
      if (!ac && Ctx) ac = new Ctx();
      if (ac) {
        var gain = ac.createGain();
        gain.gain.value = 0;
        ac.createMediaElementSource(t).connect(gain);
        gain.connect(ac.destination);
        t.gain = gain.gain;
        return;
      }
    } catch (e) { /* fall back to the element's own volume */ }
    t.volume = 0;
  }
  function volumeOf(t) { return t.gain ? t.gain.value : t.volume; }
  function setVolume(t, v) { v = Math.max(0, Math.min(1, v)); if (t.gain) t.gain.value = v; else t.volume = v; }
  // moves every track one small step towards the volume it should have now
  function fade() {
    var busy = false;
    Object.keys(tracks).forEach(function (name) {
      var t = tracks[name];
      var goal = name === playing && !muted ? LEVEL[name] * (speaking ? 0.08 : 1) : 0;
      var v = volumeOf(t), next = v + Math.max(-0.015, Math.min(0.008, goal - v));
      setVolume(t, next);
      if (goal === 0 && next < 0.005) t.pause(); else busy = true;
    });
    if (!busy) { clearInterval(fader); fader = null; }
  }
  function quietNow() { playing = null; Object.keys(tracks).forEach(function (n) { tracks[n].pause(); setVolume(tracks[n], 0); }); }

  var STOP = {};
  function alive(id) { if (id !== run) throw STOP; }
  function sleep(ms, id) { return new Promise(function (r) { setTimeout(r, ms); }).then(function () { alive(id); }); }
  function voice() {
    var list = window.speechSynthesis ? speechSynthesis.getVoices() : [];
    var p = FA ? 'fa' : DE ? 'de' : 'en';
    // the browser's first voice is often the most robotic one: prefer natural voices
    function score(v) {
      return (/natural/i.test(v.name) ? 8 : 0) + (/google/i.test(v.name) ? 4 : 0) +
        (/aria|jenny|ana|sonia|libby|female|zira|hazel|susan|hedda|katja|amala/i.test(v.name) ? 2 : 0) + (v.lang === 'en-US' || v.lang === 'de-DE' ? 1 : 0);
    }
    return list.filter(function (v) { return v.lang.indexOf(p) === 0; }).sort(function (x, y) { return score(y) - score(x); })[0];
  }
  // Recorded lines (assets/story/audio) are used when they exist; otherwise the browser voice
  var recorded = [], clip = null, VOICES = BASE + 'assets/story/audio/' + (FA ? 'fa/' : DE ? 'de/' : '');
  fetch(VOICES + 'index.json', { cache: 'no-cache' }).then( // or new lines stay silent until the cached list expires
    function (r) { return r.ok ? r.json() : []; }).then(function (l) { recorded = l; }).catch(function () {});
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60); }
  // loudness of a clip in 40 ms steps (0..1), so the mouth follows the voice
  function envelope(url) {
    if (!ac) return Promise.resolve(null);
    return fetch(url).then(function (r) { return r.arrayBuffer(); }).then(function (b) { return ac.decodeAudioData(b); }).then(function (buf) {
      var d = buf.getChannelData(0), n = Math.floor(buf.sampleRate * 0.04), out = [], max = 0.001;
      for (var i = 0; i < d.length; i += n) {
        var sum = 0; for (var j = i; j < i + n && j < d.length; j++) sum += d[j] * d[j];
        var v = Math.sqrt(sum / n); out.push(v); if (v > max) max = v;
      }
      return out.map(function (v) { return Math.min(1, v / max * 1.6); });
    }).catch(function () { return null; });
  }
  function shape(who, k) {
    if (who === 'Emil') {
      var face = svg.querySelector('.sw-rider:not([style*=none]) .sw-emil') || svg.querySelector('.sw-step .sw-emil');
      if (!face) return;
      var feeling = face.getAttribute('data-face');
      if (feeling === 'sad' || feeling === 'joy') {
        var moving = face.querySelector(feeling === 'sad' ? '.k-frown' : '.k-big');
        moving.style.transform = k > 0.08 ? 'scaleY(' + (1 + k * 0.5).toFixed(2) + ')' : '';
        return;
      }
      var rest = feeling === 'hope' ? '.m-hope' : '.m-smile';
      face.querySelector('.k-o').style.display = 'none';
      face.querySelector('.m-smile').style.display = 'none';
      face.querySelector('.m-hope').style.display = 'none';
      face.querySelector('.m-grin').style.display = k > 0.08 ? '' : 'none';
      if (k <= 0.08) face.querySelector(rest).style.display = '';
    } else if (who === 'Leo' && svg.querySelector('.b1-leo')) {
      // his mouth opens with the voice and is a closed smile the rest of the time
      var boy = svg.querySelector('.b1-leo'), open = k > 0.08, grin = boy.querySelector('.m-grin');
      grin.style.display = open ? '' : 'none';
      boy.querySelector('.m-smile').style.display = open ? 'none' : '';
      grin.style.transformOrigin = '0px 18px';
      grin.style.transform = 'scaleY(' + (0.35 + Math.min(1, k) * 0.75).toFixed(2) + ')';
    } else if (who === 'Chamy') {
      // not while the tongue has the mouth wide open (scene 1)
      var wide = svg.querySelector('.s1-mouth'), busy = wide && wide.style.display !== 'none';
      svg.querySelectorAll('.lips').forEach(function (p) {
        p.style.display = k > 0.08 && !busy ? '' : 'none';
        var face = p.getAttribute('data-face'), low = 250 + k * 75; // how far the yellow mouth drops
        p.setAttribute('d', face === 'shy'
          ? 'M168 178Q188 197 208 178Q188 ' + (197 + k * 30).toFixed(1) + ' 168 178Z'
          : face === 'happy' ? 'M130 167Q171 186 212 167Q171 ' + low.toFixed(1) + ' 130 167Z'
          : face === 'happy-tongue' ? 'M150 ' + (167 + (low - 167) * .36).toFixed(1) + 'Q171 ' + (167 + (low - 167) * .22).toFixed(1) + ' 192 ' + (167 + (low - 167) * .36).toFixed(1) + 'Q171 ' + (167 + (low - 167) * .62).toFixed(1) + ' 150 ' + (167 + (low - 167) * .36).toFixed(1) + 'Z'
          : 'M123 175Q171 221 219 175Q171 ' + (221 + k * 52).toFixed(1) + ' 123 175Z');
      });
    } else {
      svg.querySelectorAll(who === 'Mrs Berger' || who === 'Frau Berger' ? '.b1-talk' : '.m-talk').forEach(function (m) { m.style.transform = k > 0.08 ? 'scaleY(' + (1 + k * 0.9).toFixed(2) + ')' : ''; });
    }
  }
  // moves the speaker's mouth until the returned function is called
  function lipSync(who, level) {
    // in the tram story Leo turns his eyes to whoever is talking with him
    if (window.ChamyLeoLook && (who === 'Chamy' || who === 'Leo' || who === BERGER)) window.ChamyLeoLook(svg, who === BERGER ? 1 : -1);
    if (who !== 'Chamy' && who !== 'Mila' && who !== 'Leo' && who !== 'Emil' && who !== BERGER && who !== ALL) return function () {};
    var on = true, k = 0, t0 = performance.now(), mine = run;
    (function step() {
      if (!on || mine !== run) return;
      var target = level((performance.now() - t0) / 1000);
      k += (target - k) * 0.55;
      shape(who, k);
      requestAnimationFrame(step);
    })();
    return function () { on = false; shape(who, 0); };
  }
  function chatter(t) { return Math.max(0, Math.sin(t * 17) * 0.45 + Math.sin(t * 6.3) * 0.25 + 0.3); }
  // iPhone only lets sound start from a touch. An element that was started by a touch once
  // may play again later, so every line goes through this one element.
  var mouthpiece = new Audio(), finishLine = null;
  function playClip(name, who, id) {
    var url = VOICES + name + '.mp3', asked = line;
    return envelope(url).then(function (env) {
      alive(id);
      if (asked !== line) return; // a newer line was asked for in the meantime
      return new Promise(function (res) {
        if (finishLine) finishLine();
        var a = clip = mouthpiece;
        a.src = url;
        var stop = lipSync(who, function (t) {
          if (a.paused) return 0;
          return env ? env[Math.floor(a.currentTime / 0.04)] || 0 : chatter(t);
        });
        function done() { finishLine = null; a.onended = a.onerror = null; stop(); res(); }
        finishLine = done;
        a.onended = a.onerror = done;
        var p = a.play();
        // a refused line still stays on screen long enough to be read
        if (p) p.catch(function (e) { if (e.name !== 'AbortError') setTimeout(done, 900 + name.length * 45); });
      });
    }).then(function () { return sleep(350, id); });
  }

  // Shows one line and reads it aloud; waits for the voice, or reading time if there is none
  var tuneEnds = 0; // the first line waits for the tune
  function say(who, en, de, id) {
    var mine = ++line;
    speaking = true;
    var wait = tuneEnds - Date.now();
    var told = wait > 0 && !muted ? sleep(wait, id).then(function () { return speak(who, en, de, id); }) : speak(who, en, de, id);
    return told.finally(function () { if (mine === line) speaking = false; });
  }
  function speak(who, en, de, id) {
    alive(id);
    var text = L(en, de);
    caption.innerHTML = '';
    if (who) { var b = document.createElement('b'); b.textContent = (FA && FA[who] || who) + ': '; caption.appendChild(b); }
    caption.appendChild(document.createTextNode(text));
    var min = 900 + text.length * 45;
    // the same words can have their own recording for one speaker, e.g. Chamy counting
    var words = FA ? en : text; // Persian recordings are filed under the English words
    var clip = who && recorded.indexOf(slug(who) + '--' + slug(words)) >= 0 ? slug(who) + '--' + slug(words) : slug(words);
    if (!muted && recorded.indexOf(clip) >= 0) return playClip(clip, who, id);
    if (muted || !window.speechSynthesis || !voice()) return sleep(min + 500, id);
    var spoken = new Promise(function (res) {
      var u = new SpeechSynthesisUtterance(text);
      u.voice = voice(); u.lang = u.voice.lang; u.rate = 0.92;
      u.pitch = who === 'Chamy' ? 1.25 : who === 'Mila' || who === 'Leo' || who === 'Emil' ? 1.15 : 1; // strong pitch changes sound robotic
      var stop = lipSync(who, chatter);
      function done() { stop(); res(); }
      u.onend = u.onerror = done;
      speechSynthesis.cancel(); speechSynthesis.speak(u);
      setTimeout(done, 3000 + text.length * 120);
    });
    return Promise.all([spoken, sleep(700, id)]).then(function () { return sleep(350, id); });
  }
  var N = null; // narrator has no label
  var DAD = L('Dad', 'Papa'), ALL = L('All', 'Alle');

  // Buttons under the picture; resolves with the chosen index
  // The child plays on the picture itself. A spot says where: { el } touches a thing in the
  // scene, { at: [x, y] } puts a label there, {} means the scene already handles the touch.
  // The buttons under the picture stay for keyboard and screen reader users.
  var waiting = false;
  function choose(labels, id, spots) {
    alive(id);
    waiting = true;
    svg.classList.add('st-still');
    if (spots) tone([784, 1175], 0.13); // "now it is your turn"
    return new Promise(function (res) {
      var gone = [];
      actions.innerHTML = '';
      labels.forEach(function (label, i) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'clay-btn st-choice' + (spots ? ' st-sr' : ''); b.textContent = label;
        b.onclick = function () { waiting = false; svg.classList.remove('st-still'); unveil(); gone.forEach(function (f) { f(); }); actions.innerHTML = ''; res(i); };
        actions.appendChild(b);
        if (spots && spots[i]) gone.push(place(spots[i], b, label));
      });
      if (!spots) actions.firstChild.focus({ preventScroll: true });
    }).then(function (i) { alive(id); return i; });
  }
  // while picture cards are up, the scene behind them pales, so the cards stand out
  window.ChamyVeil = function (stage, before) {
    if (stage.querySelector('.st-veil')) return;
    var veil = make('rect', { class: 'st-veil', x: -800, y: -900, width: 2000, height: 2100, fill: '#fff', opacity: .45, 'pointer-events': 'none' }, stage);
    if (before) before.parentNode.insertBefore(veil, before);
    if (veil.animate) veil.animate([{ opacity: 0 }, { opacity: .45 }], { duration: 350 });
  };
  function unveil() { svg.querySelectorAll('.st-veil').forEach(function (v) { v.remove(); }); }
  function make(tag, attrs, parent) {
    var el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.keys(attrs).forEach(function (k) { el.setAttribute(k, attrs[k]); });
    parent.appendChild(el);
    return el;
  }
  // where something in the scene is, in the picture's own coordinates
  function areaOf(el) {
    var r = el.getBoundingClientRect(), m = svg.getScreenCTM().inverse(), a = svg.createSVGPoint(), b = svg.createSVGPoint();
    a.x = r.left; a.y = r.top; b.x = r.right; b.y = r.bottom;
    a = a.matrixTransform(m); b = b.matrixTransform(m);
    return { x: a.x, y: a.y, w: b.x - a.x, h: b.y - a.y };
  }
  function place(spot, button, label) {
    var press = function () { button.click(); };
    if (spot.el) {
      var r = areaOf(spot.el), w = Math.max(50, r.w + 12), h = Math.max(50, r.h + 12), cx = r.x + r.w / 2, cy = r.y + r.h / 2;
      var hit = make('rect', { x: cx - w / 2, y: cy - h / 2, width: w, height: h, fill: 'transparent', style: 'cursor:pointer' }, svg);
      hit.onclick = press;
      var away = null, timer = setTimeout(function () { if (hit.isConnected) away = hint(cx - 14, cy + 30, 0, -12); }, spot.wait || 0);
      return function () { clearTimeout(timer); hit.remove(); if (away) away(); };
    }
    if (!spot.at) return function () {};
    var g = badge(spot, label);
    g.style.cursor = 'pointer';
    g.onclick = press;
    // a single button gets the little hand; with two, no hand, so none is suggested
    var away = spot.hand ? hint(spot.at[0] + 4, spot.at[1] + 30, 0, -10) : null;
    return function () { g.remove(); if (away) away(); };
  }
  // the picture of one choice; it pops up once, then bobs
  // "go on" as a card of the same size as the picture beside it: one big green arrow
  function nextCard(x, y, pop) {
    window.ChamyVeil(svg);
    var g = make('g', { transform: 'translate(' + x + ' ' + y + ')' }, svg), inner = make('g', { class: 'st-guide' }, g);
    make('rect', { x: -64, y: -46, width: 128, height: 92, rx: 22, fill: '#fff', stroke: '#1f2a44', 'stroke-width': 3 }, inner);
    make('circle', { r: 30, fill: '#9CCB5B', stroke: '#1f2a44', 'stroke-width': 3 }, inner);
    make('path', { d: 'M-10 -16L18 0L-10 16Z', fill: '#fff', stroke: '#1f2a44', 'stroke-width': 3, 'stroke-linejoin': 'round' }, inner);
    if (pop && inner.animate) inner.animate([{ transform: 'scale(.3)' }, { transform: 'scale(1.12)', offset: .7 }, { transform: 'scale(1)' }], { duration: 420 });
    return g;
  }
  function badge(spot, label) {
    if (spot.next || spot.blow) {
      var card = spot.next ? nextCard(spot.at[0], spot.at[1], true) : window.ChamyCandleCard(svg, 0, spot.at[0]);
      make('title', {}, card).textContent = label;
      return card;
    }
    if (spot.card) { // a drawn card instead of emoji (the tram's two ways)
      var drawn = window.ChamyTramCard(svg, spot.card - 1, spot.at[0], spot.at[1], !spot.seen);
      make('title', {}, drawn).textContent = label;
      return drawn;
    }
    var g = make('g', { transform: 'translate(' + spot.at[0] + ' ' + spot.at[1] + ')' }, svg);
    var inner = make('g', { class: 'st-guide' }, g);
    // pictures only: children this age cannot read. The voice says what each one means.
    var width = Array.from(spot.icon.replace(/\uFE0F/g, '')).length > 1 ? 100 : 58; // count pictures, not code units
    make('rect', { x: -width / 2, y: -27, width: width, height: 54, rx: 27, fill: '#fff', stroke: '#1f2a44', 'stroke-width': 3 }, inner);
    var icon = make('text', { 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': 29, y: 2 }, inner);
    icon.textContent = spot.icon;
    make('title', {}, inner).textContent = label;
    if (inner.animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (!spot.seen) inner.animate([{ transform: 'scale(.4)' }, { transform: 'scale(1.1)', offset: .7 }, { transform: 'scale(1)' }], { duration: 420 });
      inner.animate([{ transform: 'translateY(0px)' }, { transform: 'translateY(-4px)' }], { duration: 900, delay: spot.seen ? 0 : 420, iterations: Infinity, direction: 'alternate' });
    }
    return g;
  }
  // While the narrator names the choices, each picture appears at the second its words are
  // heard. It cannot be touched yet; choose() then puts the real one in the same place.
  // Returns a function that takes the pictures away again.
  function preview(spots, seconds, id) {
    var shown = [], on = true, playing = false;
    function begin() { playing = true; }
    mouthpiece.addEventListener('playing', begin);
    (function watch() {
      if (!on || id !== run) return;
      spots.forEach(function (spot, i) {
        if (!playing || shown[i] || mouthpiece.currentTime < seconds[i]) return;
        shown[i] = badge(spot, '');
        shown[i].style.pointerEvents = 'none';
        spot.seen = true;
        tone([i ? 988 : 784], 0.1);
      });
      requestAnimationFrame(watch);
    })();
    return function () {
      on = false;
      mouthpiece.removeEventListener('playing', begin);
      shown.forEach(function (g) { g.remove(); });
    };
  }
  function tap(label, id, spot) { return choose([label], id, spot ? [spot] : null); }

  // a little hand that shows the child where to touch the picture, and which way to move
  // a drawn hand with one finger out: it taps (ripples at the fingertip), or slides for pulling.
  // The emoji hand looked like grabbing on some devices.
  function hint(x, y, dx, dy) {
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches, slide = dx !== 0;
    var h = shapeIn(svg, 'g', { transform: 'translate(' + (x + 16) + ' ' + (y - 28) + ')', 'pointer-events': 'none', opacity: 0.8 }); // see-through, so the thing under it stays visible
    var ring = shapeIn(h, 'circle', { r: 9, fill: 'none', stroke: '#1f2a44', 'stroke-width': 2.5, opacity: 0 });
    var hand = shapeIn(h, 'g', { class: 'st-guide' });
    shapeIn(hand, 'path', { d: 'M-4.5 4.5a4.5 4.5 0 0 1 9 0V18q3-4 6.5 0q3-4 6.5 0q4-2 5 2.5V29q-1 11-12 12H3q-6-1-10-8L-13 24q-2-5 3-5q3 0 5.5 4Z', fill: '#fff', stroke: '#1f2a44', 'stroke-width': 2.4, 'stroke-linejoin': 'round' });
    if (!still) {
      if (slide) {
        hand.animate([{ transform: 'translate(0px,0px)', opacity: 1 }, { transform: 'translate(' + dx + 'px,' + dy + 'px)', opacity: 1, offset: .75 }, { transform: 'translate(' + dx + 'px,' + dy + 'px)', opacity: 0 }],
          { duration: 1300, iterations: Infinity });
      } else {
        // down, touch, up again
        hand.animate([{ transform: 'translate(4px,13px)' }, { transform: 'translate(0px,0px) scale(.93)', offset: .35 }, { transform: 'translate(0px,0px) scale(.93)', offset: .5 }, { transform: 'translate(4px,13px)' }],
          { duration: 1200, iterations: Infinity, easing: 'ease-in-out' });
        ring.animate([{ transform: 'scale(.3)', opacity: 0 }, { transform: 'scale(.3)', opacity: 0, offset: .34 }, { transform: 'scale(.7)', opacity: 1, offset: .4 }, { transform: 'scale(1.9)', opacity: 0, offset: .8 }, { transform: 'scale(1.9)', opacity: 0 }],
          { duration: 1200, iterations: Infinity });
      }
    }
    return function () { h.remove(); };
  }
  function pressButton() { var b = actions.querySelector('button'); if (b) b.click(); }

  // knocking: the child taps the present itself (the button still works too)
  // a falling leaf is caught by touching it, on its way down or after it has arrived
  function catchLeaf(w, id, tell) {
    var fell = w.fall(), leaf = w.leaf, away = null, caught = false;
    if (tell) tell().catch(function () {});
    var done = tap('🍃 ' + L('Tap the leaf', 'Blatt antippen'), id, {});
    var touch = make('circle', { r: 30, fill: 'transparent' }, leaf); // easier to hit than the leaf alone
    leaf.style.cursor = 'pointer';
    leaf.onclick = pressButton;
    fell.then(function () {
      if (caught || id !== run) return;
      var r = areaOf(touch);
      away = hint(r.x + r.w / 2 - 14, r.y + r.h / 2 + 30, 0, -12);
    });
    return done.then(function () {
      caught = true; leaf.onclick = null; leaf.style.cursor = 'default'; touch.remove();
      if (away) away();
    });
  }

  // the narrator says what to touch; the child need not wait for the end of the sentence
  function tell(en, de, id) { say(N, en, de, id).catch(function () {}); }

  function knockOn(box, label, id) {
    var done = tap(label, id, {}), away = hint(196, 196, 0, -12);
    box.style.cursor = 'pointer';
    box.onclick = pressButton;
    return done.then(function () { box.onclick = null; box.style.cursor = 'default'; away(); });
  }

  // pulling: the child drags the present away from Chamy; answers true if they dragged it
  function pullOn(scene, x, label, id) {
    var box = scene.box, done = tap(label, id, {}), taps = 0, away = hint(x, 205, 45, 0), from = null, dragged = false;
    // the tongue lies over the present: let the touch go through it
    Array.prototype.forEach.call(svg.querySelectorAll('[class$="-tongue"]'), function (t) { t.style.pointerEvents = 'none'; });
    box.style.cursor = 'grab';
    box.style.touchAction = svg.style.touchAction = 'none';
    function amount(e) { return Math.max(0, Math.min(1, (e.clientX - from) / svg.getScreenCTM().a / 55)); }
    box.onpointerdown = function (e) {
      e.preventDefault();
      from = e.clientX;
      if (box.setPointerCapture) box.setPointerCapture(e.pointerId);
      box.style.cursor = 'grabbing';
      SFX.stretch(); away();
    };
    box.onpointermove = function (e) {
      if (from === null || dragged) return;
      var f = amount(e);
      scene.drag(f);
      if (f >= 1) { dragged = true; pressButton(); }
    };
    box.onpointerup = box.onpointercancel = function () {
      if (from === null || dragged) return;
      from = null; box.style.cursor = 'grab';
      scene.drag(0); // let go too early: it springs back
      if (++taps >= 2) pressButton(); // too hard to drag: tapping twice pulls too
    };
    return done.then(function () {
      box.onpointerdown = box.onpointermove = box.onpointerup = box.onpointercancel = null;
      box.style.cursor = 'default'; svg.style.touchAction = ''; away();
      return dragged;
    });
  }

  /* ---------- the story ---------- */
  // The story is a chain of scenes. Each one returns the name of the next,
  // and NEXT says where the "next scene" button jumps to.
  var count = L(['One', 'Two', 'Three', 'Four', 'Five'], ['Eins', 'Zwei', 'Drei', 'Vier', 'Fünf']);
  var NEXT = { door: 'party', party: 'candles', candles: 'choice', choice: 'blow', blow: 'wait', wait: 'guess', guess: 'knock', knock: 'turn', bim1: 'bim2', bim2: 'bim3', bim3: 'bim4', swing1: 'swing2', swing2: 'swing3', swing3: 'swing4', swing4: 'swing5' };
  var SCENES = {
    // "Chamy and the Swing" (third story, in progress: see story-swing.js)
    swing1: async function (id) {
      var w = window.ChamySwing1(svg, SFX);
      SFX.birds();
      await w.enter(); alive(id);
      await say(N, 'Chamy is going to the playground in the Prater in Vienna.', 'Chamy geht in Wien auf den Spielplatz im Prater.', id);
      w.secret();
      await say('Chamy', 'I have something secret in my bag. I will show you later!', 'Ich habe etwas Geheimes in meiner Tasche. Ich zeige es dir später!', id);
      // the narrator speaks while it falls, and it can be caught at once
      await catchLeaf(w, id, function () { return say(N, 'A leaf is falling. Tap it!', 'Da fällt ein Blatt. Tipp es an!', id); });
      await w.snatch(); alive(id);
      var spat = w.spit();
      await say('Chamy', 'Pfff! Leaf!', 'Pfff! Ein Blatt!', id);
      await spat; alive(id);
      SFX.chamyLaugh();
      w.laugh();
      await sleep(1300, id);
      await w.toGate(); alive(id);
      await sleep(500, id); caption.textContent = '';
      return 'swing2';
    },
    swing2: async function (id, st) {
      var w = window.ChamySwing2(svg, SFX);
      SFX.birds();
      await w.enter(); alive(id);
      await say(N, 'Samira is swinging. Emil is waiting.', 'Samira schaukelt. Emil wartet.', id);
      w.excited();
      await say('Emil', 'I counted so many leaves. Soon it’s my turn!', 'Ich habe schon so viele Blätter gezählt. Gleich bin ich dran!', id);
      w.love();
      await say('Chamy', 'The swing! I love the swing!', 'Die Schaukel! Ich liebe Schaukeln!', id);
      await catchLeaf(w, id);
      await w.snatch(); alive(id);
      var spat = w.spit();
      await say('Chamy', 'Pfff! Again!', 'Pfff! Schon wieder!', id);
      await spat; alive(id);
      var stopped = w.stop();
      await say(N, 'The swing stops. Samira gets off.', 'Die Schaukel bleibt stehen. Samira steigt ab.', id);
      await stopped; alive(id);
      music(null); // a decision is coming
      w.reach();
      await sleep(1200, id);
      await say(N, 'Chamy wants to swing. Emil wants to swing too.', 'Chamy will schaukeln. Emil will auch schaukeln.', id);
      w.offer(0);
      await say(N, 'What should Chamy do? Hop on now,', 'Was soll Chamy tun? Gleich draufhüpfen', id);
      w.offer(1);
      await say(N, 'or go behind Emil?', 'oder sich hinter Emil stellen?', id);
      var picked = choose([L('Hop on now', 'Gleich draufhüpfen'), L('Go behind Emil', 'Hinter Emil stellen')], id, [{}, {}]);
      w.cards.forEach(function (c, i) { c.onclick = function () { var b = actions.querySelectorAll('button')[i]; if (b) b.click(); }; });
      var way = await picked;
      w.cards.forEach(function (c) { c.onclick = null; });
      await w.picked(way); alive(id);
      caption.textContent = '';
      st.w = w; st.way = way; st.shown = 'swing2';
      return 'swing3';
    },
    // the two ways, on the same picture as the question
    swing3: async function (id, st) {
      var w = st.shown === 'swing2' && st.w, way = st.way;
      if (!w) { // after a skip the question is set up and asked again, without the words
        w = window.ChamySwing2(svg, SFX);
        w.ready(); w.offer(0); w.offer(1);
        var asked = choose([L('Hop on now', 'Gleich draufhüpfen'), L('Go behind Emil', 'Hinter Emil stellen')], id, [{}, {}]);
        w.cards.forEach(function (c, i) { c.onclick = function () { var b = actions.querySelectorAll('button')[i]; if (b) b.click(); }; });
        way = await asked;
        await w.picked(way); alive(id);
      }
      w.hideCards();
      st.shown = null;
      // what the next scene needs: Chamy's colour, and whether yellow was seen
      st.colour = way === 0 ? 'green' : 'happy';
      st.yellow = way !== 0;
      if (way === 0) {
        await swingJump(w, id);
      } else {
        await swingBehind(w, id);
        await say(N, 'Would you like to see the other way?', 'Magst du auch den anderen Weg sehen?', id);
        w.offer(0); w.offer(2);
        var asking = choose(['🤸 ' + L('Show me', 'Zeig es mir'), '▶️ ' + L('Go on', 'Weiter')], id, [{}, {}]);
        var two = [w.cards[0], w.cards[2]];
        two.forEach(function (c, i) { c.onclick = function () { var b = actions.querySelectorAll('button')[i]; if (b) b.click(); }; });
        var other = await asking;
        two.forEach(function (c) { c.onclick = null; });
        w.hideCards();
        if (other === 0) {
          caption.textContent = '';
          w = window.ChamySwing2(svg, SFX); w.ready();
          svg.setAttribute('viewBox', '0 0 400 260');
          svg.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450 });
          // a spoken bridge: the story goes back to the other way
          await say(N, 'Let’s see: Chamy hops on right away.', 'Schauen wir: Chamy hüpft gleich drauf.', id);
          st.colour = 'green';
          await swingJump(w, id);
        }
      }
      await sleep(900, id); caption.textContent = '';
      st.w = w; st.shown = 'swing3';
      return 'swing4';
    },
    // everyone gets a turn: Emil swings, the child pushes and counts
    swing4: async function (id, st) {
      var w = st.shown === 'swing3' && st.w, colour = st.colour, seen = st.yellow;
      st.shown = null;
      if (!w) { w = window.ChamySwing2(svg, SFX); w.ready(); colour = 'green'; seen = false; }
      await w.takeSeats(); alive(id);
      tell('Let’s push Emil. Tap the swing three times.', 'Schubsen wir Emil an. Tipp dreimal auf die Schaukel.', id);
      var counts = [['One!', 'Eins!'], ['Two!', 'Zwei!'], ['Three!', 'Drei!']];
      for (var n = 0; n < 3; n++) {
        await tap('👐 ' + L('Push', 'Anschubsen'), id, { el: w.target, wait: n ? 3000 : 0 });
        w.push(n + 1);
        var told = say(ALL, counts[n][0], counts[n][1], id);
        told.catch(function () {});
      }
      await told;
      SFX.emilLaugh();
      w.laugh('emil');
      await sleep(2000, id);
      await say('Emil', 'Now it’s your turn, Chamy!', 'Jetzt bist du dran, Chamy!', id);
      await say(N, 'Everyone gets a turn, one after the other.', 'Alle kommen dran, einer nach dem anderen.', id);
      await w.camera('beside'); alive(id);
      if (colour !== 'happy') { // after the other way Chamy is still yellow: nothing to say
        w.colour('happy');
        await sleep(1400, id);
        // the feeling and its colour in one breath
        if (seen) await say(N, 'Chamy is happy and turns yellow again.', 'Chamy ist fröhlich und wird wieder gelb.', id);
        else await say(N, 'Chamy is happy and turns yellow.', 'Chamy ist fröhlich und wird gelb.', id);
      }
      await sleep(1400, id);
      await w.camera('wide'); alive(id);
      await sleep(600, id); caption.textContent = '';
      st.w = w; st.shown = 'swing4';
      return 'swing5';
    },
    // the secret: Chamy swings, Emil pushes, the pinwheel
    swing5: async function (id, st) {
      var w = st.shown === 'swing4' && st.w;
      st.shown = null;
      if (!w) { w = window.ChamySwing2(svg, SFX); w.ready(); }
      await w.chamyOn('happy'); alive(id);
      // the waiting has paid off
      await say('Chamy', 'Yay, it’s finally my turn!', 'Juhu, endlich bin ich dran!', id);
      w.reveal();
      await w.camera('seat'); alive(id);
      await say('Chamy', 'My secret!', 'Mein Geheimnis!', id);
      await w.camera('wide'); alive(id);
      await say('Emil', 'Now I push you!', 'Jetzt schubse ich dich an!', id);
      tell('Help Emil push Chamy, and watch.', 'Hilf Emil, Chamy anzuschubsen, und schau.', id);
      for (var n = 1; n <= 2; n++) {
        await tap('👐 ' + L('Push', 'Anschubsen'), id, { el: w.target, wait: n > 1 ? 3000 : 0 });
        w.pushChamy(n);
        await sleep(1700, id);
      }
      await w.ooh(); alive(id);
      await say(ALL, 'Oooh!', 'Oooh!', id);
      await sleep(900, id);
      await w.settle(); alive(id);
      await w.fall(); alive(id);
      var out = w.reachOut();
      await say(N, 'Oh no, the tongue! Call out: Stop, tongue!', 'Oh nein, die Zunge! Ruf: Stopp, Zunge!', id);
      await out; alive(id);
      // a call cannot be heard, so after a while the tongue stops anyway
      var heard = setTimeout(function () { if (waiting && run === id) pressButton(); }, 6000);
      await tap('✋ ' + L('Stop, tongue!', 'Stopp, Zunge!'), id, { el: w.tongue });
      clearTimeout(heard);
      await w.pullBack(); alive(id);
      SFX.chamyLaugh(); SFX.emilLaugh();
      w.laugh('chamy'); w.laugh('emil');
      await sleep(2000, id);
      await say('Emil', 'Can I blow it too?', 'Darf ich auch einmal pusten?', id);
      await say('Chamy', 'Yes, here! Now you!', 'Ja, hier! Jetzt du!', id);
      await w.give(); alive(id);
      await tap('💨 ' + L('Blow', 'Pusten'), id, { el: w.pinwheel() });
      await w.blow(); alive(id);
      SFX.emilLaugh();
      w.laugh('emil');
      await sleep(2000, id);
      await say(N, 'And you? How do you feel when you have to wait?', 'Und du? Wie fühlst du dich, wenn du warten musst?', id);
      await sleep(2500, id); caption.textContent = '';
      w.playOn();
      var end = await choose([L('Close', 'Schließen'), L('Play again', 'Noch einmal')], id);
      if (end === 0) close(); else start();
    },
    // "Chamy and the Tram" (second story, in progress: see story-bim1.js)
    bim1: async function (id, st) {
      var b1 = window.ChamyBim1(svg, SFX);
      await b1.enter(); alive(id);
      await say(N, 'Chamy and Leo are waiting for the tram.', 'Chamy und Leo warten auf die Straßenbahn.', id);
      await say('Chamy', 'I want to sit at the window. There is something I want to see!', 'Ich will beim Fenster sitzen. Ich möchte etwas sehen!', id);
      await say('Leo', 'What is it?', 'Was denn?', id);
      b1.secret();
      await say('Chamy', 'A surprise! You’ll see later!', 'Eine Überraschung! Das siehst du später!', id);
      await b1.arrive(); alive(id);
      tell('Here comes the tram. Can you ring the bell?', 'Da kommt die Straßenbahn. Kannst du klingeln?', id);
      await tap('🔔 ' + L('Ring the bell', 'Klingeln'), id, { el: b1.bell });
      await b1.ring(); alive(id);
      st.b1 = b1; st.shown = 'stop';
      await sleep(400, id);
      return 'bim2';
    },
    bim2: async function (id, st) {
      // the same picture goes on; after a skip it has to be set up first
      var b1 = st.shown === 'stop' && st.b1;
      if (!b1) { b1 = window.ChamyBim1(svg, SFX); b1.atStop(); }
      b1.pullUp();
      tell('Press the button to open the door.', 'Drück auf den Knopf, dann geht die Tür auf.', id);
      b1.glow();
      await tap('🔘 ' + L('Open the door', 'Tür öffnen'), id, { el: b1.button });
      await b1.openDoor(); alive(id);
      music(null); // a decision is coming
      b1.tempt();
      var ways = [{ at: [70, 44], card: 1 }, { at: [204, 44], card: 2 }];
      var named = preview(ways, L([6.36, 7.56], [6.0, 7.2]), id); // seconds in the recorded line
      try {
        await say(N, 'Someone wants to get off. Chamy wants the window seat. What should Chamy do? Jump in now, or wait at the side?',
          'Jemand will aussteigen. Chamy will den Platz beim Fenster. Was soll Chamy tun? Gleich hineinhüpfen oder zur Seite gehen und warten?', id);
      } finally { named(); }
      var way = await choose(['🤸 ' + L('Jump in now', 'Gleich hineinhüpfen'), '⏳ ' + L('Wait at the side', 'Zur Seite gehen und warten')], id, ways);
      caption.textContent = '';
      if (way === 0) {
        await bimJump(b1, id);
        await bimWait(b1 = again(), id);
      } else {
        await bimWait(b1, id);
        await say(N, 'Would you like to see the other way?', 'Magst du auch den anderen Weg sehen?', id);
        var other = await choose(['🤸 ' + L('Show me', 'Zeig es mir'), '▶️ ' + L('Go on', 'Weiter')], id,
          [{ at: [70, 44], card: 1 }, { at: [204, 44], next: true }]);
        if (other === 0) {
          b1 = again(); b1.tempt();
          await bimJump(b1, id);
          await bimWaitAgain(b1 = again(), id);
        }
      }
      await sleep(800, id); caption.textContent = '';
      await b1.goIn(); alive(id);
      return 'bim3';
      // a fresh picture of the same moment, the door already open
      function again() {
        var next = window.ChamyBim1(svg, SFX);
        next.stand();
        svg.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450 });
        return next;
      }
    },
    // inside: the window seat is taken, and there is another way
    bim3: async function (id) {
      var b1 = window.ChamyBim1(svg, SFX, true);
      var on = b1.getOn(); // already on their way in, so nobody is seen inside before getting on
      await say(N, 'Now Chamy and Leo get on.', 'Jetzt steigen Chamy und Leo ein.', id);
      await on; alive(id);
      music(null); // a feeling is coming
      b1.see();
      b1.closeUp(true, b1.napper, true);
      await sleep(700, id);
      b1.snore(); // first he is heard snoring
      await sleep(2100, id);
      await say(N, 'A young woman is sleeping in the window seat. We let her sleep.', 'Auf dem Platz beim Fenster schläft eine junge Frau. Wir lassen sie schlafen.', id);
      b1.closeUp(false); await sleep(900, id);
      b1.colour('sad');
      b1.closeUp(true, b1.chamy);
      await sleep(1800, id); // nothing is said until Chamy has turned dark blue
      await say(N, 'Chamy is sad. Chamy wanted so much to sit there.', 'Chamy ist traurig. Chamy wollte so gern dort sitzen.', id);
      await sleep(900, id);
      b1.closeUp(false); await sleep(900, id);
      b1.point();
      await say('Leo', 'Look. There is another window. Shall we go there?', 'Schau, da ist noch ein Fenster. Gehen wir hin?', id);
      tell('Can you find the other window?', 'Findest du das andere Fenster?', id);
      await tap('🪟 ' + L('The other window', 'Das andere Fenster'), id, { el: b1.free });
      await b1.cross(); alive(id);
      b1.colour('green'); music('calm'); // nothing to explain, the child sees it
      await sleep(2000, id);
      return 'bim4';
    },
    // the answer to Chamy's secret, see story-bim4.js
    bim4: async function (id) {
      var w = window.ChamyBim4(svg, SFX);
      await say(N, 'Chamy is so excited and breathes on the window.', 'Chamy ist so aufgeregt und haucht an das Fenster.', id);
      await w.breathe(); alive(id);
      await say('Chamy', 'Oh! Now I can’t see it!', 'Oh! Jetzt sehe ich nichts mehr!', id);
      await say(N, 'Wipe the window with your finger.', 'Wisch das Fenster mit dem Finger frei.', id);
      var away = hint(140, 120, 120, 0);
      function stopHint() { if (away) away(); away = null; }
      w.onWipe(stopHint, pressButton);
      await tap('👆 ' + L('Wipe the window', 'Das Fenster wischen'), id, {});
      stopHint(); w.clear();
      await sleep(1200, id);
      w.happy(); w.stars(true);
      await say('Chamy', 'There it is! The big wheel in Vienna!', 'Da ist es! Das Riesenrad in Wien!', id);
      await sleep(1000, id);
      await say(N, 'Chamy is happy, because there is the big wheel! Even from a different seat.', 'Chamy ist fröhlich, denn da ist das Riesenrad! Auch wenn es nicht der Wunschplatz ist.', id);
      hearts();
      await say(N, 'And Chamy waited, so everyone had room.', 'Und Chamy hat gewartet. So hatten alle Platz.', id);
      w.stars(false); // calm eyes again for the talk with the grown-up
      await say(N, 'And you? When did you wait for everyone to get off?', 'Und du? Wann hast du gewartet, bis alle ausgestiegen sind?', id);
      await sleep(800, id); caption.textContent = '';
      var end = await choose([L('Close', 'Schließen'), L('Play again', 'Noch einmal')], id);
      if (end === 0) close(); else start();
    },
    door: async function (id) {
      // 1. at the door (animated, see story-scene1.js)
      var s1 = window.ChamyScene1(svg, SFX);
      await s1.enter(); alive(id);
      await say(N, 'Today is Mila’s birthday. Chamy has a present for her. But look, the present is moving!', 'Heute hat Mila Geburtstag. Chamy hat ein Geschenk für sie. Aber schau, das Geschenk bewegt sich!', id);
      tell('Can you tap the box?', 'Kannst du auf die Schachtel tippen?', id);
      var tapped = tap('👆 ' + L('Tap the box', 'Auf die Schachtel tippen'), id, { el: s1.box });
      s1.box.onclick = function () { var b = actions.querySelector('button'); if (b) b.click(); };
      await tapped;
      s1.box.onclick = null;
      await s1.stick(); alive(id);
      await say('Chamy', 'Oops! My tongue!', 'Ups! Meine Zunge!', id);
      // the child can pull while the narrator is still calling
      say(N, 'Pull, pull, pull!', 'Zieh, zieh, zieh!', id).catch(function () {});
      var dragged = await pullOn(s1, 224, '✋ ' + L('Pull!', 'Ziehen!'), id);
      await s1.pull(dragged); alive(id);
      s1.wink();
      await say(N, 'Hop! What could be in there? We’ll find out later, with Mila.', 'Hopp! Was ist da wohl drin? Das finden wir später mit Mila heraus.', id);
      tell('Behind the door is Mila’s party. Can you knock?', 'Hinter der Tür ist Milas Fest. Kannst du anklopfen?', id);
      await tap('✊ ' + L('Knock', 'Anklopfen'), id, { el: s1.door });
      await s1.openDoor(); alive(id);
      return 'party';
    },
    party: async function (id) {
      // 2. camouflage (animated, see story-scene2.js)
      var s2 = window.ChamyScene2(svg, SFX);
      await s2.enter(); alive(id);
      setTimeout(function () { if (id === run) s2.hide(); }, 2200);
      await say(N, 'So many balloons! Chamy is a chameleon. Chamy can hide!', 'So viele Ballons! Chamy ist ein Chamäleon. Chamy kann sich verstecken!', id);
      // the hat can be found while the question is still being asked
      say(N, 'Where is Chamy? Can you find the party hat?', 'Wo ist Chamy? Findest du den Partyhut?', id).catch(function () {});
      var found = tap('🎉 ' + L('There is Chamy!', 'Da ist Chamy!'), id, { el: svg.querySelector('.s2-move'), wait: 8000 });
      s2.target.onclick = function () { var b = actions.querySelector('button'); if (b) b.click(); };
      await found;
      s2.target.onclick = null;
      await s2.reveal(); alive(id);
      s2.chamyTalk(1100);
      await say('Chamy', 'Here I am!', 'Hier bin ich!', id);
      await s2.milaIn(); alive(id);
      s2.milaTalk(2600);
      setTimeout(function () { if (id === run) s2.milaPeek(); }, 1700);
      await say('Mila', 'Chamy! You’re all dotty! Ooh, what’s in the box?', 'Chamy! Du bist ja ganz getupft! Oh, was ist in der Schachtel?', id);
      s2.secret(); await sleep(700, id); s2.chamyTalk(2600);
      await say('Chamy', 'A secret! You’ll see later!', 'Ein Geheimnis! Das siehst du später!', id);
      s2.dream(); s2.milaTalk(2600);
      await say('Mila', 'I already know my wish for the candles!', 'Ich weiß schon, was ich mir bei den Kerzen wünsche!', id);
      await sleep(900, id);
      return 'candles';
    },
    candles: async function (id, st) {
      // 3. candles (animated, see story-scene3.js)
      var s3 = window.ChamyScene3(svg, SFX);
      await say(DAD, 'Time for cake!', 'Zeit für den Kuchen!', id);
      await say(N, 'Let’s count the candles.', 'Zählen wir die Kerzen.', id);
      for (var c = 0; c < 5; c++) {
        await tap('🕯️ ' + (c + 1), id, { el: svg.querySelectorAll('.s3-candle')[c] });
        s3.count(c + 1); SFX.light();
        var told = say(ALL, count[c] + '!', count[c] + '!', id);
        told.catch(function () {});
      }
      await told;
      music(null); // Chamy is tempted: quiet, a decision is coming
      s3.tempt();
      await say('Chamy', 'Ooh, I really want to blow!', 'Oh, ich möchte so gern pusten!', id);
      await sleep(2200, id); // time to enjoy the face
      st.s3 = s3; st.shown = 'candles';
      return 'choice';
    },
    choice: async function (id, st) {
      var labels = ['🌬️ ' + L('Blow out the candles', 'Kerzen ausblasen'), '🎵 ' + L('Sing and wait', 'Mitsingen und warten')];
      var again = st.shown === 'blow';
      if (!again) {
        // after a skip the candle scene has to be set up first
        if (st.shown !== 'candles') {
          st.s3 = window.ChamyScene3(svg, SFX);
          for (var n = 1; n <= 5; n++) st.s3.count(n);
          st.s3.tempt();
          await sleep(2800, id);
        }
        st.s3.ask();
        // the two pictures are there while the question is asked
        var cards = [0, 1].map(function (i) { return window.ChamyCandleCard(svg, i, 130 + i * 140); });
        await say(N, 'What should Chamy do? Blow out the candles, or sing and wait?', 'Was soll Chamy tun? Die Kerzen ausblasen oder mitsingen und warten?', id);
      } else {
        await say(N, 'The candles are burning again. What can Chamy do now?', 'Die Kerzen brennen wieder. Was kann Chamy jetzt tun?', id);
        var only = window.ChamyCandleCard(svg, 1, 200), away = hint(228, 108, 0, -10);
        var sung = choose([labels[1]], id, [{}]);
        only.onclick = pressButton;
        await sung; only.remove(); away();
        return 'wait';
      }
      var chosen = choose(labels, id, [{}, {}]);
      cards.forEach(function (c, i) { c.onclick = function () { var b = actions.querySelectorAll('button')[i]; if (b) b.click(); }; });
      var way = await chosen;
      cards.forEach(function (c) { c.remove(); });
      return way === 0 ? 'blow' : 'wait';
    },
    blow: async function (id, st) {
      st.sawBlow = true;
      await blow(id);
      st.shown = 'blow'; // the next question is asked over this picture
      return 'choice';
    },
    wait: async function (id, st) {
      await wait(id);
      // whoever waited straight away may also look at the other way
      if (!st.sawBlow && !st.askedOther) {
        st.askedOther = true;
        await say(N, 'Would you like to see the other way?', 'Magst du auch den anderen Weg sehen?', id);
        if (await choose(['🔁 ' + L('Yes, the other way', 'Ja, den anderen Weg'), L('Go on', 'Weiter') + ' ➜'], id, [{ at: [130, 56], blow: true }, { at: [270, 56], next: true }]) === 0) return 'blow';
      }
      await tap(L('Go on', 'Weiter') + ' ➜', id, { at: [270, 56], next: true, hand: true });
      return 'guess';
    },
    guess: async function (id) {
      // 4. guess (animated, see story-scene6.js)
      var s6 = window.ChamyScene6(svg, SFX);
      s6.show();
      await say(N, 'What is inside? A ball, a fish or a frog?', 'Was ist da drin? Ein Ball, ein Fisch oder ein Frosch?', id);
      var guessed = choose(['⚽ ' + L('Ball', 'Ball'), '🐟 ' + L('Fish', 'Fisch'), '🐸 ' + L('Frog', 'Frosch')], id, [{}, {}, {}]);
      s6.bubbles.forEach(function (b, i) { b.onclick = function () { var btn = actions.querySelectorAll('button')[i]; if (btn) btn.click(); }; });
      var n = await guessed;
      s6.bubbles.forEach(function (b) { b.onclick = null; });
      s6.pick(n);
      await say(N, 'Maybe! Let’s see.', 'Vielleicht! Schauen wir mal.', id);
      s6.give();
      await say('Chamy', 'Here you are, Mila.', 'Für dich, Mila.', id);
      s6.thanks();
      await say('Mila', 'Thank you! Open it with me!', 'Danke! Pack mit mir aus!', id);
      await sleep(700, id);
      return 'knock';
    },
    knock: async function (id) {
      // 5. three knocks (animated, see story-scene7.js)
      var s7 = window.ChamyScene7(svg, SFX);
      tell('Knock three times on the lid.', 'Klopf dreimal auf den Deckel.', id);
      await knockOn(s7.box, '✊ ' + L('Knock', 'Klopfen') + ' 1', id);
      s7.knock(); await say(ALL, count[0] + '!', count[0] + '!', id);
      s7.peek(); await sleep(900, id);
      await say('Mila', 'I saw an eye!', 'Ich habe ein Auge gesehen!', id);
      await knockOn(s7.box, '✊ ' + L('Knock', 'Klopfen') + ' 2', id);
      s7.knock(); await say(ALL, count[1] + '!', count[1] + '!', id);
      await sleep(700, id);
      s7.croak(); // something answers from inside
      await say(N, 'Ribbit!', 'Quak!', id);
      await knockOn(s7.box, '✊ ' + L('Knock', 'Klopfen') + ' 3', id);
      s7.knock(); await say(ALL, count[2] + '!', count[2] + '!', id);
      s7.jump(); await sleep(1400, id);
      await say('Mila', 'A frog! On your hat!', 'Ein Frosch! Auf deinem Hut!', id);
      await sleep(900, id);
      return 'turn';
    },
    turn: async function (id) {
      // 6. my turn (animated, see story-scene8.js)
      var s8 = window.ChamyScene8(svg, SFX);
      s8.play();
      await sleep(2000, id);
      s8.enjoy();
      await say(N, 'Mila is playing with her frog.', 'Mila spielt mit ihrem Frosch.', id);
      await sleep(1500, id);
      s8.want();
      await say('Chamy', 'I want a turn too.', 'Ich möchte auch mal.', id);
      await say(N, 'That’s okay. What could Chamy say?', 'Das ist okay. Was kann Chamy sagen?', id);
      await tap('💬 ' + L('May I have a turn?', 'Darf ich auch mal?'), id, { at: [112, 32], icon: '💬', hand: true });
      s8.ask();
      await say('Chamy', 'Mila, may I have a turn?', 'Mila, darf ich auch mal?', id);
      s8.agree();
      await say('Mila', 'Yes! Three hops, then it’s your turn.', 'Ja! Drei Hüpfer, dann bist du dran.', id);
      await say(N, 'Count with Chamy.', 'Zähl mit Chamy.', id);
      await sleep(900, id);
      s8.hop(1);
      await say('Chamy', count[0] + '!', count[0] + '!', id);
      s8.resist();
      await say(N, 'Chamy would like to grab the frog. But Chamy waits.', 'Chamy möchte den Frosch am liebsten nehmen. Aber Chamy wartet.', id);
      await sleep(900, id);
      s8.hop(2);
      await say('Chamy', count[1] + '!', count[1] + '!', id);
      s8.stall();
      await say('Mila', 'Oh, it stopped. I have to wind it up again.', 'Oh, er bleibt stehen. Ich muss ihn noch einmal aufziehen.', id);
      s8.windUp();
      await say(N, 'Waiting is hard. Breathe out slowly with Chamy.', 'Warten ist schwer. Puste mit Chamy ganz langsam aus.', id);
      s8.breathe();
      await sleep(5000, id);
      s8.hop(3);
      await say('Chamy', count[2] + '!', count[2] + '!', id);
      await say('Mila', 'Your turn, Chamy!', 'Du bist dran, Chamy!', id);
      // waiting paid off: now the child may touch the frog
      await tap('🐸', id, { el: svg.querySelector('.s8-frog') });
      s8.bounce();
      await sleep(1100, id);
      music(null); // a feeling: quiet
      s8.happy();
      await sleep(700, id);
      hearts();
      await say(N, 'Chamy is happy! Chamy asked, and waited.', 'Chamy ist fröhlich! Chamy hat gefragt und gewartet.', id);
      s8.party();
      music('party');
      await say('Chamy', 'Happy birthday, Mila!', 'Alles Gute zum Geburtstag, Mila!', id);

      // end: a question for a conversation away from the screen
      music(null);
      await say(N, 'And you? When did you wait for your turn today?', 'Und du? Wann hast du heute gewartet, bis du dran warst?', id);
      var end = await choose([L('Close', 'Schließen'), L('Play again', 'Noch einmal')], id);
      if (end === 0) close(); else start();
    }
  };
  var current = 'door', state = {};
  async function story(id, at) {
    while (at) {
      current = at;
      music(SCENE_MUSIC[at]);
      skipBtn.hidden = !NEXT[at];
      // a new picture fades in; the choice is asked over the picture that is already there
      svg.getAnimations().forEach(function (a) { a.cancel(); });
      svg.classList.remove('st-still');
      if (at !== 'choice' && at !== 'bim2' && !/^swing[345]$/.test(at)) {
        svg.setAttribute('viewBox', '0 0 400 260');
        svg.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450 });
      }
      at = await SCENES[at](id, state);
      alive(id);
      if (at && at !== 'choice' && at !== 'bim2' && !/^swing[345]$/.test(at)) { svg.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' }); await sleep(300, id); }
    }
  }

  // the swing: the two ways, see story-swing2.js
  async function swingJump(w, id) {
    await w.jumpOn(); alive(id);
    w.cry(); // first the face, then the words
    await w.camera('emil'); alive(id);
    await sleep(400, id);
    await say('Emil', 'Oh no! It was my turn.', 'Oh nein! Ich war doch dran.', id);
    await say(N, 'How does Emil feel?', 'Wie fühlt sich Emil?', id);
    // the child does something: a touch on Emil, and Emil tells why
    tell('Tap Emil.', 'Tipp auf Emil.', id);
    await tap('💬 ' + L('Tap Emil', 'Auf Emil tippen'), id, { el: w.emil, wait: 4000 }); // the hand comes late, so the face is seen first
    await say('Emil', 'I waited so long. And now someone else is on the swing.', 'Ich habe so lange gewartet. Und jetzt sitzt jemand anderer auf der Schaukel.', id);
    await w.camera('wide'); alive(id);
    w.colour('shy');
    await sleep(1200, id); // the child sees the new colour
    await say(N, 'Chamy is embarrassed.', 'Chamy ist verlegen.', id);
    await say('Chamy', 'Oh, Emil. You were first. I’m sorry.', 'Oh, Emil. Du warst zuerst da. Entschuldigung.', id);
    w.dry();
    await sleep(900, id);
    tell('Chamy gets off. Where is Chamy’s place? Tap it.', 'Chamy steigt ab. Wo ist Chamys Platz? Tipp darauf.', id);
    w.showPlace();
    await tap('👣 ' + L('Behind Emil', 'Hinter Emil'), id, { el: w.place });
    await w.jumpBack(); alive(id);
    await say('Chamy', 'After you, it’s my turn.', 'Nach dir bin ich dran.', id);
    await w.wipe(); alive(id);
    await sleep(700, id);
    w.joy();
    w.colour('green'); music('calm'); // nothing to explain, the child sees it
    await sleep(2000, id);
  }
  async function swingBehind(w, id) {
    w.fidget();
    await say('Chamy', 'Waiting is hard. But I can do it. After you, it’s my turn.', 'Warten ist schwer. Aber ich schaffe das. Nach dir bin ich dran.', id);
    w.joy();
    await w.camera('emil'); alive(id);
    await sleep(500, id);
    // the thanks, so the child hears why Chamy becomes happy
    await say('Emil', 'Thank you for waiting!', 'Danke, dass du gewartet hast!', id);
    await w.camera('chamy'); alive(id);
    w.colour('happy'); music('calm');
    await sleep(1400, id);
    await say(N, 'Emil is so happy. So Chamy turns happy and yellow too.', 'Emil freut sich so. Da wird auch Chamy fröhlich und gelb.', id);
    await w.camera('wide'); alive(id);
  }

  // the tram: the two ways, see story-bim1.js
  var BERGER = DE ? 'Frau Berger' : 'Mrs Berger'; // the caption translates the name for Persian
  async function bimJump(b1, id) {
    await b1.jumpIn(); alive(id);
    await b1.spill(); alive(id); // first the child sees why
    // then her surprised face, close, and we stay with her until we know how she feels
    b1.lady('surprised');
    b1.closeUp(true);
    await sleep(900, id);
    await say(BERGER, 'Oh! My apples!', 'Oh! Meine Äpfel!', id);
    b1.lady('worried');
    await say(N, 'How does Mrs Berger feel?', 'Wie fühlt sich Frau Berger?', id);
    tell('Tap Mrs Berger.', 'Tipp auf Frau Berger.', id);
    await tap('💬 ' + L('Tap Mrs Berger', 'Auf Frau Berger tippen'), id, { el: b1.face, wait: 4000 });
    await say(BERGER, 'I wanted to get off, and there was no room.', 'Ich wollte aussteigen, aber es war kein Platz.', id);
    b1.closeUp(false); await sleep(900, id);
    b1.colour('shy');
    b1.closeUp(true, b1.chamy);
    await sleep(1800, id); // nothing is said until Chamy has turned blue
    await say(N, 'Chamy is embarrassed.', 'Chamy ist verlegen.', id);
    await say('Chamy', 'Oh. I did not see you. I’m sorry.', 'Oh. Ich habe dich nicht gesehen. Entschuldigung.', id);
    b1.closeUp(false); await sleep(900, id);
    await say(N, 'Let’s help. Can you find the three apples?', 'Helfen wir! Findest du die drei Äpfel?', id);
    var left = b1.apples.slice(), counts = [['One!', 'Eins!'], ['Two!', 'Zwei!'], ['Three!', 'Drei!']];
    var told;
    for (var n = 0; n < 3; n++) {
      var i = await choose(left.map(function () { return '🍎 ' + L('Pick up the apple', 'Apfel aufheben'); }), id,
        left.map(function (el, k) { return { el: el, wait: k ? 6000 : 0 }; }));
      await b1.pick(left.splice(i, 1)[0]); alive(id);
      // the counting does not hold the child up: the next number simply takes over
      told = say(ALL, counts[n][0], counts[n][1], id);
      told.catch(function () {});
    }
    await told;
    b1.lady('smile');
    b1.closeUp(true);
    await sleep(900, id);
    await say(BERGER, 'Thank you, that helps.', 'Danke, das hilft mir.', id);
    b1.closeUp(false); await sleep(900, id);
    b1.colour('green');
    await sleep(1400, id);
    await say(N, 'Let’s try once more. What can Chamy do now?', 'Versuchen wir es noch einmal. Was kann Chamy jetzt tun?', id);
    // after the apology only the other way is offered
    await tap('⏳ ' + L('Wait at the side', 'Zur Seite gehen und warten'), id, { at: [137, 44], card: 2, hand: true });
    caption.textContent = '';
  }
  // the child has already waited once: only what changes, without saying it all again
  async function bimWaitAgain(b1, id) {
    b1.stepAside();
    await sleep(900, id);
    await b1.walkOut(2400); alive(id);
    b1.lady('glad');
    music('calm');
    await say(BERGER, 'Thank you for making room!', 'Danke, dass ihr Platz macht!', id);
  }
  async function bimWait(b1, id) {
    b1.stepAside();
    await sleep(900, id);
    await say('Chamy', 'Waiting is hard.', 'Warten ist schwer.', id);
    await say(N, 'Breathe out slowly with Chamy.', 'Puste mit Chamy ganz langsam aus.', id);
    // each word comes with its half of the breath. in: only Chamy. out: Mrs Berger steps down, so waiting is seen to work
    var breath = b1.breathe();
    say(N, 'Breathe in…', 'Einatmen…', id).catch(function () {}); // not awaited: the breath sets the pace
    await sleep(1450, id);
    await Promise.all([say(N, '…and out.', '…und ausatmen.', id), breath, b1.walkOut(2400)]); alive(id);
    b1.lady('glad');
    music('calm'); // Chamy stays green: waiting calmly is not a new colour
    await say(BERGER, 'Thank you for making room!', 'Danke, dass ihr Platz macht!', id);
    b1.closeUp(true); // her glad face speaks for itself
    await sleep(1600, id);
    b1.closeUp(false); await sleep(900, id);
    await say(N, 'When people get off first, everyone fits and no one gets pushed.', 'Wenn zuerst alle aussteigen, haben alle Platz und niemand wird geschubst.', id);
  }

  // animated, see story-scene4.js
  async function blow(id) {
    var s4 = window.ChamyScene4(svg, SFX);
    await s4.blow(); alive(id);
    s4.milaSad();
    await say('Mila', 'Ohhh! My candles!', 'Ohhh! Meine Kerzen!', id);
    s4.closeUp();
    await say(N, 'How does Mila feel?', 'Wie fühlt sich Mila?', id);
    tell('Tap Mila.', 'Tipp auf Mila.', id);
    await tap('💬 ' + L('Tap Mila', 'Auf Mila tippen'), id, { el: s4.face, wait: 4000 });
    s4.wideShot(); await sleep(1100, id);
    s4.wishLost();
    await say('Mila', 'It’s my birthday. I wanted to blow and make my wish.', 'Ich habe Geburtstag. Ich wollte pusten und mir etwas wünschen.', id);
    s4.shy();
    await sleep(1900, id); // nothing is said until Chamy has turned blue
    await say(N, 'Chamy is embarrassed.', 'Chamy ist verlegen.', id);
    s4.sorry();
    await say('Chamy', 'Oops. I didn’t think of your wish. I’m sorry, Mila.', 'Ups. Ich habe nicht an deinen Wunsch gedacht. Es tut mir leid, Mila.', id);
    await say(DAD, 'Let’s light them again.', 'Wir zünden sie noch einmal an.', id);
    s4.relight();
    await sleep(1800, id);
    s4.calmAgain();
    await sleep(1000, id); // let the colour change land
    await say(N, 'Chamy is calm again.', 'Chamy ist wieder ruhig.', id);
  }
  // animated, see story-scene5.js
  async function wait(id) {
    var s5 = window.ChamyScene5(svg, SFX);
    await sleep(500, id);
    s5.sing();
    await say('Chamy', 'Happy birthday to you, happy birthday to you, happy birthday, dear Mila, happy birthday to you!', 'Zum Geburtstag viel Glück …', id);
    s5.wish();
    await sleep(2200, id); // Mila has time for her wish
    await s5.milaBlows(); alive(id);
    s5.hooray();
    await say('Chamy', 'Hooray!', 'Hurra!', id);
    await say('Mila', 'I made my wish!', 'Ich habe mir etwas gewünscht!', id);
    s5.closeUp();
    await sleep(1400, id); // her happy face speaks for itself
    s5.wideShot(); await sleep(1100, id);
    s5.yellow();
    await sleep(900, id); // let the colour change land
    hearts();
    await say(N, 'Chamy is happy, too!', 'Chamy ist auch fröhlich!', id);
    await say(N, 'Chamy waited, and Mila had time for her wish.', 'Chamy hat gewartet, und Mila hatte Zeit für ihren Wunsch.', id);
    s5.green(); // back to calm: nothing to explain, the child sees it
    await sleep(1700, id);
  }

  /* ---------- cuddly extras ---------- */
  var stillness = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function shapeIn(parent, tag, attrs) {
    var el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.keys(attrs).forEach(function (k) { el.setAttribute(k, attrs[k]); });
    parent.appendChild(el);
    return el;
  }
  // Chamy is ticklish and Mila waves back. Only while there is music: the decisions,
  // feelings and explanations are quiet, and nothing should distract from them.
  var tickledAt = 0;
  // While someone speaks a touch only shows an ear with sound going into it: listen first.
  var earAt = 0;
  function listenEar() {
    if (Date.now() - earAt < 1300) return;
    earAt = Date.now();
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // top left corner of the screen, beside the buttons, whatever the shape of the screen
    var screen = svg.getScreenCTM().inverse(), box = player;
    var corner = box.getBoundingClientRect(), dot = svg.createSVGPoint();
    dot.x = Math.max(corner.left, 0) + 56; dot.y = Math.max(corner.top, 0) + 40;
    var at = dot.matrixTransform(screen);
    var g = shapeIn(svg, 'g', { class: 'st-ear', transform: 'translate(' + at.x + ' ' + at.y + ') scale(' + (.75 * screen.a) + ') translate(25 0)', opacity: .9, 'pointer-events': 'none' });
    var all = shapeIn(g, 'g', {}), line = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
    function path(d, attrs) { return shapeIn(all, 'path', Object.assign({ d: d }, line, attrs)); }
    shapeIn(all, 'rect', { x: -86, y: -42, width: 122, height: 84, rx: 42, fill: '#fff', 'fill-opacity': .75 });
    // drawn, so it looks the same and sharp on every device
    path('M-10 30C-19 31 -22 22 -17 15C-13 9 -21 4 -21 -8C-21 -24 -9 -33 4 -33C18 -33 26 -21 24 -8C22 5 11 9 9 17C7 27 1 30 -10 30Z', { fill: '#fbd2b0', stroke: '#5a3b22', 'stroke-width': 3.2 });
    path('M-11 -6C-12 -19 -2 -24 7 -22C16 -20 18 -11 15 -4C12 2 5 3 3 10C2 15 -3 18 -7 15', { stroke: '#c9805c', 'stroke-width': 3.2 });
    path('M-10 -2C-2 -8 7 -5 5 2C3 7 -4 5 -3 12', { stroke: '#c9805c', 'stroke-width': 3 });
    // three waves of sound, one after the other, into the ear
    [0, 1, 2].forEach(function (i) {
      var wave = path('M0 -17Q11 0 0 17', { stroke: '#2f8fd0', 'stroke-width': 5 });
      var at = function (x, size) { return 'translate(' + x + 'px,0px) scale(' + size + ')'; };
      if (still) { wave.style.transform = at(-66 + i * 16, 1.2 - i * .25); return; }
      wave.animate([{ transform: at(-72, 1.3), opacity: 0 }, { transform: at(-56, 1.1), opacity: 1, offset: .25 }, { transform: at(-20, .45), opacity: 1, offset: .85 }, { transform: at(-10, .3), opacity: 0 }],
        { duration: 600, delay: i * 180, fill: 'both' });
    });
    all.animate([{ opacity: 0 }, { opacity: 1, offset: .15 }, { opacity: 1, offset: .85 }, { opacity: 0 }], { duration: 1300, fill: 'both' });
    setTimeout(function () { g.remove(); }, 1300);
  }
  // waiting for the child, and the touch went somewhere else: the guide jumps to show where
  function nudge() {
    Array.prototype.forEach.call(svg.querySelectorAll('.st-guide, .s6-float'), function (el) {
      el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.45)' }, { transform: 'scale(.95)' }, { transform: 'scale(1.3)' }, { transform: 'scale(1)' }], { duration: 700, composite: 'add' });
    });
  }
  // the yellow face already laughs open, so it only quivers; the green one opens its mouth
  function ownMouth(group, yellow) {
    var smile = group.querySelector('.cs-mouth'), open = group.querySelector('.sw-mouth');
    var mouth = yellow ? smile : open;
    if (!yellow) {
      if (open.style.display !== 'none') return; // open already
      smile.style.display = 'none'; open.style.display = ''; open.style.transform = 'scale(1,1)';
      setTimeout(function () { open.style.display = 'none'; open.style.transform = 'scaleY(.1)'; smile.style.display = ''; }, 1200);
    }
    mouth.style.transformBox = yellow ? 'fill-box' : '';
    if (yellow) mouth.style.transformOrigin = '50% 0%';
    mouth.animate([{ transform: 'scale(1,1)' }, { transform: 'scale(1.05,.7)' }, { transform: 'scale(1,1)' }], { duration: 300, iterations: 4 });
  }
  svg.addEventListener('pointerdown', function (e) {
    // the ear only while there is nothing to touch yet; otherwise show where to touch
    if (speaking && !waiting) { listenEar(); return; }
    if (waiting && !e.target.closest('[style*="cursor"]')) nudge();
    if (!playing || stillness || Date.now() - tickledAt < 1100) return;
    var mila = e.target.closest('.m-move'), chamy = !mila && e.target.closest('[class$="-react"]');
    if (mila) {
      tickledAt = Date.now();
      var arm = mila.querySelector('.m-armR');
      arm.animate([0, -125, -90, -130, -90, 0].map(function (d) { return { transform: 'rotate(' + d + 'deg)' }; }), { duration: 1000, easing: 'ease-in-out' });
      mila.querySelector('.m-body').animate([{ transform: 'translateY(0px)' }, { transform: 'translateY(-8px)' }, { transform: 'translateY(0px)' }], { duration: 330, iterations: 2, composite: 'add' });
      SFX.sparkle();
    } else if (chamy) {
      // on the playground Chamy has no breathing layer, and is not ticklish while
      // embarrassed or with the tongue out
      var swing = chamy.classList.contains('sw-react'), yellowNow = false;
      if (swing) {
        var out = svg.querySelector('.sw-tongue'), shy = chamy.querySelector('.sw-shy');
        if ((out && out.style.display !== 'none') || shy.style.display !== 'none') return;
        yellowNow = chamy.querySelector('.sw-happy').style.display !== 'none';
      }
      var body = swing ? chamy : chamy.querySelector('[class$="-breathe"]');
      if (!body) return;
      var skin = yellowNow ? '#fbcf22' : '#b6d869', edge = yellowNow ? '#8a5206' : '#3f5f12';
      tickledAt = Date.now();
      // the whole body laughs: squashes, hops and wobbles
      body.animate([[0, 0, 1, 1], [0, -7, 1.08, .9], [-16, 6, .94, 1.08], [0, -5, 1.09, .9], [-13, 5, .95, 1.07], [0, -3, 1.06, .93], [-7, 2, .98, 1.03], [0, 0, 1, 1]].map(function (k) {
        return { transform: 'translateY(' + k[0] + 'px) rotate(' + k[1] + 'deg) scale(' + k[2] + ',' + k[3] + ')' };
      }), { duration: 1200, composite: 'add' });
      // and the face: eyes squeezed shut, mouth wide open (the yellow drawing keeps its own face)
      var yellow = chamy.querySelector('[class$="-new"]');
      if (!yellow || getComputedStyle(yellow).opacity === '0') {
        var face = shapeIn(body, 'g', { 'pointer-events': 'none' });
        [[114, 131], [228, 130]].forEach(function (c) {
          shapeIn(face, 'ellipse', { cx: c[0], cy: c[1], rx: 37, ry: 40, fill: skin });
          shapeIn(face, 'path', { d: 'M' + (c[0] - 28) + ' ' + (c[1] + 9) + 'Q' + c[0] + ' ' + (c[1] - 24) + ' ' + (c[0] + 28) + ' ' + (c[1] + 9), fill: 'none', stroke: edge, 'stroke-width': 7, 'stroke-linecap': 'round' });
        });
        var mouth = shapeIn(face, 'g', {});
        if (swing) ownMouth(chamy.querySelector(yellowNow ? '.sw-happy' : '.sw-green'), yellowNow);
        mouth.style.display = swing ? 'none' : '';
        mouth.style.transformOrigin = '170px 180px';
        shapeIn(mouth, 'path', { d: 'M121 174Q170 214 219 174Q212 246 170 246Q128 246 121 174Z', fill: '#8c2f2a', stroke: edge, 'stroke-width': 5, 'stroke-linejoin': 'round' });
        shapeIn(mouth, 'ellipse', { cx: 170, cy: 228, rx: 24, ry: 12, fill: '#f27d93' });
        mouth.animate([{ transform: 'scaleY(1)' }, { transform: 'scaleY(.72)' }, { transform: 'scaleY(1.05)' }], { duration: 270, iterations: 4 });
        setTimeout(function () { face.remove(); }, 1200);
      }
      [83, 256].forEach(function (x) {
        var blush = shapeIn(body, 'ellipse', { cx: x, cy: 172, rx: 25, ry: 17, fill: '#ff8fa3', opacity: 0, 'pointer-events': 'none' });
        blush.animate([{ opacity: 0 }, { opacity: .75, offset: .2 }, { opacity: .75, offset: .7 }, { opacity: 0 }], { duration: 1100 }).onfinish = function () { blush.remove(); };
      });
      if (swing) SFX.chamyLaugh(); else SFX.giggle();
    }
  });
  // little hearts float up when Chamy and Mila are happy together
  function hearts() {
    if (stillness) return;
    [[95, 100], [160, 130], [215, 95], [270, 135], [330, 80], [190, 165], [130, 70]].forEach(function (at, i) {
      var g = shapeIn(svg, 'g', { transform: 'translate(' + at[0] + ' ' + at[1] + ')', 'pointer-events': 'none' });
      var heart = shapeIn(g, 'path', { d: 'M0 8C-16 -3 -9 -15 0 -6C9 -15 16 -3 0 8Z', fill: i % 2 ? '#F5998C' : '#e8607a', stroke: '#8c2f45', 'stroke-width': 1.5, opacity: 0 });
      heart.animate([{ opacity: 0, transform: 'translate(0px,14px) scale(.3)' }, { opacity: 1, transform: 'translate(' + (i % 3 - 1) * 7 + 'px,-8px) scale(1.15)', offset: .3 },
        { opacity: 0, transform: 'translate(' + (i % 3 - 1) * -6 + 'px,-52px) scale(.9)' }], { duration: 2200, delay: i * 170, fill: 'both' }).onfinish = function () { g.remove(); };
    });
  }

  // Called from the touch that opens the story: start and stop each sound once
  var unlocked = false;
  function unlock() {
    if (unlocked) return;
    unlocked = true;
    function prime(a) { var p = a.play(); if (p) p.catch(function () {}); a.pause(); }
    mouthpiece.src = BASE + 'assets/story/sfx/light.mp3';
    prime(mouthpiece);
    Object.keys(SFX).forEach(function (name) {
      if (name === 'bim' || name === 'beep') return; // tones, not a recording
      if (!clips[name]) clips[name] = new Audio(BASE + 'assets/story/sfx/' + name + '.mp3');
      prime(clips[name]);
    });
    Object.keys(LEVEL).forEach(function (name) {
      if (tracks[name]) return;
      var t = tracks[name] = new Audio(BASE + 'assets/story/music/' + name + '.mp3');
      t.loop = true;
      route(t);
      prime(t);
    });
    if (ac && ac.state === 'suspended') ac.resume();
  }

  /* ---------- open and close ---------- */
  function hush() { if (window.speechSynthesis) speechSynthesis.cancel(); if (clip) clip.pause(); if (clips.intro) clips.intro.pause(); }
  // The opening, in step with the tune: the story's own green Chamy boings up, licks
  // over face, eyes and head, ends up cross-eyed, and fades away with the background.
  var curtain = null;
  function drawCurtain() { if (curtain) curtain.remove(); curtain = null; }
  function opening() {
    var LONG = 4300; // every movement shares this clock, keys are [seconds, look]
    function play(el, keys, more) {
      var frames = keys.map(function (k) { var f = { offset: k[0] * 1000 / LONG, easing: k[2] || 'ease-in-out' }; for (var p in k[1]) f[p] = k[1][p]; return f; });
      var opts = { duration: LONG, fill: 'both' };
      for (var p in more) opts[p] = more[p];
      return el.animate(frames, opts);
    }
    function add(parent, tag, css) { var el = parent.appendChild(document.createElement(tag)); el.style.cssText = css; return el; }
    var c = curtain = document.createElement('div');
    c.setAttribute('aria-hidden', 'true');
    c.style.cssText = 'position:absolute;inset:0;z-index:1;pointer-events:none;overflow:hidden;background:#cfeaf7';
    // a slowly turning sunburst and a hill to sit on
    var rays = add(c, 'div', 'position:absolute;left:50%;top:50%;width:250vmax;height:250vmax;margin:-125vmax 0 0 -125vmax;background:repeating-conic-gradient(#ffffff80 0 9deg,#ffffff00 9deg 20deg)');
    rays.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(45deg)' }], { duration: LONG, fill: 'both' });
    add(c, 'div', 'position:absolute;left:-25%;right:-25%;top:calc(50% + min(30vw,23vh,170px));bottom:-40%;border-radius:50% 50% 0 0/22% 22% 0 0;background:#c3e29a');
    var box = add(c, 'div', 'position:absolute;left:50%;top:50%;width:min(72vw,52vh,400px);aspect-ratio:4/5;transform:translate(-50%,-50%)');
    var body = add(box, 'div', 'position:absolute;inset:0;transform-origin:50% 92%');
    // the story's own puppet, so the mouth and the eyes really move, with a flat soft tongue
    body.innerHTML = '<svg viewBox="-5 -30 350 437" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible">' + window.ChamySvg.defs() +
      '<g class="op-green">' + window.ChamySvg.draw('green') + window.ChamyTongue.mouth('op') + '</g>' +
      '<g class="op-tongue" style="display:none"></g></svg>';
    function $(q) { return body.querySelector(q); }
    var tongue = $('.op-tongue'), mouth = $('.op-mouth'), smile = $('.op-green .cs-mouth');
    var pupils = body.querySelectorAll('.s1-pupil');
    mouth.style.transition = 'none';
    // short overlapping pieces, so the root can be thin and dark down in the throat and
    // the tongue gets wider and pinker on its way out, with a soft round end
    var PIECES = 30, edges = [], meats = [];
    function piece(colour) {
      var p = tongue.appendChild(document.createElementNS('http://www.w3.org/2000/svg', 'path'));
      p.setAttribute('fill', 'none'); p.setAttribute('stroke', colour); p.setAttribute('stroke-linecap', 'round');
      return p;
    }
    function shade(k) { // throat dark to tongue pink
      return 'rgb(' + [[74, 242], [21, 125], [18, 147]].map(function (c) { return Math.round(c[0] + (c[1] - c[0]) * k); }).join(',') + ')';
    }
    for (var n = 0; n < PIECES; n++) edges.push(piece('#8c2f45'));
    for (var m = 0; m < PIECES; m++) meats.push(piece(shade(Math.min(1, m / (PIECES * .32)))));
    var shine = piece('#ffc2cd'); shine.setAttribute('stroke-width', 4);
    function drawTongue(tip) {
      // out of the throat: to the side or down it rolls over the lower lip, upwards it
      // comes straight out, so the dark root stays in sight
      var up = Math.max(0, Math.min(1, (212 - tip.y) / 90)), dip = Math.min(44, Math.hypot(tip.x - 170, tip.y - 212) * .7) * (1 - up);
      var p = [[170, 212], [170 + (tip.x - 170) * .1, 212 + dip], [(170 + tip.x) / 2 + (tip.x - 170) * .55, (212 + tip.y) / 2 + 24 * (1 - up)], [tip.x, tip.y]];
      function at(u) {
        var v = 1 - u;
        return [0, 1].map(function (k) { return v * v * v * p[0][k] + 3 * v * v * u * p[1][k] + 3 * v * u * u * p[2][k] + u * u * u * p[3][k]; }).join(' ');
      }
      var light = '';
      for (var i = 0; i < PIECES; i++) {
        var u = i / PIECES, d = 'M' + at(u) + 'L' + at((i + 1) / PIECES), wide = 11 + 15 * Math.min(1, u / .5);
        edges[i].setAttribute('d', d); edges[i].setAttribute('stroke-width', wide + 6);
        edges[i].setAttribute('stroke-opacity', Math.max(0, Math.min(1, (u - .1) * 5)));
        meats[i].setAttribute('d', d); meats[i].setAttribute('stroke-width', wide);
        if (i > PIECES * .4 && i < PIECES * .93) light += (light ? 'L' : 'M') + at(u);
      }
      shine.setAttribute('d', light);
    }
    function part(t, from, to) { var k = Math.max(0, Math.min(1, (t - from) / (to - from))); return k * k * (3 - 2 * k); }
    // where the tip is, second by second: cheek, one eye, over the head, other eye, other cheek
    var lick = [[1.05, 170, 212], [1.3, 262, 196], [1.55, 236, 128], [1.8, 182, 56], [2.05, 108, 128], [2.3, 78, 196], [2.5, 170, 250], [2.7, 170, 212]];
    function tipAt(t) {
      var i = 0;
      while (i < lick.length - 2 && t > lick[i + 1][0]) i++;
      var p = lick[Math.max(0, i - 1)], a = lick[i], b = lick[i + 1], n = lick[Math.min(lick.length - 1, i + 2)];
      var u = Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0])));
      function spline(k) { return .5 * (2 * a[k] + (b[k] - p[k]) * u + (2 * p[k] - 5 * a[k] + 4 * b[k] - n[k]) * u * u + (3 * a[k] - p[k] - 3 * b[k] + n[k]) * u * u * u); }
      return { x: spline(1), y: spline(2) };
    }
    var whistle = null, begun = performance.now();
    (function frame() {
      if (!c.isConnected && curtain !== c) return;
      var now = (performance.now() - begun) / 1000, t = now - .14, out = t > 1.08 && t < 2.68;
      tongue.style.display = out ? '' : 'none';
      var tip = tipAt(t);
      if (out) drawTongue(tip);
      var open = part(t, .98, 1.1) - part(t, 2.66, 2.76);
      mouth.style.display = open > .01 ? '' : 'none';
      mouth.style.transform = 'scale(1,' + Math.max(.1, open) + ')';
      var whistling = now < .96;
      if (whistle) whistle.style.display = whistling ? '' : 'none';
      smile.style.display = open > .01 || whistling ? 'none' : '';
      // each eye goes cross as the tongue wipes over it: first the right one, then the left
      Array.prototype.forEach.call(pupils, function (p, i) {
        var cross = (i % 2 ? part(t, 1.48, 1.68) : part(t, 1.98, 2.18)) - part(t, 2.68, 2.86);
        p.style.transition = 'none';
        p.style.transform = 'translate(' + (i % 2 ? -18 : 18) * cross + 'px,' + 6 * cross + 'px)';
      });
      if (now < LONG / 1000) requestAnimationFrame(frame);
    })();
    function pose(x, y, deg, sx, sy) { return { transform: 'translate(' + x + '%,' + (typeof y === 'string' ? y : y + '%') + ') rotate(' + deg + 'deg) scale(' + sx + ',' + sy + ')' }; }
    play(body, [
      [0, pose(0, '75vh', 0, 1, 1), 'cubic-bezier(.2,.7,.3,1)'], [0.18, pose(0, '24vh', 0, 1, 1)], [0.32, pose(0, '23vh', -8, 1, 1)], [0.48, pose(0, '24vh', 8, 1, 1)], [0.64, pose(0, '23vh', -6, 1, 1)], [0.76, pose(0, '24vh', 5, 1, 1)], // strolls up whistling
      [0.88, pose(0, '28vh', 0, 1.1, .9), 'cubic-bezier(.2,.8,.3,1)'], // gathers itself
      [0.98, pose(0, -15, 0, .93, 1.11), 'cubic-bezier(.5,0,.8,.6)'],
      [1.12, pose(0, 0, 0, 1.17, .83), 'ease-out'], [1.26, pose(0, -5, 0, .96, 1.04)], // boing on the big note
      [1.44, pose(0, 0, -6, 1.04, .96)], [1.6, pose(0, -3, -2, .98, 1.02)], [1.76, pose(0, 0, 6, 1.04, .96)], [2, pose(0, -2, 2, .98, 1.02)],
      [2.22, pose(0, 1, -6, 1.04, .96)], [2.45, pose(0, -2, 0, .98, 1.02)], [2.68, pose(0, 2, 0, 1.09, .91)], // dances with the lick
      [2.9, pose(0, 0, 0, 1.05, .95)], [3.1, pose(0, -6, 0, .97, 1.04)], [3.32, pose(0, 0, 0, 1.04, .96)], // one little hop on the peak
      [3.45, pose(0, -1, -7, 1, 1)], [3.9, pose(0, 0, -7, 1, 1)], [4.3, pose(0, 0, -7, 1, 1)]]); // head on one side for the wink
    function turns(el, keys, origin) {
      if (origin) el.style.transformOrigin = origin;
      return play(el, keys.map(function (k) { return [k[0], { transform: 'rotate(' + k[1] + 'deg)' }]; }));
    }
    // the front paws swing out from the shoulders: left, right, then both up
    turns($('.op-green').querySelectorAll('.b1-stepB')[1], [[0, 0], [1.3, 0], [1.44, 80], [1.6, 20], [1.76, 0], [2.08, 0], [2.22, 70], [2.45, 10], [2.68, 0],
      [3.08, 110], [3.3, 100], [3.7, 0], [4.3, 0]], '385px 760px');
    turns($('.op-green').querySelectorAll('.b1-stepA')[1], [[0, 0], [1.6, 0], [1.76, -80], [1.92, -20], [2.08, 0], [2.3, 0], [2.45, -70], [2.62, -10], [2.72, 0],
      [3.08, -110], [3.3, -100], [3.7, 0], [4.3, 0]], '625px 760px');
    // the tail follows a moment after the body, which makes the whole of Chamy feel soft
    turns($('.b1-tail'), [[0, 0], [0.82, 0], [1, 12], [1.18, -32], [1.36, 22], [1.54, -18], [1.72, 20], [1.9, -22], [2.12, 18], [2.34, -22], [2.56, 18],
      [2.82, -10], [3.12, 16], [3.45, -10], [3.75, 4], [4.05, 0], [4.3, 0]]);
    // and a wink to say goodbye
    play(body.querySelectorAll('.op-green .s1-lid')[1], [[0, 0], [3.36, 0], [3.48, 1], [3.72, 1], [3.84, 0], [4.3, 0]].map(function (k) { return [k[0], { transform: 'scaleY(' + k[1] + ')' }]; }));
    // the head arrives a moment after the body: [seconds, degrees, dip on the 900x1050 sheet]
    var nod = [[0, 0, 0], [0.3, 4, 0], [0.46, -5, 0], [0.62, 4, 0], [0.74, 0, 0], [0.86, 0, 12], [1.02, 0, -16], [1.14, 0, -6], [1.24, 0, 36], [1.4, 3, -14],
      [1.56, 6, 4], [1.72, -3, 10], [1.9, -8, -6], [2.1, 2, 10], [2.34, 8, -6], [2.56, -3, 6], [2.8, -1, 14], [3.1, 0, -10], [3.36, 0, 16], [3.6, 0, -3], [3.85, 0, 0], [4.3, 0, 0]];
    // head, face, mouth and tongue move as one, around the neck (the last two are drawn three times smaller)
    function together(parts) {
      var g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      parts[0].parentNode.insertBefore(g, parts[0]);
      parts.forEach(function (p) { g.appendChild(p); });
      return g;
    }
    var sheet = $('.op-green > g'), headParts = [], next = sheet.querySelectorAll('.b1-stepA')[1].nextSibling;
    function drawn(tag, attrs) {
      var el = sheet.appendChild(document.createElementNS('http://www.w3.org/2000/svg', tag));
      for (var a in attrs) el.setAttribute(a, attrs[a]);
      return el;
    }
    // pursed lips while whistling, part of the head
    whistle = drawn('ellipse', { cx: 514, cy: 550, rx: 27, ry: 31, fill: '#5c241f', stroke: '#3f6414', 'stroke-width': 14 });
    whistle.style.transformOrigin = '514px 550px';
    play(whistle, [[0, 1], [0.14, 1.25], [0.3, .8], [0.46, 1.25], [0.62, .8], [0.76, 1.25], [0.94, .8], [4.3, .8]].map(function (k) { return [k[0], { transform: 'scale(' + k[1] + ')' }]; }));
    while (next) { headParts.push(next); next = next.nextSibling; }
    // a note floats off with each whistled tone
    [[0.14, '♪', 1], [0.46, '♫', -1], [0.76, '♪', 1]].forEach(function (n) {
      var note = drawn('text', { x: 514, y: 560, 'text-anchor': 'middle', 'font-size': 170, fill: '#46701a', stroke: '#fff', 'stroke-width': 18, 'paint-order': 'stroke' });
      note.textContent = n[1];
      function at(x, y, o) { return { opacity: o, transform: 'translate(' + x * n[2] + 'px,' + y + 'px)' }; }
      play(note, [[0, at(0, 0, 0)], [n[0], at(90, 30, 0)], [n[0] + .12, at(340, 30, 1)], [n[0] + .45, at(500, -130, 1)], [n[0] + .7, at(560, -270, 0)], [4.3, at(560, -270, 0)]]);
    });
    [[together(headParts), 1], [together([mouth]), 1 / 3], [together([tongue]), 1 / 3]].forEach(function (h) {
      h[0].style.transformOrigin = 480 * h[1] + 'px ' + 640 * h[1] + 'px';
      play(h[0], nod.map(function (k) { return [k[0], { transform: 'translate(0px,' + k[2] * h[1] + 'px) rotate(' + k[1] + 'deg)' }]; }));
    });
    // first Chamy fades away, then the background, and the story is there
    box.animate([{ opacity: 1, offset: 0 }, { opacity: 1, offset: 3850 / LONG }, { opacity: 0, offset: 4150 / LONG }, { opacity: 0, offset: 1 }], { duration: LONG, fill: 'both' });
    player.appendChild(c);
    play(c, [[0, { opacity: 1 }], [3.95, { opacity: 1 }], [4.3, { opacity: 0 }]])
      .onfinish = function () { c.remove(); if (curtain === c) curtain = null; };
  }
  function start(at) {
    var id = ++run;
    waiting = speaking = false;
    hush(); actions.innerHTML = ''; caption.textContent = '';
    tuneEnds = 0;
    drawCurtain();
    function go() { story(id, at || first).catch(function (e) { if (e !== STOP) throw e; }); }
    if (at) return go();
    state = {}; SFX.intro(); tuneEnds = Date.now() + 4300;
    if (stillness || !window.ChamySvg) return go(); // without the drawing, no opening
    skipBtn.hidden = true;
    opening();
    // the scene starts just before the curtain opens
    setTimeout(function () { if (id === run) go(); }, 3900);
  }
  function close() {
    run++; hush(); drawCurtain(); quietNow(); player.hidden = true; document.body.classList.remove('st-lock');
    if (opener) opener.focus();
  }
  skipBtn.addEventListener('click', function () {
    if (!NEXT[current]) return;
    state.shown = null;
    start(NEXT[current]);
  });
  var first = 'door'; // the first scene of the story that was opened
  function openStory(e, scene) {
    opener = e.currentTarget;
    first = scene || 'door';
    player.setAttribute('aria-label', first === 'swing1' ? L('Story: Chamy and the swing', 'Geschichte: Chamy und die Schaukel')
      : first === 'bim1' ? L('Story: Chamy and the tram', 'Geschichte: Chamy und die Straßenbahn')
      : L('Story: Mila’s birthday', 'Geschichte: Milas Geburtstag'));
    var AC = window.AudioContext || window.webkitAudioContext;
    if (AC && !ac) ac = new AC();
    unlock();
    player.hidden = false; document.body.classList.add('st-lock');
    start();
  }
  card.querySelector('.st-open').addEventListener('click', function (e) { openStory(e); });
  if (FA) window.ChamyPlaySwing = function (e) { openStory(e, 'swing1'); };
  if (FA) window.ChamyPlayTram = function (e) { openStory(e, 'bim1'); };
  if (FA) window.ChamyPlayBirthday = function (e) { openStory(e); };
  // the same from the button next to the headline
  var heroPlay = document.querySelector('.hero-play');
  if (heroPlay) heroPlay.addEventListener('click', function (e) { openStory(e); });
  // the tram and the swing story have their own cards further along
  Array.prototype.forEach.call(grid.querySelectorAll('.story.placeholder'), function (c) {
    var title = c.querySelector('h3'), soon = c.querySelector('.soon');
    if (soon && /^(Playground|Spielplatz)$/.test(title.textContent.trim())) {
      var play = document.createElement('button');
      play.type = 'button'; play.className = 'clay-btn primary st-open'; play.textContent = '▶ ' + L('Play', 'Spielen');
      play.onclick = function (e) { openStory(e, 'swing1'); };
      soon.replaceWith(play);
      var picture = c.querySelector('.cover');
      picture.textContent = ''; // a picture from the story replaces the carousel emoji
      picture.classList.add('cover-img');
      picture.setAttribute('aria-hidden', 'true');
      picture.style.backgroundImage = 'url(' + BASE + 'assets/story/cover-swing.webp?v=3)';
      picture.style.backgroundPosition = 'center';
      return;
    }
    if (!soon || !/^(The tram|Die Straßenbahn)$/.test(title.textContent.trim())) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'clay-btn primary st-open'; b.textContent = '▶ ' + L('Play', 'Spielen');
    b.onclick = function (e) { openStory(e, 'bim1'); };
    soon.replaceWith(b);
    var cover = c.querySelector('.cover');
    cover.textContent = ''; // the drawing replaces the tram emoji
    cover.classList.add('cover-img');
    cover.setAttribute('aria-hidden', 'true');
    cover.style.backgroundImage = 'url(' + BASE + 'assets/story/cover-tram.webp?v=4)';
    cover.style.backgroundPosition = 'center';
  });
  player.querySelector('.st-close').addEventListener('click', close);
  muteBtn.addEventListener('click', function () {
    muted = !muted; muteBtn.textContent = muted ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-pressed', String(muted));
    if (muted) hush(); else if (!player.hidden) music(playing);
    if (muted && !fader) fader = setInterval(fade, 60);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !player.hidden) close(); });
  if (window.speechSynthesis) speechSynthesis.getVoices(); // voices load late in some browsers
})();
