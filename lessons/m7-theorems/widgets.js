/* Widget for m7-theorems: Proof Step Orderer ("Xếp bước chứng minh") */
(function () {
  var REASONS = [
    { id: 'r-gt', vi: 'Theo giả thiết (GT)', en: 'By hypothesis (Given)' },
    { id: 'r-perp', vi: 'Định nghĩa hai đường thẳng vuông góc', en: 'Definition of perpendicular lines' },
    { id: 'r-corr', vi: 'Hai góc đồng vị (vì a // b)', en: 'Corresponding angles (since a // b)' },
    { id: 'r-lin', vi: 'Tính chất hai góc kề bù (tổng 180°)', en: 'Linear pair property (sum 180°)' },
    { id: 'r-alg', vi: 'Thay thế và chia hai vế cho 2', en: 'Substitution and divide both sides by 2' },
    { id: 'r-concl', vi: 'Suy ra điều phải chứng minh (KL)', en: 'Therefore the conclusion holds (QED)' }
  ];

  var THEOREMS = [
    {
      id: 'perp-parallel',
      title: {
        vi: 'Định lí 1: c ⊥ a và a // b ⇒ c ⊥ b',
        en: 'Theorem 1: c ⊥ a and a // b ⇒ c ⊥ b'
      },
      gt: { vi: 'a // b, c ⊥ a tại A, c cắt b tại B', en: 'a // b, c ⊥ a at A, c meets b at B' },
      kl: { vi: 'c ⊥ b', en: 'c ⊥ b' },
      initialOrder: ['pp3', 'pp1', 'pp4', 'pp2'],
      steps: [
        {
          id: 'pp1',
          vi: 'Ta có a // b và c ⊥ a tại A',
          en: 'We have a // b and c ⊥ a at A',
          reason: 'r-gt'
        },
        {
          id: 'pp2',
          vi: 'Suy ra góc A1 là góc vuông',
          en: 'Hence angle A1 is a right angle',
          reason: 'r-perp'
        },
        {
          id: 'pp3',
          vi: 'Suy ra góc B1 = góc A1, nên B1 cũng là góc vuông',
          en: 'Hence angle B1 = angle A1, so B1 is also a right angle',
          reason: 'r-corr'
        },
        {
          id: 'pp4',
          vi: 'Vậy c ⊥ b (điều phải chứng minh)',
          en: 'Therefore c ⊥ b (proved)',
          reason: 'r-concl'
        }
      ]
    },
    {
      id: 'linpair-eq',
      title: {
        vi: 'Định lí 2: Hai góc kề bù bằng nhau thì mỗi góc là góc vuông',
        en: 'Theorem 2: Equal linear-pair angles are each a right angle'
      },
      gt: { vi: 'xOy và yOz kề bù; xOy = yOz', en: 'xOy and yOz form a linear pair; xOy = yOz' },
      kl: { vi: 'xOy và yOz đều là góc vuông', en: 'xOy and yOz are both right angles' },
      initialOrder: ['lp2', 'lp4', 'lp1', 'lp3'],
      steps: [
        {
          id: 'lp1',
          vi: 'góc xOy + góc yOz = 180°',
          en: 'angle xOy + angle yOz = 180°',
          reason: 'r-lin'
        },
        {
          id: 'lp2',
          vi: 'Mà góc xOy = góc yOz',
          en: 'And angle xOy = angle yOz',
          reason: 'r-gt'
        },
        {
          id: 'lp3',
          vi: 'Suy ra 2 · góc xOy bằng góc bẹt ⇒ góc xOy bằng nửa góc bẹt',
          en: 'So 2 · angle xOy equals a straight angle ⇒ angle xOy is half a straight angle',
          reason: 'r-alg'
        },
        {
          id: 'lp4',
          vi: 'Vậy góc xOy và góc yOz đều là góc vuông',
          en: 'Therefore angle xOy and angle yOz are both right angles',
          reason: 'r-concl'
        }
      ]
    }
  ];

  var TASKS = [
    {
      id: 't-order1',
      vi: 'Xếp đúng thứ tự 4 bước chứng minh Định lí 1',
      en: 'Order all 4 proof steps of Theorem 1 correctly'
    },
    {
      id: 't-reason1',
      vi: 'Chọn đúng lí do (vì ... nên ...) cho cả 4 bước của Định lí 1',
      en: 'Pick valid justifications for all 4 steps of Theorem 1'
    },
    {
      id: 't-thm2',
      vi: 'Hoàn thành đúng cả thứ tự và lí do cho Định lí 2',
      en: 'Complete both step order and reasons for Theorem 2'
    }
  ];

  function findTheorem(id) {
    for (var i = 0; i < THEOREMS.length; i++) {
      if (THEOREMS[i].id === id) return THEOREMS[i];
    }
    return null;
  }

  function theorems() {
    return THEOREMS.map(function (th) {
      return {
        id: th.id,
        title: { vi: th.title.vi, en: th.title.en },
        gt: { vi: th.gt.vi, en: th.gt.en },
        kl: { vi: th.kl.vi, en: th.kl.en },
        initialOrder: th.initialOrder.slice(),
        steps: th.steps.map(function (s) {
          return { id: s.id, vi: s.vi, en: s.en, reason: s.reason };
        })
      };
    });
  }

  function steps(theoremId) {
    var th = findTheorem(theoremId);
    if (!th) return [];
    return th.steps.map(function (s) {
      return { id: s.id, vi: s.vi, en: s.en, reason: s.reason };
    });
  }

  function reasons() {
    return REASONS.map(function (r) {
      return { id: r.id, vi: r.vi, en: r.en };
    });
  }

  function reasonOf(stepId) {
    for (var i = 0; i < THEOREMS.length; i++) {
      var list = THEOREMS[i].steps;
      for (var j = 0; j < list.length; j++) {
        if (list[j].id === stepId) return list[j].reason;
      }
    }
    return null;
  }

  function checkOrder(theoremId, order) {
    var th = findTheorem(theoremId);
    if (!th || !Array.isArray(order)) return { ok: false, matches: 0, total: 0 };
    var expected = th.steps.map(function (s) { return s.id; });
    var matches = 0;
    for (var i = 0; i < expected.length; i++) {
      if (order[i] === expected[i]) matches++;
    }
    return {
      ok: order.length === expected.length && matches === expected.length,
      matches: matches,
      total: expected.length
    };
  }

  function checkReasons(theoremId, pickedReasons) {
    var th = findTheorem(theoremId);
    var map = pickedReasons || {};
    if (!th) return { ok: false, matches: 0, total: 0 };
    var matches = 0;
    for (var i = 0; i < th.steps.length; i++) {
      if (map[th.steps[i].id] === th.steps[i].reason) matches++;
    }
    return {
      ok: matches === th.steps.length,
      matches: matches,
      total: th.steps.length
    };
  }

  function tasksDone(state) {
    var st = state || {};
    var done = [];
    var o1 = checkOrder('perp-parallel', st.order1 || []);
    var r1 = checkReasons('perp-parallel', st.reasons1 || {});
    var o2 = checkOrder('linpair-eq', st.order2 || []);
    var r2 = checkReasons('linpair-eq', st.reasons2 || {});
    if (o1.ok) done.push('t-order1');
    if (r1.ok) done.push('t-reason1');
    if (o2.ok && r2.ok) done.push('t-thm2');
    return done;
  }

  var model = {
    TASKS: TASKS,
    theorems: theorems,
    steps: steps,
    reasons: reasons,
    reasonOf: reasonOf,
    checkOrder: checkOrder,
    checkReasons: checkReasons,
    tasksDone: tasksDone
  };

  function render(root, ctx) {
    var activeId = 'perp-parallel';
    var orders = {
      'perp-parallel': THEOREMS[0].initialOrder.slice(),
      'linpair-eq': THEOREMS[1].initialOrder.slice()
    };
    var pickedReasons = {
      'perp-parallel': {},
      'linpair-eq': {}
    };

    root.innerHTML =
      '<div class="kl-w" style="display:flex;flex-direction:column;gap:10px;">' +
      '  <div class="m7th-tabs" style="display:flex;flex-wrap:wrap;gap:6px;"></div>' +
      '  <div class="m7th-gtkl" style="padding:10px 12px;border-radius:10px;background:#f8fafc;border:1px solid #cbd5e1;font-size:14px;"></div>' +
      '  <div class="m7th-list" style="display:flex;flex-direction:column;gap:8px;"></div>' +
      '  <div class="m7th-status" style="padding:10px 12px;border-radius:10px;background:#eff6ff;border:1px solid #bfdbfe;font-size:14px;font-weight:700;"></div>' +
      '</div>';

    var tabsEl = root.querySelector('.m7th-tabs');
    var gtklEl = root.querySelector('.m7th-gtkl');
    var listEl = root.querySelector('.m7th-list');
    var statusEl = root.querySelector('.m7th-status');

    function paint() {
      var th = findTheorem(activeId);
      var curOrder = orders[activeId];
      var curReasons = pickedReasons[activeId];
      var byId = {};
      th.steps.forEach(function (s) { byId[s.id] = s; });

      tabsEl.innerHTML = '';
      THEOREMS.forEach(function (item) {
        var b = document.createElement('button');
        b.type = 'button';
        b.style.cssText =
          'padding:6px 10px;border-radius:8px;cursor:pointer;font-size:13px;font-weight:700;' +
          (item.id === activeId
            ? 'background:#2563eb;color:#fff;border:1px solid #1d4ed8;'
            : 'background:#fff;color:#1e293b;border:1px solid #cbd5e1;');
        b.innerHTML = '<span class="vi">' + item.title.vi + '</span><span class="en">' + item.title.en + '</span>';
        b.addEventListener('click', function () {
          activeId = item.id;
          paint();
        });
        tabsEl.appendChild(b);
      });

      gtklEl.innerHTML =
        '<div><strong>GT / Given:</strong> <span class="vi">' + th.gt.vi + '</span><span class="en">' + th.gt.en + '</span></div>' +
        '<div><strong>KL / Prove:</strong> <span class="vi">' + th.kl.vi + '</span><span class="en">' + th.kl.en + '</span></div>';

      listEl.innerHTML = '';
      curOrder.forEach(function (sid, idx) {
        var st = byId[sid];
        var orderRight = th.steps[idx].id === sid;
        var reasonVal = curReasons[sid] || '';
        var reasonRight = reasonVal && reasonVal === st.reason;

        var row = document.createElement('div');
        row.style.cssText =
          'padding:10px;border-radius:10px;border:2px solid ' +
          (orderRight && reasonRight ? '#16a34a' : '#cbd5e1') +
          ';background:' + (orderRight && reasonRight ? '#f0fdf4' : '#fff') +
          ';display:flex;flex-direction:column;gap:6px;';

        var top = document.createElement('div');
        top.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;';

        var txt = document.createElement('div');
        txt.style.cssText = 'font-weight:700;font-size:14px;color:#0f172a;';
        txt.innerHTML =
          '<span style="color:#2563eb;margin-right:6px;">#' + (idx + 1) + '</span>' +
          '<span class="vi">' + st.vi + '</span><span class="en">' + st.en + '</span>';

        var moves = document.createElement('div');
        moves.style.cssText = 'display:flex;gap:4px;';

        var up = document.createElement('button');
        up.type = 'button';
        up.disabled = idx === 0;
        up.style.cssText = 'padding:4px 8px;border-radius:6px;border:1px solid #cbd5e1;background:#f8fafc;cursor:pointer;font-weight:700;';
        up.textContent = '↑';
        up.addEventListener('click', function () {
          var tmp = curOrder[idx - 1];
          curOrder[idx - 1] = curOrder[idx];
          curOrder[idx] = tmp;
          paint();
        });

        var dn = document.createElement('button');
        dn.type = 'button';
        dn.disabled = idx === curOrder.length - 1;
        dn.style.cssText = 'padding:4px 8px;border-radius:6px;border:1px solid #cbd5e1;background:#f8fafc;cursor:pointer;font-weight:700;';
        dn.textContent = '↓';
        dn.addEventListener('click', function () {
          var tmp = curOrder[idx + 1];
          curOrder[idx + 1] = curOrder[idx];
          curOrder[idx] = tmp;
          paint();
        });

        moves.appendChild(up);
        moves.appendChild(dn);
        top.appendChild(txt);
        top.appendChild(moves);

        var sel = document.createElement('select');
        sel.style.cssText =
          'padding:6px 8px;border-radius:8px;font-size:13px;border:1px solid ' +
          (!reasonVal ? '#cbd5e1' : (reasonRight ? '#16a34a' : '#dc2626')) + ';';
        var opt0 = document.createElement('option');
        opt0.value = '';
        opt0.textContent = '-- Chọn lí do / Choose reason --';
        sel.appendChild(opt0);
        REASONS.forEach(function (r) {
          var o = document.createElement('option');
          o.value = r.id;
          o.textContent = r.vi + ' / ' + r.en;
          if (r.id === reasonVal) o.selected = true;
          sel.appendChild(o);
        });
        sel.addEventListener('change', function () {
          curReasons[sid] = sel.value;
          paint();
        });

        row.appendChild(top);
        row.appendChild(sel);
        listEl.appendChild(row);
      });

      var oRes = checkOrder(activeId, curOrder);
      var rRes = checkReasons(activeId, curReasons);
      statusEl.innerHTML =
        '<span class="vi">Thứ tự đúng: ' + oRes.matches + '/' + oRes.total + ' · Lí do đúng: ' + rRes.matches + '/' + rRes.total + '</span>' +
        '<span class="en">Order right: ' + oRes.matches + '/' + oRes.total + ' · Reasons right: ' + rRes.matches + '/' + rRes.total + '</span>';

      if (ctx && typeof ctx.done === 'function') {
        tasksDone({
          order1: orders['perp-parallel'],
          reasons1: pickedReasons['perp-parallel'],
          order2: orders['linpair-eq'],
          reasons2: pickedReasons['linpair-eq']
        }).forEach(function (tid) {
          ctx.done(tid);
        });
      }
    }

    paint();
  }

  render.model = model;
  KL.registerWidget('m7-theorems/proof-order', render);
})();
