// "Chamy and the Tram", scenes 1 to 3: the stop, the door, and the two ways to choose. No libraries.
// Uses window.ChamyEye, window.ChamyLips (story-scene1.js) and window.MilaPuppet (story-scene2.js).
(function () {
  'use strict';
  var BASE = document.documentElement.getAttribute('data-base') || '';
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SPRING = 'cubic-bezier(.34,1.56,.64,1)';
  var O = 'stroke="#5a3b22" stroke-width="2.4" stroke-linejoin="round"';

  function anim(el, frames, opts) {
    var o = Object.assign({ duration: 600, easing: 'ease-in-out', fill: 'none' }, opts);
    if (calm) { o.duration = 1; o.delay = 0; o.iterations = 1; }
    return el.animate(frames, o);
  }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, calm ? 0 : ms); }); }

  // grown-ups and the things indoors are drawn small and then enlarged, so their outlines start thinner,
  // to end up as fine as Chamy's and Leo's
  function thin(markup, from, to) { return markup.split('stroke-width="' + from + '"').join('stroke-width="' + to + '"'); }

  // Chamy keeps the strongest outline; people get a softer one, things a softer one still
  var PEOPLE_LINE = '#8d6248', THING_LINE = '#b08e74';
  // outlines and limbs turn softer; eyes, brows and mouths stay dark (renamed, so things() leaves them alone)
  function people(markup) {
    return markup.replace(/stroke="#5a3b22"( stroke-width="([\d.]+)")?( stroke-linejoin)?/g, function (all, has, width, join) {
      return all.replace('#5a3b22', join || +width >= 6 ? PEOPLE_LINE : '#5a3b21');
    });
  }
  function things(markup, line) { return markup.split('#5a3b22').join(line || THING_LINE); }

  function street() {
    var houses = [[-330, 70, '#F6D7C3'], [-240, 96, '#E4D4F1'], [-150, 60, '#FBE7B5'], [-60, 92, '#F6D7C3'], [30, 72, '#E4D4F1'], [120, 100, '#FBE7B5'], [210, 78, '#F6D7C3'], [300, 94, '#E4D4F1'], [390, 66, '#FBE7B5'], [480, 90, '#F6D7C3'], [570, 74, '#E4D4F1']]
      .map(function (h) {
        var x = h[0], y = h[1], w = '';
        for (var r = y + 16; r < 170; r += 28) w += '<rect x="' + (x + 14) + '" y="' + r + '" width="18" height="16" rx="3" fill="#fff" opacity=".8"/><rect x="' + (x + 52) + '" y="' + r + '" width="18" height="16" rx="3" fill="#fff" opacity=".8"/>';
        return '<rect x="' + x + '" y="' + y + '" width="86" height="' + (200 - y) + '" rx="6" fill="' + h[2] + '"/>' + w;
      }).join('');
    return '<rect x="-800" y="-900" width="2000" height="2100" fill="#dff0fa"/>' + houses +
      // what makes it a tram: the wire above the street
      '<path d="M-800 -34H1200" stroke="#5d6478" stroke-width="2.5" fill="none"/>' +
      // the track, then the platform with its yellow line
      '<rect x="-800" y="190" width="2000" height="14" fill="#b9b2a8"/><path d="M-800 197H1200" stroke="#7d756b" stroke-width="3"/>' +
      '<rect x="-800" y="203" width="2000" height="1000" fill="#ddd3c4"/><rect x="-800" y="205" width="2000" height="5" fill="#FFC928"/>';
  }

  // the stop sign: a pole with a round sign
  var SIGN = '<path d="M14 72V214" stroke="#6b7280" stroke-width="6" stroke-linecap="round"/><circle cx="14" cy="62" r="19" fill="#FFC928" ' + O + '/>' +
    '<text x="14" y="63" font-size="22" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="#1f2a44">H</text>';

  function windowAt(x, w) { return '<rect x="' + x + '" y="100" width="' + w + '" height="46" rx="9" fill="#bfe3f5" ' + O + '/><path d="M' + (x + 8) + ' 138l16 -30" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>'; }
  // asleep in the window seat from the start, so the child can see it is taken before anyone waits
  // a young woman asleep in the window seat, head on one side; a loose strand hangs over her nose
  function napper() {
    var LINE = 'stroke="#5a3b22" stroke-width="1.3" stroke-linejoin="round"';
    return people('<clipPath id="b1-seat"><rect x="232" y="100" width="30" height="46" rx="9"/></clipPath><g clip-path="url(#b1-seat)">' +
      '<path d="M231 146Q232 132 247 132Q262 132 263 146Z" fill="#a98ac9" ' + LINE + '/>' +
      napperHead() + '</g>');
  }
  function napperHead() {
    var SKIN = '#f6cfae', HAIR = '#8a5233', LINE = 'stroke="#5a3b22" stroke-width="1.3" stroke-linejoin="round"';
    return '<g transform="rotate(-12 247 122)">' +
      // long hair behind, then the head
      '<path d="M235 118Q233 106 247 106Q261 106 259 118Q261 132 264 138Q256 141 254 134L240 134Q238 141 230 138Q233 132 235 118Z" fill="' + HAIR + '" ' + LINE + '/>' +
      '<circle cx="247" cy="122" r="11" fill="' + SKIN + '" ' + LINE + '/>' +
      // fringe, shut eyes with lashes, warm cheeks
      '<path d="M236 121Q235 109 248 110Q259 111 258 121Q254 115 251 114Q245 119 236 121Z" fill="' + HAIR + '" ' + LINE + '/>' +
      '<path d="M239.500 122q2.500 2.500 5 0M249.500 122q2.500 2.500 5 0M239.500 122l-1.500 1M254.500 122l1.500 1" fill="none" stroke="#5a3b22" stroke-width="1.2" stroke-linecap="round"/>' +
      '<g fill="#F5998C" opacity=".65"><ellipse cx="240" cy="126" rx="2.600" ry="1.800"/><ellipse cx="254" cy="126" rx="2.600" ry="1.800"/></g>' +
      // a little round open mouth and a small nose
      '<ellipse cx="247" cy="129.500" rx="1.800" ry="1.500" fill="#a6402f"/>' +
      '<path class="b1-nose" style="transform-origin:247px 125px" d="M245.800 124.500q1.200 1.800 2.600 .200" fill="none" stroke="#a9664a" stroke-width="1.1" stroke-linecap="round"/>' +
      // headphones
      '<path d="M236 121Q235 104 247 104Q259 104 258 121" fill="none" stroke="#3b4254" stroke-width="2.2"/>' +
      '<rect x="233" y="118" width="5" height="9" rx="2.500" fill="#E8604C" ' + LINE + '/><rect x="256" y="118" width="5" height="9" rx="2.500" fill="#E8604C" ' + LINE + '/>' +
      // the strand: it flies up with every snore and lands on her nose again
      '<path class="b1-strand" style="transform-origin:250px 112px" d="M250 112Q253 119 248.500 123Q245.500 126 249 127.500" fill="none" stroke="' + HAIR + '" stroke-width="2" stroke-linecap="round"/></g>' +
      '<text class="b1-zz" x="254" y="110" font-size="9" font-weight="700" fill="#1f6f96">z<tspan font-size="7" dy="-4">z</tspan></text>';
  }
  function wheel(x) { return '<circle cx="' + x + '" cy="188" r="11" fill="#3b4254" ' + O + '/><circle cx="' + x + '" cy="188" r="4" fill="#cbd2dc"/>'; }

  // Leo, Chamy's friend: head (0,0), feet at y=98; the same parts as Mila, so window.MilaPuppet.control moves him
  function leo() {
    var SKIN = '#fbdcc0', HAIR = '#f4cf5f', BROW = '#c79a2e';
    function arm(cls, s) {
      var d = 'M' + s * 17 + ' 46Q' + s * 29 + ' 54 ' + s * 32 + ' 66';
      return '<g class="' + cls + '" style="transform-origin:' + s * 16 + 'px 43px">' +
        '<path d="' + d + '" stroke="#5a3b22" stroke-width="11.5" stroke-linecap="round" fill="none"/>' +
        '<path d="' + d + '" stroke="' + SKIN + '" stroke-width="7.5" stroke-linecap="round" fill="none"/>' +
        '<circle cx="' + s * 32.5 + '" cy="68" r="6" fill="' + SKIN + '" ' + O + '/>' +
        '<ellipse cx="' + s * 18 + '" cy="45" rx="9" ry="8" fill="#F2A13C" ' + O + '/></g>';
    }
    function eye(x) {
      return '<g class="m-blink" style="transform-origin:' + x + 'px 2px">' +
        '<ellipse cx="' + x + '" cy="2" rx="8.5" ry="10" fill="#fff" stroke="#3d2314" stroke-width="1.6"/>' +
        '<g class="l-pupil" style="transition:transform .35s ease-out">' +
        '<circle cx="' + x + '" cy="3.5" r="6.2" fill="#3f8fd8"/><circle cx="' + x + '" cy="4" r="3.9" fill="#14365c"/>' +
        '<circle cx="' + (x + 2.4) + '" cy="0" r="2.5" fill="#fff"/><circle cx="' + (x - 2.6) + '" cy="6.5" r="1.4" fill="#fff" opacity=".85"/></g></g>';
    }
    return '<g class="m-move"><ellipse cy="100" rx="34" ry="5" fill="#000" opacity=".12"/>' +
      '<g class="m-body" style="transform-origin:0px 98px">' +
      // legs, shoes, shorts and shirt
      '<path d="M-10 76L-11 92M10 76L11 92" stroke="#5a3b22" stroke-width="11"/><path d="M-10 76L-11 92M10 76L11 92" stroke="' + SKIN + '" stroke-width="7"/>' +
      '<ellipse cx="-13" cy="95" rx="10" ry="6" fill="#3f7fd0" ' + O + '/><ellipse cx="13" cy="95" rx="10" ry="6" fill="#3f7fd0" ' + O + '/>' +
      '<path d="M-20 64H20L22 82H3L0 74L-3 82H-22Z" fill="#4a6fa5" ' + O + '/>' +
      '<path d="M-18 37Q0 32 18 37L21 66Q0 71 -21 66Z" fill="#F2A13C" ' + O + '/>' +
      '<path d="M-19 50Q0 54 19 50" stroke="#fff" stroke-width="4" fill="none"/>' +
      arm('m-armL', -1) + arm('m-armR', 1) +
      // head
      '<g class="m-head" style="transform-origin:0px 30px"><g class="m-tailL"></g><g class="m-tailR"></g>' +
      '<circle cx="-36" cy="6" r="7" fill="' + SKIN + '" ' + O + '/><circle cx="36" cy="6" r="7" fill="' + SKIN + '" ' + O + '/>' +
      '<path d="M0 -34C24 -34 36 -18 36 3C36 25 20 35 0 35C-20 35 -36 25 -36 3C-36 -18 -24 -34 0 -34Z" fill="' + SKIN + '" ' + O + '/>' +
      '<ellipse cx="-23" cy="16" rx="6.5" ry="4.5" fill="#e8806f" opacity=".55"/><ellipse cx="23" cy="16" rx="6.5" ry="4.5" fill="#e8806f" opacity=".55"/>' +
      '<g class="m-open">' + eye(-14) + eye(14) + '</g>' +
      '<path class="m-shut" style="display:none" d="M-21 4Q-14 -5 -7 4M7 4Q14 -5 21 4" stroke="#3d2314" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M-2 13Q0 15.5 2.5 13" stroke="#c98a68" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<g class="m-talk" style="transform-origin:0px 19px">' +
      '<path class="m-smile" d="M-8 19Q0 27 8 19" stroke="#8a2f22" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<g class="m-grin" style="display:none"><path d="M-11 17Q0 19 11 17Q9 31 0 31Q-9 31 -11 17Z" fill="#a6402f" stroke="#5a3b22" stroke-width="1.6" stroke-linejoin="round"/><path d="M-5 28Q0 23 5 28Q0 32 -5 28Z" fill="#f27d93"/></g></g>' +
      // short curly hair and eyebrows
      '<path d="M-37 2C-46 -12 -38 -24 -32 -26C-36 -36 -20 -46 -12 -39C-8 -50 12 -50 14 -40C24 -47 38 -36 32 -27C42 -22 44 -8 37 2C34 -8 30 -14 25 -19Q14 -14 8 -21Q-2 -13 -10 -20Q-18 -13 -25 -18C-30 -13 -34 -7 -37 2Z" fill="' + HAIR + '" ' + O + '/>' +
      '<path d="M-21 -11Q-14.5 -16 -8 -12M21 -11Q14.5 -16 8 -12" stroke="' + BROW + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      '</g></g></g>';
  }

  // Mrs Berger, an older woman with her shopping bag on wheels; feet at y=186, seen in the doorway
  function berger() {
    var SKIN = '#fbd9bc', HAIR = '#f1f0f5', COAT = '#3fa29a';
    function eye(x) {
      return '<ellipse cx="' + x + '" cy="125" rx="4.6" ry="5.4" fill="#fff" stroke="#3d2314" stroke-width="1"/>' +
        '<circle cx="' + x + '" cy="125.8" r="3.6" fill="#5c3418"/><circle cx="' + x + '" cy="126" r="2.2" fill="#2a160a"/>' +
        '<circle cx="' + (x + 1.4) + '" cy="123.8" r="1.4" fill="#fff"/>' ;
    }
    function curl(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + HAIR + '" ' + O + '/>'; }
    var lady = '<g class="b1-lady" style="transform-origin:288px 186px">' +
      // legs and shoes
      '<path d="M281 172V181M295 172V181" stroke="' + SKIN + '" stroke-width="6"/>' +
      '<ellipse cx="279" cy="183" rx="7" ry="4" fill="#8a3f55" ' + O + '/><ellipse cx="297" cy="183" rx="7" ry="4" fill="#8a3f55" ' + O + '/>' +
      // skirt, cardigan with buttons and collar
      '<path d="M275 160H301L306 176Q288 181 270 176Z" fill="#7a5aa6" ' + O + '/>' +
      '<path d="M276 143Q288 138 300 143L304 165Q288 169 272 165Z" fill="' + COAT + '" ' + O + '/>' +
      '<path d="M279 142Q283 151 288 145Q293 151 297 142Q288 138 279 142Z" fill="#fff" ' + O + '/>' +
      '<circle cx="288" cy="154" r="1.7" fill="#FFC928"/><circle cx="288" cy="161" r="1.7" fill="#FFC928"/>' +
      '<path d="M276 147Q268 155 273 163" fill="none" stroke="#5a3b22" stroke-width="7.5" stroke-linecap="round"/><path d="M276 147Q268 155 273 163" fill="none" stroke="' + COAT + '" stroke-width="4.5" stroke-linecap="round"/>' +
      '<circle cx="273" cy="164" r="3.5" fill="' + SKIN + '" ' + O + '/>' +
      // hair behind, with a bun and a little flower
      curl(288, 101, 8.5) + curl(271, 119, 8) + curl(305, 119, 8) + curl(273, 131, 6) + curl(303, 131, 6) +
      // face
      '<ellipse class="b1-face" cx="288" cy="125" rx="18" ry="18" fill="' + SKIN + '" ' + O + '/>' +
      '<ellipse cx="276" cy="134" rx="4" ry="2.8" fill="#F5998C" opacity=".7"/><ellipse cx="300" cy="134" rx="4" ry="2.8" fill="#F5998C" opacity=".7"/>' +
      '<g class="b1-eyes">' + eye(280.5) + eye(295.5) + '</g>' +
      // glasses, on in every mood
      [280.5, 295.5].map(function (x) { return '<circle cx="' + x + '" cy="125" r="7.4" fill="#fff" fill-opacity=".12" stroke="#c9902f" stroke-width="1.4"/>'; }).join('') +
      '<g class="b1-glad" style="display:none" fill="none" stroke="#3d2314" stroke-width="2.2" stroke-linecap="round"><path d="M276 127q4.500 -6 9 0M291 127q4.500 -6 9 0"/></g>' +
      '<path d="M287.400 124q.6 -1.600 1.200 0" fill="none" stroke="#c9902f" stroke-width="1.4"/>' +
      '<path class="b1-brows" d="M275.500 115.500q5 -3.500 9.500 -1M300.500 115.500q-5 -3.500 -9.500 -1" fill="none" stroke="#a9a5b3" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path d="M286.500 133q1.500 1.500 3 0" fill="none" stroke="#c98a68" stroke-width="1.3" stroke-linecap="round"/>' +
      '<path class="b1-worrybrows" style="display:none" d="M275 118l10 -5M301 118l-10 -5" fill="none" stroke="#8f8a9c" stroke-width="2" stroke-linecap="round"/>' +
      '<g class="b1-talk" style="transform-origin:288px 138px">' +
      '<path class="b1-smile" d="M282.500 136.500Q288 142.500 293.500 136.500" fill="none" stroke="#a6402f" stroke-width="2" stroke-linecap="round"/>' +
      '<ellipse class="b1-oh" style="display:none" cx="288" cy="138.500" rx="3.600" ry="4.200" fill="#8c2f2a" stroke="#a6402f" stroke-width="1.2"/>' +
      '<path class="b1-worry" style="display:none" d="M283 141Q288 135 293 141" fill="none" stroke="#a6402f" stroke-width="2" stroke-linecap="round"/></g>' +
      // fluffy white fringe
      curl(277, 111, 6.5) + curl(299, 111, 6.5) + curl(288, 108.500, 7.500) +
      '<g fill="#F5998C" stroke="#5a3b22" stroke-width="1"><circle cx="297" cy="100" r="2.6"/><circle cx="301" cy="103" r="2.6"/><circle cx="297" cy="106" r="2.6"/><circle cx="294" cy="103" r="2.6"/></g><circle cx="297.500" cy="103" r="2" fill="#FFC928"/>' +
      // the shopping bag with three apples on top, and her other arm on its handle
      '<path d="M312 148V158" stroke="#5a3b22" stroke-width="3" stroke-linecap="round"/>' +
      '<rect x="304" y="157" width="21" height="23" rx="5" fill="#3f6fd1" ' + O + '/><path d="M305 166H324" stroke="#fff" stroke-width="2.5" stroke-dasharray="3 3"/>' +
      '<g class="b1-bagapples"><g fill="#e2493b" stroke="#5a3b22" stroke-width="1.3"><circle cx="310" cy="155" r="5"/><circle cx="320" cy="155" r="5"/><circle cx="316" cy="149.500" r="5"/></g>' +
      '<path d="M316 145q1 -4 4 -4" fill="none" stroke="#4f8f3a" stroke-width="1.6" stroke-linecap="round"/></g>' +
      '<path d="M300 147Q310 146 312 148" fill="none" stroke="#5a3b22" stroke-width="7.5" stroke-linecap="round"/><path d="M300 147Q310 146 312 148" fill="none" stroke="' + COAT + '" stroke-width="4.5" stroke-linecap="round"/>' +
      '<circle cx="312" cy="148" r="3.5" fill="' + SKIN + '" ' + O + '/>' +
      '<circle cx="309" cy="182" r="3.5" fill="#3b4254"/><circle cx="320" cy="182" r="3.5" fill="#3b4254"/></g>';
    return people(thin(thin(lady, 2.4, 1.4), 7.5, 7));
  }

  // the doorway: inside, the lady, and two sliding halves that are cut off at the frame
  function door() {
    function half(cls, x) {
      return '<g class="' + cls + '" style="transition:transform .7s ease-in-out"><rect x="' + x + '" y="96" width="30" height="90" fill="#d94c39" ' + O + '/>' + windowAt(x + 5, 20) + '</g>';
    }
    return '<clipPath id="b1-door"><rect x="268" y="96" width="60" height="90" rx="6"/></clipPath>' +
      '<g clip-path="url(#b1-door)"><rect x="268" y="96" width="60" height="90" fill="#fbe7bd"/><rect x="268" y="176" width="60" height="10" fill="#c9a97c"/>' +
      // what the child sees on the way in: a seat, the rail with its hand loops, the yellow pole
      '<rect x="277" y="147" width="24" height="9" rx="4" fill="#4a6fa5"/><path d="M280 156v20M298 156v20" stroke="#8d6248" stroke-width="2.5"/>' +
      '<path d="M268 131H328M309 96V176" fill="none" stroke="#FFC928" stroke-width="3"/>' +
      '<path d="M283 132v4M294 132v4" stroke="#8d6248" stroke-width="1.2"/><g fill="none" stroke="#8d6248" stroke-width="1.6"><circle cx="283" cy="139.500" r="3.500"/><circle cx="294" cy="139.500" r="3.500"/></g>' +
      berger() + half('b1-left', 268) + half('b1-right', 298) + '</g>' +
      '<rect x="268" y="96" width="60" height="90" rx="6" fill="none" ' + O + '/>' +
      // the button that opens it
      '<g class="b1-button" style="cursor:pointer;transform-origin:298px 164px;transition:opacity .4s"><circle cx="298" cy="164" r="10" fill="#9CCB5B" ' + O + '/>' +
      '<path d="M295 160l-5 4l5 4M301 160l5 4l-5 4" fill="none" stroke="#1f4d1c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>';
  }

  function tram() {
    return '<g class="b1-tram" style="transform:translateX(420px)"><g class="b1-car" style="transform-origin:400px 196px">' +
      // the pantograph, reaching from the roof to the wire
      '<g fill="none" stroke="#3b4254" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M350 16L378 -8L356 -32"/><path d="M340 -33H374" stroke-width="5"/></g>' +
      '<rect x="334" y="10" width="34" height="7" rx="3" fill="#3b4254"/>' +
      // grown-ups and doors have to be bigger than the children: everything on wheels is scaled from the track
      '<g class="b1-big" transform="translate(298 196) scale(1.5) translate(-298 -196)">' +
      wheel(270) + wheel(330) + wheel(455) + wheel(520) +
      '<path d="M232 96Q232 76 254 76H570V186H240Q232 186 232 178Z" fill="#E8604C" ' + O + '/>' +
      '<path d="M234 94H570V152H232Z" fill="#fff5e6"/>' +
      windowAt(232, 30) + '<g opacity=".6">' + napper() + '</g>' + windowAt(334, 52) + windowAt(394, 54) + windowAt(456, 56) + door() +
      '<circle cx="243" cy="170" r="6" fill="#fff3b0" ' + O + '/>' +
      // line number
      '<rect x="284" y="78" width="28" height="15" rx="4" fill="#1f2a44"/><text x="298" y="86" font-size="12" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="#fff">1</text>' +
      '</g>' +
      // the bell the child rings
      '<g transform="translate(-29 -32)">' +
      '<g class="b1-bell" style="transform-origin:254px 56px;cursor:pointer"><path d="M254 56v-6" stroke="#5a3b22" stroke-width="3"/>' +
      '<path d="M240 76Q242 56 254 56Q266 56 268 76Z" fill="#FFC928" ' + O + '/><circle cx="254" cy="78" r="4" fill="#b98a10"/></g></g>' +
      '</g></g>';
  }

  var APPLES = [[266, 213], [318, 224], [368, 211]];
  function apple(x, y, r) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#e2493b" ' + O + '/>' +
      '<path d="M' + x + ' ' + (y - r) + 'q1 -5 6 -6" fill="none" stroke="#4f8f3a" stroke-width="2.4" stroke-linecap="round"/>' +
      '<circle cx="' + (x - r * .35) + '" cy="' + (y - r * .35) + '" r="' + r * .2 + '" fill="#fff" opacity=".8"/>';
  }

  window.ChamyLeoLook = function (svg, dir) {
    svg.querySelectorAll('.l-pupil').forEach(function (p) { p.style.transform = 'translate(' + dir * 2.4 + 'px,' + (dir > 0 ? -1.2 : 0) + 'px)'; });
  };

  // the city going by behind an inside window; it repeats every 120 units, so the loop has no seam
  function city(id, x) {
    var left = x - 39, out = '';
    for (var at = left - 120; at < left + 120; at += 120) {
      out += '<rect x="' + at + '" y="92" width="34" height="70" rx="4" fill="#F6D7C3"/><rect x="' + (at + 40) + '" y="74" width="30" height="88" rx="4" fill="#E4D4F1"/>' +
        '<g fill="#fff" opacity=".85">' + [[at + 7, 102], [at + 21, 102], [at + 7, 122], [at + 21, 122], [at + 45, 86], [at + 57, 86], [at + 45, 106], [at + 57, 106]].map(function (w) { return '<rect x="' + w[0] + '" y="' + w[1] + '" width="7" height="9" rx="2"/>'; }).join('') + '</g>' +
        '<path d="M' + (at + 96) + ' 158v-30" stroke="#a9835f" stroke-width="5" stroke-linecap="round"/><circle cx="' + (at + 96) + '" cy="116" r="18" fill="#a9cf85"/>';
    }
    return '<clipPath id="' + id + '"><rect x="' + (left + 3) + '" y="41" width="72" height="114" rx="21"/></clipPath>' +
      '<g clip-path="url(#' + id + ')"><g class="b3-city">' + out + '<rect x="' + (left - 120) + '" y="146" width="320" height="20" fill="#d9d2c6"/></g></g>';
  }

  // inside the tram: the sleeping woman on the left, the free window on the right
  function inside() {
    function big(x, what) { return '<g transform="translate(' + x + ' 98) scale(2.6) translate(-247 -123)">' + what + '</g>'; }
    function grown(x, what) { return '<g transform="translate(' + x + ' 209) scale(1.35) translate(' + -x + ' -209)">' + what + '</g>'; }
    function seat(x) {
      return '<rect x="' + (x - 40) + '" y="160" width="80" height="22" rx="10" fill="#4a6fa5" ' + O + '/>' +
        '<path d="M' + (x - 30) + ' 182v30M' + (x + 30) + ' 182v30" stroke="#5a3b22" stroke-width="5" stroke-linecap="round"/>';
    }
    return '<rect x="-800" y="-900" width="2000" height="2100" fill="#fff5e6"/>' +
      '<rect x="-800" y="-900" width="2000" height="935" fill="#E8604C"/><path d="M-800 35H1200" stroke="#5a3b22" stroke-width="2.4"/>' +
      '<rect x="-800" y="150" width="2000" height="56" fill="#f6dfc4"/><rect x="-800" y="206" width="2000" height="900" fill="#b9b2a8"/><path d="M-800 206H1200" stroke="#5a3b22" stroke-width="2.4"/>' +
      // rail with hand loops
      '<path d="M-800 48H1200" stroke="#FFC928" stroke-width="6"/>' +
      [130, 175, 225, 270].map(function (x) { return '<path d="M' + x + ' 50v12" stroke="#5a3b22" stroke-width="3"/><circle cx="' + x + '" cy="69" r="7" fill="none" stroke="#5a3b22" stroke-width="3.5"/>'; }).join('') +
      big(64, thin(windowAt(232, 30), 2.4, .8)) + city('b3-win-left', 64) + grown(60, thin(seat(60), 2.4, 1.5) + sleeper()) +
      '<g class="b3-free" style="cursor:pointer">' + big(340, thin(windowAt(232, 30), 2.4, .8)) + city('b3-win-right', 340) + grown(340, thin(seat(340), 2.4, 1.5)) + '</g>' +
      '<path d="M294 35V208" stroke="#FFC928" stroke-width="7" stroke-linecap="round"/>';
  }

  // the same woman seen whole: sitting, hands folded on his tummy, feet on the floor
  function sleeper() {
    var SKIN = '#f6cfae';
    function limb(d, colour, width) {
      return '<path d="' + d + '" fill="none" stroke="#5a3b22" stroke-width="' + (width + 3) + '" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="' + d + '" fill="none" stroke="' + colour + '" stroke-width="' + width + '" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    var body = '<g class="b3-napper">' +
      // jumper, then legs bent at the knees, shoes
      '<path d="M36 172Q36 126 60 126Q84 126 84 172Z" fill="#a98ac9" ' + O + '/>' +
      '<path d="M54 130L60 142L66 130Z" fill="#fff" ' + O + '/>' +
      limb('M50 172L43 182V205', '#5b7bb0', 13) + limb('M70 172L77 182V205', '#5b7bb0', 13) +
      '<ellipse cx="40" cy="209" rx="12" ry="6" fill="#f4f1ea" ' + O + '/><ellipse cx="80" cy="209" rx="12" ry="6" fill="#f4f1ea" ' + O + '/>' +
      limb('M43 142Q34 162 55 163', '#a98ac9', 9) + limb('M77 142Q86 162 65 163', '#a98ac9', 9) +
      '<circle cx="56" cy="163" r="6" fill="' + SKIN + '" ' + O + '/><circle cx="65" cy="163" r="6" fill="' + SKIN + '" ' + O + '/>' +
      '<g transform="translate(60 108) scale(2.1) translate(-247 -123)">' + thin(thin(thin(napperHead(), 1.3, .75), 2.6, 1.9), 1.4, 1) + '</g></g>';
    return people(thin(body, 2.4, 1.5));
  }

  function markup(indoors) {
    function lips(face) { return window.ChamyLips.replace('class="lips"', 'class="lips" data-face="' + face + '"').replace(/stroke="[^"]*"/, 'stroke="' + (face === 'shy' ? '#155a7a' : '#8a5206') + '"'); }
    return '<g class="b1-cam" style="transform-origin:0 0;transition:transform .8s ease-in-out">' + (indoors ? things(inside()) : things(street() + SIGN) + things(tram(), PEOPLE_LINE)) + // the red tram needs more contrast
      '<g class="b3-leo"><g class="b1-leo" transform="translate(' + (indoors ? 262 : 178) + ' 133) scale(.85)">' + people(leo()) + '</g></g>' +
      '<g transform="translate(' + (indoors ? 96 : 84) + ' 220) scale(.85) translate(-96 -220)"><g class="b1-go" style="transform-origin:96px 220px"><ellipse cx="96" cy="220" rx="52" ry="7" fill="#000" opacity=".12"/>' +
      '<g class="b1-move"><g transform="translate(24 62) scale(.46)"><g class="b1-react" style="transform-origin:160px 340px;transition:transform .5s ' + SPRING + '"><g class="b1-breathe" style="transform-origin:160px 340px">' +
      window.ChamySvg.defs() +
      '<g class="b1-green">' + window.ChamySvg.draw('green') + window.ChamyLips +
      '<g class="b1-blow" style="display:none"><g class="b1-cheekpuff"><ellipse cx="83" cy="173" rx="21" ry="16" fill="#ffc4a3"/><ellipse cx="256" cy="175" rx="21" ry="16" fill="#ffc4a3"/></g>' +
      '<g class="b1-o" style="transform-origin:171px 188px"><ellipse cx="171" cy="188" rx="13" ry="14" fill="#8c2f2a" stroke="#3f5f12" stroke-width="5"/></g>' +
      // the little clouds of air
      [0, 1, 2].map(function () { return '<circle class="b1-air" cx="171" cy="196" r="14" fill="#eef8ff" stroke="#5ea6d8" stroke-width="4" opacity="0"/>'; }).join('') +
      '</g></g>' +
      '<g class="b1-shy" style="display:none">' + window.ChamySvg.draw('shy') + '<g transform="translate(-17 0)">' + lips('shy') + '</g></g>' +
      '<g class="b1-happy" style="display:none">' + window.ChamySvg.draw('happy') + lips('happy') + '</g>' +
      '<g class="b1-sad" style="display:none">' + window.ChamySvg.draw('sad') + '</g>' +
      '</g></g></g></g></g></g>' +
      // three apples, only seen once they have rolled out of the bag
      (indoors ? [] : [0, 1, 2]).map(function (i) {
        return '<g class="b1-apple b1-apple' + i + '" style="display:none;transform-origin:' + APPLES[i][0] + 'px ' + APPLES[i][1] + 'px">' + apple(APPLES[i][0], APPLES[i][1], 11) + '</g>';
      }).join('') +
      // the secret: what Chamy wants to see stays a question mark until the end
      '<g class="b1-secret" style="transform-origin:150px 66px;transform:scale(0);transition:transform .35s ' + SPRING + '">' +
      '<circle cx="150" cy="44" r="26" fill="#fff" ' + O + '/><circle cx="131" cy="73" r="6" fill="#fff" ' + O + '/>' +
      '<text x="150" y="46" font-size="30" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="#8a5fc7">?</text></g>' +
      '<g class="b1-fx"></g></g>';
  }

  // The two ways as pictures: Chamy leaping in although Mrs Berger is in the door, or waiting at
  // the side while she steps out. Without classes, so the scene's own moves leave them alone.
  function tramCardPicture(i) {
    var out = i === 1;
    var door = '<rect x="10" y="-42" width="48" height="84" rx="9" fill="#E8604C" stroke="#5a3b22" stroke-width="2"/><rect x="17" y="-33" width="34" height="75" rx="4" fill="#fbe7bd" stroke="#5a3b22" stroke-width="1.6"/>';
    var lady = '<g transform="translate(' + (out ? 12 : 34) + ' 42) scale(.68) translate(-290 -186)">' + berger().replace(/ class="[^"]*"/g, '') + '</g>';
    var chamy = '<g transform="translate(' + (out ? '-64 -22' : '-44 -40') + ') ' + (out ? '' : 'rotate(14 27 31) ') + 'scale(.18)">' +
      window.ChamySvg.draw('green').replace(/ class="(s1-lid|s1-pupil|b1-tail)"/g, '') + '</g>';
    var arrow = 'fill="none" stroke="#1f2a44" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"';
    return window.ChamySvg.defs() + door + lady + chamy + (out
      // her way out, and Chamy's time to wait
      ? '<path d="M24 -37H-6M2 -43L-7 -37L2 -31" ' + arrow + '/><text x="-42" y="-31" font-size="17" text-anchor="middle" dominant-baseline="central">⏳</text>'
      // one big hop straight at the door
      : '<path d="M-52 34Q-20 40 8 14" ' + arrow + ' stroke-dasharray="1 8"/><path d="M-2 12L10 12L7 23" ' + arrow + '/>');
  }
  window.ChamyTramCard = function (svg, i, x, y, pop) {
    var g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('transform', 'translate(' + x + ' ' + y + ')');
    g.innerHTML = '<g class="st-guide" style="transform-origin:0px 0px"><rect x="-64" y="-46" width="128" height="92" rx="22" fill="#fff" stroke="#1f2a44" stroke-width="3"/>' + tramCardPicture(i) + '</g>';
    window.ChamyVeil(svg);
    svg.appendChild(g);
    if (pop) anim(g.firstChild, [{ transform: 'scale(.3)' }, { transform: 'scale(1.12)', offset: .7 }, { transform: 'scale(1)' }], { duration: 420 });
    return g;
  };

  window.ChamyBim1 = function (svg, sfx, indoors) {
    svg.innerHTML = markup(indoors);
    function $(s) { return svg.querySelector(s); }
    var move = $('.b1-move'), react = $('.b1-react'), car = $('.b1-car'), line = $('.b1-tram'), bell = $('.b1-bell'), secret = $('.b1-secret');
    var button = $('.b1-button'), lady = $('.b1-lady'), go = $('.b1-go'), cam = $('.b1-cam');
    var apples = indoors ? [] : [0, 1, 2].map(function (i) { return $('.b1-apple' + i); });
    var colour = 'green';
    function alive() { return react.isConnected; }
    function leoLooks(dir) { window.ChamyLeoLook(svg, dir); }
    function each(sel, frames, opts) { svg.querySelectorAll(sel).forEach(function (el) { anim(el, frames, opts); }); }
    function wag(times, ms) {
      each('.b1-tail', [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-9deg)' }, { transform: 'rotate(10deg)' }, { transform: 'rotate(0deg)' }], { duration: ms, iterations: times });
    }
    function paws(times, ms) {
      var up = [{ transform: 'translateY(0px)' }, { transform: 'translateY(-46px)', offset: .25 }, { transform: 'translateY(0px)', offset: .5 }, { transform: 'translateY(0px)' }];
      each('.b1-stepA', up, { duration: ms, iterations: times });
      each('.b1-stepB', up, { duration: ms, iterations: times, delay: ms / 2 });
    }
    // the tail is never quite still
    each('.b1-tail', [{ transform: 'rotate(-3deg)' }, { transform: 'rotate(4deg)' }], { duration: 1600, iterations: Infinity, direction: 'alternate' });
    var friend = window.MilaPuppet.control($('.b1-leo'));
    // Chamy turns round, curls the tail around the last apple and flicks it into the bag
    async function tailPick(el, i) {
      var ax = APPLES[i][0], ay = APPLES[i][1];
      var from = new DOMMatrix(go.style.transform || 'none').m41, to = (ax - 95) / .85 - 42.9;
      function at(x, y, side, offset) { return { transform: 'translate(' + x + 'px,' + y + 'px) scale(' + side + ',1)', offset: offset }; }
      function fruit(x, y, size, offset) { return { transform: 'translate(' + (x - ax) + 'px,' + (y - ay) + 'px) scale(' + size + ')', offset: offset }; }
      var time = { duration: 2400 };
      leoLooks(-1);
      sfx.hop();
      anim(go, [at(from, 0, 1, 0), at((from + to) / 2, -26, -1, .14), at(to, 10, -1, .3), at(to, 10, -1, .62), at(to, 0, -1, .72), at(from, 0, 1, 1)], time);
      each('.b1-tail', [{ transform: 'rotate(0deg)', offset: 0 }, { transform: 'rotate(-40deg)', offset: .34 }, { transform: 'rotate(-40deg)', offset: .46 }, { transform: 'rotate(25deg)', offset: .62 }, { transform: 'rotate(0deg)', offset: 1 }], time);
      anim(el, [fruit(ax, ay, 1, 0), fruit(ax, ay, 1, .32), fruit(ax, 204, 1, .42), fruit(ax, 204, 1, .46), fruit(ax - 22, 182, 1, .62), fruit(ax - 22, 172, 1, .72),
        fruit((ax + 315) / 2, 108, 1.3, .83), fruit(337, 134, .5, .93), fruit(337, 134, .5, 1)], { duration: 2400, fill: 'forwards' });
      await wait(1000);
      if (!alive()) return;
      sfx.boing();
      await wait(1250);
      if (!alive()) return;
      el.style.display = 'none';
      show('.b1-bagapples', true);
      sfx.pop();
      await wait(250);
    }
    friend.face('smile'); // mouth closed until he speaks

    var breathing = false; // eyes stay shut through a slow breath
    function look(x, y) {
      svg.querySelectorAll('.s1-pupil').forEach(function (e) {
        e.style.transition = 'transform .35s ' + SPRING;
        e.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      });
    }
    function lids(to) {
      svg.querySelectorAll('.s1-lid').forEach(function (l) {
        l.style.transition = 'transform ' + (calm ? 0 : 110) + 'ms ease-in-out';
        l.style.transform = 'scaleY(' + to + ')';
      });
    }
    anim($('.b1-breathe'), [{ transform: 'scale(1,1)' }, { transform: 'scale(1.018,.978)' }, { transform: 'scale(1,1)' }], { duration: 2600, iterations: Infinity });
    (function blink() {
      setTimeout(function () {
        if (!alive()) return;
        if (!breathing) { lids(1); setTimeout(function () { if (!breathing) lids(0); }, 130); }
        blink();
      }, 2200 + Math.random() * 2200);
    })();

    function hops(n, h) {
      anim(move, [{ transform: 'translateY(0px)' }, { transform: 'translateY(-' + h + 'px)' }, { transform: 'translateY(0px)' }], { duration: 420, iterations: n });
    }
    // the tram rolls to a new place and rocks a little when it gets there
    function roll(from, to, ms) {
      line.style.transform = 'translateX(' + to + 'px)';
      anim(line, [{ transform: 'translateX(' + from + 'px)' }, { transform: 'translateX(' + to + 'px)' }], { duration: ms, easing: 'cubic-bezier(.2,.7,.3,1)' });
      anim(car, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-.7deg)', offset: .7 }, { transform: 'rotate(.4deg)', offset: .85 }, { transform: 'rotate(0deg)' }], { duration: ms + 300 });
    }

    function slide(ms) {
      [['.b1-left', -30], ['.b1-right', 30]].forEach(function (d) {
        var el = $(d[0]);
        if (!ms) el.style.transition = 'none';
        el.style.transform = 'translateX(' + d[1] + 'px)';
      });
      button.style.opacity = 0;
      button.style.pointerEvents = 'none';
    }

    function closeUpOff() { cam.style.transform = ''; }
    // the city stands still while we look at a face
    function ride(on) { svg.classList.toggle('b3-still', !on); }
    ride(true);
    function show(sel, on) { $(sel).style.display = on ? '' : 'none'; }
    function show_(to) { ['green', 'shy', 'happy', 'sad'].forEach(function (c) { show('.b1-' + c, c === to); }); }
    function place(el, frames, ms, easing) {
      el.style.transform = frames[frames.length - 1].transform;
      anim(el, frames, { duration: ms, easing: easing || 'ease-in-out' });
    }

    return {
      apples: apples,
      face: $('.b1-face'), // Mrs Berger's, to touch
      // 'smile' | 'surprised' | 'worried' | 'glad'
      lady: function (mood) {
        leoLooks(1);
        friend.face('smile');
        show('.b1-eyes', mood !== 'glad'); show('.b1-glad', mood === 'glad');
        show('.b1-brows', mood !== 'worried'); show('.b1-worrybrows', mood === 'worried');
        show('.b1-smile', mood === 'smile' || mood === 'glad'); show('.b1-oh', mood === 'surprised'); show('.b1-worry', mood === 'worried');
        if (mood === 'surprised') anim(lady, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(9deg)', offset: .3 }, { transform: 'rotate(0deg)' }], { duration: 900 });
      },
      // 'green' | 'shy' | 'happy'
      colour: function (to) {
        if (to === colour) return;
        colour = to;
        leoLooks(-1);
        sfx[to === 'green' ? 'calm' : to === 'sad' ? 'shy' : to]();
        window.ChamyPoof($('.b1-move'), react, to === 'green' ? 'calm' : to, function () {
          show_(to);
        });
        if (to === 'shy') react.style.transform = 'rotate(-4deg) scale(1.02,.94)';
        else if (to === 'sad') react.style.transform = 'translateY(8px) scale(1.04,.9)'; // slumped
        else react.style.transform = '';
        if (to === 'happy') hops(3, 18);
      },
      // Chamy leaps at the door, bumps into it and lands back
      // crouch, two springy hops to the door, a bump, and a hop back
      jumpIn: async function () {
        leoLooks(-1);
        react.style.transform = '';
        wag(6, 320);
        paws(5, 400);
        var step = function (x, y, turn, sx, sy, at, ease) {
          return { transform: 'translate(' + x + 'px,' + y + 'px) rotate(' + turn + 'deg) scale(' + sx + ',' + sy + ')', offset: at, easing: ease || 'ease-in-out' };
        };
        anim(go, [step(0, 0, 0, 1, 1, 0), step(-6, 0, -3, 1.12, .86, .13, 'ease-out'), step(69, -52, 6, .93, 1.09, .27, 'ease-in'),
          step(124, 0, 0, 1.1, .9, .39, 'ease-out'), step(204, -68, 9, .93, 1.09, .52, 'ease-in'), step(264, -28, 11, 1.08, .93, .63, 'ease-out'),
          step(164, -55, -7, .96, 1.04, .76, 'ease-in'), step(0, 0, 0, 1.11, .88, .89, 'ease-out'), step(0, -8, 0, .98, 1.03, .95), step(0, 0, 0, 1, 1, 1)],
          { duration: 2100 });
        await wait(250);
        if (!alive()) return;
        sfx.jump();
        await wait(1070);
        if (!alive()) return;
        sfx.knock();
        anim(car, [0, 1, -1, .6, 0].map(function (d) { return { transform: 'rotate(' + d + 'deg)' }; }), { duration: 500 });
      },
      // the bag tips, the apples roll across the platform and the door beeps
      spill: async function () {
        leoLooks(1);
        show('.b1-bagapples', false);
        apples.forEach(function (el, i) {
          el.style.display = '';
          var dx = 337 - APPLES[i][0], dy = 134 - APPLES[i][1];
          anim(el, [{ transform: 'translate(' + dx + 'px,' + dy + 'px) rotate(0deg)' }, { transform: 'translate(' + dx * .4 + 'px,0px) rotate(160deg)', offset: .45 },
            { transform: 'translate(' + dx * .2 + 'px,-14px) rotate(260deg)', offset: .65 }, { transform: 'translate(0px,0px) rotate(360deg)' }], { duration: 900 + i * 150, easing: 'ease-in' });
          setTimeout(function () { if (alive()) sfx.plop(); }, 500 + i * 180);
        });
        look(14, 8);
        setTimeout(function () { if (alive()) sfx.beep(); }, 900);
        await wait(1300);
      },
      // one apple goes back into the bag; answers a promise for the last one
      pick: function (el) {
        var i = apples.indexOf(el), dx = 337 - APPLES[i][0], dy = 134 - APPLES[i][1];
        el.setAttribute('data-picked', ''); // it is still flying into the bag when the next one is tapped
        if (apples.every(function (a) { return a.hasAttribute('data-picked'); })) return tailPick(el, i);
        sfx.pop();
        anim(el, [{ transform: 'translate(0px,0px) scale(1)' }, { transform: 'translate(' + dx * .5 + 'px,' + (dy - 30) + 'px) scale(1.4)', offset: .5 },
          { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.5)' }], { duration: 600 });
        setTimeout(function () {
          el.style.display = 'none';
          if (apples.every(function (a) { return a.style.display === 'none'; })) show('.b1-bagapples', true);
        }, 580);
      },
      // a feeling is looked at from near; 'far' is only for showing who is there
      closeUp: function (on, what, far) {
        apples.forEach(function (el) { el.style.opacity = on ? 0 : 1; }); // they would lie across the caption
        // slow enough to be seen moving in and out
        cam.style.transition = 'transform ' + (calm ? 0 : 1.3) + 's ease-in-out';
        ride(!on);
        if (!on) { cam.style.transform = ''; return; }
        var m = (what || $('.b1-face')).getBoundingClientRect(), a = svg.createSVGPoint();
        // measured inside the camera, so a zoom that is still on its way back does not throw it off
        var k = cam.getScreenCTM().inverse();
        a.x = m.left + m.width / 2; a.y = m.top + m.height * (!what ? .5 : far ? .35 : .42);
        a = a.matrixTransform(k);
        cam.style.transform = 'translate(200px,100px) scale(' + (!what ? 2.8 : far ? 1.35 : 1.9) + ') translate(' + -a.x + 'px,' + -a.y + 'px)';
      },
      // the same moment again, door open, as if the child had not chosen yet
      stand: function () { line.style.transform = 'translateX(15px)'; slide(0); },
      // Chamy makes room beside the door; the tail will not keep still
      stepAside: function () {
        react.style.transform = '';
        sfx.hop();
        place(go, [{ transform: 'translate(0px,0px)' }, { transform: 'translate(-14px,0px)' }], 600);
        hops(2, 10);
        anim(react, [0, 3, -3, 3, -3, 0].map(function (d) { return { transform: 'rotate(' + d + 'deg)' }; }), { duration: 1600, delay: 500, composite: 'add' });
        look(14, 2);
      },
      // one slow breath, out longer than in
      breathe: async function () {
        leoLooks(-1);
        var face = $('.b1-blow'), mouth = $('.b1-o'), cheeks = $('.b1-cheekpuff');
        sfx.wind();
        anim(react, [{ transform: 'scale(1,1)' }, { transform: 'scale(1.09,1.07)', offset: .35 }, { transform: 'scale(.97,.96)', offset: .9 }, { transform: 'scale(1,1)' }], { duration: 4200 });
        // in: eyes close, a small round mouth, the chest fills
        breathing = true; lids(1); $('.b1-green .cs-mouth').style.display = 'none'; face.style.display = ''; cheeks.style.opacity = 0;
        anim(mouth, [{ transform: 'scale(.45)' }, { transform: 'scale(.75)' }], { duration: 1400, fill: 'forwards' });
        await wait(1450);
        if (!alive()) return;
        // out: round mouth, soft cheeks, air floating away
        cheeks.style.opacity = 1;
        anim(cheeks, [{ opacity: 0 }, { opacity: 1, offset: .15 }, { opacity: .85, offset: .75 }, { opacity: 0 }], { duration: 2300 });
        anim(mouth, [{ transform: 'scale(.75)' }, { transform: 'scale(1.15)', offset: .15 }, { transform: 'scale(.7)' }], { duration: 2300, fill: 'forwards' });
        svg.querySelectorAll('.b1-air').forEach(function (puff, i) {
          anim(puff, [{ transform: 'translate(0px,0px)', opacity: 0 }, { opacity: .95, offset: .2 }, { transform: 'translate(' + (55 + i * 18) + 'px,' + (38 + i * 10) + 'px)', opacity: 0 }],
            { duration: 1100, delay: i * 550, easing: 'ease-out' });
        });
        await wait(2400);
        if (!alive()) return;
        face.style.display = 'none'; breathing = false; lids(0); $('.b1-green .cs-mouth').style.display = '';
        await wait(350);
      },
      // Mrs Berger steps down onto the platform with her bag
      walkOut: async function (ms) {
        ms = ms || 1600;
        leoLooks(1);
        $('.b1-big').appendChild(lady);
        sfx.whoosh();
        place(lady, [{ transform: 'translate(0px,0px) scale(1)' }, { transform: 'translate(0px,6px) scale(1.03)', offset: .4 }, { transform: 'translate(-2px,20px) scale(1.08)' }], ms);
        look(16, 4);
        await wait(ms + 100);
      },
      // she snores: the strand flies up, her nose twitches and the z's drift up
      snore: function () {
        sfx.snore();
        each('.b3-napper .b1-strand', [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-75deg)', offset: .35 }, { transform: 'rotate(-55deg)', offset: .55 }, { transform: 'rotate(6deg)', offset: .85 }, { transform: 'rotate(0deg)' }], { duration: 1000, iterations: 2, easing: 'ease-in-out' });
        each('.b3-napper .b1-nose', [{ transform: 'scale(1)' }, { transform: 'scale(1)', offset: .8 }, { transform: 'translateY(-1px) scale(1.5,.7)', offset: .9 }, { transform: 'scale(1)' }], { duration: 1000, iterations: 2 });
        each('.b3-napper .b1-zz', [{ transform: 'translate(0px,3px)', opacity: 0 }, { opacity: 1, offset: .3 }, { transform: 'translate(5px,-7px)', opacity: 0 }], { duration: 1000, iterations: 2 });
      },
      // like the way into the party: the view moves into the open door and takes the child inside
      goIn: async function () {
        closeUpOff();
        // Mrs Berger goes on her way, so the door is free
        place(lady, [{ transform: lady.style.transform || 'translate(0px,0px)', opacity: 1 }, { transform: 'translate(120px,20px) scale(1.08)', opacity: 0 }], 700);
        await wait(800);
        if (!alive()) return;
        sfx.door();
        var from = [0, 0, 400, 260], to = [265, 92, 66, 43], t0 = null, ms = calm ? 1 : 1100;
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
      // inside the tram (scene 4)
      napper: $('.b3-napper'),
      // only the pane: the city moving behind it is hidden by a clip but would still pull the guide away
      free: $('.b3-free > g'),
      chamy: move,
      getOn: async function () {
        place(go, [{ transform: 'translate(-190px,0px)' }, { transform: 'translate(95px,0px)' }], 1500);
        place($('.b3-leo'), [{ transform: 'translate(-230px,0px)' }, { transform: 'translate(0px,0px)' }], 1500);
        hops(3, 12); paws(4, 380); look(14, 0); leoLooks(-1);
        await wait(1600);
      },
      see: function () { look(-15, -5); leoLooks(-1); },
      point: function () { friend.raise(0, -115); leoLooks(1); },
      // Chamy and Leo go over to the free window
      cross: async function () {
        friend.raise(0, 0); look(15, -4); sfx.hop();
        place(go, [{ transform: 'translate(95px,0px)' }, { transform: 'translate(178px,0px)' }], 1100);
        place($('.b3-leo'), [{ transform: 'translate(0px,0px)' }, { transform: 'translate(-135px,0px)' }], 1100);
        hops(3, 14); paws(3, 370); leoLooks(1);
        await wait(1200);
      },
      bell: bell,
      button: button,
      // for the second scene when it is reached by skipping
      atStop: function () { line.style.transform = 'translateX(0px)'; },
      // the tram rolls on until its door is well in view
      pullUp: function () {
        var from = line.style.transform || 'translateX(0px)';
        line.style.transform = 'translateX(15px)';
        anim(line, [{ transform: from }, { transform: 'translateX(15px)' }], { duration: 900, easing: 'ease-in-out' });
      },
      // the button calls for a touch
      glow: function () {
        anim(button, [{ transform: 'scale(1)' }, { transform: 'scale(1.3)' }, { transform: 'scale(1)' }], { duration: 900, iterations: 3 });
        look(12, 2);
      },
      openDoor: async function () {
        sfx.door(); slide(700);
        await wait(800);
        if (!alive()) return;
        anim(lady, [{ transform: 'translateY(0px)' }, { transform: 'translateY(-4px)' }, { transform: 'translateY(0px)' }], { duration: 420, iterations: 2 });
      },
      // Chamy leans towards the door: the window seat is tempting
      tempt: function () {
        wag(3, 650);
        react.style.transform = 'rotate(8deg) scale(1.02,.98)'; look(16, 3);
      },
      // Chamy hops with excitement
      enter: async function () {
        hops(3, 16); sfx.boing(); look(8, -4);
        await wait(1300);
        if (alive()) look(0, 0);
      },
      secret: function () {
        secret.style.transform = 'scale(1)'; sfx.sparkle(); look(8, -9); hops(1, 12);
      },
      // half way: the child's bell brings it in
      arrive: async function () {
        leoLooks(1);
        secret.style.transform = 'scale(0)'; look(15, 2);
        sfx.whoosh(); roll(420, 70, 1600);
        await wait(1500);
      },
      ring: async function () {
        anim(bell, [0, 28, -28, 20, -14, 0].map(function (d) { return { transform: 'rotate(' + d + 'deg)' }; }), { duration: 900 });
        sfx.bell();
        var fx = $('.b1-fx');
        [[180, 34], [232, 20]].forEach(function (p, i) {
          var t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
          t.setAttribute('x', p[0] + 40); t.setAttribute('y', p[1]); t.setAttribute('font-size', 24); t.setAttribute('text-anchor', 'middle');
          t.textContent = '♪';
          t.style.cssText = 'opacity:0;transform-box:fill-box';
          fx.appendChild(t);
          anim(t, [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(-4px)' }, { opacity: 0, transform: 'translateY(-18px)' }], { duration: 900, delay: i * 250 });
          setTimeout(function () { t.remove(); }, 1400);
        });
        await wait(500);
        if (!alive()) return;
        roll(70, 0, 1100);
        hops(2, 14); friend.raise(40, -40); look(12, 0);
        await wait(1200);
        if (alive()) friend.raise(0, 0);
      }
    };
  };
})();
