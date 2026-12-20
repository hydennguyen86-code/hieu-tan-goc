/* Huy chương Vàng tức thì: thưởng ngay cho từng việc nhỏ trong bài, không đợi hết 7 bước.
 *   +1 khi trả lời xong một câu hỏi (câu "vì sao", luyện tập, thực tế)  -> khoá: <lesson>|q|<qid>
 *   +1 khi xong một bước (đoán thử, khám phá, ...)                        -> khoá: <lesson>|s|<step>
 *   Làm lại phần luyện tập: chỉ câu đúng NGAY lần đầu mới được thêm huy chương -> khoá: <lesson>|q|<qid>|r<run>
 *   Thi thử (js/mock-exams.js): +1 mỗi câu đúng                       -> khoá: exam:<id>|q|<qid> (câu mượn: khoá của bài gốc <lesson>|q|<qid>)
 *                               +5 khi nộp đề có ít nhất nửa số câu   -> khoá: exam:<id>|done|1..5 (một lần)
 * Mỗi khoá chỉ thưởng một lần, nên không "cày" lại được. Bấm bừa vẫn bị khoá câu (guard.js) như cũ.
 * Sổ huy chương nằm trong profile.badges.quickGold = { khoá: 'YYYY-MM-DD' }, nên đi theo file sao lưu.
 * Cúp Vàng (gold.js, mỗi bài Đã vững) và mã đồng bộ gia đình không đổi.
 */
