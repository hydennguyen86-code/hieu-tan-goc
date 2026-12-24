/* [Opus] b8-ecosystem widgets: "b8-ecosystem/food-web".
 *
 * Mode "web": a rice-field food web of 7 species. Arrows point from the organism that is EATEN to the one that EATS it
 *   (the way food and energy flow). Tap a species, then "Bắt hết loài này" (remove it) or "Thả thêm loài này" (more of it). The lab asks
 *   how its prey (or the species that eat it, see ASK_EATERS) may change; only after the answer does every other species show a badge,
 *   up / down / no direct change. A wrong prediction is compared and does not finish a task: the child tries another species or action
 *   first, or starts again. "Xem vòng sau" shows the next ring of effects.
 *   "Xem chuỗi tiếp theo" highlights each food chain of the web in turn.
 * Mode "sort": one organism card at a time; the child taps producer, consumer or decomposer.
 * Everything is qualitative: no population numbers are invented.
 *
 * Pure model (no DOM): KL.widgets['b8-ecosystem/food-web'].model
 *   SPECIES                 [{ id, name: Bi, role }] every organism the lesson draws (web species + grass + decomposers)
 *   web                     [[eaten, eater], ...] the 9 feeding links of the rice-field web
 *   eats(id, web?)          ids that `id` eats;   eatenBy(id, web?)  ids that eat `id`
 *   producers(web?)         species of the web that eat nobody in it (here: 'lua')
 *   chains(web?)            every food chain from a producer to a species nothing eats: arrays of ids, 4 chains for the full web
 *   level(id, web?)         consumer orders this species has over all chains, sorted: lua [0], sau [1], ran [2, 3], dai-bang [2, 3, 4]
 *   levelIn(chain, id)      position in one chain: 0 producer, 1 first-order consumer, ... ; -1 if absent
 *   without(id, web?)       the web with every link of `id` taken out
 *   removeEffect(id)        { other id: 'up' | 'down' | 'same' } direct effect of removing `id` (the removed id is not a key)
 *   moreEffect(id)          same, when there are MORE of `id`
 *   ripple(id, how)         next ring ('remove' | 'more'): only species with no direct change; 'up' | 'down' | 'mixed' | 'same'
 *   roleOf(id)              'producer' | 'consumer' | 'decomposer' | null
 *   classify(id, answer)    -> { ok, text: Bi }
 *   askAbout(id)            { eaters: bool, ids } the neighbours of `id` the prediction question is about
 *   expected(id, how)       'up' | 'down': the direct change of those neighbours
 *   chainText(chain, lang)  'Lúa → sâu → ếch' / 'Rice → caterpillar → frog'
 * model.draw holds SVG STRING helpers (organism icons, the whole web) that lesson.js reuses, so lesson and widget look alike.
 * Every organism icon is a <g class="org org-<id>">, so a test can count how many of each are drawn in a figure.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#64748b', GREEN = '#16a34a', RED = '#dc2626', ORANGE = '#ea580c';

  /* ------------------------------------------------------------------ data */
  var SPECIES = [
    { id: 'lua', name: { vi: 'lúa', en: 'rice' }, pl: 'rice', role: 'producer' },
    { id: 'co', name: { vi: 'cỏ', en: 'grass' }, pl: 'grass', role: 'producer' },
    { id: 'sau', name: { vi: 'sâu', en: 'caterpillar' }, pl: 'caterpillars', role: 'consumer' },
    { id: 'chau-chau', name: { vi: 'châu chấu', en: 'grasshopper' }, pl: 'grasshoppers', role: 'consumer' },
    { id: 'chuot', name: { vi: 'chuột', en: 'rat' }, pl: 'rats', role: 'consumer' },
    { id: 'ech', name: { vi: 'ếch', en: 'frog' }, pl: 'frogs', role: 'consumer' },
    { id: 'ran', name: { vi: 'rắn', en: 'snake' }, pl: 'snakes', role: 'consumer' },
    { id: 'dai-bang', name: { vi: 'đại bàng', en: 'eagle' }, pl: 'eagles', role: 'consumer' },
    { id: 'nam', name: { vi: 'nấm', en: 'fungi' }, pl: 'fungi', role: 'decomposer' },
    { id: 'vi-khuan', name: { vi: 'vi khuẩn', en: 'bacteria' }, pl: 'bacteria', role: 'decomposer' }
  ];
  /* [eaten, eater]: the arrow goes from the first to the second */
  var WEB = [
    ['lua', 'sau'], ['lua', 'chau-chau'], ['lua', 'chuot'],
    ['sau', 'ech'], ['chau-chau', 'ech'],
    ['ech', 'ran'], ['chuot', 'ran'],
    ['ran', 'dai-bang'], ['chuot', 'dai-bang']
  ];
  var WEB_IDS = ['lua', 'sau', 'chau-chau', 'chuot', 'ech', 'ran', 'dai-bang'];
  var SORT_IDS = ['lua', 'sau', 'nam', 'ech', 'co', 'vi-khuan', 'chuot', 'dai-bang', 'chau-chau', 'ran'];

  /* For these species the prediction is about the ones that eat them (rice eats nobody; the caterpillar task is about its enemy);
   * for the others it is about their prey. */
  var ASK_EATERS = ['lua', 'sau', 'chau-chau'];

  function sp(id) { return SPECIES.filter(function (s) { return s.id === id; })[0] || null; }
  function nodesOf(web) {
    var out = [];
    WEB_IDS.forEach(function (id) { if (web.some(function (e) { return e[0] === id || e[1] === id; })) out.push(id); });
    return out;
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  /* English verb agreement: 'rice' and 'grass' alone are singular */
  function v(ids, plural, single) { return ids.length === 1 && (ids[0] === 'lua' || ids[0] === 'co') ? single : plural; }

  var SORT_HINT = { vi: 'Nó tự tạo chất hữu cơ, ăn sinh vật khác hay phân giải xác, chất thải?', en: 'Does it make its own organic matter, eat others, or break down remains and waste?' };
  var WHY = {
    lua: { vi: 'Lúa có diệp lục, dùng ánh sáng để tự tạo chất hữu cơ từ nước và khí carbon dioxide.', en: 'Rice has chlorophyll and uses light to make its own organic matter from water and carbon dioxide.' },
    co: { vi: 'Cỏ là cây xanh, tự quang hợp tạo chất hữu cơ.', en: 'Grass is a green plant: it makes its own organic matter by photosynthesis.' },
    sau: { vi: 'Sâu không tự tạo được chất hữu cơ, phải ăn lá lúa.', en: 'A caterpillar cannot make organic matter; it eats rice leaves.' },
    'chau-chau': { vi: 'Châu chấu ăn lá cây, nên là sinh vật tiêu thụ bậc 1.', en: 'A grasshopper eats leaves, so it is a first-order consumer.' },
    chuot: { vi: 'Chuột ăn thóc lúa, lấy chất hữu cơ từ cây.', en: 'A rat eats rice grain, taking organic matter from the plant.' },
    ech: { vi: 'Ếch ăn sâu bọ, lấy chất hữu cơ từ con mồi.', en: 'A frog eats insects, taking organic matter from its prey.' },
    ran: { vi: 'Rắn ăn ếch và chuột, nên là sinh vật tiêu thụ.', en: 'A snake eats frogs and rats, so it is a consumer.' },
    'dai-bang': { vi: 'Đại bàng ăn rắn và chuột. Dù đứng cuối chuỗi nhưng đại bàng vẫn là sinh vật tiêu thụ.', en: 'An eagle eats snakes and rats. It is at the end of the chain but it is still a consumer.' },
    nam: { vi: 'Nấm không có diệp lục. Nấm phân giải xác và rơm rạ thành chất vô cơ trả lại đất.', en: 'Fungi have no chlorophyll. They break down dead remains and straw into inorganic matter for the soil.' },
    'vi-khuan': { vi: 'Vi khuẩn trong đất phân giải xác, chất thải thành chất vô cơ cho cây dùng lại.', en: 'Soil bacteria break down dead remains and waste into inorganic matter that plants use again.' }
  };

  /* ------------------------------------------------------------------ model */
  var model = {
    SPECIES: SPECIES, web: WEB, WEB_IDS: WEB_IDS, SORT_IDS: SORT_IDS, ASK_EATERS: ASK_EATERS,
    species: sp,
    name: function (id, lang) { var s = sp(id); return s ? s.name[lang || 'vi'] : id; },
    eats: function (id, web) { return (web || WEB).filter(function (e) { return e[1] === id; }).map(function (e) { return e[0]; }); },
    eatenBy: function (id, web) { return (web || WEB).filter(function (e) { return e[0] === id; }).map(function (e) { return e[1]; }); },
    /** true when the arrow from -> to is a real link: `to` eats `from`. */
    isLink: function (from, to, web) { return (web || WEB).some(function (e) { return e[0] === from && e[1] === to; }); },
    producers: function (web) {
      web = web || WEB;
      return nodesOf(web).filter(function (id) { return model.eats(id, web).length === 0 && model.eatenBy(id, web).length > 0; });
    },
    /** Every path from a producer to a species that nothing in the web eats. */
    chains: function (web) {
      web = web || WEB;
      var out = [];
      function walk(path) {
        var last = path[path.length - 1], next = model.eatenBy(last, web);
        if (!next.length) { if (path.length > 1) out.push(path); return; }
        next.forEach(function (n) { if (path.indexOf(n) < 0) walk(path.concat([n])); });
      }
      model.producers(web).forEach(function (p) { walk([p]); });
      return out;
    },
    levelIn: function (chain, id) { return chain.indexOf(id); },
    /** All consumer orders the species takes in the chains of the web (0 = producer), sorted, no repeats. */
    level: function (id, web) {
      var seen = {};
      model.chains(web).forEach(function (c) { var k = c.indexOf(id); if (k >= 0) seen[k] = true; });
      return Object.keys(seen).map(Number).sort(function (a, b) { return a - b; });
    },
    without: function (id, web) { return (web || WEB).filter(function (e) { return e[0] !== id && e[1] !== id; }); },
    /** Direct effect on the other species when `id` goes up ('more') or down ('remove'):
     *  the species that eat it follow their food; the species it eats move the opposite way. */
    effect: function (id, how) {
      var up = how === 'more', res = {};
      WEB_IDS.forEach(function (o) { if (o !== id) res[o] = 'same'; });
      model.eatenBy(id).forEach(function (o) { res[o] = up ? 'up' : 'down'; });
      model.eats(id).forEach(function (o) { res[o] = up ? 'down' : 'up'; });
      return res;
    },
    removeEffect: function (id) { return model.effect(id, 'remove'); },
    moreEffect: function (id) { return model.effect(id, 'more'); },
    /** The next ring: species with no direct change feel the species that did change. Same rule, one step further. */
    ripple: function (id, how) {
      var first = model.effect(id, how), out = {};
      Object.keys(first).forEach(function (o) {
        if (first[o] !== 'same') return;
        var votes = [];
        Object.keys(first).forEach(function (x) {
          if (first[x] === 'same') return;
          var s = first[x] === 'up' ? 1 : -1;
          if (model.isLink(o, x)) votes.push(-s);      // x eats o: more x, fewer o
          if (model.isLink(x, o)) votes.push(s);       // o eats x: more food, more o
        });
        out[o] = !votes.length ? 'same' : votes.every(function (v) { return v > 0; }) ? 'up' : votes.every(function (v) { return v < 0; }) ? 'down' : 'mixed';
      });
      return out;
    },
    roleOf: function (id) { var s = sp(id); return s ? s.role : null; },
    classify: function (id, answer) {
      var s = sp(id);
      if (!s) return { ok: false, text: { vi: 'Không có sinh vật này.', en: 'Unknown organism.' } };
      var ok = s.role === answer, w = WHY[id];
      if (ok) return { ok: true, text: { vi: 'Chính xác. ' + w.vi, en: 'Right. ' + w.en } };
      return { ok: false, text: { vi: cap(s.name.vi) + ' không thuộc nhóm này. ' + SORT_HINT.vi, en: 'Not this group. ' + SORT_HINT.en } };
    },
    chainText: function (chain, lang) {
      lang = lang || 'vi';
      return chain.map(function (id, i) { var n = model.name(id, lang); return i ? n : cap(n); }).join(' → ');
    },
    askAbout: function (id) { var eaters = ASK_EATERS.indexOf(id) >= 0; return { eaters: eaters, ids: eaters ? model.eatenBy(id) : model.eats(id) }; },
    expected: function (id, how) { return model.effect(id, how)[model.askAbout(id).ids[0]]; },
    /** Words for the effect message, e.g. { vi: 'Bắt hết rắn (lúc đầu): ...', en: '...' }. */
    explain: function (id, how) {
      var e = model.effect(id, how), ups = [], downs = [];
      Object.keys(e).forEach(function (o) { if (e[o] === 'up') ups.push(o); if (e[o] === 'down') downs.push(o); });
      function list(ids, lang) { return ids.map(function (x) { return lang === 'vi' ? model.name(x, 'vi') : sp(x).pl; }).join(', '); }
      var n = sp(id).name, pl = sp(id).pl, vi, en;
      if (how === 'more') {
        vi = 'Thêm nhiều ' + n.vi + ' (lúc đầu): ' + (ups.length ? list(ups, 'vi') + ' có thêm thức ăn nên có thể tăng' : 'không loài nào được thêm thức ăn') +
          (downs.length ? '; ' + list(downs, 'vi') + ' bị ăn nhiều hơn nên có thể giảm.' : '.');
        en = 'More ' + pl + ' (at first): ' + (ups.length ? list(ups, 'en') + v(ups, ' get more food and may go up', ' gets more food and may go up') : 'no species gets more food') +
          (downs.length ? '; ' + list(downs, 'en') + v(downs, ' get eaten more and may go down.', ' gets eaten more and may go down.') : '.');
      } else {
        vi = 'Bắt hết ' + n.vi + ' (lúc đầu): ' + (downs.length ? list(downs, 'vi') + ' mất nguồn thức ăn nên có thể giảm' : 'không loài nào mất thức ăn') +
          (ups.length ? '; ' + list(ups, 'vi') + ' bớt kẻ ăn mình nên có thể tăng.' : '.');
        en = 'No more ' + pl + ' (at first): ' + (downs.length ? list(downs, 'en') + v(downs, ' lose food and may go down', ' loses food and may go down') : 'no species loses food') +
          (ups.length ? '; ' + list(ups, 'en') + v(ups, ' have fewer enemies and may go up.', ' has fewer eaters and may go up.') : '.');
      }
      return { vi: vi, en: en };
    }
  };

  /* ------------------------------------------------------------------ drawing kit (SVG strings) */
  function f1(x) { return Math.round(x * 10) / 10; }
  function arrow(x1, y1, x2, y2, color, width) { return KL.svg.arrow(f1(x1), f1(y1), f1(x2), f1(y2), color, width); }
  /* An arrow between two circles: starts r1 after (x1,y1), stops r2 before (x2,y2). */
  function link(x1, y1, r1, x2, y2, r2, color, width, dash) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L;
    var s = arrow(x1 + ux * r1, y1 + uy * r1, x2 - ux * r2, y2 - uy * r2, color, width);
    return dash ? s.replace('/>', ' stroke-dasharray="' + dash + '"/>') : s;
  }

  /* Organism icons, drawn in a box about 80 x 80 around (0, 0). */
  var ICON = {
    lua: function () {
      var g = '<ellipse cx="0" cy="38" rx="24" ry="4" fill="#a16207" opacity="0.35"/>' +
        '<path d="M-3,38 C-6,12 -16,-6 -32,-16" stroke="#16a34a" stroke-width="5" fill="none" stroke-linecap="round"/>' +
        '<path d="M3,38 C6,12 18,-2 32,-8" stroke="#16a34a" stroke-width="5" fill="none" stroke-linecap="round"/>' +
        '<path d="M-1,38 C-4,10 -10,-12 -16,-32" stroke="#15803d" stroke-width="5" fill="none" stroke-linecap="round"/>' +
        '<path d="M0,38 C2,12 4,-10 6,-30" stroke="#15803d" stroke-width="4" fill="none" stroke-linecap="round"/>' +
        '<path d="M6,-30 C16,-40 26,-34 30,-18" stroke="#a16207" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
      [[10, -34, -40], [15, -36, -10], [20, -35, 10], [24, -32, 35], [27, -27, 55], [29, -22, 70], [30, -17, 85]].forEach(function (p) {
        g += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="3.6" ry="2.4" transform="rotate(' + p[2] + ' ' + p[0] + ' ' + p[1] + ')" fill="#facc15" stroke="#ca8a04" stroke-width="1"/>';
      });
      return g;
    },
    co: function () {
      return '<ellipse cx="0" cy="36" rx="28" ry="4" fill="#a16207" opacity="0.35"/>' +
        [['M-18,36 Q-20,6 -32,-8', '#22c55e'], ['M-8,36 Q-10,0 -6,-26', '#16a34a'], ['M2,36 Q4,4 14,-20', '#22c55e'],
          ['M12,36 Q16,10 30,-2', '#16a34a'], ['M-2,36 Q-2,10 2,-10', '#15803d'], ['M-12,36 Q-18,16 -20,6', '#15803d']].map(function (p) {
          return '<path d="' + p[0] + '" stroke="' + p[1] + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
        }).join('');
    },
    sau: function () {
      var g = '';
      for (var i = 0; i < 5; i++) {
        var x = -32 + i * 12, y = 14 - 9 * Math.sin(Math.PI * i / 4);
        g += '<path d="M' + f1(x - 3) + ',' + f1(y + 8) + ' l-2,6 M' + f1(x + 3) + ',' + f1(y + 8) + ' l2,6" stroke="#3f6212" stroke-width="2" stroke-linecap="round"/>' +
          '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="9.5" fill="#84cc16" stroke="#4d7c0f" stroke-width="2"/>';
      }
      return g + '<path d="M24,-4 L20,-16 M31,-4 L35,-16" stroke="#3f6212" stroke-width="2.5" stroke-linecap="round"/>' +
        '<circle cx="28" cy="6" r="11.5" fill="#65a30d" stroke="#3f6212" stroke-width="2"/>' +
        '<circle cx="32" cy="3" r="2.6" fill="' + INK + '"/><path d="M28,11 q4,3 8,0" stroke="#3f6212" stroke-width="1.8" fill="none"/>';
    },
    'chau-chau': function () {
      return '<path d="M-6,8 L-22,-14 L-34,18" stroke="#3f6212" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>' +
        '<ellipse cx="-2" cy="6" rx="27" ry="9.5" fill="#65a30d" stroke="#3f6212" stroke-width="2"/>' +
        '<path d="M-26,2 Q0,-12 20,-2 Q0,0 -26,8 Z" fill="#a3e635" stroke="#4d7c0f" stroke-width="1.5"/>' +
        '<path d="M14,12 L18,24 M5,13 L3,24" stroke="#3f6212" stroke-width="3" stroke-linecap="round"/>' +
        '<ellipse cx="27" cy="2" rx="10" ry="9" fill="#84cc16" stroke="#3f6212" stroke-width="2"/>' +
        '<circle cx="30" cy="0" r="2.6" fill="' + INK + '"/>' +
        '<path d="M31,-6 Q40,-22 46,-24 M26,-6 Q29,-24 33,-30" stroke="#3f6212" stroke-width="2" fill="none" stroke-linecap="round"/>';
    },
    chuot: function () {
      return '<path d="M-26,10 C-42,8 -44,-10 -34,-18" stroke="#9ca3af" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
        '<ellipse cx="-12" cy="23" rx="6" ry="3.5" fill="#f9a8d4"/><ellipse cx="8" cy="23" rx="6" ry="3.5" fill="#f9a8d4"/>' +
        '<ellipse cx="-4" cy="8" rx="26" ry="16" fill="#9ca3af" stroke="#4b5563" stroke-width="2"/>' +
        '<ellipse cx="22" cy="2" rx="15" ry="11" fill="#9ca3af" stroke="#4b5563" stroke-width="2"/>' +
        '<circle cx="15" cy="-10" r="8.5" fill="#d1d5db" stroke="#4b5563" stroke-width="2"/><circle cx="15" cy="-10" r="4" fill="#f9a8d4"/>' +
        '<circle cx="26" cy="-1" r="2.6" fill="' + INK + '"/><circle cx="37" cy="4" r="3.2" fill="#f472b6"/>' +
        '<path d="M33,7 L44,4 M33,8 L44,11" stroke="#4b5563" stroke-width="1.5" stroke-linecap="round"/>';
    },
    ech: function () {
      return '<ellipse cx="-25" cy="16" rx="13" ry="8" fill="#16a34a" stroke="#14532d" stroke-width="2"/>' +
        '<ellipse cx="25" cy="16" rx="13" ry="8" fill="#16a34a" stroke="#14532d" stroke-width="2"/>' +
        '<ellipse cx="0" cy="6" rx="27" ry="19" fill="#22c55e" stroke="#14532d" stroke-width="2"/>' +
        '<ellipse cx="0" cy="13" rx="15" ry="10" fill="#bbf7d0"/>' +
        '<ellipse cx="-12" cy="27" rx="7" ry="3.5" fill="#16a34a"/><ellipse cx="12" cy="27" rx="7" ry="3.5" fill="#16a34a"/>' +
        '<circle cx="-12" cy="-12" r="9" fill="#22c55e" stroke="#14532d" stroke-width="2"/><circle cx="12" cy="-12" r="9" fill="#22c55e" stroke="#14532d" stroke-width="2"/>' +
        '<circle cx="-12" cy="-13" r="5" fill="#fff"/><circle cx="12" cy="-13" r="5" fill="#fff"/>' +
        '<circle cx="-11" cy="-13" r="2.5" fill="' + INK + '"/><circle cx="13" cy="-13" r="2.5" fill="' + INK + '"/>' +
        '<path d="M-10,1 Q0,7 10,1" stroke="#14532d" stroke-width="2" fill="none" stroke-linecap="round"/>';
    },
    ran: function () {
      var body = 'M-36,26 C-22,38 -6,30 -10,16 C-14,2 2,-8 14,-2 C22,2 22,-10 18,-14';
      return '<path d="' + body + '" stroke="#a16207" stroke-width="11" fill="none" stroke-linecap="round"/>' +
        '<path d="' + body + '" stroke="#713f12" stroke-width="11" fill="none" stroke-dasharray="3 9" opacity="0.45"/>' +
        '<ellipse cx="22" cy="-18" rx="11" ry="7.5" transform="rotate(-20 22 -18)" fill="#ca8a04" stroke="#713f12" stroke-width="2"/>' +
        '<circle cx="25" cy="-21" r="2.2" fill="' + INK + '"/>' +
        '<path d="M32,-22 L40,-25 L44,-29 M40,-25 L45,-23" stroke="' + RED + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
    },
    'dai-bang': function () {
      var wingL = 'M-6,-2 C-16,-20 -32,-26 -46,-18 L-38,-12 L-44,-6 L-33,-4 L-37,3 L-24,1 L-24,7 L-8,6 Z';
      var wingR = 'M6,-2 C16,-20 32,-26 46,-18 L38,-12 L44,-6 L33,-4 L37,3 L24,1 L24,7 L8,6 Z';
      return '<path d="' + wingL + '" fill="#92400e" stroke="#451a03" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="' + wingR + '" fill="#92400e" stroke="#451a03" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M-8,20 L-10,34 L0,30 L10,34 L8,20 Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>' +
        '<ellipse cx="0" cy="6" rx="11" ry="18" fill="#78350f" stroke="#451a03" stroke-width="2"/>' +
        '<path d="M-5,22 l-2,6 M5,22 l2,6" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="0" cy="-15" r="10" fill="#fff" stroke="#94a3b8" stroke-width="1.5"/>' +
        '<circle cx="-4" cy="-17" r="1.8" fill="' + INK + '"/><circle cx="4" cy="-17" r="1.8" fill="' + INK + '"/>' +
        '<path d="M-3.5,-12 L3.5,-12 Q3.5,-6 0,-4 Z" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>';
    },
    nam: function () {
      return '<path d="M-7,4 L-9,36 L9,36 L7,4 Z" fill="#fef3c7" stroke="#a16207" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M-32,8 C-30,-28 30,-28 32,8 Z" fill="#b45309" stroke="#78350f" stroke-width="2" stroke-linejoin="round"/>' +
        '<circle cx="-14" cy="-6" r="4" fill="#fde68a"/><circle cx="6" cy="-13" r="4" fill="#fde68a"/><circle cx="18" cy="-1" r="3" fill="#fde68a"/>' +
        '<path d="M22,36 L23,22 L29,22 L30,36 Z" fill="#fef3c7" stroke="#a16207" stroke-width="1.5"/>' +
        '<path d="M16,24 C17,10 35,10 36,24 Z" fill="#c2410c" stroke="#78350f" stroke-width="1.5"/>' +
        '<ellipse cx="0" cy="37" rx="36" ry="3.5" fill="#a16207" opacity="0.35"/>';
    },
    'vi-khuan': function () {
      function rod(x, y, a, c, s) {
        return '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')">' +
          '<path d="M16,0 q6,-5 10,0 t10,0" stroke="' + s + '" stroke-width="2" fill="none" stroke-linecap="round"/>' +
          '<rect x="-17" y="-7.5" width="34" height="15" rx="7.5" fill="' + c + '" stroke="' + s + '" stroke-width="2"/>' +
          '<circle cx="-7" cy="-1" r="2" fill="' + s + '"/><circle cx="4" cy="2" r="2" fill="' + s + '"/></g>';
      }
      return rod(-12, -18, -18, '#c4b5fd', '#6d28d9') + rod(-8, 20, 14, '#99f6e4', '#0f766e') +
        '<circle cx="22" cy="-2" r="6.5" fill="#fbcfe8" stroke="#be185d" stroke-width="2"/><circle cx="31" cy="6" r="6.5" fill="#fbcfe8" stroke="#be185d" stroke-width="2"/>' +
        '<circle cx="20" cy="11" r="6.5" fill="#fbcfe8" stroke="#be185d" stroke-width="2"/>';
    }
  };

  /** Icon `id` at (cx, cy), scaled by s (1 = about 80 x 80). Extra = more attributes for the <g>. */
  function icon(id, cx, cy, s, extra) {
    return '<g class="org org-' + id + '" transform="translate(' + f1(cx) + ' ' + f1(cy) + ') scale(' + (s || 1) + ')"' + (extra || '') + '>' + ICON[id]() + '</g>';
  }
  function sun(cx, cy, r) {
    var s = '';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      s += '<line x1="' + f1(cx + Math.cos(a) * (r + 5)) + '" y1="' + f1(cy + Math.sin(a) * (r + 5)) + '" x2="' + f1(cx + Math.cos(a) * (r + 14)) + '" y2="' + f1(cy + Math.sin(a) * (r + 14)) +
        '" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>';
    }
    return s + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fde047" stroke="#f59e0b" stroke-width="3"/>';
  }
  function drop(cx, cy, s) {
    return '<path transform="translate(' + cx + ' ' + cy + ') scale(' + (s || 1) + ')" d="M0,-18 C8,-6 14,2 14,8 A14,14 0 0 1 -14,8 C-14,2 -8,-6 0,-18 Z" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2"/>';
  }
  /* A face-up up / down / same badge (shapes, no letters). */
  function badge(x, y, kind) {
    var c = kind === 'up' ? GREEN : kind === 'down' ? RED : kind === 'mixed' ? ORANGE : '#94a3b8';
    var inner = kind === 'up' ? '<path d="M' + x + ',' + (y - 7) + ' l7,9 h-14 z" fill="#fff"/>' :
      kind === 'down' ? '<path d="M' + x + ',' + (y + 7) + ' l7,-9 h-14 z" fill="#fff"/>' :
      kind === 'mixed' ? '<path d="M' + (x - 4) + ',' + (y - 7) + ' l5,7 h-10 z M' + (x + 4) + ',' + (y + 7) + ' l5,-7 h-10 z" fill="#fff"/>' :
      '<path d="M' + (x - 6) + ',' + (y - 3) + ' h12 M' + (x - 6) + ',' + (y + 3) + ' h12" stroke="#fff" stroke-width="2.5"/>';
    return '<g class="badge badge-' + kind + '"><circle cx="' + x + '" cy="' + y + '" r="12" fill="' + c + '" stroke="#fff" stroke-width="2"/>' + inner + '</g>';
  }

  /* Layout of the web in 400 x 400: eagle on top, rice at the bottom; labels stay clear of every
   * circle and arrow. */
  var POS = {
    'dai-bang': { x: 244, y: 44, lx: 280, ly: 42, anchor: 'start' },
    ran: { x: 132, y: 105, lx: 96, ly: 103, anchor: 'end' },
    ech: { x: 84, y: 200, lx: 48, ly: 198, anchor: 'end' },
    chuot: { x: 294, y: 200, lx: 330, ly: 198, anchor: 'start' },
    sau: { x: 62, y: 312, lx: 62, ly: 368 },
    'chau-chau': { x: 188, y: 266, lx: 184, ly: 194, bx: 24, by: 24 },
    lua: { x: 210, y: 356, lx: 252, ly: 354, anchor: 'start' }
  };
  var R = 30, SCALE = 0.62;
  /** The whole web as an SVG string, in a 400 x 400 box.
   *  opts: { removed: id, effects: {id: kind}, chain: [ids] (highlighted), selected: id, labels: true } */
  function webSvg(opts) {
    opts = opts || {};
    var s = '', rm = opts.removed, ch = opts.chain, T = KL.svg.t;
    function inChain(a, b) { if (!ch) return false; var i = ch.indexOf(a); return i >= 0 && ch[i + 1] === b; }
    WEB.forEach(function (e) {
      var a = POS[e[0]], b = POS[e[1]], gone = rm && (e[0] === rm || e[1] === rm);
      var col = gone ? '#cbd5e1' : ch ? (inChain(e[0], e[1]) ? ORANGE : '#cbd5e1') : '#475569';
      s += '<g class="link link-' + e[0] + '-' + e[1] + (gone ? ' gone' : '') + '">' + link(a.x, a.y, R, b.x, b.y, R + 2, col, ch && inChain(e[0], e[1]) ? 5 : 3.5, gone ? '6 6' : null) + '</g>';
    });
    WEB_IDS.forEach(function (id) {
      var p = POS[id], dim = (rm === id) || (ch && ch.indexOf(id) < 0), sel = opts.selected === id;
      s += '<circle cx="' + p.x + '" cy="' + p.y + '" r="' + R + '" fill="#fff" stroke="' + (sel ? '#7c3aed' : '#cbd5e1') + '" stroke-width="' + (sel ? 4 : 2) + '"' + (dim ? ' opacity="0.4"' : '') + '/>';
      s += icon(id, p.x, p.y, SCALE, dim ? ' opacity="0.3"' : '');
      if (rm === id) s += '<path d="M' + (p.x - 22) + ',' + (p.y - 22) + ' L' + (p.x + 22) + ',' + (p.y + 22) + ' M' + (p.x + 22) + ',' + (p.y - 22) + ' L' + (p.x - 22) + ',' + (p.y + 22) + '" stroke="' + RED + '" stroke-width="5" stroke-linecap="round" class="removed"/>';
      if (opts.labels !== false) s += T(p.lx, p.ly, model.name(id, 'vi'), model.name(id, 'en'), { size: 23, weight: 700, fill: dim ? '#94a3b8' : INK, anchor: p.anchor || 'middle' });
      if (opts.effects && opts.effects[id]) s += badge(p.x + (p.bx || 24), p.y + (p.by || -24), opts.effects[id]);
    });
    return s;
  }

  model.draw = { icon: icon, sun: sun, drop: drop, badge: badge, arrow: arrow, link: link, web: webSvg, POS: POS, R: R, H: 400, ICON: ICON };

  /* ------------------------------------------------------------------ widget */
  function foodWeb(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var props = ctx.props || {};
    /* plan = action whose question is open, how = action whose result is shown (after the prediction), blocked = last wrong case */
    var st = { mode: props.mode === 'sort' ? 'sort' : 'web', sel: 'ran', plan: null, pred: null, how: null, ok: false, blocked: null, ripple: false, chainIdx: -1, seenChains: {},
      idx: 0, solved: {} };
    var reported = {};
    function markDone(id) {
      if (!reported[id]) {
        reported[id] = true;
        if (ctx && ctx.done) ctx.done(id);
      }
    }

    KL.ui.addStyle('b8-ecosystem', '.b8e .wk-btn{min-height:48px}.b8e-acts{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}' +
      '.b8e-pane[hidden]{display:none}.b8e-big{flex:1 1 8rem;font-weight:800}.b8e .kl-svg{max-width:460px;display:block;margin:0 auto}' +
      '.b8e svg g[data-role^="sp-"]{cursor:pointer}.b8e-legend{font-size:.85rem;font-weight:700;color:#475569;margin-top:.4rem}' +
      '.b8e-pred{background:#fffbeb;border:2px solid #fde68a;border-radius:12px;padding:.7rem;margin-top:.6rem}.b8e button:disabled{opacity:.5;cursor:default}.b8e-big[aria-pressed="true"]{border-color:var(--subj,#7c3aed);background:#f5f3ff}');
    var wrap = h('div.b8e');
    host.appendChild(wrap);

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': label.vi + ' / ' + label.en }), off = false, btns = [];
      /* the buttons stay the same elements, so the keyboard focus is not lost after a choice */
      options.forEach(function (o) {
        var b = h('button', { type: 'button', 'data-value': String(o.value), onclick: function () { set(o.value); draw(); } }, bi(o.label));
        btns.push(b); box.appendChild(b);
      });
      function draw() { btns.forEach(function (b, i) { b.setAttribute('aria-pressed', get() === options[i].value ? 'true' : 'false'); b.disabled = off; }); }
      draw();
      var lab = h('span.wk-label', null, bi(label));
      var g = h('div.wk-group', null, [lab, box]);
      g.redraw = draw;
      g.lock = function (x) { off = x; draw(); };
      g.ask = function (t) { KL.ui.clear(lab).appendChild(bi(t)); box.setAttribute('aria-label', t.vi + ' / ' + t.en); };
      return g;
    }
    function say(node, text) { KL.ui.clear(node).appendChild(bi(text)); }

    wrap.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn trò chơi', en: 'Choose a game' }, [
      { value: 'web', label: { vi: 'Lưới thức ăn', en: 'Food web' } },
      { value: 'sort', label: { vi: 'Phân loại sinh vật', en: 'Sort the organisms' } }
    ], function () { return st.mode; }, function (v) { st.mode = v; show(); }, 'mode')]));

    /* ---------- WEB ---------- */
    var webPane = h('div.b8e-pane', { 'data-role': 'web' });
    var wSvg = S.create(400, model.draw.H, { alt: { vi: 'Lưới thức ăn ở ruộng lúa: lúa, sâu, châu chấu, chuột, ếch, rắn, đại bàng. Mũi tên chỉ từ sinh vật bị ăn tới sinh vật ăn nó.',
      en: 'Rice-field food web: rice, caterpillar, grasshopper, rat, frog, snake, eagle. Arrows point from the eaten to the eater.' } });
    wSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: model.draw.H, rx: 14, fill: '#f8fafc' }));
    wSvg.setAttribute('data-role', 'picture');
    var wG = el('g', { 'data-role': 'web-picture' });
    wSvg.appendChild(wG);
    var spSeg = seg({ vi: '1. Chọn một loài (hoặc chạm vào hình)', en: '1. Pick a species (or tap its picture)' },
      WEB_IDS.map(function (id) { var n = sp(id).name; return { value: id, label: { vi: cap(n.vi), en: cap(n.en) } }; }),
      function () { return st.sel; }, function (v) { pick(v); }, 'species');

    var predBox = h('div.b8e-pred', { 'data-role': 'predict-box' });
    var predSeg = seg({ vi: '3. Dự đoán', en: '3. Predict' }, [
      { value: 'up', label: { vi: 'Có thể tăng', en: 'May rise' } },
      { value: 'down', label: { vi: 'Có thể giảm', en: 'May fall' } },
      { value: 'same', label: { vi: 'Không đổi', en: 'No change' } }
    ], function () { return st.pred; }, function (v) { check(v); }, 'predict');
    predBox.appendChild(predSeg);

    var btnRemove = h('button.wk-btn.b8e-big', { type: 'button', 'data-role': 'remove', onclick: function () { act('remove'); } }, bi({ vi: '2. Bắt hết loài này', en: '2. Remove this species' }));
    var btnMore = h('button.wk-btn.b8e-big', { type: 'button', 'data-role': 'more', onclick: function () { act('more'); } }, bi({ vi: '2. Thả thêm loài này', en: '2. Add more of this species' }));
    var btnRipple = h('button.wk-btn', { type: 'button', 'data-role': 'ripple', onclick: function () { showRipple(); } }, bi({ vi: 'Xem vòng sau', en: 'See the next ring' }));
    var btnChain = h('button.wk-btn', { type: 'button', 'data-role': 'chain', onclick: function () { nextChain(); } }, bi({ vi: 'Xem chuỗi tiếp theo', en: 'Show the next chain' }));
    var btnReset = h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: function () { reset(); } }, bi({ vi: 'Làm lại từ đầu', en: 'Start again' }));
    var wInfo = h('div.wk-readout', { 'data-role': 'info' });
    var wMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var legend = h('div.b8e-legend', null, [bi({ vi: 'Huy hiệu: ▲ có thể tăng, ▼ có thể giảm, = không đổi trực tiếp. Mũi tên: từ con bị ăn tới con ăn nó.',
      en: 'Badges: ▲ may rise, ▼ may fall, = no direct change. Arrows: from eaten to eater.' })]);
    webPane.appendChild(wSvg);
    webPane.appendChild(h('div.wk-controls', null, [spSeg]));
    webPane.appendChild(h('div.b8e-acts', null, [btnRemove, btnMore]));
    webPane.appendChild(predBox);
    webPane.appendChild(wMsg);
    webPane.appendChild(h('div.b8e-acts', null, [btnRipple, btnChain, btnReset]));
    webPane.appendChild(wInfo);
    webPane.appendChild(legend);
    wrap.appendChild(webPane);

    function names(ids, lang) { return ids.map(function (x) { return lang === 'vi' ? model.name(x, 'vi') : sp(x).pl; }).join(', '); }
    /** Back to "no action chosen": no question, no result, no highlighted chain. */
    function clearCase() { st.plan = null; st.pred = null; st.how = null; st.ok = false; st.ripple = false; st.chainIdx = -1; KL.ui.clear(wInfo); }
    function pick(id) {
      st.sel = id; clearCase(); spSeg.redraw(); drawPred();
      say(wMsg, { vi: 'Con đã chọn ' + model.name(id, 'vi') + '. Bấm **Bắt hết loài này** hoặc **Thả thêm loài này** rồi dự đoán.', en: 'You picked ' + sp(id).pl + '. Press **Remove this species** or **Add more of this species**, then predict.' });
      drawWeb();
    }
    function drawPred() {
      var a = model.askAbout(st.sel), n = model.name(st.sel, 'vi'), pl = sp(st.sel).pl;
      btnRemove.setAttribute('aria-pressed', st.plan === 'remove' ? 'true' : 'false'); btnMore.setAttribute('aria-pressed', st.plan === 'more' ? 'true' : 'false');
      predSeg.lock(!st.plan || !!st.pred);
      if (!st.plan) { predSeg.ask({ vi: '3. Dự đoán (con chọn việc ở bước 2 trước)', en: '3. Predict (choose an action in step 2 first)' }); return; }
      predSeg.ask({
        vi: '3. Dự đoán: nếu ' + (st.plan === 'remove' ? 'bắt hết ' : 'thả thêm ') + n + ', ' + (a.eaters ? 'loài ăn ' + n : 'thức ăn của ' + n) + ' (' + names(a.ids, 'vi') + ') lúc đầu có thể thế nào?',
        en: '3. Predict: with ' + (st.plan === 'remove' ? 'no ' : 'more ') + pl + ', how may ' + (a.eaters ? 'the animals that eat them' : 'their food') + ' (' + names(a.ids, 'en') + ') change at first?' });
    }
    var spots = {};   // the picture is redrawn on each choice: the keyboard focus goes to the new spot
    function drawWeb() {
      var ch = st.chainIdx >= 0 ? model.chains()[st.chainIdx] : null;
      wG.innerHTML = webSvg({ removed: st.how === 'remove' ? st.sel : null, effects: st.how ? effectsOf() : null, chain: ch, selected: st.sel });
      WEB_IDS.forEach(function (id) {
        var p = POS[id];
        var g = el('g', { 'data-role': 'sp-' + id, role: 'button', tabindex: '0', 'aria-label': cap(model.name(id, 'vi')) + ' / ' + cap(model.name(id, 'en')) }, [el('circle', { cx: p.x, cy: p.y, r: R + 4, fill: '#fff', opacity: 0 })]);
        g.addEventListener('click', function () { pick(id); });
        g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(id); if (spots[id].focus) spots[id].focus(); } });
        wG.appendChild(g); spots[id] = g;
      });
      btnRipple.disabled = !st.how;
    }
    function effectsOf() {
      var out = {}, e = model.effect(st.sel, st.how);
      Object.keys(e).forEach(function (k) { out[k] = e[k]; });
      if (st.ripple) { var r = model.ripple(st.sel, st.how); Object.keys(r).forEach(function (k) { out[k] = r[k]; }); }
      return out;
    }
    /** Step 2: opens the question for this species and action. The case predicted wrong last time is closed until another one is tried. */
    function act(how) {
      clearCase();
      if (st.blocked === st.sel + ' ' + how) {
        say(wMsg, { vi: 'Con vừa xem kết quả của việc này rồi. Con thử loài khác, việc khác, hoặc bấm **Làm lại từ đầu**.', en: 'You have just seen the result of this one. Try another species or action, or press **Start again**.' });
      } else {
        st.plan = how;
        say(wMsg, { vi: 'Con trả lời câu dự đoán ở bước 3, kết quả sẽ hiện sau đó.', en: 'Answer the prediction in step 3; the result comes after that.' });
      }
      drawPred(); drawWeb();
    }
    var SAYS = { up: { vi: 'có thể tăng', en: 'may rise' }, down: { vi: 'có thể giảm', en: 'may fall' }, same: { vi: 'không đổi', en: 'no change' } };
    /** Step 3: compares the prediction with the web, then shows the badges. */
    function check(answer) {
      if (!st.plan || st.pred) return;
      st.pred = answer; st.how = st.plan;
      st.ok = answer === model.expected(st.sel, st.how);
      st.blocked = st.ok ? null : st.sel + ' ' + st.how;
      var e = model.explain(st.sel, st.how), said = SAYS[answer];
      say(wMsg, st.ok ? { vi: 'Khớp dự đoán. ' + e.vi, en: 'Your prediction fits. ' + e.en }
        : { vi: 'Khác dự đoán: con chọn "' + said.vi + '". ' + e.vi + ' Con thử loài khác hoặc việc khác nhé.', en: 'Not as predicted: you chose "' + said.en + '". ' + e.en + ' Now try another species or action.' });
      if (st.ok && st.how === 'remove' && st.sel === 'ran') markDone('snake');
      drawPred(); drawWeb();
    }
    function showRipple() {
      if (!st.how) return;
      st.ripple = true;
      var r = model.ripple(st.sel, st.how), ups = [], downs = [], mixed = [];
      Object.keys(r).forEach(function (k) { if (r[k] === 'up') ups.push(k); if (r[k] === 'down') downs.push(k); if (r[k] === 'mixed') mixed.push(k); });
      var list = names;
      var vi = 'Vòng sau (có thể xảy ra): ', en = 'Next ring (may happen): ';
      if (!ups.length && !downs.length && !mixed.length) { vi += 'các loài còn lại không bị ảnh hưởng thêm.'; en += 'the other species feel nothing more.'; }
      else {
        var pv = [], pe = [];
        if (ups.length) { pv.push(list(ups, 'vi') + ' có thể tăng'); pe.push(list(ups, 'en') + v(ups, ' may go up', ' may go up')); }
        if (downs.length) { pv.push(list(downs, 'vi') + ' có thể giảm'); pe.push(list(downs, 'en') + v(downs, ' may go down', ' may go down')); }
        if (mixed.length) { pv.push(list(mixed, 'vi') + ' bị kéo cả hai chiều'); pe.push(list(mixed, 'en') + ' are pulled both ways'); }
        vi += pv.join('; ') + '. Một loài thay đổi có thể kéo theo cả những loài không ăn trực tiếp với nó.';
        en += pe.join('; ') + '. One change can spread to species that never eat it directly.';
      }
      if (st.how === 'remove' && (st.sel === 'sau' || st.sel === 'chau-chau')) {
        vi += ' Lúa bớt một kẻ ăn, nhưng chuột và loài sâu bọ còn lại có thể tăng lên rồi ăn lúa.';
        en += ' Rice loses one eater, but rats and the other insect may grow and eat the rice.';
        if (st.ok && st.sel === 'sau') markDone('pest');
      }
      if (!st.ok) { vi += ' Lúc nãy con đoán chưa khớp, nên hãy thử loài khác trước rồi quay lại.'; en += ' Your prediction did not fit, so try another species first and then come back.'; }
      say(wMsg, { vi: vi, en: en });
      drawWeb();
    }
    function nextChain() {
      var all = model.chains();
      var next = (st.chainIdx + 1) % all.length;
      clearCase();
      st.chainIdx = next;
      drawPred();
      st.seenChains[st.chainIdx] = true;
      var c = all[st.chainIdx];
      KL.ui.clear(wInfo).appendChild(bi({ vi: 'Chuỗi ' + (st.chainIdx + 1) + '/' + all.length + ': ' + model.chainText(c, 'vi'),
        en: 'Chain ' + (st.chainIdx + 1) + '/' + all.length + ': ' + model.chainText(c, 'en') }, 'span', 'wk-value'));
      say(wMsg, { vi: 'Chuỗi này có ' + c.length + ' mắt xích, bắt đầu từ sinh vật sản xuất là lúa.',
        en: 'This chain has ' + c.length + ' links, starting from rice as the producer.' });
      if (Object.keys(st.seenChains).length === all.length) markDone('chains');
      drawWeb();
    }
    function reset() {
      clearCase();
      st.blocked = null;
      drawPred();
      say(wMsg, introWeb());
      drawWeb();
    }
    function introWeb() {
      return { vi: 'Con chọn một loài, chọn **bắt hết** hoặc **thả thêm**, rồi dự đoán trước khi thấy kết quả. Bấm **Xem chuỗi tiếp theo** để tìm các chuỗi thức ăn.',
        en: 'Pick a species, choose **remove** or **add more**, then predict before you see the result. Press **Show the next chain** to find the food chains.' };
    }

    /* ---------- SORT ---------- */
    var sortPane = h('div.b8e-pane', { 'data-role': 'sort' });
    var sSvg = S.create(400, 200, { alt: { vi: 'Hình một sinh vật', en: 'A picture of an organism' } });
    sSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 200, rx: 14, fill: '#f8fafc' }));
    sSvg.setAttribute('data-role', 'picture');
    var sG = el('g', { 'data-role': 'card-picture' });
    sSvg.appendChild(sG);
    var cardLabel = h('div.wk-value', { 'data-role': 'card' });
    var sMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'smsg' });
    var sScore = h('div.wk-readout', { 'data-role': 'score' });
    var roleBtns = ['producer', 'consumer', 'decomposer'].map(function (r) {
      return h('button.wk-btn.b8e-big', { type: 'button', 'data-role': r, onclick: function () { answer(r); } },
        bi({ vi: 'Sinh vật ' + { producer: 'sản xuất', consumer: 'tiêu thụ', decomposer: 'phân giải' }[r], en: { producer: 'Producer', consumer: 'Consumer', decomposer: 'Decomposer' }[r] }));
    });
    var btnNext = h('button.wk-btn', { type: 'button', 'data-role': 'next', onclick: function () { nextCard(); } }, bi({ vi: 'Thẻ tiếp theo', en: 'Next card' }));
    sortPane.appendChild(sSvg);
    sortPane.appendChild(cardLabel);
    sortPane.appendChild(h('div.b8e-acts', null, roleBtns));
    sortPane.appendChild(sMsg);
    sortPane.appendChild(h('div.b8e-acts', null, [btnNext]));
    sortPane.appendChild(sScore);
    wrap.appendChild(sortPane);

    function solvedCount() { return Object.keys(st.solved).length; }
    function drawSort() {
      var id = SORT_IDS[st.idx], n = sp(id).name;
      sG.innerHTML = icon(id, 200, 96, 1.9);
      sSvg.setAttribute('aria-label', cap(n.vi) + ' / ' + cap(n.en));
      KL.ui.clear(cardLabel).appendChild(bi({ vi: cap(n.vi), en: cap(n.en) }));
      say(sScore, { vi: 'Đã xếp đúng: ' + solvedCount() + '/' + SORT_IDS.length + ' thẻ', en: 'Sorted correctly: ' + solvedCount() + '/' + SORT_IDS.length + ' cards' });
    }
    function answer(role) {
      var id = SORT_IDS[st.idx], r = model.classify(id, role);
      say(sMsg, r.text);
      if (r.ok) {
        st.solved[id] = true;
        if (solvedCount() === SORT_IDS.length) { markDone('sort'); say(sMsg, { vi: r.text.vi + ' Con đã xếp đúng cả ' + SORT_IDS.length + ' thẻ.', en: r.text.en + ' You have sorted all ' + SORT_IDS.length + ' cards.' }); }
      }
      drawSort();
    }
    function nextCard() {
      for (var k = 1; k <= SORT_IDS.length; k++) {
        var j = (st.idx + k) % SORT_IDS.length;
        if (!st.solved[SORT_IDS[j]] || solvedCount() === SORT_IDS.length) { st.idx = j; break; }
      }
      say(sMsg, solvedCount() === SORT_IDS.length
        ? { vi: 'Con đã xếp đúng cả ' + SORT_IDS.length + ' thẻ. Con xem lại từng thẻ hoặc quay về lưới thức ăn nhé.', en: 'You have sorted all ' + SORT_IDS.length + ' cards. Look through them again or go back to the food web.' }
        : { vi: 'Sinh vật này tự tạo chất hữu cơ, ăn sinh vật khác, hay phân giải xác và chất thải?', en: 'Does this organism make its own organic matter, eat other organisms, or break down remains and waste?' });
      drawSort();
    }

    function show() {
      webPane.hidden = st.mode !== 'web';
      sortPane.hidden = st.mode !== 'sort';
    }
    drawPred();
    say(wMsg, introWeb());
    drawWeb();
    say(sMsg, { vi: 'Sinh vật này tự tạo chất hữu cơ, ăn sinh vật khác, hay phân giải xác và chất thải?', en: 'Does this organism make its own organic matter, eat other organisms, or break down remains and waste?' });
    drawSort();
    show();
    return { destroy: function () {} };
  }
  foodWeb.model = model;

  KL.registerWidget('b8-ecosystem/food-web', foodWeb);
})(typeof window !== 'undefined' ? window : globalThis);
