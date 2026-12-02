(function () {
  'use strict';

  var KEY = 'amla-paani-v1';

  var WEEKDAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var WEEK_LABEL = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

  var MILESTONES = {
    7: '7 ਦਿਨ ਪੂਰੇ! ਵਾਹ, ਕਮਾਲ!',
    14: '14 ਦਿਨ! ਬਹੁਤ ਵਧੀਆ!',
    21: '21 ਦਿਨ! ਆਦਤ ਬਣ ਗਈ!',
    30: '30 ਦਿਨ! ਤੁਸੀਂ ਕਮਾਲ ਕੀਤਾ!',
    50: '50 ਦਿਨ! ਸ਼ਾਨਦਾਰ!',
    100: '100 ਦਿਨ! ਤੁਸੀਂ ਮਿਸਾਲ ਹੋ!',
    365: '365 ਦਿਨ! ਪੂਰਾ ਸਾਲ!'
  };

  var el = {
    dateLine: document.getElementById('dateLine'),
    prompt: document.getElementById('prompt'),
    mainBtn: document.getElementById('mainBtn'),
    mainBtnText: document.getElementById('mainBtnText'),
    praise: document.getElementById('praise'),
    weekDots: document.getElementById('weekDots'),
    streakLine: document.getElementById('streakLine'),
    undoBtn: document.getElementById('undoBtn'),
    glassWrap: document.getElementById('glassWrap'),
    settingsBtn: document.getElementById('settingsBtn'),
    sheet: document.getElementById('sheet'),
    sheetBackdrop: document.getElementById('sheetBackdrop'),
    closeSheet: document.getElementById('closeSheet'),
    timeInput: document.getElementById('timeInput'),
    icsBtn: document.getElementById('icsBtn'),
    icsHint: document.getElementById('icsHint')
  };

  var state = load();
  var currentDay = dayKey(new Date());

  /* ---------------- storage ---------------- */

  function load() {
    var fresh = { days: {}, reminderTime: '07:00' };
    try {
      var raw = window.localStorage.getItem(KEY);
      if (!raw) return fresh;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return fresh;
      if (parsed.days && typeof parsed.days === 'object') {
        Object.keys(parsed.days).forEach(function (k) {
          if (parsed.days[k]) fresh.days[k] = true;
        });
      }
      if (typeof parsed.reminderTime === 'string' && /^\d{2}:\d{2}$/.test(parsed.reminderTime)) {
        fresh.reminderTime = parsed.reminderTime;
      }
    } catch (e) { /* private mode or bad data: start clean */ }
    return fresh;
  }

  function save() {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) { /* nothing we can do */ }
  }

  /* ---------------- dates ---------------- */

  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function dayKey(d) {
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  function midnight(d) {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  function shift(d, n) {
    var x = midnight(d);
    x.setDate(x.getDate() + n);
    return x;
  }

  function totalDays() {
    return Object.keys(state.days).length;
  }

  function currentStreak() {
    var cur = midnight(new Date());
    if (!state.days[dayKey(cur)]) cur = shift(cur, -1);
    var n = 0;
    while (state.days[dayKey(cur)] && n < 5000) {
      n++;
      cur = shift(cur, -1);
    }
    return n;
  }

  /* ---------------- text ---------------- */

  function streakText(streak, total) {
    if (total === 0) return 'Start today';
    var parts = [];
    if (streak > 0) parts.push(streak + (streak === 1 ? ' day in a row' : ' days in a row'));
    parts.push(total + (total === 1 ? ' day total' : ' days total'));
    return parts.join(' · ');
  }

  function praiseFor(streak, total) {
    if (MILESTONES[streak]) return MILESTONES[streak];
    if (total === 1) return 'ਪਹਿਲਾ ਦਿਨ! ਸ਼ੁਰੂਆਤ ਮੁਬਾਰਕ';
    return 'ਰੋਜ਼ ਦੀ ਆਦਤ ਬਣ ਰਹੀ ਹੈ';
  }

  /* ---------------- render ---------------- */

  function renderWeek(now, done) {
    var today = midnight(now);
    var dow = (today.getDay() + 6) % 7;
    var monday = shift(today, -dow);
    var html = '';

    for (var i = 0; i < 7; i++) {
      var d = shift(monday, i);
      var on = !!state.days[dayKey(d)];
      var cls = 'day';
      if (on) cls += ' on';
      if (i === dow) cls += ' today';
      html += '<div class="' + cls + '"><i></i><span class="lbl">' + WEEK_LABEL[i] + '</span></div>';
    }

    el.weekDots.innerHTML = html;
  }

  function render() {
    var now = new Date();
    var today = dayKey(now);
    var done = !!state.days[today];
    var total = totalDays();
    var streak = currentStreak();

    el.dateLine.textContent = WEEKDAY[now.getDay()] + ', ' + now.getDate() + ' ' + MONTH[now.getMonth()];

    document.body.classList.toggle('is-done', done);

    el.prompt.textContent = done ? 'ਸ਼ਾਬਾਸ਼, ਅੱਜ ਦਾ ਕੰਮ ਪੂਰਾ!' : 'Did you drink amla water today?';
    el.mainBtnText.textContent = done ? 'Done ✓' : 'Yes, I drank it';
    el.mainBtn.disabled = done;
    el.undoBtn.hidden = !done;

    if (done) {
      el.praise.textContent = praiseFor(streak, total);
    } else if (total > 0 && !state.days[dayKey(shift(now, -1))]) {
      el.praise.textContent = 'ਕੱਲ੍ਹ ਨਹੀਂ ਹੋਇਆ — ਕੋਈ ਗੱਲ ਨਹੀਂ, ਅੱਜ ਕਰੀਏ';
    } else {
      el.praise.textContent = '';
    }

    el.streakLine.textContent = streakText(streak, total);

    renderWeek(now, done);
    currentDay = today;
  }

  function celebrate() {
    el.glassWrap.classList.remove('celebrate');
    void el.glassWrap.offsetWidth;
    el.glassWrap.classList.add('celebrate');
    window.setTimeout(function () {
      el.glassWrap.classList.remove('celebrate');
    }, 1400);
  }

  /* ---------------- actions ---------------- */

  el.mainBtn.addEventListener('click', function () {
    var today = dayKey(new Date());
    if (state.days[today]) return;
    state.days[today] = true;
    save();
    celebrate();
    render();
  });

  el.undoBtn.addEventListener('click', function () {
    var today = dayKey(new Date());
    if (!state.days[today]) return;
    delete state.days[today];
    save();
    render();
  });

  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') render();
  });

  window.setInterval(function () {
    if (dayKey(new Date()) !== currentDay) render();
  }, 30000);

  /* ---------------- reminder sheet ---------------- */

  function openSheet() {
    el.timeInput.value = state.reminderTime;
    el.sheet.hidden = false;
    el.sheetBackdrop.hidden = false;
  }

  function closeSheet() {
    el.sheet.hidden = true;
    el.sheetBackdrop.hidden = true;
  }

  el.settingsBtn.addEventListener('click', openSheet);
  el.closeSheet.addEventListener('click', closeSheet);
  el.sheetBackdrop.addEventListener('click', closeSheet);

  el.timeInput.addEventListener('change', function () {
    if (/^\d{2}:\d{2}$/.test(el.timeInput.value)) {
      state.reminderTime = el.timeInput.value;
      save();
    }
  });

  /* ---------------- calendar reminder ---------------- */

  function buildIcs(time) {
    var bits = (time || '07:00').split(':');
    var h = parseInt(bits[0], 10);
    var m = parseInt(bits[1], 10);
    if (isNaN(h) || h < 0 || h > 23) h = 7;
    if (isNaN(m) || m < 0 || m > 59) m = 0;

    var now = new Date();
    var start = '' + now.getFullYear() + pad(now.getMonth() + 1) + pad(now.getDate()) +
      'T' + pad(h) + pad(m) + '00';
    var stamp = '' + now.getUTCFullYear() + pad(now.getUTCMonth() + 1) + pad(now.getUTCDate()) +
      'T' + pad(now.getUTCHours()) + pad(now.getUTCMinutes()) + pad(now.getUTCSeconds()) + 'Z';

    var summary = 'ਆਂਵਲਾ ਪਾਣੀ ਪੀਓ';
    var desc = 'One glass of amla water every morning.';

    return [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Amla Paani//PA',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      'UID:amla-paani-' + now.getTime() + '@local',
      'DTSTAMP:' + stamp,
      'DTSTART:' + start,
      'DURATION:PT15M',
      'RRULE:FREQ=DAILY',
      'SUMMARY:' + summary,
      'DESCRIPTION:' + desc,
      'BEGIN:VALARM',
      'TRIGGER:PT0M',
      'ACTION:DISPLAY',
      'DESCRIPTION:' + summary,
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR',
      ''
    ].join('\r\n');
  }

  el.icsBtn.addEventListener('click', function () {
    var time = el.timeInput.value || state.reminderTime;
    state.reminderTime = time;
    save();

    var blob = new Blob([buildIcs(time)], { type: 'text/calendar;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = 'amla-paani-reminder.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 5000);

    el.icsHint.textContent = 'The file has downloaded. If Calendar doesn\'t open by itself, open the file.';
  });

  /* ---------------- offline cache ---------------- */

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('service-worker.js').catch(function () {});
    });
  }

  render();
})();