(function (root) {
  'use strict';

  var KL = root.KL;
  var M = KL.mastery;
  var DAY_KEY = /^\d{4}-\d{2}-\d{2}$/;
  var listeners = [];

  function ledger(profile) {
    var value = profile.badges.quickGold;
    if (!value || typeof value !== 'object' || Array.isArray(value)) value = profile.badges.quickGold = {};
    return value;
  }
  function has(profile, key) { return Object.prototype.hasOwnProperty.call(ledger(profile), key); }

  function award(profile, key, info) {
    if (has(profile, key)) return false;
    ledger(profile)[key] = KL.util.dayKey(KL.now());
    info.key = key;
    info.profile = profile;
    info.total = forLesson(profile, info.lessonId);
    listeners.forEach(function (fn) { try { fn(info); } catch (e) { /* phần thưởng không được làm hỏng bài học */ } });
    return true;
  }

  function countOn(profile, day) {
    var l = ledger(profile);
    return Object.keys(l).filter(function (k) { return l[k] === day && DAY_KEY.test(l[k]); }).length;
  }
  function today(profile) { return countOn(profile, KL.util.dayKey(KL.now())); }
  function forLesson(profile, lessonId) {
    var prefix = lessonId + '|';
    return Object.keys(ledger(profile)).filter(function (k) { return k.indexOf(prefix) === 0 && k.indexOf('|r') < 0; }).length;
  }
  /** Số huy chương tối đa ở lần học đầu của một bài: 7 bước + mọi câu hỏi. */
  function possible(lessonId) {
    var lesson = KL.lessons[lessonId];
    if (!lesson) {
      var meta = KL.lessonMeta && KL.lessonMeta[lessonId];
      return meta ? KL.STEPS.length + (meta.checks || 0) + (meta.practice || 0) + (meta.apply || 0) : 0;
    }
    var checks = 0;
    ((lesson.steps.why && lesson.steps.why.blocks) || []).forEach(function (b) { if (b.type === 'check') checks++; });
    return KL.STEPS.length + checks + M.scoredQuestions(lesson).length;
  }

  var recordAnswer = M.recordAnswer;
  M.recordAnswer = function (profile, lessonId, bucket, qid, result) {
    var rec = profile.lessons[lessonId];
    var map = rec && (bucket === 'checks' ? rec.checks : rec.answers);
    var wasDone = !!(map && map[qid] && map[qid].done);
    var answer = recordAnswer.apply(M, arguments);
    if (answer.done && !wasDone) {
      var run = (profile.lessons[lessonId] && profile.lessons[lessonId].runs) || 0;
      var info = { kind: 'question', lessonId: lessonId, first: answer.first === true, why: bucket === 'checks', own: !!answer.open };   // own: an answer in the child's own words (self-checked)
      if (!run || bucket === 'checks') award(profile, lessonId + '|q|' + qid, info);
      else if (info.first) award(profile, lessonId + '|q|' + qid + '|r' + run, info);
    }
    return answer;
  };

  var stepDone = M.stepDone;
  M.stepDone = function (profile, lessonId, step) {
    var was = M.isStepDone(profile, lessonId, step);
    var out = stepDone.apply(M, arguments);
    if (!was && M.isStepDone(profile, lessonId, step)) award(profile, lessonId + '|s|' + step, { kind: 'step', lessonId: lessonId, step: step });
    return out;
  };

  KL.quickGold = {
    onAward: function (fn) { listeners.push(fn); },
    has: has, countOn: countOn, today: today, forLesson: forLesson, possible: possible,
    /** For other reward sources (mock exams). info.silent = no pop-up per medal (the caller shows one celebration). */
    award: function (profile, key, info) { return award(profile, key, info || {}); }
  };
  if (!root.document) return;

  /* ---------------- Giao diện: hiệu ứng, tiếng chuông, bộ đếm ---------------- */
  var doc = root.document;
  var ui = KL.ui, h = ui.h, bi = ui.bi, views = KL.views;
  var SOUND_KEY = 'kl.quickGold.sound';
  var MEDAL_SVG = '<svg viewBox="0 0 64 64" aria-hidden="true">' +
    '<path d="M20 2h10l6 20h-10z" fill="#2563eb"/><path d="M44 2H34l-6 20h10z" fill="#dc2626"/>' +
    '<circle cx="32" cy="40" r="20" fill="#f59e0b" stroke="#92400e" stroke-width="3"/>' +
    '<circle cx="32" cy="40" r="13" fill="#fcd34d" stroke="#b45309" stroke-width="2"/>' +
    '<path d="M32 31l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L32 45.8l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z" fill="#b45309"/></svg>';

  var PRAISE = [
    { vi: 'Giỏi lắm!', en: 'Great job!' }, { vi: 'Chính xác!', en: 'Exactly right!' },
    { vi: 'Con hiểu rồi đó!', en: 'You’ve got it!' }, { vi: 'Tuyệt vời!', en: 'Awesome!' },
    { vi: 'Tiếp tục nhé!', en: 'Keep going!' }, { vi: 'Siêu quá!', en: 'Super!' }
  ];
  var FIRST = { vi: 'Đúng ngay lần đầu!', en: 'Right on the first try!' };
  var FIXED = { vi: 'Sửa sai thành công!', en: 'You fixed it!' };
  var OWN = { vi: 'Con đã tự trả lời!', en: 'You answered in your own words!' };

  function medal(cls) {
    var el = h('span.qg-medal' + (cls ? '.' + cls : ''));
    el.innerHTML = MEDAL_SVG;
    return el;
  }

  function soundOn() {
    try { return root.localStorage.getItem(SOUND_KEY) !== 'off'; } catch (e) { return true; }
  }
  function setSound(on) {
    try { root.localStorage.setItem(SOUND_KEY, on ? 'on' : 'off'); } catch (e) { /* trình duyệt chặn lưu thì thôi */ }
  }

  var audio = null;
  function chime(big) {
    if (!soundOn()) return;
    try {
      var AC = root.AudioContext || root.webkitAudioContext;
      if (!AC) return;
      audio = audio || new AC();
      if (audio.state === 'suspended') audio.resume();
      var t0 = audio.currentTime;
      (big ? [659, 784, 988, 1319] : [784, 1175]).forEach(function (freq, i) {
        var osc = audio.createOscillator(), gain = audio.createGain(), at = t0 + i * 0.09;
        osc.type = 'triangle';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.0001, at);
        gain.gain.exponentialRampToValueAtTime(0.18, at + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.35);
        osc.connect(gain); gain.connect(audio.destination);
        osc.start(at); osc.stop(at + 0.4);
      });
    } catch (e) { /* không có âm thanh vẫn học được */ }
  }

  function stepName(step) {
    var name = KL.t('step_' + step);
    return { vi: name.vi.replace(/\?$/, ''), en: name.en.replace(/\?$/, '') };
  }

  var queue = [], busy = false, live = null;
  function liveRegion() {
    if (live && live.isConnected) return live;
    live = h('div.qg-live', { 'aria-live': 'polite', role: 'status' });
    doc.body.appendChild(live);
    return live;
  }

  function show(info) {
    busy = true;
    var praise = info.kind === 'bonus' ? info.praise : info.kind === 'step'
      ? { vi: 'Xong bước ' + stepName(info.step).vi + '!', en: 'Step done: ' + stepName(info.step).en + '!' }
      : info.own ? OWN : info.first ? FIRST : (info.why ? PRAISE[Math.floor(Math.random() * PRAISE.length)] : FIXED);
    var sparks = Array.from({ length: 10 }, function (_, i) {
      var s = h('span.qg-spark');
      s.style.setProperty('--a', (i * 36) + 'deg');
      return s;
    });
    var pop = h('div.qg-pop' + (info.kind === 'step' ? '.qg-pop-step' : ''), { 'aria-hidden': 'true' }, [
      h('div.qg-burst', null, sparks), medal('qg-medal-big'),
      h('div.qg-plus', { text: '+' + (info.plus || 1) }), bi(praise, 'div', 'qg-praise')
    ]);
    doc.body.appendChild(pop);
    var region = liveRegion();
    ui.clear(region);
    region.appendChild(bi({ vi: '+' + (info.plus || 1) + ' Huy chương Vàng. ' + praise.vi, en: '+' + (info.plus || 1) + ' gold medal' + ((info.plus || 1) > 1 ? 's' : '') + '. ' + praise.en }));
    chime(info.kind !== 'question');
    if (info.kind !== 'bonus') bumpCounters(info);
    root.setTimeout(function () {
      pop.remove();
      busy = false;
      if (queue.length) show(queue.shift());
    }, 1300);
  }

  KL.quickGold.onAward(function (info) {
    if (info.profile !== KL.store.active()) return;
    if (info.silent) { bumpCounters(info); return; }
    if (busy) queue.push(info); else show(info);
  });
  /** One big pop for many medals at once (end of a mock exam). praise: Bi. */
  KL.quickGold.celebrate = function (n, praise) {
    if (!(n > 0)) return;
    var info = { kind: 'bonus', plus: n, praise: praise };
    if (busy) queue.push(info); else show(info);
  };

  function counterText(profile, lessonId) {
    var max = possible(lessonId), got = forLesson(profile, lessonId);
    return max ? got + '/' + max : String(got);
  }

  function bumpCounters(info) {
    Array.from(doc.querySelectorAll('.qg-counter[data-lesson="' + info.lessonId + '"]')).forEach(function (el) {
      el.querySelector('.qg-count').textContent = counterText(info.profile, info.lessonId);
      el.classList.remove('qg-bump');
      void el.offsetWidth;
      el.classList.add('qg-bump');
    });
    Array.from(doc.querySelectorAll('.qg-today-count')).forEach(function (el) { el.textContent = String(today(info.profile)); });
  }

  function soundButton() {
    var btn = h('button.icon-btn.qg-sound', { type: 'button' });
    function paint() {
      btn.textContent = soundOn() ? '🔊' : '🔇';
      btn.setAttribute('aria-label', soundOn() ? 'Tắt tiếng chuông / Mute' : 'Bật tiếng chuông / Unmute');
      btn.setAttribute('aria-pressed', soundOn() ? 'true' : 'false');
    }
    btn.addEventListener('click', function () { setSound(!soundOn()); paint(); if (soundOn()) chime(false); });
    paint();
    return btn;
  }

  var showLesson = views.lesson;
  views.lesson = function (main, params) {
    showLesson.apply(views, arguments);
    var profile = KL.store.active(), id = params.id;
    if (!profile || !KL.lessons[id]) return;
    var bar = main.querySelector('.lesson-titlebar');
    if (bar && !main.querySelector('[data-view="lesson-locked"]')) {
      bar.appendChild(h('div.qg-bar', null, [
        h('div.qg-counter', { 'data-lesson': id, title: 'Huy chương Vàng của bài này / Gold medals in this lesson' }, [
          medal(), h('strong.qg-count', { text: counterText(profile, id) })
        ]),
        soundButton()
      ]));
    }
    var done = main.querySelector('[data-view="lesson-done"]');
    if (done) {
      var got = forLesson(profile, id);
      done.insertBefore(h('div.qg-done', null, [medal('qg-medal-big'),
        bi({ vi: 'Con đã nhận ' + got + ' Huy chương Vàng trong bài này!', en: 'You earned ' + got + ' gold medals in this lesson!' }, 'strong')]),
        done.querySelector('.big-number-line'));
    }
  };

  var showHome = views.home;
  views.home = function (main) {
    showHome.apply(views, arguments);
    var profile = KL.store.active();
    var card = main.querySelector('[data-view="gold-today"]');
    if (!profile || !card) return;
    card.insertBefore(h('div.qg-today', null, [
      medal('qg-medal-big'),
      h('div', null, [
        h('strong.qg-today-count', { text: String(today(profile)) }),
        bi({ vi: 'Huy chương Vàng hôm nay', en: 'gold medals today' }, 'span'),
        bi({ vi: 'Mỗi câu đúng, mỗi bước xong: +1 ngay!', en: 'Every right answer, every step: +1 right away!' }, 'p', 'muted small')
      ])
    ]), card.firstChild);
  };
})(typeof window !== 'undefined' ? window : globalThis);
