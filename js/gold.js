/* Daily gold medals. The achievement data stays in fields already preserved by store backups. */
(function (root) {
  'use strict';

  var KL = root.KL;
  var store = KL.store;
  var mastery = KL.mastery;
  var DEFAULT_TARGET = 3;
  var HISTORY_DAYS = 7;
  var SYNC_DAYS = 366;
  var DAY_KEY = /^\d{4}-\d{2}-\d{2}$/;

  function targetValue(value) {
    return value === 5 ? 5 : DEFAULT_TARGET;
  }

  function dayOf(when) {
    var date = new Date(when);
    return when && !isNaN(date.getTime()) ? KL.util.dayKey(date) : null;
  }

  function medals(profile) {
    var value = profile.badges.goldMedals;
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  }

  function hasMedal(profile, id) {
    return Object.prototype.hasOwnProperty.call(medals(profile), id);
  }

  function putMedal(profile, id, date) {
    var ledger = medals(profile);
    ledger[id] = date;
    profile.badges.goldMedals = ledger;
  }

  function recoverExistingMedals() {
    var changed = false;
    store.profiles().forEach(function (profile) {
      Object.keys(profile.lessons).forEach(function (id) {
        var record = profile.lessons[id];
        if (!KL.nodes[id] || KL.nodes[id].grade !== profile.grade || record.passed !== true || hasMedal(profile, id)) return;
        // completedAt is the initial completion date. A redo may have passed on a later day.
        putMedal(profile, id, record.runs === 0 ? dayOf(record.completedAt) : null);
        changed = true;
      });
    });
    return changed;
  }

  function counter(value) {
    return Number.isSafeInteger(value) && value > 0 ? value : 0;
  }

  function counts(record) {
    record = record || {};
    return { medals: [], steps: counter(record.steps), reviews: counter(record.reviews),
      lessons: counter(record.lessons), answers: counter(record.answers) };
  }

  function profileDays(profile) {
    var days = {};
    Object.keys(profile.days).forEach(function (day) {
      if (DAY_KEY.test(day)) days[day] = counts(profile.days[day]);
    });
    var ledger = medals(profile);
    Object.keys(ledger).forEach(function (id) {
      var day = ledger[id];
      if (!DAY_KEY.test(day) || !KL.nodes[id] || KL.nodes[id].grade !== profile.grade) return;
      var item = days[day] || (days[day] = counts());
      item.medals.push(id);
    });
    return days;
  }

  function goals(profile) {
    var value = profile.badges.goldGoals;
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  }

  function goalFor(profile, day) {
    var history = goals(profile);
    var effective = Object.keys(history).filter(function (key) { return DAY_KEY.test(key) && key <= day; }).sort().pop();
    return targetValue(history[effective]);
  }

  function setTarget(profile, target) {
    if (target !== 3 && target !== 5) return;
    var history = goals(profile);
    history[KL.util.dayKey(KL.now())] = target;
    profile.badges.goldGoals = history;
    store.save();
  }

  function snapshot() {
    var today = KL.util.dayKey(KL.now());
    return { today: today, profiles: store.profiles().map(function (profile) {
      var local = profileDays(profile);
      var days = {};
      Object.keys(local).filter(function (day) { return day <= today; }).sort().slice(-SYNC_DAYS).forEach(function (day) {
        days[day] = local[day];
      });
      return { id: profile.id, target: goalFor(profile, today), days: days };
    }) };
  }

  var baseSave = store.save;
  store.save = function () {
    if (store.state) recoverExistingMedals();
    return baseSave.apply(store, arguments);
  };

  var baseLoad = store.load;
  store.load = function () {
    var state = baseLoad.apply(store, arguments);
    if (recoverExistingMedals()) baseSave.call(store);
    return state;
  };

  var finish = mastery.finish;
  mastery.finish = function (profile, lessonId) {
    var result = finish.apply(mastery, arguments);
    var node = KL.nodes[lessonId];
    if (result.passed && !result.wasPassed && node && node.grade === profile.grade && !hasMedal(profile, lessonId)) {
      putMedal(profile, lessonId, KL.util.dayKey(KL.now()));
    }
    return result;
  };

  var noteAnswer = KL.guard.noteAnswer;
  KL.guard.noteAnswer = function (profile) {
    noteAnswer.apply(KL.guard, arguments);
    var day = KL.util.dayKey(KL.now());
    var activity = profile.days[day] || (profile.days[day] = { steps: 0, lessons: 0, reviews: 0 });
    activity.answers = counter(activity.answers) + 1;
  };

  KL.gold = { snapshot: snapshot, hasMedal: hasMedal, setTarget: setTarget, parentProfile: function (p) { return parentProfile(p); } };   // parentProfile: one child's gold table (js/parent-layout.js)
  if (!root.document) return;

  var views = KL.views;
  var ui = KL.ui;
  var h = ui.h;
  var bi = ui.bi;
  var GOLD = { vi: 'Cúp Vàng', en: 'Gold cup' };
  var DAILY = { vi: 'Mục tiêu hôm nay', en: 'Today’s goal' };

  function medalIcon(earned) {
    return h('span.gold-medal-icon' + (earned ? '.gold-medal-earned' : ''), { 'aria-hidden': 'true' }, ui.icon('star', 20));
  }

  function activityText(row) {
    if (row.steps + row.reviews + row.lessons + row.answers + (row.quick || 0) === 0 && !row.medals.length) {
      return { vi: 'Chưa ghi nhận hoạt động học', en: 'No learning activity recorded' };
    }
    var vi = [], en = [];
    if (row.quick) { vi.push(row.quick + ' huy chương'); en.push(row.quick + (row.quick === 1 ? ' medal' : ' medals')); }
    if (row.steps) { vi.push(row.steps + ' bước'); en.push(row.steps + (row.steps === 1 ? ' step' : ' steps')); }
    if (row.answers) { vi.push(row.answers + ' lượt trả lời'); en.push(row.answers + (row.answers === 1 ? ' answer' : ' answers')); }
    if (row.reviews) { vi.push(row.reviews + ' lượt ôn'); en.push(row.reviews + (row.reviews === 1 ? ' review' : ' reviews')); }
    if (vi.length) return { vi: vi.join(' · '), en: en.join(' · ') };
    return { vi: 'Đã học', en: 'Learning recorded' };
  }

  function dailyCard(profile) {
    var today = KL.util.dayKey(KL.now());
    var target = goalFor(profile, today);
    var row = profileDays(profile)[today] || counts();
    var total = row.medals.length;
    var reached = total >= target;
    return h('section.card.gold-today', { 'data-view': 'gold-today' }, [
      h('div.gold-today-heading', null, [
        bi(DAILY, 'h2'),
        h('strong.gold-count', { text: total + ' / ' + target })
      ]),
      h('div.gold-medal-track', { 'aria-hidden': 'true' }, Array.from({ length: target }, function (_, index) {
        return medalIcon(index < total);
      })),
      bi(reached ? { vi: 'Đạt mục tiêu Cúp Vàng hôm nay!', en: 'You reached today’s gold cup goal!' } :
        { vi: 'Mục tiêu Cúp Vàng: mỗi bài Đã vững được một cúp.', en: 'Gold cup goal: one cup for each lesson you pass.' }, 'p')
    ]);
  }

  function dateCell(day, today) {
    if (day === today) return bi({ vi: 'Hôm nay', en: 'Today' }, 'strong');
    var parts = day.split('-');
    return h('time', { datetime: day }, bi({ vi: parts[2] + '/' + parts[1], en: parts[1] + '/' + parts[2] }));
  }

  function daysTable(profile) {
    var date = KL.now();
    var today = KL.util.dayKey(date);
    var days = profileDays(profile);
    var rows = [];
    for (var index = 0; index < HISTORY_DAYS; index++) {
      var day = KL.util.dayKey(date);
      var row = days[day] || counts();
      row.quick = KL.quickGold ? KL.quickGold.countOn(profile, day) : 0;
      var target = goalFor(profile, day);
      rows.push(h('tr', { 'data-gold-day': day }, [
        h('th', { scope: 'row' }, dateCell(day, today)),
        h('td', null, [
          h('strong.gold-count', { text: row.medals.length + ' / ' + target }),
          row.medals.length ? h('ul.gold-lesson-list', null, row.medals.map(function (id) {
            return h('li', null, bi(KL.nodes[id].title));
          })) : null
        ]),
        h('td', null, bi(activityText(row)))
      ]));
      date.setDate(date.getDate() - 1);
    }
    return h('div.table-scroll', null, h('table.ptable', null, [
      h('thead', null, h('tr', null, [
        h('th', { scope: 'col' }, bi({ vi: 'Ngày', en: 'Day' })),
        h('th', { scope: 'col' }, bi(GOLD)),
        h('th', { scope: 'col' }, bi({ vi: 'Hoạt động học', en: 'Learning activity' }))
      ])),
      h('tbody', null, rows)
    ]));
  }

  function parentProfile(profile) {
    var today = KL.util.dayKey(KL.now());
    var current = goalFor(profile, today);
    var tableHost = h('div', null, daysTable(profile));
    var status = h('span.gold-target-status.muted.small', { role: 'status' });
    var select = h('select.gold-target-select', { onchange: function (event) {
      setTarget(profile, Number(event.target.value));
      ui.clear(tableHost);
      tableHost.appendChild(daysTable(profile));
      ui.clear(status);
      status.appendChild(bi({ vi: 'Đã lưu mục tiêu.', en: 'Goal saved.' }));
    } }, [3, 5].map(function (n) {
      return h('option', { value: n, selected: n === current }, String(n));
    }));
    return h('section.gold-parent-profile', { 'data-gold-profile': profile.id }, [
      h('div.gold-parent-heading', null, [
        h('h3', { text: profile.name }),
        h('label.gold-target', null, [bi({ vi: 'Mục tiêu Cúp/ngày', en: 'Daily gold cup goal' }), select]),
        status
      ]),
      tableHost
    ]);
  }

  var showHome = views.home;
  views.home = function (main) {
    showHome.apply(views, arguments);
    var home = main.querySelector('.home');
    var profile = store.active();
    if (!home || !profile) return;
    home.insertBefore(dailyCard(profile), home.querySelector('.home-top'));
    Array.from(home.querySelectorAll('.lesson-card[data-lesson]')).forEach(function (card) {
      if (!hasMedal(profile, card.getAttribute('data-lesson'))) return;
      var meta = card.querySelector('.lesson-meta');
      meta.appendChild(bi(GOLD, 'span', 'chip gold-chip'));
    });
  };

  var showLesson = views.lesson;
  views.lesson = function (main, params) {
    showLesson.apply(views, arguments);
    var done = main.querySelector('[data-view="lesson-done"]');
    var profile = store.active();
    if (!done || !profile || !hasMedal(profile, params.id)) return;
    var today = KL.util.dayKey(KL.now());
    var newToday = medals(profile)[params.id] === today;
    done.insertBefore(h('div.gold-finish', null, [medalIcon(true), bi(newToday ?
      { vi: 'Con đã nhận Cúp Vàng hôm nay!', en: 'You earned this gold cup today!' } :
      { vi: 'Bài này đã có Cúp Vàng.', en: 'You already earned a gold cup for this lesson.' }, 'strong')]), done.querySelector('.big-number-line'));
  };

  var showParent = views.parent;
  views.parent = function (main) {
    showParent.apply(views, arguments);
    var page = main.querySelector('[data-view="parent"]');
    if (!page) return;
    var report = h('section.card.gold-parent', { 'data-view': 'gold-report' }, [
      bi({ vi: 'Cúp Vàng và Huy chương Vàng · 7 ngày gần nhất', en: 'Gold cups and gold medals · last 7 days' }, 'h2'),
      store.profiles().map(parentProfile)
    ]);
    if (KL.goldSync && KL.goldSync.panel) {
      var syncPanel = KL.goldSync.panel();
      if (syncPanel) report.appendChild(syncPanel);
    }
    page.insertBefore(report, page.children[1] || null);
  };
})(typeof window !== 'undefined' ? window : globalThis);
