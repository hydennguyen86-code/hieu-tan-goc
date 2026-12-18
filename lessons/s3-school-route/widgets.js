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

  // Exact scale mapping for SVG (0.5 px per metre inside viewBox 0 0 420 310)
  const SCALE = 0.5;
  function toSvg(nodeKey) {
    const n = NODES[nodeKey];
    return { x: 70 + n.x * SCALE, y: 244 - n.y * SCALE };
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
        stroke: 'transparent', 'stroke-width': 20,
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

    function drawMap() {
      ui.clear(stage);
      const svg = S.el('svg', {
        viewBox: '0 0 420 310',
        role: 'group',
        'aria-label': 'Sơ đồ khu phố đến trường tương tác / Interactive neighbourhood school route map'
      });
      svg.appendChild(S.el('rect', { x: 6, y: 6, width: 408, height: 298, rx: 14, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
      svg.appendChild(S.biText(176, 30, { vi: 'Sơ đồ khu phố (giả sử)', en: 'Street map (assumed)' }, { size: 22, weight: 700, fill: '#0f172a' }));
      svg.appendChild(S.biText(366, 30, { vi: '↑ Bắc', en: '↑ North' }, { size: 22, weight: 800, fill: '#1d4ed8' }));

      const pts = {
        home: toSvg('home'),
        market: toSvg('market'),
        school: toSvg('school'),
        park: toSvg('park'),
        corner: toSvg('corner')
      };

      const mOn = active === 'market';
      const pOn = active === 'park';

      // Sidewalk visual cue along Park route (subtle green border) + traffic light icon at corner
      svg.appendChild(S.el('line', { x1: pts.home.x, y1: pts.home.y + 7, x2: pts.park.x + 7, y2: pts.park.y + 7, stroke: '#86efac', 'stroke-width': 3, 'stroke-dasharray': '6,4' }));
      svg.appendChild(S.el('line', { x1: pts.park.x + 7, y1: pts.park.y + 7, x2: pts.corner.x + 7, y2: pts.corner.y - 7, stroke: '#86efac', 'stroke-width': 3, 'stroke-dasharray': '6,4' }));
      svg.appendChild(S.el('line', { x1: pts.corner.x + 7, y1: pts.corner.y - 7, x2: pts.school.x, y2: pts.school.y - 7, stroke: '#86efac', 'stroke-width': 3, 'stroke-dasharray': '6,4' }));
      // Small traffic light icon near corner
      svg.appendChild(S.el('rect', { x: 356, y: 74, width: 12, height: 24, rx: 3, fill: '#1e293b' }));
      svg.appendChild(S.el('circle', { cx: 362, cy: 80, r: 3, fill: '#ef4444' }));
      svg.appendChild(S.el('circle', { cx: 362, cy: 86, r: 3, fill: '#facc15' }));
      svg.appendChild(S.el('circle', { cx: 362, cy: 92, r: 3, fill: '#22c55e' }));

      // Market route segments
      svg.appendChild(S.el('line', { x1: pts.home.x, y1: pts.home.y, x2: pts.market.x, y2: pts.market.y, stroke: mOn ? '#dc2626' : '#94a3b8', 'stroke-width': mOn ? 6 : 3 }));
      svg.appendChild(S.el('line', { x1: pts.market.x, y1: pts.market.y, x2: pts.school.x, y2: pts.school.y, stroke: mOn ? '#dc2626' : '#94a3b8', 'stroke-width': mOn ? 6 : 3 }));

      // Park route segments (3 legs: 550 m E, 300 m N, 100 m W)
      svg.appendChild(S.el('line', { x1: pts.home.x, y1: pts.home.y, x2: pts.park.x, y2: pts.park.y, stroke: pOn ? '#16a34a' : '#94a3b8', 'stroke-width': pOn ? 6 : 3 }));
      svg.appendChild(S.el('line', { x1: pts.park.x, y1: pts.park.y, x2: pts.corner.x, y2: pts.corner.y, stroke: pOn ? '#16a34a' : '#94a3b8', 'stroke-width': pOn ? 6 : 3 }));
      svg.appendChild(S.el('line', { x1: pts.corner.x, y1: pts.corner.y, x2: pts.school.x, y2: pts.school.y, stroke: pOn ? '#16a34a' : '#94a3b8', 'stroke-width': pOn ? 6 : 3 }));

      // Interactive segment hit areas (keyboard + click accessible)
      addInteractiveSeg(svg, pts.home, pts.market, 'market', 'Chọn tuyến qua Chợ (300 m) / Select Market route (300 m)');
      addInteractiveSeg(svg, pts.market, pts.school, 'market', 'Chọn tuyến qua Chợ (450 m) / Select Market route (450 m)');
      addInteractiveSeg(svg, pts.home, pts.park, 'park', 'Chọn tuyến qua Công viên (550 m) / Select Park route (550 m)');
      addInteractiveSeg(svg, pts.park, pts.corner, 'park', 'Chọn tuyến qua Công viên (300 m) / Select Park route (300 m)');
      addInteractiveSeg(svg, pts.corner, pts.school, 'park', 'Chọn tuyến qua Công viên (100 m) / Select Park route (100 m)');

      // Clean segment distance labels (no spoiler hints, Rule 44 >= 18)
      svg.appendChild(S.biText(38, 168, { vi: '300 m', en: '300 m' }, { size: 22, weight: 700, fill: mOn ? '#dc2626' : '#475569' }));
      svg.appendChild(S.biText(182, 76, { vi: '450 m', en: '450 m' }, { size: 22, weight: 700, fill: mOn ? '#dc2626' : '#475569' }));
      svg.appendChild(S.biText(208, 272, { vi: '550 m', en: '550 m' }, { size: 22, weight: 700, fill: pOn ? '#15803d' : '#475569' }));
      svg.appendChild(S.biText(384, 168, { vi: '300 m', en: '300 m' }, { size: 22, weight: 700, fill: pOn ? '#15803d' : '#475569' }));
      svg.appendChild(S.biText(324, 118, { vi: '100 m', en: '100 m' }, { size: 22, weight: 700, fill: pOn ? '#15803d' : '#475569' }));

      // Node markers & short names
      [
        { key: 'home', fill: '#dbeafe', stroke: '#1d4ed8', color: '#1e3a8a', lx: 70, ly: 274 },
        { key: 'market', fill: '#fee2e2', stroke: '#dc2626', color: '#991b1b', lx: 70, ly: 66 },
        { key: 'school', fill: '#fef3c7', stroke: '#d97706', color: '#92400e', lx: 292, ly: 66 },
        { key: 'park', fill: '#dcfce7', stroke: '#16a34a', color: '#166534', lx: 344, ly: 274 }
      ].forEach((n) => {
        const pt = pts[n.key];
        svg.appendChild(S.el('circle', { cx: pt.x, cy: pt.y, r: 8, fill: n.fill, stroke: n.stroke, 'stroke-width': 3 }));
        svg.appendChild(S.biText(n.lx, n.ly, { vi: NODES[n.key].vi, en: NODES[n.key].en }, { size: 22, weight: 800, fill: n.color }));
      });
      svg.appendChild(S.el('circle', { cx: pts.corner.x, cy: pts.corner.y, r: 5, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2 }));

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
        const totEn = lenSolved ? ' -> Total = 950 m.' : ' (add 3 legs in Task 1).';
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
        en: 'Task 2: Looking at the map, which route should you pick to walk to school safely?'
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
              q2Msg = { vi: 'Chuẩn! Dù dài hơn 200 m nhưng đường qua Công viên có vỉa hè và đèn tín hiệu an toàn hơn hẳn.', en: 'Spot on! Although 200 m longer, the Park route has sidewalks and traffic lights.' };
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
