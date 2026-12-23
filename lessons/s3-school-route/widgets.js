(function (root) {
  'use strict';
  const KL = root.KL;
  const ID = 's3-school-route';
  const WNAME = ID + '/street-map';

  // Exact metric coordinates (metres):
  // Market route: home(0,0) -> N 300 m -> market(0,300) -> E 450 m -> school(450,300) => 750 m
  // Park detour:  home(0,0) -> E 550 m -> park(550,0) -> N 300 m -> corner(550,300) -> W 100 m -> school(450,300) => 950 m
  const NODES = {
    home: { x: 0, y: 0, vi: 'Nhà', en: 'Home' },
    market: { x: 0, y: 300, vi: 'Chợ', en: 'Market' },
    park: { x: 550, y: 0, vi: 'Công viên', en: 'Park' },
    corner: { x: 550, y: 300, vi: 'Ngã tư', en: 'Corner' },
    school: { x: 450, y: 300, vi: 'Trường', en: 'School' }
  };

  const ROUTES = {
    market: {
      id: 'market',
      safe: false,
      segments: [
        { from: 'home', to: 'market', m: 300 },
        { from: 'market', to: 'school', m: 450 }
      ]
    },
    park: {
      id: 'park',
      safe: true,
      segments: [
        { from: 'home', to: 'park', m: 550 },
        { from: 'park', to: 'corner', m: 300 },
        { from: 'corner', to: 'school', m: 100 }
      ]
    }
  };

  function dirOf(a, b) {
    const na = typeof a === 'string' ? NODES[a] : a;
    const nb = typeof b === 'string' ? NODES[b] : b;
    if (!na || !nb) return null;
    if (nb.y > na.y) return 'N';
    if (nb.y < na.y) return 'S';
    if (nb.x > na.x) return 'E';
    if (nb.x < na.x) return 'W';
    return null;
  }
  function routeLength(segments) {
    return (segments || []).reduce((sum, s) => sum + Number(s.m || 0), 0);
  }
  function isSafe(route) {
    const r = typeof route === 'string' ? ROUTES[route] : route;
    return !!(r && r.safe);
  }
  function check(task, answer) {
    if (!task) return false;
    if (task.kind === 'length') {
      const r = ROUTES[task.routeId];
      return !!r && Number(answer) === routeLength(r.segments);
    }
    if (task.kind === 'safe') {
      return isSafe(String(answer));
    }
    return false;
  }

  // Exact scale mapping for SVG (0.5 px per metre inside viewBox 0 0 400 424)
  const SCALE = 0.5;
  function toSvg(nodeKey) {
    const n = NODES[nodeKey];
    return { x: 62 + n.x * SCALE, y: 286 - n.y * SCALE };
  }

  const model = { nodes: NODES, routes: ROUTES, scale: SCALE, toSvg, dirOf, routeLength, isSafe, check };
  KL.models = KL.models || {};
  KL.models[ID] = model;

  function widget(host, opts) {
    const ui = KL.ui;
    const S = KL.svg;
    const done = (opts && opts.done) || function () {};

    ui.addStyle(
      's3sr-style',
      '.s3sr-wrap{display:flex;flex-direction:column;gap:12px;font-family:inherit}' +
      '.s3sr-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
      '.s3sr-btn{padding:8px 14px;border-radius:10px;border:2px solid #cbd5e1;background:#fff;cursor:pointer;font-weight:700;font-size:15px}' +
      '.s3sr-btn.on{border-color:#0284c7;background:#e0f2fe;color:#0369a1}' +
      '.s3sr-btn.ok{border-color:#16a34a;background:#dcfce7;color:#166534}' +
      '.s3sr-card{background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:12px;padding:12px 14px;font-size:15px;line-height:1.5}' +
      '.s3sr-q{background:#fff;border:1.5px solid #e2e8f0;border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px}' +
      '.s3sr-stage svg{width:100%;max-width:440px;height:auto;display:block;margin:0 auto}'
    );

    // Initial state: no route selected -> hides 950 m and safety conclusion
    let active = null;
    let lenSolved = false;
    let safeSolved = false;
    let q1Msg = null;
    let q2Msg = null;

    const wrap = ui.h('div.s3sr-wrap');
    const bar = ui.h('div.s3sr-bar');
    const stage = ui.h('div.s3sr-stage');
    const readout = ui.h('div.s3sr-card');
    const q1Box = ui.h('div.s3sr-q');
    const q2Box = ui.h('div.s3sr-q');

    wrap.appendChild(bar);
    wrap.appendChild(stage);
    wrap.appendChild(readout);
    wrap.appendChild(q1Box);
    wrap.appendChild(q2Box);
    host.appendChild(wrap);

    function pickRoute(id) {
      active = id;
      if (id === 'market') done('try-route1');
      if (id === 'park') done('try-route2');
      render();
    }

    function addInteractiveSeg(svg, p1, p2, routeId, ariaLabel) {
      const hit = S.el('line', {
        x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y,
        stroke: 'transparent', 'stroke-width': 30,
        role: 'button', tabindex: '0',
        'aria-label': ariaLabel,
        'data-seg-route': routeId,
        style: 'cursor:pointer'
      });
      hit.addEventListener('click', () => pickRoute(routeId));
      hit.addEventListener('keydown', (e) => {
        if (e && (e.key === 'Enter' || e.key === ' ')) {
          if (e.preventDefault) e.preventDefault();
          pickRoute(routeId);
        }
      });
      svg.appendChild(hit);
    }

    // Nhãn hai ngôn ngữ: VI 22, EN 18, hai dòng cách 26 (lớp vi / en do S.biText đặt)
    function label(svg, x, y, vi, en, fill, anchor) {
      svg.appendChild(S.biText(x, y, { vi, en }, { size: 22, weight: 800, fill: fill || '#0f172a', anchor: anchor || 'middle', gap: 26 }));
    }
    function shape(svg, tag, attrs) { svg.appendChild(S.el(tag, attrs)); }
    function rect(svg, x, y, width, height, fill, stroke, rx) {
      shape(svg, 'rect', { x, y, width, height, rx: rx || 0, fill, stroke: stroke || null, 'stroke-width': stroke ? 1.5 : null });
    }
    // Hình nhỏ của các nơi trên bản đồ: (x, y) là điểm giữa chân hình
    function drawHouse(svg, x, y) {
      rect(svg, x - 18, y - 24, 36, 24, '#fde68a', '#92400e');
      shape(svg, 'path', { d: `M${x - 24},${y - 23} L${x},${y - 43} L${x + 24},${y - 23} Z`, fill: '#ef4444', stroke: '#7f1d1d', 'stroke-width': 1.5 });
      rect(svg, x - 5, y - 14, 10, 14, '#92400e');
    }
    function drawMarket(svg, x, y) {
      rect(svg, x - 20, y - 14, 40, 14, '#fdba74', '#9a3412');
      [-13, -4, 5, 14].forEach((k, i) => shape(svg, 'circle', { cx: x + k, cy: y - 17, r: 4.5, fill: i % 2 ? '#22c55e' : '#ef4444' }));
      shape(svg, 'path', { d: `M${x - 19},${y - 14} V${y - 36} M${x + 19},${y - 14} V${y - 36}`, stroke: '#9a3412', 'stroke-width': 2.5, fill: 'none' });
      [0, 1, 2, 3].forEach((i) => rect(svg, x - 24 + i * 12, y - 44, 12, 11, i % 2 ? '#ffffff' : '#0ea5e9', '#0369a1'));
    }
    function drawSchool(svg, x, y) {
      rect(svg, x - 23, y - 24, 46, 24, '#fef3c7', '#b45309');
      shape(svg, 'path', { d: `M${x - 27},${y - 24} L${x},${y - 38} L${x + 27},${y - 24} Z`, fill: '#fb923c', stroke: '#92400e', 'stroke-width': 1.5 });
      rect(svg, x - 5, y - 14, 10, 14, '#92400e');
      [-18, 10].forEach((k) => rect(svg, x + k, y - 18, 8, 8, '#bae6fd', '#0369a1'));
      shape(svg, 'path', { d: `M${x},${y - 38} V${y - 52} h13 v8 h-13`, fill: '#dc2626', stroke: '#475569', 'stroke-width': 1.5 });
    }
    function drawTree(svg, x, y) {
      rect(svg, x - 3, y - 16, 6, 16, '#92400e');
      [[-9, -21, 10], [9, -21, 10], [0, -32, 12]].forEach((c) => shape(svg, 'circle', { cx: x + c[0], cy: y + c[1], r: c[2], fill: '#22c55e' }));
    }
    function drawSignal(svg, x, y) {
      rect(svg, x - 2, y - 14, 4, 14, '#475569');
      rect(svg, x - 8, y - 42, 16, 29, '#1e293b', null, 4);
      shape(svg, 'circle', { cx: x, cy: y - 34, r: 4.5, fill: '#ef4444' });
      shape(svg, 'circle', { cx: x, cy: y - 21, r: 4.5, fill: '#22c55e' });
    }

    function drawMap() {
      ui.clear(stage);
      const svg = S.el('svg', {
        viewBox: '0 0 400 424',
        role: 'group',
        'aria-label': 'Sơ đồ khu phố đến trường tương tác / Interactive neighbourhood school route map'
      });
      rect(svg, 4, 4, 392, 416, '#f8fafc', '#cbd5e1', 14);
      label(svg, 146, 32, 'Khu phố (giả sử)', 'Street map (assumed)');
      shape(svg, 'path', { d: 'M312,60 V20 M304,30 L312,18 L320,30', fill: 'none', stroke: '#1d4ed8', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
      label(svg, 328, 34, 'Bắc', 'North', '#1d4ed8', 'start');

      const pts = {
        home: toSvg('home'),
        market: toSvg('market'),
        school: toSvg('school'),
        park: toSvg('park'),
        corner: toSvg('corner')
      };
      const mOn = active === 'market';
      const pOn = active === 'park';
      const line = (a, b, stroke, w, dash) => shape(svg, 'line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, stroke, 'stroke-width': w, 'stroke-dasharray': dash || null, 'stroke-linecap': 'round' });
      const legsM = [[pts.home, pts.market], [pts.market, pts.school]];
      const legsP = [[pts.home, pts.park], [pts.park, pts.corner], [pts.corner, pts.school]];

      // Mặt đường, rồi vỉa hè lát gạch chạy dọc cả đường qua Công viên
      legsM.concat(legsP).forEach((l) => line(l[0], l[1], '#94a3b8', 14));
      const walk = `M${pts.home.x},${pts.home.y + 11} H${pts.park.x + 11} V${pts.corner.y - 11} H${pts.school.x}`;
      shape(svg, 'path', { d: walk, fill: 'none', stroke: '#b45309', 'stroke-width': 10 });
      shape(svg, 'path', { d: walk, fill: 'none', stroke: '#fde9c8', 'stroke-width': 8, 'stroke-dasharray': '10 2' });
      // Tuyến đang chọn: hai màu trung tính, không gợi ý tuyến nào an toàn
      if (mOn) legsM.forEach((l) => line(l[0], l[1], '#7c3aed', 7));
      if (pOn) legsP.forEach((l) => line(l[0], l[1], '#1d4ed8', 7));
      drawSignal(svg, 373, 176);

      drawMarket(svg, pts.market.x, 122);
      label(svg, 94, 98, 'Chợ', 'Market', null, 'start');
      drawSchool(svg, pts.school.x - 10, 119);
      label(svg, 308, 90, 'Trường', 'School', null, 'start');
      drawHouse(svg, pts.home.x, 346);
      label(svg, 94, 322, 'Nhà', 'Home', null, 'start');
      drawTree(svg, 326, 346);
      drawTree(svg, 356, 346);
      label(svg, 304, 322, 'Công viên', 'Park', null, 'end');

      [[172, 168, '450 m', mOn], [110, 216, '300 m', mOn], [294, 168, '100 m', pOn], [286, 224, '300 m', pOn], [200, 270, '550 m', pOn]].forEach((d) => {
        label(svg, d[0], d[1], d[2], d[2], d[3] ? (mOn ? '#6d28d9' : '#1d4ed8') : '#475569');
      });
      ['home', 'market', 'park', 'corner', 'school'].forEach((k) => shape(svg, 'circle', { cx: pts[k].x, cy: pts[k].y, r: k === 'corner' ? 5 : 8, fill: '#ffffff', stroke: '#1e293b', 'stroke-width': 3 }));

      // Vùng bấm nằm trên cùng (bấm chuột, chạm và bàn phím)
      addInteractiveSeg(svg, pts.home, pts.market, 'market', 'Chọn tuyến qua Chợ (300 m) / Select Market route (300 m)');
      addInteractiveSeg(svg, pts.market, pts.school, 'market', 'Chọn tuyến qua Chợ (450 m) / Select Market route (450 m)');
      addInteractiveSeg(svg, pts.home, pts.park, 'park', 'Chọn tuyến qua Công viên (550 m) / Select Park route (550 m)');
      addInteractiveSeg(svg, pts.park, pts.corner, 'park', 'Chọn tuyến qua Công viên (300 m) / Select Park route (300 m)');
      addInteractiveSeg(svg, pts.corner, pts.school, 'park', 'Chọn tuyến qua Công viên (100 m) / Select Park route (100 m)');

      // Chú giải: hai kí hiệu trên bản đồ
      shape(svg, 'path', { d: 'M20,386 H66', fill: 'none', stroke: '#b45309', 'stroke-width': 12 });
      shape(svg, 'path', { d: 'M20,386 H66', fill: 'none', stroke: '#fde9c8', 'stroke-width': 10, 'stroke-dasharray': '10 2' });
      label(svg, 78, 382, 'Vỉa hè', 'Sidewalk', null, 'start');
      drawSignal(svg, 206, 408);
      label(svg, 226, 382, 'Đèn tín hiệu', 'Signals', null, 'start');
      stage.appendChild(svg);
    }

    function render() {
      ui.clear(bar);
      bar.appendChild(ui.bi({ vi: 'Chọn đường đi (hoặc bấm trực tiếp lên đoạn đường):', en: 'Pick a route (or tap a road segment):' }));
      [
        { id: 'market', vi: 'Qua Chợ (Bắc → Đông)', en: 'Via Market (N → E)' },
        { id: 'park', vi: 'Qua Công viên (Đông → Bắc → Tây)', en: 'Via Park (E → N → W)' }
      ].forEach((r) => {
        bar.appendChild(ui.h('button.s3sr-btn' + (active === r.id ? '.on' : ''), {
          'data-route': r.id,
          onclick: () => pickRoute(r.id)
        }, ui.bi({ vi: r.vi, en: r.en })));
      });

      drawMap();

      ui.clear(readout);
      if (!active) {
        readout.appendChild(ui.bi({
          vi: 'Hãy bấm chọn từng đường trên bản đồ để xem hướng, vỉa hè và đèn tín hiệu rồi giải hai nhiệm vụ bên dưới.',
          en: 'Tap each route on the map to inspect its directions, sidewalks, and traffic lights, then solve both tasks below.'
        }));
      } else if (active === 'market') {
        const safeVi = safeSolved ? ' (đoạn hẹp, không có vỉa hè).' : '. Quan sát vỉa hè và đèn tín hiệu trên bản đồ nhé.';
        const safeEn = safeSolved ? ' (narrow road, no sidewalk).' : '. Check sidewalks and traffic lights on the map.';
        readout.appendChild(ui.bi({
          vi: 'Đường qua Chợ: đi hướng Bắc 300 m, rẽ hướng Đông 450 m' + safeVi,
          en: 'Via Market: go North 300 m, turn East 450 m' + safeEn
        }));
      } else {
        const safeVi = safeSolved ? ' (có vỉa hè và đèn tín hiệu)' : '';
        const safeEn = safeSolved ? ' (sidewalk and traffic lights)' : '';
        const totVi = lenSolved ? ' → Tổng = 950 m.' : ' (cộng 3 chặng ở Nhiệm vụ 1).';
        const totEn = lenSolved ? ' → Total = 950 m.' : ' (add 3 legs in Task 1).';
        readout.appendChild(ui.bi({
          vi: 'Đường qua Công viên: đi hướng Đông 550 m, rẽ Bắc 300 m, rồi rẽ Tây 100 m' + safeVi + totVi,
          en: 'Via Park: go East 550 m, turn North 300 m, then West 100 m' + safeEn + totEn
        }));
      }

      // Task 1: length via Park (550 + 300 + 100 = 950 m)
      ui.clear(q1Box);
      q1Box.appendChild(ui.bi({
        vi: 'Nhiệm vụ 1: Đường từ Nhà qua Công viên tới Trường dài tổng cộng bao nhiêu mét?',
        en: 'Task 1: How many metres in total is the route from Home via Park to School?'
      }));
      const q1Row = ui.h('div.s3sr-bar');
      ['750', '850', '950'].forEach((v) => {
        const cls = lenSolved && v === '950' ? '.ok' : '';
        q1Row.appendChild(ui.h('button.s3sr-btn' + cls, {
          'data-q1': v,
          onclick: () => {
            if (check({ kind: 'length', routeId: 'park' }, v)) {
              lenSolved = true;
              q1Msg = { vi: 'Đúng! 550 m + 300 m + 100 m = 950 m.', en: 'Right! 550 m + 300 m + 100 m = 950 m.' };
              done('check-len');
            } else {
              q1Msg = { vi: 'Chưa đúng. Cộng đủ cả 3 chặng đường qua Công viên: 550 m, 300 m và 100 m nhé.', en: 'Not yet. Add all 3 Park route legs: 550 m, 300 m, and 100 m.' };
            }
            render();
          }
        }, ui.bi({ vi: v + ' m', en: v + ' m' })));
      });
      q1Box.appendChild(q1Row);
      if (q1Msg) q1Box.appendChild(ui.bi(q1Msg));

      // Task 2: safer route (no spoiler labels in buttons)
      ui.clear(q2Box);
      q2Box.appendChild(ui.bi({
        vi: 'Nhiệm vụ 2: Quan sát bản đồ, con nên chọn đường nào để đi bộ đến trường an toàn hơn?',
        en: 'Task 2: Looking at the map, which route is safer for walking to school?'
      }));
      const q2Row = ui.h('div.s3sr-bar');
      [
        { id: 'market', vi: 'Qua Chợ', en: 'Via Market' },
        { id: 'park', vi: 'Qua Công viên', en: 'Via Park' }
      ].forEach((opt) => {
        const cls = safeSolved && opt.id === 'park' ? '.ok' : '';
        q2Row.appendChild(ui.h('button.s3sr-btn' + cls, {
          'data-q2': opt.id,
          onclick: () => {
            if (check({ kind: 'safe' }, opt.id)) {
              safeSolved = true;
              q2Msg = { vi: 'Chuẩn! Dù dài hơn, đường qua Công viên có vỉa hè và đèn tín hiệu nên an toàn hơn.', en: 'Spot on! It is longer, but the Park route has sidewalks and traffic lights, so it is safer.' };
              done('check-safe');
            } else {
              q2Msg = { vi: 'Đường qua Chợ ngắn hơn nhưng không có vỉa hè; đi bộ cần ưu tiên đường an toàn trước.', en: 'Via Market is shorter but lacks a sidewalk; safety comes first when walking.' };
            }
            render();
          }
        }, ui.bi({ vi: opt.vi, en: opt.en })));
      });
      q2Box.appendChild(q2Row);
      if (q2Msg) q2Box.appendChild(ui.bi(q2Msg));
    }

    render();
  }

  widget.model = model;
  KL.registerWidget(WNAME, widget);
})(typeof window !== 'undefined' ? window : globalThis);
