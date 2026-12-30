// Chamy drawn as separate parts, so legs, tail, eyes and mouth can move. No libraries.
// Drawn on a 900x1050 sheet and scaled to the 300x350 of the older pictures, so mouths and effects line up.
(function () {
  var TAIL = 'M335 958C180 990 42 890 42 765C42 672 108 615 188 615C262 615 308 672 304 738C300 800 262 832 215 836L330 815Z';
  var SPIRAL = 'M218 836C162 842 118 802 120 752C122 708 155 682 193 682C230 682 254 710 252 743C250 772 228 790 202 788C182 786 170 770 174 752C178 738 192 732 205 740';
  var BODY = 'M360 650C320 700 305 770 292 840L330 975L690 975L715 835C695 760 665 700 625 650Z';
  var BELLY = 'M448 668C510 660 570 664 586 688C614 750 565 830 548 965L505 968C492 860 418 790 432 712C434 692 440 676 448 668Z';
  var HIND = [
    'M335 815C275 825 232 868 240 915C246 950 268 975 300 980L370 960C375 890 372 835 335 815Z',
    'M700 815C755 822 788 868 780 915C774 950 752 975 722 980L650 960C645 890 660 835 700 815Z'];
  var FRONT = [
    'M345 750C335 830 375 870 395 985L495 990C490 900 440 850 425 755',
    'M655 750C668 830 628 870 608 985L540 990C545 900 590 850 598 755'];
  var PAWS = [
    ['M250 1005C245 950 300 945 325 958C360 945 385 975 375 1005C365 1035 265 1040 250 1005Z', 'M292 1000v24M335 998v24', 305, 972],
    ['M390 1010C385 955 440 950 455 962C490 948 525 975 515 1012C505 1045 400 1045 390 1010Z', 'M432 1004v26M475 1004v26', 447, 976],
    ['M527 1012C518 970 555 950 590 962C605 948 665 958 660 1012C648 1045 540 1045 527 1012Z', 'M570 1004v26M615 1004v26', 588, 976],
    ['M668 1005C660 975 690 945 718 958C745 945 792 955 785 1005C770 1040 680 1035 668 1005Z', 'M710 998v24M748 998v24', 722, 972]];
  // the shy paws, held together under the chin
  var ARMS = [
    'M372 700C322 745 320 815 372 842C420 862 470 825 492 778C515 735 505 700 478 692C462 680 440 690 438 706C420 690 395 692 372 700Z',
    'M628 700C668 745 682 815 640 842C600 866 560 830 545 785C525 742 520 705 545 693C560 680 582 690 585 706C600 692 612 692 628 700Z'];
  var HEAD = 'M262 195C262 100 295 18 350 10C420 5 480 70 540 128C660 132 735 185 785 280C835 370 868 430 862 510C850 620 740 655 600 668C540 678 450 675 390 660C250 632 142 560 142 440C142 345 190 260 262 195Z';
  var EYES = [{ cx: 343, cy: 394, rx: 91, ry: 99, ix: 361, iy: 401, gx: 26 }, { cx: 688, cy: 392, rx: 85, ry: 101, ix: 667, iy: 398, gx: -26 }];

  // the same drawing in three colours
  var LOOK = {
    green: { light: '#c3e274', base: '#b6d967', dark: '#9cc650', line: '#46701a', face: '#3f6414', shade: '#7fae3a', shine: '#e4f7a4', belly: '#f6f1b4', ring: '#6f9a2c' },
    shy: { light: '#8fd8f2', base: '#6fc6e8', dark: '#55aed6', line: '#1a6f96', face: '#155a7a', shade: '#3d93bd', shine: '#c9eefb', belly: '#a8dff4', ring: '#3d93bd' },
    happy: { light: '#ffdf4d', base: '#fbcf22', dark: '#efb712', line: '#b97f05', face: '#8a5206', shade: '#dd9f0a', shine: '#fff3a0', belly: '#fde995', ring: '#c98f0a' },
    sad: { base: '#3d7cc4', line: '#174a7d', face: '#0f355c', shade: '#2b64a3', belly: '#a6cbea', ring: '#2b64a3' }
  };

  function path(d, fill, stroke, width) {
    return '<path d="' + d + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + width + '" stroke-linejoin="round" stroke-linecap="round"/>';
  }
  function soft(d, colour, opacity) { return '<path d="' + d + '" fill="' + colour + '" opacity="' + opacity + '" filter="url(#cs-blur)"/>'; }
  function within(id, inner) { return '<g clip-path="url(#cs-' + id + ')">' + inner + '</g>'; }

  // shared by all colours; must sit outside anything that is hidden
  function defs() {
    function clip(id, d) { return '<clipPath id="cs-' + id + '"><path d="' + d + '"/></clipPath>'; }
    return '<defs>' +
      '<radialGradient id="cs-iris" cx=".5" cy=".75" r=".75"><stop offset="0" stop-color="#8a4c22"/><stop offset=".65" stop-color="#512a10"/><stop offset="1" stop-color="#361a08"/></radialGradient>' +
      '<filter id="cs-blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>' +
      clip('head', HEAD) + clip('body', BODY) + clip('tail', TAIL) + clip('hind0', HIND[0]) + clip('hind1', HIND[1]) +
      EYES.map(function (e, i) { return '<clipPath id="cs-eye' + i + '"><ellipse cx="' + e.cx + '" cy="' + e.cy + '" rx="' + e.rx + '" ry="' + e.ry + '"/></clipPath>'; }).join('') +
      '</defs>';
  }

  function eye(i, c) {
    var e = EYES[i];
    return '<ellipse cx="' + e.cx + '" cy="' + e.cy + '" rx="' + e.rx + '" ry="' + e.ry + '" fill="#fff" stroke="' + c.ring + '" stroke-width="5"/>' +
      // the pupil moves in the units of the older pictures, hence the two scales
      within('eye' + i, '<g transform="translate(' + e.ix + ' ' + e.iy + ') scale(3)"><g class="s1-pupil"><g transform="scale(.3333)">' +
        '<circle r="66" fill="url(#cs-iris)"/><circle cy="-4" r="41" fill="#2c1508"/><circle cx="' + e.gx + '" cy="-34" r="20" fill="#fff"/><circle cx="-21" cy="29" r="9" fill="#fff" opacity=".85"/></g></g></g>') +
      '<g class="s1-lid" style="transform-origin:' + e.cx + 'px ' + (e.cy - e.ry - 5) + 'px;transform:scaleY(0)">' +
      '<ellipse cx="' + e.cx + '" cy="' + e.cy + '" rx="' + (e.rx + 5) + '" ry="' + (e.ry + 5) + '" fill="' + c.base + '"/>' +
      path('M' + (e.cx - 78) + ' ' + (e.cy + 26) + 'Q' + e.cx + ' ' + (e.cy + 80) + ' ' + (e.cx + 78) + ' ' + (e.cy + 26), 'none', c.face, 17) + '</g>';
  }

  function chamy(mood) {
    var c = LOOK[mood], skin = c.base, shy = mood === 'shy', sad = mood === 'sad';
    function paw(i) {
      var p = PAWS[i];
      return path(p[0], skin, c.line, 15) + path(p[1], 'none', c.line, 9);
    }
    function hind(i) {
      return path(HIND[i], skin, c.line, 17);
    }
    var tail = '<g class="b1-tail" style="transform-origin:315px 900px">' + path(TAIL, skin, c.line, 17) +
      path(SPIRAL, 'none', c.line, 15) + '</g>';
    // shy has no front legs to cover the straight bottom of the body: round it, as in the drawing
    var body = path(shy ? BODY.replace('L330 975L690 975', 'L325 945C390 1012 630 1012 695 945') : BODY, skin, c.line, 17) + within('body', (shy ? '<ellipse cx="515" cy="852" rx="100" ry="128" fill="' + c.belly + '"/>' : '<path d="' + BELLY + '" fill="' + c.belly + '"/>') + soft('M300 620H720V690C620 735 420 735 300 690Z', c.shade, .35));
    var legs = shy
      ? '<g transform="translate(98 0)"><g class="b1-stepA">' + path(PAWS[0][0], skin, c.line, 15) + path(PAWS[0][1], 'none', c.line, 9) + '</g></g><g transform="translate(-98 0)"><g class="b1-stepB">' + path(PAWS[3][0], skin, c.line, 15) + path(PAWS[3][1], 'none', c.line, 9) + '</g></g>'
      : '<g class="b1-stepB">' + path(FRONT[0], skin, c.line, 17) + paw(1) + '</g><g class="b1-stepA">' + path(FRONT[1], skin, c.line, 17) + paw(2) + '</g>';
    var haunches = shy ? hind(0) + hind(1) : '<g class="b1-stepA">' + hind(0) + paw(0) + '</g><g class="b1-stepB">' + hind(1) + paw(3) + '</g>';
    var head = path(HEAD, skin, c.line, 17);
    var brows = shy || sad ? 'M310 262Q352 250 392 212M642 212Q678 248 722 258'
      : mood === 'happy' ? 'M313 232Q345 190 392 196M638 196Q688 190 720 232'
      : 'M313 255Q345 218 388 221M642 217Q688 215 716 248';
    var cheeks = '<g fill="' + (shy ? '#ff9d92' : '#ffc4a3') + '"' + (shy ? ' opacity=".8"' : '') + '><ellipse cx="250" cy="510" rx="50" ry="37"/><ellipse cx="766" cy="517" rx="50" ry="38"/></g>' +
      (shy ? path('M226 525l14-30M248 528l14-30M270 525l14-30M742 530l14-30M764 533l14-30M786 530l14-30', 'none', '#e8635c', 6) : '');
    var mouth = sad ? path('M432 578Q514 512 596 578', 'none', c.face, 16) : shy ? path('M453 532C481 566 541 566 575 530', 'none', c.face, 14)
      : mood === 'happy' ? path('M388 501Q514 562 638 501C625 600 575 636 514 636C452 636 401 600 388 501Z', '#8c2f2a', c.face, 14) +
        '<path d="M450 608Q514 560 580 608Q550 632 514 632Q478 632 450 608Z" fill="#f47a5c"/>'
      : path('M375 524C420 600 590 610 645 520', 'none', c.face, 15) + path('M360 532Q368 512 388 516M634 514Q652 508 658 526', 'none', c.face, 11);
    var face = eye(0, c) + eye(1, c) + cheeks +
      '<g fill="' + c.face + '"><ellipse cx="475" cy="498" rx="10" ry="14" transform="rotate(-20 475 498)"/><ellipse cx="553" cy="497" rx="10" ry="14" transform="rotate(20 553 497)"/></g>' +
      path(brows, 'none', c.face, 19) +
      // one tear, and wetter eyes
      (sad ? '<g fill="#fff"><circle cx="318" cy="440" r="13"/><circle cx="712" cy="438" r="13"/></g><g class="cs-tear">' + path('M282 486C262 522 252 550 280 560C310 560 308 528 282 486Z', '#d6f1ff', c.line, 7) + '</g>' : '') + '<g class="cs-mouth">' + mouth + '</g>';
    var arms = shy ? ARMS.map(function (d) { return path(d, skin, c.line, 16); }).join('') +
      // two little hands with fingers, the right one mirrored
      ['', 'translate(1028 0) scale(-1 1)'].map(function (flip) {
        return '<g transform="' + flip + '">' +
          path('M404 728C386 712 394 686 416 686C418 662 450 656 462 676C478 662 506 672 502 696C522 702 522 732 500 740C494 764 462 774 440 764C420 768 406 750 404 728Z', skin, c.line, 14) +
          path('M416 688q14 8 18 24M462 678q4 16-4 30M500 698q-10 12-24 16', 'none', c.line, 9) + '</g>';
      }).join('') : '';
    return '<g transform="scale(.33333)">' + tail + body + haunches + legs + head + face + arms + '</g>';
  }

  window.ChamySvg = { defs: defs, draw: chamy };
})();
