/* s5-animal-young/widgets.js — Vườn phân loại đẻ trứng và đẻ con (s5-animal-young/nursery).
 * 8 loài vật có hình vẽ riêng nhận ra được (gồm cá heo, dơi, rùa biển, chim cánh cụt, ếch, trâu, bướm, mèo).
 * Thứ tự không xen kẽ đều; manh mối không ghi sẵn "đẻ trứng" hay "đẻ con".
 * Mục Đoán trước: ấp 21 ngày trứng gà đã thụ tinh vs chưa thụ tinh.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var el = KL.svg.el;

  var ANIMALS = [
    { id: 'dolphin', kind: 'live', vi: 'Cá heo', en: 'Dolphin',
      clueVi: 'Sống dưới biển, bơi rất giỏi; con non sinh ra bơi cạnh mẹ và bú sữa mẹ.',
      clueEn: 'Lives and swims in the sea; the newborn swims beside its mother and drinks milk.' },
    { id: 'turtle', kind: 'egg', vi: 'Rùa biển', en: 'Sea turtle',
      clueVi: 'Bò lên bãi cát vùi ổ; con non lớn trong lớp vỏ mềm nhờ chất dự trữ rồi tự chui ra.',
      clueEn: 'Buries a clutch in beach sand; young grow inside soft shells using stored food.' },
    { id: 'penguin', kind: 'egg', vi: 'Chim cánh cụt', en: 'Penguin',
      clueVi: 'Không bay nhưng bơi giỏi; bố mẹ ấp giữ ấm tới khi con non mổ vỏ chui ra.',
      clueEn: 'Cannot fly yet swims well; parents keep it warm until the chick breaks the shell.' },
    { id: 'bat', kind: 'live', vi: 'Dơi', en: 'Bat',
      clueVi: 'Có cánh bay vào ban đêm; con non lớn trong bụng mẹ, mới sinh bám mẹ bú sữa.',
      clueEn: 'Flies with wings at night; young grows inside the mother and clings to drink milk.' },
    { id: 'frog', kind: 'egg', vi: 'Ếch', en: 'Frog',
      clueVi: 'Sống gần ao hồ; con non nở ra dưới nước là nòng nọc có đuôi, lớn dần mọc chân.',
      clueEn: 'Lives near ponds; young emerges in water as a tailed tadpole that later grows legs.' },
    { id: 'buffalo', kind: 'live', vi: 'Trâu', en: 'Buffalo',
      clueVi: 'Sống trên đồng cỏ; nghé con lớn trong bụng mẹ, vừa ra đời đã tập đứng bú sữa.',
      clueEn: 'Lives in grassy fields; the calf grows inside its mother and stands to drink milk.' },
    { id: 'butterfly', kind: 'egg', vi: 'Bướm', en: 'Butterfly',
      clueVi: 'Gắn hạt nhỏ dưới mặt lá; con non chui ra là sâu ăn lá rồi hoá nhộng.',
      clueEn: 'Sticks tiny specks under a leaf; young emerges as a leaf-eating caterpillar.' },
    { id: 'cat', kind: 'live', vi: 'Mèo', en: 'Cat',
      clueVi: 'Vật nuôi quen thuộc; mèo con lớn trong bụng mẹ, sinh ra mắt còn nhắm và bú sữa.',
      clueEn: 'A familiar pet; kittens grow inside the mother, arrive eyes-closed and drink milk.' }
  ];

  function check(id, kind) {
    var a = ANIMALS.find(function (x) { return x.id === id; });
    if (!a) return false;
    return a.kind === kind;
  }

  function hatch(fertilised, day) {
    var d = Math.max(0, Math.min(21, Number(day) || 0));
    if (!fertilised) {
      return {
        stage: 'unchanged', hatched: false,
        vi: 'Ngày ' + d + ': chưa thụ tinh nên bên trong không tạo phôi, không nở.',
        en: 'Day ' + d + ': unfertilised, so no embryo forms and it does not hatch.'
      };
    }
    if (d < 7) {
      return { stage: 'start', hatched: false,
        vi: 'Ngày ' + d + ': phôi còn rất nhỏ, lớn dần khi trứng được ấp ấm.',
        en: 'Day ' + d + ': the embryo is tiny and grows while the egg is kept warm.' };
    }
    if (d < 14) {
      return { stage: 'embryo', hatched: false,
        vi: 'Ngày ' + d + ': phôi gà con lớn dần nhờ lòng đỏ và lòng trắng dự trữ.',
        en: 'Day ' + d + ': the chick embryo grows using stored yolk and egg white.' };
    }
    if (d < 21) {
      return { stage: 'almost', hatched: false,
        vi: 'Ngày ' + d + ': đã nhìn ra hình gà con, còn lớn thêm trong vỏ.',
        en: 'Day ' + d + ': it already looks like a chick and keeps growing inside the shell.' };
    }
    return { stage: 'hatched', hatched: true,
      vi: 'Ngày 21: gà con mổ vỏ chui ra! Chỉ trứng đã thụ tinh mới nở.',
      en: 'Day 21: the chick taps out of the shell! Only the fertilised egg hatches.' };
  }

  function drawAnimalIcon(svg, id) {
    var g = el('g', { class: 'obj-animal' }, []);
    if (id === 'dolphin') {
      g.appendChild(el('path', { d: 'M90,115 Q175,55 275,92 Q305,102 322,115 Q295,124 272,118 Q190,136 115,126 L80,142 L95,120 Z', fill: '#38bdf8', stroke: '#0369a1', 'stroke-width': 3 }, []));
      g.appendChild(el('path', { d: 'M185,78 Q202,48 214,76', fill: '#0284c7', stroke: '#0369a1', 'stroke-width': 2.5 }, []));
      g.appendChild(el('circle', { cx: 282, cy: 102, r: 4, fill: '#0f172a' }, []));
    } else if (id === 'turtle') {
      g.appendChild(el('ellipse', { cx: 200, cy: 108, rx: 64, ry: 40, fill: '#15803d', stroke: '#14532d', 'stroke-width': 3 }, []));
      g.appendChild(el('circle', { cx: 280, cy: 104, r: 18, fill: '#4ade80', stroke: '#15803d', 'stroke-width': 2.5 }, []));
      g.appendChild(el('ellipse', { cx: 162, cy: 146, rx: 22, ry: 10, fill: '#4ade80', stroke: '#15803d', 'stroke-width': 2 }, []));
      g.appendChild(el('ellipse', { cx: 234, cy: 146, rx: 22, ry: 10, fill: '#4ade80', stroke: '#15803d', 'stroke-width': 2 }, []));
      g.appendChild(el('circle', { cx: 288, cy: 100, r: 3.5, fill: '#0f172a' }, []));
    } else if (id === 'penguin') {
      g.appendChild(el('ellipse', { cx: 200, cy: 112, rx: 40, ry: 54, fill: '#1e293b' }, []));
      g.appendChild(el('ellipse', { cx: 200, cy: 120, rx: 25, ry: 40, fill: '#ffffff' }, []));
      g.appendChild(el('polygon', { points: '200,82 222,88 200,96', fill: '#f59e0b' }, []));
      g.appendChild(el('circle', { cx: 192, cy: 76, r: 4, fill: '#ffffff' }, []));
      g.appendChild(el('circle', { cx: 192, cy: 76, r: 2, fill: '#0f172a' }, []));
    } else if (id === 'bat') {
      g.appendChild(el('path', { d: 'M200,104 Q145,56 88,92 Q125,112 150,126 Q175,114 200,124 Q225,114 250,126 Q275,112 312,92 Q255,56 200,104 Z', fill: '#475569', stroke: '#1e293b', 'stroke-width': 2.5 }, []));
      g.appendChild(el('circle', { cx: 200, cy: 104, r: 16, fill: '#334155' }, []));
      g.appendChild(el('polygon', { points: '190,92 186,74 198,88', fill: '#334155' }, []));
      g.appendChild(el('polygon', { points: '210,92 214,74 202,88', fill: '#334155' }, []));
      g.appendChild(el('circle', { cx: 194, cy: 102, r: 2.5, fill: '#facc15' }, []));
      g.appendChild(el('circle', { cx: 206, cy: 102, r: 2.5, fill: '#facc15' }, []));
    } else if (id === 'frog') {
      g.appendChild(el('ellipse', { cx: 200, cy: 118, rx: 56, ry: 34, fill: '#22c55e', stroke: '#15803d', 'stroke-width': 3 }, []));
      g.appendChild(el('circle', { cx: 174, cy: 84, r: 14, fill: '#22c55e', stroke: '#15803d', 'stroke-width': 2.5 }, []));
      g.appendChild(el('circle', { cx: 226, cy: 84, r: 14, fill: '#22c55e', stroke: '#15803d', 'stroke-width': 2.5 }, []));
      g.appendChild(el('circle', { cx: 174, cy: 84, r: 5, fill: '#0f172a' }, []));
      g.appendChild(el('circle', { cx: 226, cy: 84, r: 5, fill: '#0f172a' }, []));
      g.appendChild(el('path', { d: 'M176,124 Q200,138 224,124', fill: 'none', stroke: '#14532d', 'stroke-width': 3 }, []));
    } else if (id === 'buffalo') {
      g.appendChild(el('rect', { x: 136, y: 88, width: 112, height: 56, rx: 16, fill: '#475569', stroke: '#1e293b', 'stroke-width': 2.5 }, []));
      g.appendChild(el('circle', { cx: 262, cy: 100, r: 22, fill: '#475569', stroke: '#1e293b', 'stroke-width': 2.5 }, []));
      g.appendChild(el('path', { d: 'M248,84 Q236,56 262,64', fill: 'none', stroke: '#cbd5e1', 'stroke-width': 5, 'stroke-linecap': 'round' }, []));
      g.appendChild(el('path', { d: 'M274,84 Q288,56 264,64', fill: 'none', stroke: '#cbd5e1', 'stroke-width': 5, 'stroke-linecap': 'round' }, []));
      g.appendChild(el('rect', { x: 150, y: 142, width: 14, height: 26, fill: '#334155' }, []));
      g.appendChild(el('rect', { x: 222, y: 142, width: 14, height: 26, fill: '#334155' }, []));
    } else if (id === 'butterfly') {
      g.appendChild(el('ellipse', { cx: 156, cy: 96, rx: 40, ry: 28, fill: '#fb923c', stroke: '#c2410c', 'stroke-width': 2.5 }, []));
      g.appendChild(el('ellipse', { cx: 244, cy: 96, rx: 40, ry: 28, fill: '#fb923c', stroke: '#c2410c', 'stroke-width': 2.5 }, []));
      g.appendChild(el('ellipse', { cx: 166, cy: 130, rx: 26, ry: 20, fill: '#facc15', stroke: '#c2410c', 'stroke-width': 2.5 }, []));
      g.appendChild(el('ellipse', { cx: 234, cy: 130, rx: 26, ry: 20, fill: '#facc15', stroke: '#c2410c', 'stroke-width': 2.5 }, []));
      g.appendChild(el('rect', { x: 194, y: 78, width: 12, height: 68, rx: 6, fill: '#1e293b' }, []));
    } else {
      // cat
      g.appendChild(el('circle', { cx: 200, cy: 110, r: 38, fill: '#fdba74', stroke: '#c2410c', 'stroke-width': 2.5 }, []));
      g.appendChild(el('polygon', { points: '170,84 168,54 192,74', fill: '#fdba74', stroke: '#c2410c', 'stroke-width': 2.5 }, []));
      g.appendChild(el('polygon', { points: '230,84 232,54 208,74', fill: '#fdba74', stroke: '#c2410c', 'stroke-width': 2.5 }, []));
      g.appendChild(el('circle', { cx: 186, cy: 106, r: 4.5, fill: '#0f172a' }, []));
      g.appendChild(el('circle', { cx: 214, cy: 106, r: 4.5, fill: '#0f172a' }, []));
      g.appendChild(el('polygon', { points: '195,116 205,116 200,122', fill: '#dc2626' }, []));
    }
    svg.appendChild(g);
  }

  function makeBtn(role, vi, en, bg, fg) {
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('data-role', role);
    b.style.cssText = 'min-height:44px;padding:8px 12px;border-radius:10px;border:2px solid #cbd5e1;font-weight:700;cursor:pointer;' +
      (bg ? 'background:' + bg + ';color:' + (fg || '#ffffff') + ';border-color:' + bg + ';' : 'background:#ffffff;color:#1e293b;');
    var sVi = document.createElement('span');
    sVi.className = 'vi';
    sVi.textContent = vi;
    var sEn = document.createElement('span');
    sEn.className = 'en';
    sEn.textContent = en;
    if (bg) sEn.style.color = fg || '#ffffff';
    var box = document.createElement('span');
    box.className = 'bi';
    box.appendChild(sVi);
    box.appendChild(document.createTextNode(' '));
    box.appendChild(sEn);
    b.appendChild(box);
    return b;
  }

  function renderPredictSvg(day, revealed) {
    var svg = KL.svg.create(400, 220);
    svg.setAttribute('data-role', 'predict-svg');
    svg.appendChild(el('rect', { width: 400, height: 220, fill: '#f8fafc', rx: 10 }, []));
    var lab = function (x, y, vi, en, fill) { svg.appendChild(KL.svg.biText(x, y, { vi: vi, en: en }, { size: 20, weight: 800, fill: fill })); };
    var dayText = function (x) { lab(x, 184, 'Ngày ' + day, 'Day ' + day, '#1e293b'); };
    lab(104, 28, 'A: đã thụ tinh', 'A: fertilised', '#15803d');
    lab(296, 28, 'B: chưa thụ tinh', 'B: not fertilised', '#b45309');

    if (revealed && day >= 21) {
      // Egg A hatched into chick
      svg.appendChild(el('circle', { class: 'obj-chick', cx: 104, cy: 104, r: 28, fill: '#fde047', stroke: '#ca8a04', 'stroke-width': 2.5 }, []));
      svg.appendChild(el('polygon', { points: '130,100 144,106 130,112', fill: '#ea580c' }, []));
      svg.appendChild(el('circle', { cx: 114, cy: 96, r: 4, fill: '#0f172a' }, []));
      lab(104, 184, 'Nở gà con', 'A chick hatches', '#15803d');
    } else {
      svg.appendChild(el('ellipse', { class: 'obj-egg', cx: 104, cy: 110, rx: 32, ry: 42, fill: '#fef3c7', stroke: '#ca8a04', 'stroke-width': 2.5 }, []));
      if (revealed && day >= 7) {
        svg.appendChild(el('circle', { cx: 104, cy: 108, r: day >= 14 ? 16 : 9, fill: '#fb923c' }, []));
      }
      dayText(104);
    }

    // Egg B always stays unhatched
    svg.appendChild(el('ellipse', { class: 'obj-egg', cx: 296, cy: 110, rx: 32, ry: 42, fill: '#fef3c7', stroke: '#b45309', 'stroke-width': 2.5 }, []));
    if (revealed && day >= 21) lab(296, 184, 'Không nở', 'Does not hatch', '#b45309'); else dayText(296);
    return svg;
  }

  function mount(host, ctx) {
    var mode = 'sort';
    var idx = 0;
    var showClue = false;
    var solved = {};
    var statusMsg = null;
    var predChoice = null;
    var predRevealed = false;
    var predDay = 0;

    var wrap = document.createElement('div');
    wrap.style.cssText = 'display:flex;flex-direction:column;gap:10px;';
    host.appendChild(wrap);

    function draw() {
      wrap.innerHTML = '';
      var tabBar = document.createElement('div');
      tabBar.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';
      var bSort = makeBtn('tab-sort', 'Xếp 8 loài vật', 'Sort 8 animals', mode === 'sort' ? '#0369a1' : '', mode === 'sort' ? '#ffffff' : '');
      var bPred = makeBtn('tab-predict', 'Đoán trước (21 ngày)', 'Predict (21 days)', mode === 'predict' ? '#7c3aed' : '', mode === 'predict' ? '#ffffff' : '');
      bSort.onclick = function () { mode = 'sort'; statusMsg = null; draw(); };
      bPred.onclick = function () { mode = 'predict'; statusMsg = null; draw(); };
      tabBar.appendChild(bSort);
      tabBar.appendChild(bPred);
      wrap.appendChild(tabBar);

      if (mode === 'sort') {
        var aBar = document.createElement('div');
        aBar.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;';
        ANIMALS.forEach(function (a, i) {
          var isCur = i === idx;
          var isDone = !!solved[a.id];
          var bg = isCur ? '#0f766e' : (isDone ? '#15803d' : '');
          var btn = makeBtn('animal-' + a.id, a.vi, a.en, bg, bg ? '#ffffff' : '');
          btn.onclick = function () { idx = i; showClue = false; statusMsg = null; draw(); };
          aBar.appendChild(btn);
        });
        wrap.appendChild(aBar);

        var cur = ANIMALS[idx];
        var svg = KL.svg.create(400, 196);
        svg.setAttribute('data-role', 'animal-svg');
        svg.appendChild(el('rect', { width: 400, height: 196, fill: '#f8fafc', rx: 10 }, []));
        drawAnimalIcon(svg, cur.id);
        wrap.appendChild(svg);

        var clueBar = document.createElement('div');
        clueBar.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';
        var bClue = makeBtn('clue-btn', showClue ? 'Ẩn manh mối' : 'Xem manh mối', showClue ? 'Hide clue' : 'Show clue', '#0284c7', '#ffffff');
        bClue.onclick = function () { showClue = !showClue; draw(); };
        clueBar.appendChild(bClue);

        var bEgg = makeBtn('pick-egg', 'Đẻ trứng', 'Lays eggs', '#d97706', '#ffffff');
        var bLive = makeBtn('pick-live', 'Đẻ con', 'Live birth', '#7c3aed', '#ffffff');
        function choose(kind) {
          if (check(cur.id, kind)) {
            solved[cur.id] = true;
            statusMsg = { ok: true, vi: 'Đúng rồi! ' + cur.vi + (cur.kind === 'egg' ? ' đẻ trứng.' : ' đẻ con.'), en: 'Right! ' + (cur.kind === 'egg' ? cur.en + ': lays eggs.' : cur.en + ': gives birth to live young.') };
            var count = Object.keys(solved).length;
            if (ctx && ctx.done) {
              if (count >= 4) ctx.done('t-sort-4');
              if (solved.dolphin && solved.bat && solved.turtle && solved.penguin) ctx.done('t-tricky-4');
            }
          } else {
            statusMsg = { ok: false, vi: 'Chưa đúng. Con bấm Xem manh mối để kiểm tra con non lớn lên ở đâu.', en: 'Not quite. Press Show clue to check where the young grows.' };
          }
          draw();
        }
        bEgg.onclick = function () { choose('egg'); };
        bLive.onclick = function () { choose('live'); };
        clueBar.appendChild(bEgg);
        clueBar.appendChild(bLive);
        wrap.appendChild(clueBar);

        if (showClue) {
          var cb = document.createElement('div');
          cb.setAttribute('data-role', 'clue-box');
          cb.className = 'bi';
          cb.style.cssText = 'padding:10px 12px;border-radius:10px;background:#e0f2fe;color:#0c4a6e;font-weight:700;';
          cb.innerHTML = '<span class="vi">' + cur.clueVi + '</span> <span class="en">' + cur.clueEn + '</span>';
          wrap.appendChild(cb);
        }
      } else {
        var qBox = document.createElement('div');
        qBox.className = 'bi';
        qBox.style.cssText = 'font-weight:800;font-size:16px;color:#1e293b;';
        qBox.innerHTML = '<span class="vi">Ấp 21 ngày trứng gà A (đã thụ tinh) và trứng gà B (chưa thụ tinh). Quả nào sẽ nở?</span> ' +
          '<span class="en">Warm egg A (fertilised) and egg B (unfertilised) for 21 days. Which hatches?</span>';
        wrap.appendChild(qBox);
        wrap.appendChild(renderPredictSvg(predDay, predRevealed));

        var pBar = document.createElement('div');
        pBar.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';
        [
          { val: 'A', vi: 'Chỉ trứng A', en: 'Only egg A' },
          { val: 'both', vi: 'Cả hai quả', en: 'Both eggs' },
          { val: 'none', vi: 'Không quả nào', en: 'Neither egg' }
        ].forEach(function (opt) {
          var btn = makeBtn('pred-' + opt.val, opt.vi, opt.en, predChoice === opt.val ? '#7c3aed' : '', predChoice === opt.val ? '#ffffff' : '');
          btn.onclick = function () { if (predRevealed) return; predChoice = opt.val; statusMsg = null; draw(); };
          pBar.appendChild(btn);
        });
        var bRev = makeBtn('pred-reveal', 'Ấp thử 21 ngày', 'Warm for 21 days', '#0369a1', '#ffffff');
        bRev.onclick = function () {
          if (!predChoice) {
            statusMsg = { ok: false, vi: 'Con chọn dự đoán trước khi bấm ấp trứng.', en: 'Pick a prediction before starting incubation.' };
            draw();
            return;
          }
          predRevealed = true;
          predDay = 21;
          var info = hatch(true, 21);
          if (predChoice === 'A') {
            statusMsg = { ok: true, vi: 'Đúng rồi! ' + info.vi, en: 'Right! ' + info.en };
          } else {
            statusMsg = { ok: false, vi: 'Khác với con đoán rồi. ' + info.vi, en: 'Not what you guessed. ' + info.en };
          }
          if (ctx && ctx.done) ctx.done('t-predict');   // guessing, then watching, is the task; a wrong guess counts too
          draw();
        };
        pBar.appendChild(bRev);
        wrap.appendChild(pBar);

        if (predRevealed) {
          var dBar = document.createElement('div');
          dBar.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;';
          [0, 7, 14, 21].forEach(function (d) {
            var bD = makeBtn('day-' + d, 'Ngày ' + d, 'Day ' + d, predDay === d ? '#15803d' : '', predDay === d ? '#ffffff' : '');
            bD.onclick = function () {
              predDay = d;
              var st = hatch(true, d);
              statusMsg = { ok: true, vi: st.vi, en: st.en };
              draw();
            };
            dBar.appendChild(bD);
          });
          wrap.appendChild(dBar);
        }
      }

      if (statusMsg) {
        var msg = document.createElement('div');
        msg.setAttribute('data-role', 'status-msg');
        msg.className = 'bi';
        msg.style.cssText = 'padding:10px 12px;border-radius:10px;font-weight:700;background:' +
          (statusMsg.ok ? '#dcfce7;color:#14532d' : '#fef3c7;color:#92400e');
        msg.innerHTML = '<span class="vi">' + statusMsg.vi + '</span> <span class="en">' + statusMsg.en + '</span>';
        wrap.appendChild(msg);
      }
    }

    draw();
  }

  mount.model = {
    ANIMALS: ANIMALS,
    check: check,
    hatch: hatch,
    renderPredictSvg: renderPredictSvg
  };
  KL.registerWidget('s5-animal-young/nursery', mount);
})(typeof window !== 'undefined' ? window : globalThis);
