/* Feedback form for parents, after the stories. Nothing is sent until they press send. */
(function () {
  // address of the form service that receives the answers (for example https://formspree.io/f/xxxx)
  var ENDPOINT = 'https://formspree.io/f/xyejokkr';
  var stories = document.getElementById('stories');
  if (!stories) return;
  var de = document.documentElement.lang === 'de';
  function L(en, ger) { return de ? ger : en; }

  // every answer is sent under its English name, so both languages end up in the same columns
  function choices(name, list, many) {
    return '<div class="fb-options">' + list.map(function (o) {
      return '<label><input type="' + (many ? 'checkbox' : 'radio') + '" name="' + name + '" value="' + o[0] + '"' +
        (name === 'age' ? ' required' : '') + '><span>' + L(o[0], o[1]) + '</span></label>';
    }).join('') + '</div>';
  }
  function question(text, inside) { return '<fieldset><legend>' + text + '</legend>' + inside + '</fieldset>'; }
  function text(name, label) { return '<input type="text" name="' + name + '" maxlength="300" aria-label="' + label + '">'; }
  function area(name, label) { return '<textarea name="' + name + '" rows="3" maxlength="1500" aria-label="' + label + '"></textarea>'; }

  var q = [
    L('How old is your child?', 'Wie alt ist Ihr Kind?'),
    L('Did your child play a story to the end?', 'Hat Ihr Kind eine Geschichte bis zum Ende gespielt?'),
    L('What did your child say or do about how the characters felt?', 'Was hat Ihr Kind zu den Gefühlen der Figuren gesagt oder getan?'),
    L('Has your child used anything from the story in real life?', 'Hat Ihr Kind etwas aus der Geschichte im Alltag verwendet?'),
    L('Would your child play again?', 'Würde Ihr Kind noch einmal spielen?'),
    L('What would make Chamy worth paying for to you?', 'Wofür wäre Ihnen Chamy auch Geld wert?'),
    L('How would you like your child to use Chamy?', 'Wie soll Ihr Kind Chamy am liebsten nutzen?'),
    L('What would you change?', 'Was würden Sie ändern?')
  ];

  var section = document.createElement('section');
  section.className = 'feedback';
  section.id = 'feedback';
  section.innerHTML =
    '<div class="clay card fb-card">' +
    '<h2>' + L('Played with your child?', 'Mit Ihrem Kind gespielt?') + '</h2>' +
    '<p class="fb-lead">' + L('Help us make Chamy better.', 'Helfen Sie uns, Chamy besser zu machen.') + '</p>' +
    '<button type="button" class="clay-btn primary fb-open" aria-expanded="false" aria-controls="fb-form">' + L('Give feedback (2 min)', 'Feedback geben (2 Min.)') + '</button>' +
    '<form id="fb-form" hidden>' +
    '<p class="fb-note">' + L('Anonymous. Please don’t write your child’s name.', 'Anonym. Bitte schreiben Sie den Namen Ihres Kindes nicht dazu.') + '</p>' +
    question(q[0], choices('age', [['4', '4'], ['5', '5'], ['6', '6'], ['7', '7'], ['Other', 'Anderes Alter']])) +
    question(q[1], choices('finished', [['Yes, alone', 'Ja, allein'], ['Yes, with help', 'Ja, mit Hilfe'], ['No', 'Nein']]) +
      '<p class="fb-sub">' + L('If not, where did your child stop?', 'Wenn nicht: Wo hat Ihr Kind aufgehört?') + '</p>' + text('stopped_at', L('Where did your child stop?', 'Wo hat Ihr Kind aufgehört?'))) +
    question(q[2], area('feelings', q[2])) +
    question(q[3], choices('used_in_real_life', [['Yes', 'Ja'], ['Not yet', 'Noch nicht']]) +
      '<p class="fb-sub">' + L('If yes, what?', 'Wenn ja: was?') + '</p>' + text('used_what', L('What did your child use?', 'Was hat Ihr Kind verwendet?'))) +
    question(q[4], choices('play_again', [['Yes', 'Ja'], ['Maybe', 'Vielleicht'], ['No', 'Nein']])) +
    question(q[5], choices('worth_paying_for', [
      ['New stories regularly', 'Regelmäßig neue Geschichten'],
      ['Stories about situations we struggle with', 'Geschichten zu Situationen, die uns schwerfallen'],
      ['More languages', 'Mehr Sprachen'],
      ['Works offline, no screen needed', 'Funktioniert offline, ohne Bildschirm'],
      ['Tips for parents', 'Tipps für Eltern'],
      ['I would only use it if free', 'Ich würde es nur kostenlos nutzen']], true)) +
    question(q[6], choices('preferred_format', [
      ['On a phone or tablet, together with an adult', 'Am Handy oder Tablet, gemeinsam mit einem Erwachsenen'],
      ['On a phone or tablet, on their own', 'Am Handy oder Tablet, allein'],
      ['Audio only, without a screen', 'Nur zum Hören, ohne Bildschirm'],
      ['Printed story cards or a picture book', 'Gedruckte Bildkarten oder ein Bilderbuch'],
      ['A mix of these', 'Eine Mischung davon'],
      ['Not at all', 'Gar nicht']])) +
    question(q[7], area('change', q[7])) +
    '<label class="fb-consent"><input type="checkbox" name="may_share" value="yes"><span>' +
      L('It’s OK to share my comments, without my name, to tell others about Chamy.', 'Sie dürfen meine Kommentare ohne meinen Namen weitergeben, um anderen von Chamy zu erzählen.') + '</span></label>' +
    '<p class="fb-sub">' + L('Email (optional, if we may contact you)', 'E-Mail (freiwillig, wenn wir Sie kontaktieren dürfen)') + '</p>' +
    '<input type="email" name="email" autocomplete="email" aria-label="' + L('Email', 'E-Mail') + '">' +
    '<input type="text" name="_gotcha" class="fb-trap" tabindex="-1" autocomplete="off" aria-hidden="true">' +
    '<button type="submit" class="clay-btn primary fb-send">' + L('Send', 'Absenden') + '</button>' +
    '<p class="fb-status" role="status"></p>' +
    '<p class="fb-privacy"><a href="' + L('de/impressum.html', 'impressum.html') + '#datenschutz">' + L('Privacy', 'Datenschutz') + '</a></p>' +
    '</form></div>';
  stories.insertAdjacentElement('afterend', section);

  var open = section.querySelector('.fb-open'), form = section.querySelector('form'), status = section.querySelector('.fb-status');
  open.addEventListener('click', function () {
    form.hidden = !form.hidden;
    open.setAttribute('aria-expanded', String(!form.hidden));
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var send = form.querySelector('.fb-send');
    function failed() {
      send.disabled = false;
      status.textContent = L('That did not work. Please try again, or write to chamy@chamy.kids.', 'Das hat nicht geklappt. Bitte versuchen Sie es noch einmal oder schreiben Sie an chamy@chamy.kids.');
    }
    if (!ENDPOINT) { // not connected yet: never pretend that something was sent
      status.textContent = L('Preview: the form is not connected yet, nothing was sent.', 'Vorschau: Das Formular ist noch nicht verbunden, es wurde nichts gesendet.');
      return;
    }
    var data = new FormData(form);
    data.append('page_language', de ? 'de' : 'en');
    send.disabled = true;
    fetch(ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } }).then(function (r) {
      if (!r.ok) return failed();
      form.hidden = true;
      open.hidden = true;
      section.querySelector('.fb-lead').textContent = L('Thank you! Your answers have arrived.', 'Danke! Ihre Antworten sind angekommen.');
    }, failed);
  });
})();
