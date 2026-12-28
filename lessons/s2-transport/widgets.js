/* [Gemini] s2-transport/route widget — Imaginary route & vehicle explorer (grade 2, TN&XH).
 * Model: routeType(vehicle), canGo(vehicle, from, to).
 * Imaginary map with no borders, flags, or brands: village -> town, island, or mountain.
 * Predict tab: car riding on a ferry across a river — which route type is the ferry using?
 * All code and SVG drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;

  var ROUTE_TYPE = {
    bike: 'road',
    coach: 'road',
    train: 'railway',
    boat: 'waterway',
    plane: 'airway'
  };

  var ROUTE_NAME = {
    road: { vi: 'đường bộ', en: 'a road' }, railway: { vi: 'đường sắt', en: 'a railway' },
    waterway: { vi: 'đường thuỷ', en: 'a waterway' }, airway: { vi: 'đường hàng không', en: 'an air route' }
  };

  var LINKS = {
    'village->town': { road: true, railway: true, waterway: false, airway: false },
    'village->island': { road: false, railway: false, waterway: true, airway: true },
    'village->mountain': { road: true, railway: false, waterway: false, airway: false }
  };

  var VEHICLES = [
    { id: 'bike', vi: 'Xe đạp', en: 'Bicycle' },
    { id: 'coach', vi: 'Ô tô khách', en: 'Coach' },
    { id: 'train', vi: 'Tàu hoả', en: 'Train' },
    { id: 'boat', vi: 'Thuyền', en: 'Boat' },
    { id: 'plane', vi: 'Máy bay', en: 'Aeroplane' }
  ];

  var DESTS = [
    { id: 'town', vi: 'Thị trấn', en: 'Town' },
    { id: 'island', vi: 'Đảo', en: 'Island' },
    { id: 'mountain', vi: 'Bản vùng núi', en: 'Mountain village' }
  ];

  /** Small map pictures, one shape per vehicle, all about 44 wide. */
  var WHEEL = function (x) { return '<circle cx="' + x + '" cy="9" r="4.5" fill="#1e293b"/>'; };
  var VEH_ART = {
    bike: '<circle cx="-11" cy="5" r="8" fill="#ffffff" stroke="#1e293b" stroke-width="2.6"/><circle cx="11" cy="5" r="8" fill="#ffffff" stroke="#1e293b" stroke-width="2.6"/><path d="M-11,5 L-3,-7 L8,-7 L11,5 M-3,-7 L1,5 L8,-7 M8,-7 L6,-13 L11,-14" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>',
    coach: '<rect x="-22" y="-13" width="44" height="21" rx="5" fill="#f59e0b" stroke="#92400e" stroke-width="2"/><rect x="-17" y="-8" width="9" height="8" fill="#fef3c7"/><rect x="-4" y="-8" width="9" height="8" fill="#fef3c7"/><rect x="9" y="-8" width="9" height="8" fill="#fef3c7"/>' + WHEEL(-12) + WHEEL(12),
    train: '<rect x="-26" y="-12" width="24" height="19" rx="3" fill="#0ea5e9" stroke="#0369a1" stroke-width="2"/><path d="M2,-12 H18 Q27,-6 27,7 H2 Z" fill="#0ea5e9" stroke="#0369a1" stroke-width="2"/><rect x="-21" y="-7" width="13" height="7" fill="#e0f2fe"/><rect x="7" y="-7" width="11" height="7" fill="#e0f2fe"/><line x1="-30" y1="13" x2="30" y2="13" stroke="#475569" stroke-width="2.6"/>' + WHEEL(-20) + WHEEL(-8) + WHEEL(8) + WHEEL(20),
    boat: '<path d="M-24,0 H24 L16,12 H-16 Z" fill="#b45309" stroke="#78350f" stroke-width="2" stroke-linejoin="round"/><line x1="0" y1="0" x2="0" y2="-20" stroke="#78350f" stroke-width="2.6"/><polygon points="2,-20 18,-4 2,-4" fill="#ffffff" stroke="#475569" stroke-width="1.8"/>',
    plane: '<ellipse cx="0" cy="-2" rx="24" ry="6" fill="#f8fafc" stroke="#475569" stroke-width="2"/><polygon points="-5,-4 -13,-18 -3,-18 7,-4" fill="#38bdf8" stroke="#0369a1" stroke-width="1.6"/><polygon points="-5,1 -13,13 -3,13 7,1" fill="#38bdf8" stroke="#0369a1" stroke-width="1.6"/><polygon points="-20,-5 -26,-14 -18,-14 -13,-6" fill="#0284c7"/>'
  };

  function routeType(vehicle) {
    return ROUTE_TYPE[vehicle] || null;
  }

  function canGo(vehicle, from, to) {
    var rt = routeType(vehicle);
    if (!rt) return false;
    var key = (from || 'village') + '->' + to;
    var avail = LINKS[key];
    return !!(avail && avail[rt]);
  }

  function missingQuestion(vehicle) {
    var rt = routeType(vehicle);
    if (rt === 'railway') return { vi: 'Từ đây tới đó có đường ray không?', en: 'Is there a railway track to get there?' };
    if (rt === 'road') return { vi: 'Từ đây tới đó có đường bộ nối liền không?', en: 'Is there a road going all the way there?' };
    if (rt === 'waterway') return { vi: 'Từ đây tới đó có sông hay biển không?', en: 'Is there a river or sea route to get there?' };
    return { vi: 'Nơi đến có đường băng cho máy bay đỗ xuống không?', en: 'Is there a runway there for a plane to land?' };
  }

  function drawMapSvg(dest, vehicle, moved) {
    var LBL = { size: 22, weight: 800, fill: '#1e293b' };
    // Sea, land on the left, a river along the bottom running out to sea
    var out = '<rect width="400" height="290" rx="14" fill="#bae6fd"/>' +
      '<path d="M0,14 Q0,0 14,0 L280,0 Q302,140 282,290 L14,290 Q0,290 0,276 Z" fill="#dcfce7"/>' +
      '<path d="M0,264 Q110,244 190,262 Q250,274 300,248" fill="none" stroke="#7dd3fc" stroke-width="20"/>' +
      '<ellipse cx="344" cy="160" rx="48" ry="34" fill="#bbf7d0" stroke="#15803d" stroke-width="2"/>' +
      '<polygon points="34,112 78,46 122,112" fill="#86efac" stroke="#15803d" stroke-width="2"/>' +
      '<path d="M110,214 L78,98 M110,214 L236,152" fill="none" stroke="#94a3b8" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M116,226 L240,166" fill="none" stroke="#475569" stroke-width="4" stroke-dasharray="7 4"/>';
    // Runways: one by the village, one on the island (planes only link places that have one)
    [[46, 234], [362, 180]].forEach(function (p) {
      out += '<g class="obj-runway"><rect x="' + (p[0] - 20) + '" y="' + (p[1] - 5) + '" width="40" height="10" rx="2" fill="#475569"/><line x1="' + (p[0] - 15) + '" y1="' + p[1] + '" x2="' + (p[0] + 15) + '" y2="' + p[1] + '" stroke="#ffffff" stroke-width="2" stroke-dasharray="5 4"/></g>';
    });
    var nodes = { village: { x: 110, y: 214 }, town: { x: 236, y: 152 }, mountain: { x: 78, y: 98 }, island: { x: 332, y: 156 } };
    Object.keys(nodes).forEach(function (k) {
      var n = nodes[k], on = k === dest;
      out += '<g class="obj-place"><circle cx="' + n.x + '" cy="' + n.y + '" r="' + (on ? 11 : 8) + '" fill="' + (on ? '#f59e0b' : '#ffffff') + '" stroke="#1e293b" stroke-width="2.2"/></g>';
    });
    out += T(46, 190, 'Làng', 'Village', LBL) + T(236, 86, 'Thị trấn', 'Town', LBL) + T(178, 34, 'Vùng núi', 'Hills', LBL) + T(344, 86, 'Đảo', 'Island', LBL);
    var pos = moved && nodes[dest] ? nodes[dest] : nodes.village;
    if (vehicle) {
      out += '<g class="obj-vehicle" transform="translate(' + pos.x + ' ' + (pos.y - 24) + ')">' + VEH_ART[vehicle] + '</g>';
    }
    return '<svg viewBox="0 0 400 290" xmlns="http://www.w3.org/2000/svg">' + out + '</svg>';
  }

  function drawFerrySvg(crossed) {
    var fx = crossed ? 268 : 132;
    var out = '<rect width="400" height="210" rx="14" fill="#e0f2fe"/>' +
      '<rect x="0" y="94" width="76" height="116" fill="#bbf7d0"/>' +
      '<rect x="324" y="94" width="76" height="116" fill="#bbf7d0"/>' +
      '<rect x="76" y="106" width="248" height="104" fill="#7dd3fc"/>' +
      '<path d="M96,176 q20,-8 40,0 M220,184 q20,-8 40,0" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>';
    // Ferry hull carrying a small car
    out += '<g class="obj-ferry" transform="translate(' + fx + ' 136)">' +
      '<path d="M-48,0 L48,0 L38,20 L-38,20 Z" fill="#64748b" stroke="#1e293b" stroke-width="2.2"/>' +
      '<rect x="-24" y="-18" width="48" height="16" rx="5" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>' +
      '<circle cx="-14" cy="-1" r="4.5" fill="#1e293b"/><circle cx="14" cy="-1" r="4.5" fill="#1e293b"/>' +
      '</g>';
    out += T(200, 34, crossed ? 'Phà chạy trên sông' : 'Ô tô trên phà qua sông', crossed ? 'Ferry sails on river' : 'Car on river ferry', { size: 22, weight: 800, fill: '#1e293b' });
    return '<svg viewBox="0 0 400 210" xmlns="http://www.w3.org/2000/svg">' + out + '</svg>';
  }

  function mount(el, ctx) {
    var h = KL.ui.h;
    var mode = 'map'; // 'map' | 'predict'
    var dest = 'town';
    var vehicle = null;
    var moved = false;
    var guess = null;
    var crossed = false;
    var lastFocus = null;
    var msg = {
      vi: 'Con chọn nơi muốn đến rồi chọn một phương tiện xem có đi tới được không nhé.',
      en: 'Pick a place to visit, then choose a vehicle to see if it can get there.'
    };

    function say(vi, en) {
      msg = { vi: vi, en: en };
      if (KL.speak && KL.speak.say) KL.speak.say({ vi: vi, en: en });
    }

    function render() {
      el.innerHTML = '';
      var tabMap = h('button', {
        type: 'button',
        'data-k': 'tab-map',
        'class': 'btn' + (mode === 'map' ? ' btn-primary' : ''),
        style: 'min-height:56px;min-width:120px;',
        'aria-pressed': String(mode === 'map'),
        onclick: function () {
          mode = 'map';
          lastFocus = 'tab-map';
          say('Con chọn nơi đến rồi chọn phương tiện thích hợp nhé.', 'Pick a place to go and choose a vehicle that can travel there.');
          render();
        }
      }, KL.ui.bi({ vi: 'Chọn đường đi', en: 'Route map' }));

      var tabPred = h('button', {
        type: 'button',
        'data-k': 'tab-predict',
        'class': 'btn' + (mode === 'predict' ? ' btn-primary' : ''),
        style: 'min-height:56px;min-width:120px;',
        'aria-pressed': String(mode === 'predict'),
        onclick: function () {
          mode = 'predict';
          lastFocus = 'tab-predict';
          say('Đoán xem: ô tô đứng trên phà qua sông thì phà đang đi trên loại đường nào?', 'Predict: when a car rides a ferry across a river, which route is the ferry using?');
          render();
        }
      }, KL.ui.bi({ vi: 'Đoán trước', en: 'Predict' }));

      var stage = h('div', { 'class': 'route-stage', 'data-role': 'tr-board', 'data-moved': moved ? '1' : '0', 'data-crossed': crossed ? '1' : '0' }, '');
      stage.innerHTML = mode === 'map' ? drawMapSvg(dest, vehicle, moved) : drawFerrySvg(crossed);

      var controls;
      if (mode === 'map') {
        var destBtns = DESTS.map(function (d) {
          return h('button', {
            type: 'button',
            'data-k': 'dest-' + d.id,
            'class': 'btn' + (dest === d.id ? ' btn-primary' : ''),
            style: 'min-height:56px;margin:4px;',
            'aria-pressed': String(dest === d.id),
            onclick: function () {
              dest = d.id;
              moved = false;
              lastFocus = 'dest-' + d.id;
              say('Nơi đến: ' + d.vi + '. Giờ con chọn một phương tiện nhé.', 'Destination: ' + d.en + '. Now pick a vehicle.');
              render();
            }
          }, KL.ui.bi({ vi: d.vi, en: d.en }));
        });
        var vehBtns = VEHICLES.map(function (v) {
          return h('button', {
            type: 'button',
            'data-k': 'veh-' + v.id,
            'class': 'btn' + (vehicle === v.id ? ' btn-primary' : ''),
            style: 'min-height:56px;margin:4px;',
            'aria-pressed': String(vehicle === v.id),
            onclick: function () {
              vehicle = v.id;
              lastFocus = 'veh-' + v.id;
              if (canGo(v.id, 'village', dest)) {
                moved = true;
                if (dest === 'town') ctx.done('go-town');
                if (dest === 'island') ctx.done('go-island');
                var dObj = DESTS.filter(function (x) { return x.id === dest; })[0];
                say(v.vi + ' tới nơi rồi: có ' + ROUTE_NAME[routeType(v.id)].vi + ' đi tới ' + dObj.vi.toLowerCase() + '.', v.en + ' arrives: ' + ROUTE_NAME[routeType(v.id)].en + ' links to the ' + dObj.en.toLowerCase() + '.');
              } else {
                moved = false;
                var mq = missingQuestion(v.id);
                say(v.vi + ' chưa đi được. ' + mq.vi, v.en + ' cannot go there. ' + mq.en);
              }
              render();
            }
          }, KL.ui.bi({ vi: v.vi, en: v.en }));
        });
        controls = h('div', { 'class': 'route-controls' }, [
          h('div', { style: 'margin:6px 0;display:flex;flex-wrap:wrap;gap:6px;' }, destBtns),
          h('div', { style: 'margin:6px 0;display:flex;flex-wrap:wrap;gap:6px;' }, vehBtns)
        ]);
      } else {
        var opts = [
          { id: 'road', vi: 'Đường bộ', en: 'Road' },
          { id: 'waterway', vi: 'Đường thuỷ', en: 'Waterway' },
          { id: 'railway', vi: 'Đường sắt', en: 'Railway' }
        ];
        var optBtns = opts.map(function (o) {
          return h('button', {
            type: 'button',
            'data-k': 'pred-' + o.id,
            'class': 'btn' + (guess === o.id ? ' btn-primary' : ''),
            style: 'min-height:56px;margin:4px;',
            'aria-pressed': String(guess === o.id),
            onclick: function () {
              guess = o.id;
              crossed = false;
              lastFocus = 'pred-' + o.id;
              say('Con đã chọn ' + o.vi + '. Bấm Cho phà chạy để xem nhé.', 'You picked ' + o.en + '. Tap Run ferry to see.');
              render();
            }
          }, KL.ui.bi({ vi: o.vi, en: o.en }));
        });
        var runBtn = h('button', {
          type: 'button',
          'data-k': 'pred-run',
          'class': 'btn btn-primary',
          style: 'min-height:56px;margin:4px;',
          onclick: function () {
            lastFocus = 'pred-run';
            if (!guess) {
              say('Con chọn một loại đường để đoán trước rồi mới bấm Cho phà chạy nhé.', 'Pick a route type to guess first before tapping Run ferry.');
              render();
              return;
            }
            crossed = true;
            ctx.done('predict-ferry');
            if (guess === 'waterway') {
              say('Đúng rồi! Ô tô đứng yên trên phà, còn phà chạy trên mặt sông nên là đường thuỷ.', 'Right! The car sits still while the ferry moves on the river, which is a waterway.');
            } else {
              say('Con nhìn hình nhé: ô tô đứng yên trên phà, còn chiếc phà đang chạy trên mặt nước sông, tức là đường thuỷ.', 'Look at the picture: the car stays still on deck while the ferry sails on river water on a waterway.');
            }
            render();
          }
        }, KL.ui.bi({ vi: 'Cho phà chạy', en: 'Run ferry' }));

        controls = h('div', { 'class': 'route-predict' }, [
          h('p', { style: 'font-weight:700;margin:6px 0;' }, KL.ui.bi({
            vi: 'Ô tô đi trên phà qua sông thì phà đang đi trên loại đường nào?',
            en: 'A car rides on a ferry across a river. Which route is the ferry using?'
          })),
          h('div', { style: 'display:flex;flex-wrap:wrap;gap:6px;' }, optBtns.concat([runBtn]))
        ]);
      }

      var msgBox = h('div', { 'class': 'widget-msg', role: 'status', 'aria-live': 'polite', style: 'margin-top:8px;font-weight:600;' },
        KL.ui.bi(msg));

      el.appendChild(h('div', { 'class': 'route-widget' }, [
        h('div', { 'class': 'route-tabs', style: 'display:flex;gap:8px;margin-bottom:8px;' }, [tabMap, tabPred]),
        stage,
        controls,
        msgBox
      ]));

      if (lastFocus && el.querySelector) {
        var btn = el.querySelector('[data-k="' + lastFocus + '"]');
        if (btn && btn.focus) btn.focus();
      }
    }

    render();
  }

  mount.model = {
    routeType: routeType,
    canGo: canGo,
    VEHICLES: VEHICLES,
    DESTS: DESTS,
    LINKS: LINKS
  };
  KL.registerWidget('s2-transport/route', mount);
})(typeof window !== 'undefined' ? window : globalThis);
