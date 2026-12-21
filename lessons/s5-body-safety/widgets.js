/* s5-body-safety/trust-hand: 2-screen gentle interactive widget ("Bàn tay tin cậy và đèn chạm").
 * Screen 1: pick 5 trusted adults from 8 character cards; rejects unsafe/unsuitable picks gently.
 * Screen 2: sort 4 everyday age-appropriate scenarios into Green (safe), Yellow (confusing), Red (unsafe).
 * Pure model exposed on KL.widgets['s5-body-safety/trust-hand'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', BLUE = '#0284c7', RED = '#dc2626', GREEN = '#15803d', AMBER = '#b45309', SLATE = '#475569';

  var PEOPLE = [
    { id: 'parents', label: { vi: 'Bố hoặc mẹ', en: 'Mom or Dad' }, trusted: true },
    { id: 'grandparent', label: { vi: 'Ông hoặc bà', en: 'Grandparent' }, trusted: true },
    { id: 'teacher', label: { vi: 'Thầy / cô giáo', en: 'School teacher' }, trusted: true },
    { id: 'nurse', label: { vi: 'Cô y tế trường', en: 'School nurse' }, trusted: true },
    { id: 'aunt', label: { vi: 'Cô / chú ruột gần gũi', en: 'Close aunt or uncle' }, trusted: true },
    { id: 'online', label: { vi: 'Bạn quen trên mạng', en: 'Online game contact' }, trusted: false,
      why: { vi: 'Người quen trên mạng không biết rõ ngoài đời, không đưa vào bàn tay tin cậy.', en: 'Online contacts are not verified real-life adults; do not add them.' } },
    { id: 'park', label: { vi: 'Người mới gặp ở công viên', en: 'Stranger met at a park' }, trusted: false,
      why: { vi: 'Người mới gặp chưa phải người lớn đáng tin cậy con và bố mẹ biết rõ.', en: 'Someone just met is not a trusted adult your family knows well.' } },
    { id: 'anon', label: { vi: 'Tài khoản lạ nhắn tin', en: 'Unknown messaging account' }, trusted: false,
      why: { vi: 'Tài khoản lạ trên mạng không thuộc danh sách người lớn bảo vệ con.', en: 'An unknown online account never belongs on your trusted hand.' } }
  ];

  var SCENARIOS = [
    {
      id: 'doctor',
      text: { vi: 'Bác sĩ khám sức khoẻ khi có mẹ đứng ngay bên cạnh', en: 'A doctor does a checkup with your parent right beside you' },
      color: 'green',
      okMsg: { vi: 'Đúng — Đèn Xanh: khám sức khoẻ có bố mẹ biết và đi cùng là an toàn.', en: 'Right — Green: a medical checkup with your parent present is safe.' },
      noMsg: { vi: 'Tình huống này là Đèn Xanh vì có mẹ đứng bên cạnh khi bác sĩ khám.', en: 'This is Green light because your parent is right beside you during care.' }
    },
    {
      id: 'hug',
      text: { vi: 'Người quen ôm quá chặt làm con thấy ngượng và khó chịu', en: 'An acquaintance hugs too tightly, making you feel uneasy' },
      color: 'yellow',
      okMsg: { vi: 'Đúng — Đèn Vàng: thấy khó hiểu hay khó chịu thì lùi ra và hỏi bố mẹ.', en: 'Right — Yellow: when uneasy or unsure, step back and tell parents.' },
      noMsg: { vi: 'Tình huống này là Đèn Vàng: cảm giác khó chịu cần dừng lại và hỏi người đáng tin.', en: 'This is Yellow light: feeling uneasy means stop and check with a trusted adult.' }
    },
    {
      id: 'swimsuit',
      text: { vi: 'Ai đó đòi xem vùng đồ bơi che và dặn đừng nói với ai', en: 'Someone asks to see your swimsuit area and hide it' },
      color: 'red',
      okMsg: { vi: 'Đúng — Đèn Đỏ: nói "Không", đi ngay và kể cho người lớn đáng tin cậy.', en: 'Right — Red: say "No", leave at once and tell a trusted adult.' },
      noMsg: { vi: 'Đây là Đèn Đỏ (không an toàn): phải nói không, đi ngay và kể bố mẹ.', en: 'This is Red light (unsafe): say no, leave and tell a trusted adult.' }
    },
    {
      id: 'photo',
      text: { vi: 'Tài khoản quen trên mạng xin ảnh riêng tư và dặn giấu bố mẹ', en: 'An online contact asks for a private photo kept from parents' },
      color: 'red',
      okMsg: { vi: 'Đúng — Đèn Đỏ: tuyệt đối không gửi ảnh và báo bố mẹ ngay.', en: 'Right — Red: never send private photos and tell parents right away.' },
      noMsg: { vi: 'Đây là Đèn Đỏ: yêu cầu ảnh riêng tư và giữ bí mật luôn không an toàn.', en: 'This is Red light: asking for private photos in secret is always unsafe.' }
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
    allScenariosSolved: function (solvedMap) {
      return SCENARIOS.every(function (s) { return Boolean(solvedMap && solvedMap[s.id]); });
    },
    handSvg: function (count) {
      var S = KL.svg;
      var xs = [54, 122, 200, 278, 346];
      var bars = '';
      for (var i = 0; i < 5; i++) {
        var on = i < count;
        bars += '<rect class="finger-slot" x="' + (xs[i] - 24) + '" y="32" width="48" height="86" rx="22" fill="' + (on ? '#dcfce7' : '#f1f5f9') + '" stroke="' + (on ? GREEN : '#94a3b8') + '" stroke-width="3"/>' +
          '<text x="' + xs[i] + '" y="84" text-anchor="middle" font-size="22" font-weight="800" fill="' + (on ? GREEN : SLATE) + '">' + (i + 1) + '</text>';
      }
      return '<rect x="12" y="12" width="376" height="176" rx="14" fill="#f0f9ff" stroke="#38bdf8" stroke-width="2.5"/>' +
        bars +
        S.t(200, 156, 'Đã chọn ' + count + '/5 người tin cậy', 'Picked ' + count + '/5 trusted adults', { size: 22, weight: 800, fill: INK });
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
      scId: 'doctor',
      solved: {},
      msg: { vi: 'Chọn 5 người lớn đáng tin cậy cho bàn tay bảo vệ của con.', en: 'Pick 5 trusted adults for your safety hand.' }
    };

    KL.ui.addStyle('s5-body-safety',
      '.s5bs-lab .wk-seg{display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:.6rem}' +
      '.s5bs-lab .wk-btn{min-height:44px;font-weight:700}' +
      '.s5bs-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem;margin:.6rem 0}' +
      '.s5bs-choices{display:flex;flex-wrap:wrap;gap:.5rem;margin:.6rem 0}' +
      '.s5bs-ok{border-color:#16a34a !important;background:#f0fdf4 !important}');

    var wrap = h('div.s5bs-lab');
    host.appendChild(wrap);

    var tabBar = h('div.wk-seg', { role: 'tablist', 'data-role': 'tabs' });
    var body = h('div', { 'data-role': 'body' });
    var msgEl = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(tabBar);
    wrap.appendChild(body);
    wrap.appendChild(msgEl);

    function draw() {
      KL.ui.clear(tabBar);
      [
        { id: 'hand', label: { vi: 'Màn 1: Bàn tay tin cậy', en: 'Screen 1: Trusted hand' } },
        { id: 'light', label: { vi: 'Màn 2: Đèn chạm', en: 'Screen 2: Touch lights' } }
      ].forEach(function (t) {
        var b = h('button.wk-btn', {
          type: 'button', 'data-tab': t.id, 'aria-pressed': st.tab === t.id ? 'true' : 'false',
          onclick: function () { st.tab = t.id; draw(); }
        });
        setBi(b, t.label);
        tabBar.appendChild(b);
      });

      KL.ui.clear(body);
      if (st.tab === 'hand') {
        var svg = S.create(400, 200, { alt: { vi: 'Bàn tay 5 ngón người lớn đáng tin cậy', en: 'Five-finger trusted adults hand' } });
        var g = S.el('g');
        g.innerHTML = model.handSvg(st.picked.length);
        svg.appendChild(g);
        body.appendChild(svg);

        var grid = h('div.s5bs-grid', { 'data-role': 'people' });
        PEOPLE.forEach(function (p) {
          var chosen = st.picked.indexOf(p.id) >= 0;
          var btn = h('button.wk-btn' + (chosen ? '.s5bs-ok' : ''), {
            type: 'button', 'data-person': p.id, 'aria-pressed': chosen ? 'true' : 'false',
            onclick: function () {
              if (!p.trusted) {
                st.msg = p.why;
                draw();
                return;
              }
              var idx = st.picked.indexOf(p.id);
              if (idx >= 0) st.picked.splice(idx, 1);
              else if (st.picked.length < 5) st.picked.push(p.id);
              if (model.handComplete(st.picked)) {
                ctx.done('pick-trust');
                st.msg = { vi: 'Đủ 5 người lớn đáng tin cậy! Hãy chuyển sang Màn 2 để thử đèn chạm.', en: 'All 5 trusted adults picked! Switch to Screen 2 to try touch lights.' };
              } else {
                st.msg = { vi: 'Đã chọn ' + st.picked.length + '/5 người lớn đáng tin cậy.', en: 'Selected ' + st.picked.length + '/5 trusted adults.' };
              }
              draw();
            }
          });
          setBi(btn, p.label);
          grid.appendChild(btn);
        });
        body.appendChild(grid);
      } else {
        var cur = scenarioById(st.scId);
        var card = h('div.wk-readout', { 'data-role': 'scenario-text' });
        setBi(card, cur.text);
        body.appendChild(card);

        var scGrid = h('div.s5bs-grid', { 'data-role': 'scenarios' });
        SCENARIOS.forEach(function (s, i) {
          var btn = h('button.wk-btn' + (st.solved[s.id] ? '.s5bs-ok' : ''), {
            type: 'button', 'data-scenario': s.id, 'aria-pressed': st.scId === s.id ? 'true' : 'false',
            onclick: function () { st.scId = s.id; st.msg = s.text; draw(); }
          });
          setBi(btn, { vi: 'Tình huống ' + (i + 1), en: 'Case ' + (i + 1) });
          scGrid.appendChild(btn);
        });
        body.appendChild(scGrid);

        var choices = h('div.s5bs-choices', { 'data-role': 'light-choices' });
        [
          { id: 'green', label: { vi: 'Đèn Xanh (An toàn)', en: 'Green (Safe)' } },
          { id: 'yellow', label: { vi: 'Đèn Vàng (Khó hiểu)', en: 'Yellow (Confusing)' } },
          { id: 'red', label: { vi: 'Đèn Đỏ (Không an toàn)', en: 'Red (Unsafe)' } }
        ].forEach(function (c) {
          var btn = h('button.wk-btn', {
            type: 'button', 'data-color': c.id,
            onclick: function () {
              var ok = model.checkScenario(cur.id, c.id);
              if (ok) {
                st.solved[cur.id] = true;
                ctx.done('sort-one');
                if (model.allScenariosSolved(st.solved)) ctx.done('sort-all');
              }
              st.msg = ok ? cur.okMsg : cur.noMsg;
              draw();
            }
          });
          setBi(btn, c.label);
          choices.appendChild(btn);
        });
        body.appendChild(choices);
      }
      setBi(msgEl, st.msg);
    }

    draw();
    return { destroy: function () {} };
  }

  trustHand.model = model;
  KL.registerWidget('s5-body-safety/trust-hand', trustHand);
})(typeof window !== 'undefined' ? window : globalThis);
