// Chamy: Stimmungswechsel im Hero. Die ganze Seite nimmt die Farbe des Gefühls an.
(function () {
  var MOODS = {
    calm:  { color: '#9CCB5B', label: 'Chamy is calm.' },
    happy: { color: '#FFC928', label: 'Chamy is happy!' },
    shy:   { color: '#6DC3E3', label: 'Chamy is shy.' },
    kind:  { color: '#F5998C', label: 'Chamy is kind.' },
    angry: { color: '#F2793F', label: 'Chamy is angry.' },
    sad:   { color: '#3F82B8', label: 'Chamy is sad.' }
  };
  // Sprache und Pfad der Seite (die deutsche Seite liegt im Ordner de/)
  var BASE = document.documentElement.getAttribute('data-base') || '';
  if (document.documentElement.lang === 'de') {
    var DE_LABELS = { calm: 'Chamy ist ruhig.', happy: 'Chamy ist fröhlich!', shy: 'Chamy ist schüchtern.',
                      kind: 'Chamy ist freundlich.', angry: 'Chamy ist ärgerlich.', sad: 'Chamy ist traurig.' };
    Object.keys(DE_LABELS).forEach(function (k) { MOODS[k].label = DE_LABELS[k]; });
  }


  var root = document.documentElement;
  var img = document.getElementById('chamyImg');
  var label = document.getElementById('moodLabel');
  var dots = document.querySelectorAll('.dot');
  var current = 'calm';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var wave = document.createElement('div');
  wave.className = 'wave';
  document.body.insertBefore(wave, document.body.firstChild);

  function tintOf(color) { return 'color-mix(in srgb,' + color + ' 24%,#FEFAF1)'; }

  // Farbwelle ab Chamys Mitte, danach bleibt die Seite in der neuen Farbe
  function paintPage(color) {
    var tint = tintOf(color);
    if (reduce || !wave.animate) { root.style.setProperty('--page', tint); return; }
    var r = img.getBoundingClientRect();
    var x = r.left + r.width / 2, y = r.top + r.height / 2;
    var max = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 20;
    wave.style.background = tint;
    var a = wave.animate(
      [{ clipPath: 'circle(0px at ' + x + 'px ' + y + 'px)' },
       { clipPath: 'circle(' + max + 'px at ' + x + 'px ' + y + 'px)' }],
      { duration: 900, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });
    a.onfinish = function () { root.style.setProperty('--page', tint); a.cancel(); };
  }

  // Bilder vorladen, damit der Wechsel ohne Flackern läuft
  var EYES = {"calm": {"size": [559, 700], "p": [[0.3166, 0.3129, 0.1556, 0.1414], [0.6798, 0.3086, 0.1574, 0.1457]]}, "happy": {"size": [558, 700], "p": [[0.3136, 0.31, 0.1541, 0.1386], [0.681, 0.3071, 0.1559, 0.14]]}, "shy": {"size": [520, 700], "p": [[0.3135, 0.3329, 0.1615, 0.1429], [0.6981, 0.3057, 0.1365, 0.13]]}, "kind": {"size": [588, 700], "p": [[0.2585, 0.32, 0.1803, 0.1271], [0.631, 0.3057, 0.1871, 0.1314]]}, "angry": {"size": [552, 700], "p": [[0.3116, 0.31, 0.1667, 0.1443], [0.6649, 0.3129, 0.163, 0.1414]]}, "sad": {"size": [563, 700], "p": [[0.2966, 0.32, 0.1741, 0.1471], [0.6661, 0.3186, 0.1723, 0.15]]}};
  var eyes = document.getElementById('eyes');
  var pupils = [document.getElementById('pupilL'), document.getElementById('pupilR')];
  var tiltEl = document.getElementById('chamyTilt');
  Object.keys(MOODS).forEach(function (m) {
    new Image().src = BASE + 'assets/eyes/' + m + '-clean.png';
    new Image().src = BASE + 'assets/eyes/' + m + '-p0.png';
    new Image().src = BASE + 'assets/eyes/' + m + '-p1.png';
  });

  // Augen: Pupillen sind getrennte Bilder, begrenzt durch die Augenmaske
  var lastX = null, lastY = null;
  var offs = [[0, 0], [0, 0]];
  function applyEyes(name) {
    var e = EYES[name];
    tiltEl.style.setProperty('--ar', e.size[0] / e.size[1]);
    img.src = BASE + 'assets/eyes/' + name + '-clean.png';
    var mask = 'url(' + BASE + 'assets/eyes/' + name + '-mask.png)';
    eyes.style.webkitMaskImage = mask; eyes.style.maskImage = mask;
    pupils.forEach(function (p, i) {
      var b = e.p[i];
      p.src = BASE + 'assets/eyes/' + name + '-p' + i + '.png';
      p.style.left = (b[0] * 100) + '%'; p.style.top = (b[1] * 100) + '%';
      p.style.width = (b[2] * 100) + '%'; p.style.height = (b[3] * 100) + '%';
    });
    look(lastX, lastY);
  }
  function look(x, y) {
    lastX = x; lastY = y;
    pupils.forEach(function (p, i) {
      if (x === null || reduce) { p.style.transform = ''; offs[i] = [0, 0]; return; }
      var r = p.getBoundingClientRect();
      var cx = r.left + r.width / 2 - offs[i][0], cy = r.top + r.height / 2 - offs[i][1];
      var dx = x - cx, dy = y - cy;
      var d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 160);
      offs[i] = [dx / d * k * r.width * 0.2, dy / d * k * r.height * 0.16];
      p.style.transform = 'translate(' + offs[i][0] + 'px, ' + offs[i][1] + 'px)';
    });
  }
  window.addEventListener('pointermove', function (e) { look(e.clientX, e.clientY); });
  window.addEventListener('pointerdown', function (e) { look(e.clientX, e.clientY); });
  applyEyes(current);


  function setMood(name) {
    if (!MOODS[name] || name === current) return;
    current = name;
    root.style.setProperty('--mood', MOODS[name].color);
    paintPage(MOODS[name].color);
    label.textContent = MOODS[name].label;
    dots.forEach(function (d) { d.setAttribute('aria-pressed', d.dataset.mood === name ? 'true' : 'false'); });

    img.classList.add('swap'); eyes.classList.add('swap');
    setTimeout(function () {
      applyEyes(name);
      img.classList.remove('swap'); eyes.classList.remove('swap');
    }, 180);
  }

  dots.forEach(function (d) {
    d.addEventListener('click', function () { setMood(d.dataset.mood); });
  });

  // Tippen auf Chamy selbst wechselt zum nächsten Gefühl
  var order = Object.keys(MOODS);
  img.addEventListener('click', function () {
    setMood(order[(order.indexOf(current) + 1) % order.length]);
  });
  img.style.cursor = 'pointer';

  // Chamy dreht sich leicht zum Zeiger
  var tilt = document.getElementById('chamyTilt');
  if (!reduce && matchMedia('(hover:hover)').matches) {
    window.addEventListener('pointermove', function (e) {
      var r = tilt.getBoundingClientRect();
      var dx = (e.clientX - (r.left + r.width / 2)) / innerWidth;
      var dy = (e.clientY - (r.top + r.height / 2)) / innerHeight;
      tilt.style.transform = 'perspective(800px) rotateY(' + (dx * 14) + 'deg) rotateX(' + (-dy * 8) + 'deg)';
    });
  }


  // Demo-Video: YouTube (nocookie) wird erst nach Klick geladen
  var player = document.getElementById('demoPlayer');
  document.getElementById('demoPlay').addEventListener('click', function () {
    var id = player.dataset.youtube;
    if (!id) return;
    player.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) +
      '?autoplay=1&rel=0" title="Chamy concept demo" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>';
  });

  // Scroll-Schnur: wird beim Scrollen länger, die Perle ist in der Gefühlsfarbe
  var cord = document.getElementById('cord');
  var ticking = false;
  function updateCord() {
    ticking = false;
    var max = document.documentElement.scrollHeight - innerHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    cord.style.height = (40 + p * (innerHeight - 110)) + 'px';
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(updateCord); } }, { passive: true });
  window.addEventListener('resize', updateCord);
  // Am Schnur ziehen: zum nächsten Abschnitt scrollen, ganz unten wieder nach oben
  function pullCord() {
    var beh = reduce ? 'auto' : 'smooth';
    var max = document.documentElement.scrollHeight - innerHeight;
    if (scrollY >= max - 8) { window.scrollTo({ top: 0, behavior: beh }); return; }
    var secs = document.querySelectorAll('main > section');
    for (var k = 0; k < secs.length; k++) {
      var top = secs[k].getBoundingClientRect().top + scrollY - 70;
      if (top > scrollY + 40) { window.scrollTo({ top: Math.min(top, max), behavior: beh }); return; }
    }
    window.scrollTo({ top: max, behavior: beh });
  }
  document.getElementById('cordBead').addEventListener('click', pullCord);
  document.getElementById('cordLine').addEventListener('click', pullCord);
  updateCord();

  // Sanftes Einblenden: Inhalte schieben sich beim Scrollen leicht nach oben ein
  if (!reduce && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-reveal');
    var targets = document.querySelectorAll('main > section:not(.hero) h2, .section-lead, .goal-text, .goal-note, .sub, .demo-frame, .big-number, .why .card, .mini li, .rule, .steps li, .story, .parents .card');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    targets.forEach(function (el) {
      el.classList.add('rv');
      var sibs = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.style.setProperty('--d', (Math.min(sibs, 5) * 0.08) + 's');
      io.observe(el);
    });
  }

})();
