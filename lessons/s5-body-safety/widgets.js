/* s5-body-safety/trust-hand: 2-screen gentle interactive widget ("Bàn tay tin cậy và đèn chạm").
 * Screen 1: pick 5 trusted adults from 8 character cards; rejects unsafe/unsuitable picks gently.
 * Screen 2: sort 4 everyday situations into Green (safe), Yellow (confusing), Red (unsafe). Only the first choice of a
 *   situation counts in a round; the safe advice is always shown right after that choice, right or not. All 4 right in one
 *   round finishes the screen; otherwise the child plays the 4 again. Red for a Yellow situation is praised as careful.
 * Pure model exposed on KL.widgets['s5-body-safety/trust-hand'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', GREEN = '#15803d', SLATE = '#475569';

  /* Interleaved trusted & untrusted cards so clicking all cards in order never auto-completes pick-trust. */
  var PEOPLE = [
    { id: 'parents', label: { vi: 'Bố hoặc mẹ', en: 'Mom or Dad' }, trusted: true },
    { id: 'online', label: { vi: 'Bạn quen trên mạng', en: 'Online game contact' }, trusted: false,
      why: { vi: 'Người quen trên mạng không biết rõ ngoài đời; con hãy chọn lại 5 người lớn tin cậy nhé.', en: 'Online contacts are not verified real-life adults; please pick your 5 trusted adults again.' } },
    { id: 'grandparent', label: { vi: 'Ông hoặc bà', en: 'Grandparent' }, trusted: true },
    { id: 'park', label: { vi: 'Người mới gặp ở công viên', en: 'Stranger met at a park' }, trusted: false,
      why: { vi: 'Người mới gặp chưa phải người lớn gia đình biết rõ; con hãy chọn lại 5 người tin cậy nhé.', en: 'Someone just met is not a trusted adult your family knows well; try picking again.' } },
    { id: 'teacher', label: { vi: 'Thầy / cô giáo', en: 'School teacher' }, trusted: true },
    { id: 'anon', label: { vi: 'Tài khoản lạ nhắn tin', en: 'Unknown messaging account' }, trusted: false,
      why: { vi: 'Tài khoản lạ trên mạng không thuộc bàn tay tin cậy; con hãy chọn lại 5 người tin cậy nhé.', en: 'An unknown online account never belongs on your trusted hand; try picking again.' } },
    { id: 'nurse', label: { vi: 'Cô y tế trường', en: 'School nurse' }, trusted: true },
    { id: 'aunt', label: { vi: 'Cô / chú ruột gần gũi', en: 'Close aunt or uncle' }, trusted: true }
  ];

  /* say[color] = the line shown after that first choice: every one carries the safe advice */
  var GREEN_CHECK = {
    vi: 'Hỏi lại cho chắc là tốt. Việc này làm công khai, có thầy cô biết, nên là Đèn Xanh.',
    en: 'It is fine to check. This is done openly and teachers know, so it is Green.'
  };
  var SCENARIOS = [
    {
      id: 'doctor',
      text: { vi: 'Cô y tá đo chiều cao, cân nặng cho cả lớp ở phòng y tế trường', en: 'The school nurse measures height and weight for the class at the clinic' },
      color: 'green',
      say: {
        green: { vi: 'Đúng, Đèn Xanh. Việc này làm công khai ở trường, thầy cô và bố mẹ đều biết.', en: 'Right, Green. This is done openly at school, and teachers and parents know.' },
        yellow: GREEN_CHECK,
        red: GREEN_CHECK
      }
    },
    {
      id: 'hug',
      text: { vi: 'Bạn cùng lớp cứ cù lét mãi dù con đã nói dừng lại', en: 'A classmate keeps tickling you even after you asked them to stop' },
      color: 'yellow',
      say: {
        yellow: { vi: 'Đúng, Đèn Vàng. Con đã nói dừng mà vẫn thấy khó chịu thì con lùi ra và nhờ thầy cô hoặc bố mẹ.', en: 'Right, Yellow. You said stop and still feel uneasy, so step away and ask a teacher or parent.' },
        red: { vi: 'Con cẩn thận như vậy là tốt. Chuyện này thường là Đèn Vàng: con lùi ra và hỏi người lớn tin cậy. Nếu con sợ, cứ làm như Đèn Đỏ.', en: 'It is good to be careful. This is usually Yellow: step back and ask a trusted adult. If you are scared, act as for Red.' },
        green: { vi: 'Con thấy khó chịu thì đây là Đèn Vàng. Con lùi ra và nhờ người lớn tin cậy giúp. Con thử lại ở lượt sau nhé.', en: 'It makes you uneasy, so this one is Yellow. Step back and ask a trusted adult for help. Try it again next round.' }
      }
    },
    {
      id: 'swimsuit',
      text: { vi: 'Ai đó đòi xem vùng đồ bơi che và dặn đừng nói với ai', en: 'Someone asks to see your swimsuit area and says to tell nobody' },
      color: 'red',
      say: {
        red: { vi: 'Đúng, Đèn Đỏ. Con nói "Không", rời đi và kể ngay cho người lớn tin cậy. Đó không bao giờ là lỗi của con.', en: 'Right, Red. Say "No", leave and tell a trusted adult right away. It is never your fault.' }
      },
      no: { vi: 'Chuyện này là Đèn Đỏ. Con nói "Không", rời đi và kể ngay cho người lớn tin cậy. Đó không bao giờ là lỗi của con. Con thử lại ở lượt sau nhé.', en: 'This one is Red. Say "No", leave and tell a trusted adult right away. It is never your fault. Try it again next round.' }
    },
    {
      id: 'photo',
      text: { vi: 'Một người hay nhắn tin cho con, dặn xoá tin nhắn để bố mẹ không biết', en: 'Someone keeps messaging you and says to delete the messages so your parents never know' },
      color: 'red',
      say: {
        red: { vi: 'Đúng, Đèn Đỏ. Con không trả lời nữa, giữ lại tin nhắn và đưa bố mẹ xem. Đó không bao giờ là lỗi của con.', en: 'Right, Red. Stop replying, keep the messages and show your parents. It is never your fault.' }
      },
      no: { vi: 'Chuyện này là Đèn Đỏ. Con không trả lời nữa, giữ lại tin nhắn và đưa bố mẹ xem ngay. Đó không bao giờ là lỗi của con. Con thử lại ở lượt sau nhé.', en: 'This one is Red. Stop replying, keep the messages and show your parents right away. It is never your fault. Try it again next round.' }
    }
  ];

  function personById(id) {
    for (var i = 0; i < PEOPLE.length; i++) if (PEOPLE[i].id === id) return PEOPLE[i];
    return null;
  }
  function scenarioById(id) {
    for (var i = 0; i < SCENARIOS.length; i++) if (SCENARIOS[i].id === id) return SCENARIOS[i];
    return null;
  }

  var model = {
    PEOPLE: PEOPLE,
    SCENARIOS: SCENARIOS,
    personById: personById,
    scenarioById: scenarioById,
    isTrusted: function (id) {
      var p = personById(id);
      return Boolean(p && p.trusted);
    },
    handComplete: function (pickedIds) {
      if (!Array.isArray(pickedIds)) return false;
      var uniq = [];
      for (var i = 0; i < pickedIds.length; i++) {
        if (model.isTrusted(pickedIds[i]) && uniq.indexOf(pickedIds[i]) < 0) uniq.push(pickedIds[i]);
      }
      return uniq.length === 5;
    },
    checkScenario: function (id, color) {
      var s = scenarioById(id);
      return Boolean(s && s.color === color);
    },
    /** The line shown after the first choice of a situation */
    advice: function (id, color) {
      var s = scenarioById(id);
      return s.say[color] || s.no;
    },
    /** first = { scenarioId: colour chosen first in this round }: how many are right */
    roundScore: function (first) {
      return SCENARIOS.filter(function (s) { return Boolean(first && first[s.id] === s.color); }).length;
    },
    allScenariosSolved: function (first) {
      return model.roundScore(first) === SCENARIOS.length;
    },
    handSvg: function (count) {
      var S = KL.svg;
      var xs = [54, 122, 200, 278, 346];
      var bars = '';
      for (var i = 0; i < 5; i++) {
        var on = i < count;
        bars += '<rect class="finger-slot" x="' + (xs[i] - 24) + '" y="32" width="48" height="86" rx="22" fill="' + (on ? '#dcfce7' : '#f1f5f9') + '" stroke="' + (on ? GREEN : '#94a3b8') + '" stroke-width="3"/>' +
          '<text x="' + xs[i] + '" y="84" text-anchor="middle" font-size="23" font-weight="800" fill="' + (on ? GREEN : SLATE) + '">' + (i + 1) + '</text>';
      }
      return '<rect x="12" y="12" width="376" height="176" rx="14" fill="#f0f9ff" stroke="#38bdf8" stroke-width="2.5"/>' +
        bars +
        S.t(200, 156, 'Đã chọn ' + count + '/5 người tin cậy', 'Picked ' + count + '/5 trusted adults', { size: 23, weight: 800, fill: INK });
    }
  };

  function setBi(el, bi) {
    KL.ui.clear(el);
    el.appendChild(KL.i18n.node(bi));
  }

  function trustHand(host, ctx) {
    var S = KL.svg, h = KL.ui.h;
    var st = {
      tab: 'hand',
      picked: [],
      handMsg: { vi: 'Chọn 5 người lớn đáng tin cậy cho bàn tay bảo vệ của con.', en: 'Pick 5 trusted adults for your safety hand.' },
      scId: SCENARIOS[0].id,
      first: {},     // situation -> colour chosen first in this round
      doneSet: {}
    };

    function doneOnce(id) {
      if (st.doneSet[id]) return;
      st.doneSet[id] = true;
      if (ctx && ctx.done) ctx.done(id);
    }

    KL.ui.addStyle('s5-body-safety',
      '.s5bs-lab .wk-seg{display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:.6rem}' +
      '.s5bs-lab .wk-btn{min-height:44px;font-weight:700}' +
      '.s5bs-lab .s5bs-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem;margin:.6rem 0}' +
      '.s5bs-lab .s5bs-choices{margin:.6rem 0}' +
      '.s5bs-lab .wk-btn[aria-disabled="true"]:not([aria-pressed="true"]){opacity:.55;cursor:default}' +
      '.s5bs-ok{border-color:#16a34a !important;background:#f0fdf4 !important}');

    /* The buttons are built once and only repainted, so the keyboard focus stays where the child is. */
    function button(data, label, press) {
      var attrs = { type: 'button', onclick: press };
      Object.keys(data).forEach(function (k) { attrs[k] = data[k]; });
      var b = h('button.wk-btn', attrs);
      setBi(b, label);
      return b;
    }
    function on(b, yes) { b.setAttribute('aria-pressed', yes ? 'true' : 'false'); }

    var tabs = [
      { id: 'hand', label: { vi: 'Màn 1: Bàn tay tin cậy', en: 'Screen 1: Trusted hand' } },
      { id: 'light', label: { vi: 'Màn 2: Đèn chạm', en: 'Screen 2: Touch lights' } }
    ].map(function (t) {
      return { id: t.id, el: button({ 'data-tab': t.id }, t.label, function () { st.tab = t.id; paint(); }) };
    });

    var svg = S.create(400, 200, { alt: { vi: 'Bàn tay 5 ngón người lớn đáng tin cậy', en: 'Five-finger trusted adults hand' } });
    svg.setAttribute('data-role', 'picture');
    var people = PEOPLE.map(function (p) {
      return { id: p.id, el: button({ 'data-person': p.id }, p.label, function () { pickPerson(p); }) };
    });
    var handBody = h('div', { 'data-role': 'hand-body' }, [svg, h('div.s5bs-grid.wk-seg', { 'data-role': 'people' }, people.map(function (p) { return p.el; }))]);

    var cardEl = h('div.wk-readout', { 'data-role': 'scenario-text' });
    var cases = SCENARIOS.map(function (s, i) {
      return { id: s.id, el: button({ 'data-scenario': s.id }, { vi: 'Tình huống ' + (i + 1), en: 'Case ' + (i + 1) }, function () { st.scId = s.id; paint(); }) };
    });
    var colors = [
      { id: 'green', label: { vi: 'Đèn Xanh (An toàn)', en: 'Green (Safe)' } },
      { id: 'yellow', label: { vi: 'Đèn Vàng (Khó hiểu)', en: 'Yellow (Confusing)' } },
      { id: 'red', label: { vi: 'Đèn Đỏ (Không an toàn)', en: 'Red (Unsafe)' } }
    ].map(function (c) {
      return { id: c.id, el: button({ 'data-color': c.id }, c.label, function () { pickColor(c.id); }) };
    });
    var lightBody = h('div', { 'data-role': 'light-body' }, [
      h('div.s5bs-grid.wk-seg', { 'data-role': 'scenarios' }, cases.map(function (c) { return c.el; })),
      cardEl,
      h('div.s5bs-choices.wk-seg', { 'data-role': 'light-choices' }, colors.map(function (c) { return c.el; }))
    ]);

    var msgEl = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var nextBtn = button({ 'data-role': 'next-case' }, { vi: 'Tình huống tiếp theo', en: 'Next case' }, function () { st.scId = nextOpen() || st.scId; paint(); toLights(); });
    var againBtn = button({ 'data-role': 'again' }, { vi: 'Làm lại cả 4', en: 'Play all 4 again' }, function () { st.first = {}; st.scId = SCENARIOS[0].id; paint(); toLights(); });
    var roundEl = h('div.wk-readout', { 'data-role': 'round' });
    var foot = h('div.wk-controls', { 'data-role': 'foot' }, [nextBtn, againBtn]);

    host.appendChild(h('div.s5bs-lab', null, [
      h('div.wk-seg', { role: 'group', 'data-role': 'tabs' }, tabs.map(function (t) { return t.el; })),
      handBody, lightBody, msgEl, foot, roundEl
    ]));

    /** The button just pressed may have gone: the keyboard goes on from the three lights */
    function toLights() { colors[0].el.focus(); }
    /** The next situation not answered in this round, after the one on screen; null when all 4 are answered */
    function nextOpen() {
      var at = SCENARIOS.indexOf(scenarioById(st.scId));
      for (var i = 1; i <= SCENARIOS.length; i++) {
        var s = SCENARIOS[(at + i) % SCENARIOS.length];
        if (!st.first[s.id]) return s.id;
      }
      return null;
    }

    function pickPerson(p) {
      if (!p.trusted) {
        st.picked = [];
        st.handMsg = p.why;
        paint();
        return;
      }
      var idx = st.picked.indexOf(p.id);
      if (idx >= 0) st.picked.splice(idx, 1);
      else st.picked.push(p.id);
      if (model.handComplete(st.picked)) {
        doneOnce('pick-trust');
        st.handMsg = {
          vi: 'Đủ 5 người rồi. Đây chỉ là ví dụ: ngoài đời con tự chọn. Ai làm con không yên tâm thì con đổi người khác. Giờ con mở Màn 2 nhé.',
          en: 'That makes 5. This is only an example: in real life you choose. If someone makes you uneasy, pick another person. Now open Screen 2.'
        };
      } else {
        st.handMsg = { vi: 'Đã chọn ' + st.picked.length + '/5 người lớn đáng tin cậy.', en: 'Selected ' + st.picked.length + '/5 trusted adults.' };
      }
      paint();
    }

    function pickColor(color) {
      if (st.first[st.scId]) return;   // only the first choice counts in a round
      st.first[st.scId] = color;
      if (model.checkScenario(st.scId, color)) doneOnce('sort-one');
      if (model.allScenariosSolved(st.first)) doneOnce('sort-all');
      paint();
    }

    function roundText() {
      var n = Object.keys(st.first).length, ok = model.roundScore(st.first);
      if (n < 4) return { vi: 'Lượt này đã xem ' + n + '/4 tình huống.', en: 'Seen ' + n + '/4 cases this round.' };
      if (ok === 4) return { vi: 'Con xếp khớp cả 4 ngay lần đầu!', en: 'You matched all 4 on your first choice!' };
      return { vi: 'Lượt này khớp ' + ok + '/4. Con bấm Làm lại cả 4 để thử thêm nhé.', en: 'This round: ' + ok + '/4 matched. Press Play all 4 again for another try.' };
    }

    function paint() {
      var light = st.tab === 'light', cur = scenarioById(st.scId), chosen = st.first[cur.id];
      tabs.forEach(function (t) { on(t.el, st.tab === t.id); });
      handBody.hidden = light; lightBody.hidden = !light; foot.hidden = !light; roundEl.hidden = !light;

      svg.innerHTML = model.handSvg(st.picked.length);
      people.forEach(function (p) {
        var yes = st.picked.indexOf(p.id) >= 0;
        on(p.el, yes);
        p.el.className = 'wk-btn' + (yes ? ' s5bs-ok' : '');
      });

      setBi(cardEl, cur.text);
      cases.forEach(function (c) {
        on(c.el, st.scId === c.id);
        c.el.className = 'wk-btn' + (model.checkScenario(c.id, st.first[c.id]) ? ' s5bs-ok' : '');
      });
      colors.forEach(function (c) {
        on(c.el, chosen === c.id);
        c.el.setAttribute('aria-disabled', chosen ? 'true' : 'false');
      });
      nextBtn.hidden = !(chosen && nextOpen());
      againBtn.hidden = Boolean(nextOpen());
      setBi(roundEl, roundText());

      if (!light) setBi(msgEl, st.handMsg);
      else if (chosen) setBi(msgEl, model.advice(cur.id, chosen));
      else setBi(msgEl, { vi: 'Con đọc tình huống rồi chọn một đèn. Mỗi lượt tính lần chọn đầu tiên.', en: 'Read the case, then choose a light. Your first choice counts in each round.' });
    }

    paint();
    return { destroy: function () {} };
  }

  trustHand.model = model;
  KL.registerWidget('s5-body-safety/trust-hand', trustHand);
})(typeof window !== 'undefined' ? window : globalThis);
