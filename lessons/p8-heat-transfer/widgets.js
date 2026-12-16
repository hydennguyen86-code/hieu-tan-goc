/* [Gemini] p8-heat-transfer/heat-paths — Mô phỏng ba hình thức truyền nhiệt: dẫn nhiệt, đối lưu, bức xạ nhiệt */
(function (root) {
  'use strict';
  var KL = root.KL;

  var CASES = [
    {
      id: 'metal-rod',
      name: { vi: 'Thanh đồng hơ lửa', en: 'Heated copper rod' },
      way: 'conduction',
      desc: {
        vi: 'Các nguyên tử đồng ở đầu nóng rung mạnh và va chạm truyền năng lượng dọc thanh rắn.',
        en: 'Copper atoms at the hot end vibrate faster and pass energy along the solid rod by collisions.'
      }
    },
    {
      id: 'water-pot',
      name: { vi: 'Đun nước từ đáy nồi', en: 'Heating water from below' },
      way: 'convection',
      desc: {
        vi: 'Nước nóng dưới đáy đi lên, nước lạnh phía trên đi xuống tạo thành dòng đối lưu.',
        en: 'Warm water at the bottom rises while cooler water sinks, forming a convection current.'
      }
    },
    {
      id: 'sun-earth',
      name: { vi: 'Nắng Mặt Trời tới Trái Đất', en: 'Sunlight reaching Earth' },
      way: 'radiation',
      desc: {
        vi: 'Tia nhiệt truyền thẳng qua khoảng chân không vũ trụ tới làm ấm bề mặt Trái Đất.',
        en: 'Thermal rays travel straight through the vacuum of space to warm Earth.'
      }
    }
  ];

  var WAY_LABEL = {
    conduction: { vi: 'Dẫn nhiệt', en: 'Conduction', color: '#dc2626' },
    convection: { vi: 'Đối lưu', en: 'Convection', color: '#0284c7' },
    radiation: { vi: 'Bức xạ nhiệt', en: 'Radiation', color: '#d97706' }
  };

  function mainWay(caseId) {
    var c = CASES.find(function (x) { return x.id === caseId; });
    return c ? c.way : null;
  }

  function canTravelInVacuum(way) {
    return way === 'radiation';
  }

  function check(caseId, way) {
    return mainWay(caseId) === way;
  }

  function tasksDone(state) {
    var out = {};
    if (state.solved && state.solved['metal-rod']) out['t-conduction'] = true;
    if (state.solved && state.solved['water-pot']) out['t-convection'] = true;
    if (state.solved && state.solved['sun-earth']) out['t-radiation'] = true;
    return out;
  }

  function heatPaths(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, svg = KL.svg, el = svg.el;
    var state = {
      caseId: 'metal-rod',
      chosenWay: null,
      solved: {}
    };

    var board = svg.create(400, 224, {
      alt: {
        vi: 'Mô phỏng ba cách truyền nhiệt: thanh đồng dẫn nhiệt, bình nước đối lưu và Mặt Trời bức xạ nhiệt qua chân không',
        en: 'Simulation of three heat transfer modes: copper rod conduction, boiling water convection, and solar radiation through vacuum'
      }
    });
    var readout = h('p.wk-readout', { 'aria-live': 'polite' });
    var note = h('p.wk-msg', { 'aria-live': 'polite' });

    function checkTasks() {
      var done = tasksDone(state);
      Object.keys(done).forEach(function (id) { if (done[id]) ctx.done(id); });
    }

    function drawScene(c, ok) {
      if (c.id === 'metal-rod') {
        /* Flame at left + copper rod + 5 wax pins */
        board.appendChild(el('path', { d: 'M46,134 Q56,102 66,134 Q56,144 46,134 Z', fill: '#f97316', stroke: '#dc2626', 'stroke-width': 2 }));
        board.appendChild(el('rect', { x: 46, y: 78, width: 310, height: 18, rx: 5, fill: '#d97706', stroke: '#92400e', 'stroke-width': 2 }));
        [108, 160, 212, 264, 316].forEach(function (px, idx) {
          var dropped = ok && idx < 2;
          board.appendChild(el('line', {
            x1: px, y1: dropped ? 132 : 96, x2: px, y2: dropped ? 156 : 122,
            stroke: '#334155', 'stroke-width': 3.5, 'stroke-linecap': 'round'
          }));
        });
        if (ok) {
          board.appendChild(el('path', { d: 'M90,56 H310 M298,48 L312,56 L298,64', fill: 'none', stroke: '#dc2626', 'stroke-width': 3.5, 'stroke-linecap': 'round' }));
        }
        board.appendChild(svg.biText(200, 196,
          ok ? { vi: 'Dẫn nhiệt dọc thanh rắn', en: 'Conduction along solid rod' } : { vi: 'Chọn hình thức truyền nhiệt chính', en: 'Pick the main heat transfer mode' },
          { size: 18, weight: 700, fill: ok ? '#b91c1c' : '#334155' }
        ));
      } else if (c.id === 'water-pot') {
        /* Beaker + bottom heat + convection arrows when solved */
        board.appendChild(el('rect', { x: 112, y: 34, width: 176, height: 118, rx: 8, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 2.5 }));
        board.appendChild(el('path', { d: 'M186,174 Q200,148 214,174 Z', fill: '#f97316', stroke: '#dc2626', 'stroke-width': 2 }));
        if (ok) {
          /* Rising red center arrow, sinking blue side arrows */
          board.appendChild(el('path', { d: 'M200,136 V54 M192,66 L200,54 L208,66', fill: 'none', stroke: '#dc2626', 'stroke-width': 3.5, 'stroke-linecap': 'round' }));
          board.appendChild(el('path', { d: 'M144,58 V134 M136,122 L144,134 L152,122', fill: 'none', stroke: '#1d4ed8', 'stroke-width': 3, 'stroke-linecap': 'round' }));
          board.appendChild(el('path', { d: 'M256,58 V134 M248,122 L256,134 L264,122', fill: 'none', stroke: '#1d4ed8', 'stroke-width': 3, 'stroke-linecap': 'round' }));
        }
        board.appendChild(svg.biText(200, 202,
          ok ? { vi: 'Đối lưu: nóng lên, lạnh xuống', en: 'Convection: warm up, cool down' } : { vi: 'Chọn hình thức truyền nhiệt chính', en: 'Pick the main heat transfer mode' },
          { size: 18, weight: 700, fill: ok ? '#0369a1' : '#334155' }
        ));
      } else {
        /* Sun -> vacuum -> Earth */
        board.appendChild(el('rect', { x: 16, y: 20, width: 368, height: 144, rx: 12, fill: '#0f172a' }));
        board.appendChild(el('circle', { cx: 74, cy: 92, r: 30, fill: '#fde047', stroke: '#f59e0b', 'stroke-width': 3 }));
        board.appendChild(el('circle', { cx: 326, cy: 92, r: 24, fill: '#38bdf8', stroke: '#16a34a', 'stroke-width': 3 }));
        if (ok) {
          [72, 92, 112].forEach(function (ry) {
            board.appendChild(el('path', { d: 'M116,' + ry + ' H288 M278,' + (ry - 6) + ' L289,' + ry + ' L278,' + (ry + 6), fill: 'none', stroke: '#facc15', 'stroke-width': 3, 'stroke-linecap': 'round' }));
          });
        }
        board.appendChild(svg.biText(200, 198,
          ok ? { vi: 'Bức xạ nhiệt truyền qua chân không', en: 'Radiation travels through vacuum' } : { vi: 'Chọn hình thức truyền nhiệt chính', en: 'Pick the main heat transfer mode' },
          { size: 18, weight: 700, fill: ok ? '#b45309' : '#334155' }
        ));
      }
    }

    function draw() {
      var c = CASES.find(function (x) { return x.id === state.caseId; }) || CASES[0];
      var ok = !!state.solved[c.id];
      KL.ui.clear(board);
      board.appendChild(el('rect', { width: 400, height: 224, rx: 14, fill: '#f8fafc' }));
      drawScene(c, ok);

      KL.ui.clear(readout);
      if (state.chosenWay === null) {
        readout.appendChild(bi({ vi: 'Tình huống: ' + c.name.vi + ' — Hãy chọn cách truyền nhiệt chính bên dưới.', en: 'Case: ' + c.name.en + ' — Choose the main transfer mode below.' }));
      } else if (check(c.id, state.chosenWay)) {
        var lbl = WAY_LABEL[c.way];
        readout.appendChild(bi({
          vi: 'Đúng! ' + lbl.vi + (canTravelInVacuum(c.way) ? ' (truyền được trong chân không).' : ' (cần môi trường vật chất).'),
          en: 'Correct! ' + lbl.en + (canTravelInVacuum(c.way) ? ' (works in vacuum).' : ' (needs matter).')
        }));
      } else {
        readout.appendChild(bi({ vi: 'Chưa đúng rồi — hãy xem môi trường là rắn, lỏng hay chân không rồi thử lại.', en: 'Not quite — check whether the medium is solid, fluid, or vacuum and try again.' }));
      }

      KL.ui.clear(note);
      note.appendChild(bi(ok ? c.desc : {
        vi: 'Gợi ý: rắn → dẫn nhiệt; chất lưu di chuyển → đối lưu; chân không → bức xạ nhiệt.',
        en: 'Hint: solid → conduction; moving fluid → convection; vacuum → radiation.'
      }));
    }

    var caseBtns = CASES.map(function (c) {
      return h('button.wk-btn', {
        type: 'button',
        onclick: function () { state.caseId = c.id; state.chosenWay = null; draw(); }
      }, [bi(c.name)]);
    });

    var wayBtns = ['conduction', 'convection', 'radiation'].map(function (w) {
      return h('button.wk-btn', {
        type: 'button',
        onclick: function () {
          state.chosenWay = w;
          if (check(state.caseId, w)) {
            state.solved[state.caseId] = true;
            checkTasks();
          }
          draw();
        }
      }, [bi(WAY_LABEL[w])]);
    });

    host.appendChild(board);
    host.appendChild(h('div.wk-controls', null, caseBtns));
    host.appendChild(h('div.wk-controls', null, wayBtns));
    host.appendChild(readout);
    host.appendChild(note);
    draw();
  }

  heatPaths.model = {
    CASES: CASES,
    mainWay: mainWay,
    canTravelInVacuum: canTravelInVacuum,
    check: check,
    tasksDone: tasksDone
  };

  KL.registerWidget('p8-heat-transfer/heat-paths', heatPaths);
})(typeof window === 'undefined' ? globalThis : window);
