/* [Opus] b8-ecosystem widgets: "b8-ecosystem/food-web".
 *
 * Version 8: four games, guess first and only then see the result. Only the first guess of a case counts; four right first guesses do a task.
 *   change (snake): one species of the 7-species rice-field web goes or grows, what may happen FIRST to another one (read from the web)
 *   level (pest): population, community or ecosystem;  arrow (chains): which way the food arrow goes, or no arrow;  role (sort): the three groups
 * Everything is qualitative: no population numbers are invented.
 * Sources of the cases, read 26/12/2026: only female mosquitoes take blood: CDC, https://www.cdc.gov/mosquitoes/about/index.html ;
 * pitcher plants digest insects: NParks Singapore, https://www.nparks.gov.sg/publications-resources/articles/pitcher-perfect ;
 * tropical orchids on trees are not parasites: University of Illinois, https://www.life.illinois.edu/help/digitalflowers/Orchidaceae/5.htm ;
 * blue whales filter krill: NOAA, https://www.fisheries.noaa.gov/species/blue-whale ;
 * African oxpeckers eat ticks on giraffes: https://en.wikipedia.org/wiki/Oxpecker ;
 * vultures eat only dead animals, a consumer lives on other organisms, small ecosystems: National Geographic Education,
 * https://education.nationalgeographic.org/resource/scavenger/ and https://education.nationalgeographic.org/resource/ecosystem/ .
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
          '<path d="M16,0 q6,-5 10,0 q4,5 10,0" stroke="' + s + '" stroke-width="2" fill="none" stroke-linecap="round"/>' +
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
    'dai-bang': { x: 239, y: 44, lx: 283, ly: 42, anchor: 'start' },
    ran: { x: 132, y: 97, lx: 96, ly: 95, anchor: 'end' },
    ech: { x: 88, y: 208, bx: -14, by: -32, lx: 52, ly: 206, anchor: 'end' },
    chuot: { x: 289, y: 184, bx: 16, by: -32, lx: 324.5, ly: 182, anchor: 'start' },
    sau: { x: 62, y: 312, lx: 70, ly: 368 },
    'chau-chau': { x: 188, y: 274, lx: 189, ly: 192, bx: 24, by: 24 },
    lua: { x: 210, y: 356, lx: 252, ly: 354, anchor: 'start' }
  };
  var R = 28, SCALE = 0.58;
  /** The whole web as an SVG string, in a 400 x 400 box.
   *  opts: { removed: id, effects: {id: kind}, chain: [ids] (highlighted), selected: id, asked: id (dashed orange ring), labels: true } */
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
      if (opts.asked === id) s += '<circle class="asked" cx="' + p.x + '" cy="' + p.y + '" r="' + R + '" fill="none" stroke="' + ORANGE + '" stroke-width="5" stroke-dasharray="9 5"/>';
      s += icon(id, p.x, p.y, SCALE, dim ? ' opacity="0.3"' : '');
      if (rm === id) s += '<path d="M' + (p.x - 22) + ',' + (p.y - 22) + ' L' + (p.x + 22) + ',' + (p.y + 22) + ' M' + (p.x + 22) + ',' + (p.y - 22) + ' L' + (p.x - 22) + ',' + (p.y + 22) + '" stroke="' + RED + '" stroke-width="5" stroke-linecap="round" class="removed"/>';
      if (opts.labels !== false) s += T(p.lx, p.ly, model.name(id, 'vi'), model.name(id, 'en'), { size: 22, weight: 700, fill: dim ? '#94a3b8' : INK, anchor: p.anchor || 'middle' });
      if (opts.effects && opts.effects[id]) s += badge(p.x + (p.bx || 24), p.y + (p.by || -24), opts.effects[id]);
    });
    return s;
  }

  model.draw = { icon: icon, sun: sun, drop: drop, badge: badge, arrow: arrow, link: link, web: webSvg, POS: POS, R: R, H: 400, ICON: ICON };

  /* ------------------------------------------------------------------ the four guessing games */
  var NEED = 4;
  function q(vi, en) { return { vi: vi, en: en }; }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.freed = Object.keys(lock).length > 0;
          Object.keys(lock).forEach(function (k) { delete lock[k]; });
        } else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) {
            out.reopened = true;
            Object.keys(lock).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  /* game 1 (task snake): one species goes or grows; what happens first to another one? The result is read from the web itself. */
  var FIRST = { up: q('Có thể tăng', 'May rise'), down: q('Có thể giảm', 'May fall'), same: q('Chưa đổi ngay', 'No direct change') };
  var CHANGE = [
    { id: 'no-snake', on: 'ran', how: 'remove', ask: 'chuot', order: ['up', 'same', 'down'], name: q('Hết rắn', 'No snakes'),
      say: q('Giả sử trong ruộng không còn con rắn nào. Lúc đầu số chuột thế nào?', 'Suppose there are no snakes left in the field. What happens to the rats at first?'),
      why: q('Rắn ăn chuột. Hết rắn, chuột bớt kẻ săn mình.', 'Snakes eat rats. Without snakes, rats have fewer hunters.') },
    { id: 'no-frog', on: 'ech', how: 'remove', ask: 'ran', order: ['same', 'up', 'down'], name: q('Hết ếch', 'No frogs'),
      say: q('Giả sử ếch bị bắt hết. Lúc đầu số rắn thế nào?', 'Suppose all the frogs are caught. What happens to the snakes at first?'),
      why: q('Ếch là một món của rắn. Rắn vẫn còn chuột để ăn, nhưng thức ăn đã ít đi.', 'Frogs are part of what snakes eat. Snakes still have rats, but there is less food.') },
    { id: 'more-rat', on: 'chuot', how: 'more', ask: 'dai-bang', order: ['down', 'same', 'up'], name: q('Thêm chuột', 'More rats'),
      say: q('Giả sử chuột từ nơi khác kéo tới rất đông. Lúc đầu số đại bàng thế nào?', 'Suppose many rats arrive from elsewhere. What happens to the eagles at first?'),
      why: q('Đại bàng ăn chuột. Chuột đông thì đại bàng có thêm thức ăn.', 'Eagles eat rats. More rats means more food for eagles.') },
    { id: 'no-hopper', on: 'chau-chau', how: 'remove', ask: 'dai-bang', order: ['up', 'same', 'down'], name: q('Hết châu chấu', 'No grasshoppers'),
      say: q('Giả sử châu chấu biến mất. Lúc đầu số đại bàng thế nào?', 'Suppose the grasshoppers disappear. What happens to the eagles at first?'),
      why: q('Không có mũi tên nối hai loài này. Nếu có ảnh hưởng thì phải qua ếch, qua rắn rồi mới tới đại bàng.', 'No arrow joins these two. Any effect must pass through frogs and snakes before it reaches the eagles.') },
    { id: 'more-frog', on: 'ech', how: 'more', ask: 'chau-chau', order: ['same', 'down', 'up'], name: q('Thêm ếch', 'More frogs'),
      say: q('Giả sử sau mùa mưa, ếch đông hơn hẳn. Lúc đầu số châu chấu thế nào?', 'Suppose there are many more frogs after the rains. What happens to the grasshoppers at first?'),
      why: q('Ếch ăn châu chấu. Ếch đông thì châu chấu bị ăn nhiều hơn.', 'Frogs eat grasshoppers. With more frogs, more grasshoppers get eaten.') },
    { id: 'no-eagle', on: 'dai-bang', how: 'remove', ask: 'ech', order: ['same', 'up', 'down'], name: q('Hết đại bàng', 'No eagles'),
      say: q('Giả sử đại bàng bay đi nơi khác hết. Lúc đầu số ếch thế nào?', 'Suppose all the eagles fly away. What happens to the frogs at first?'),
      why: q('Trong lưới này đại bàng ăn rắn và chuột, không ăn ếch. Thay đổi phải qua rắn rồi mới tới ếch.', 'In this web eagles eat snakes and rats, not frogs. The change has to pass through the snakes first.') }
  ];
  CHANGE.forEach(function (c) { c.result = model.effect(c.on, c.how)[c.ask]; });

  /* game 2 (task pest): population, community or ecosystem? */
  var GROUP = { pop: q('Quần thể', 'Population'), com: q('Quần xã', 'Community'), eco: q('Hệ sinh thái', 'Ecosystem') };
  var LEVEL = [
    { id: 'swifts', result: 'pop', order: ['com', 'pop', 'eco'], name: q('Hang yến', 'Swift cave'),
      say: q('Đàn chim yến cùng loài làm tổ, nuôi con trong một hang đá. Chỉ kể đàn yến. Đây là gì?', 'Swiftlets of one species nest and raise young in one cave. Count only the swiftlets. What is this?'),
      why: q('Cùng một loài, sống cùng nơi và sinh con với nhau.', 'They are one species, live in one place and breed together.') },
    { id: 'park', result: 'com', order: ['com', 'eco', 'pop'], name: q('Công viên', 'Park'),
      say: q('Kể hết cỏ, hoa, ong, bướm, chim trong công viên. Chưa kể đất, nước, ánh nắng. Đây là gì?', 'List the grass, flowers, bees, butterflies and birds of a park. Leave out the soil, water and sunlight. What is this?'),
      why: q('Có nhiều loài sống chung, nhưng mới kể sinh vật, chưa kể nơi sống.', 'Many species live together, but only living things are listed, not the place they live in.') },
    { id: 'tank', result: 'eco', order: ['eco', 'com', 'pop'], name: q('Bể cá', 'Fish tank'),
      say: q('Một bể đang nuôi cá, có rong, vi khuẩn, cùng nước, sỏi và ánh đèn. Kể tất cả. Đây là gì?', 'A fish tank has fish, water plants and bacteria, with water, gravel and lamplight. Count everything. What is this?'),
      why: q('Có nhiều loài và có cả nơi sống của chúng. Do người làm ra thì vẫn tính.', 'It has many species and also the place they live in. Being made by people does not matter.') },
    { id: 'pines', result: 'pop', order: ['eco', 'com', 'pop'], name: q('Đồi thông', 'Pine hill'),
      say: q('Rất nhiều cây thông cùng loài trên một quả đồi, hạt rụng mọc thành cây con. Chỉ kể thông. Đây là gì?', 'Very many pines of one species grow on a hill, and their seeds grow into young trees. Count only the pines. What is this?'),
      why: q('Cây nhiều nhưng loài chỉ có một. Con đếm số loài, đừng đếm số cây.', 'There are many trees but only one species. Count species, not trees.') },
    { id: 'pot', result: 'eco', order: ['pop', 'com', 'eco'], name: q('Chậu cây', 'Plant pot'),
      say: q('Chậu cây ngoài hiên có cây, giun, kiến, vi khuẩn, cùng đất, nước và nắng. Kể tất cả. Đây là gì?', 'A pot on the porch has a plant, a worm, ants and bacteria, with soil, water and sunlight. Count everything. What is this?'),
      why: q('Nhỏ bằng cái chậu vẫn được, vì đã có đủ các loài và nơi sống của chúng.', 'It can be as small as a pot, because it has both the species and the place they live in.') },
    { id: 'rock', result: 'com', order: ['pop', 'com', 'eco'], name: q('Tảng đá biển', 'Sea rock'),
      say: q('Kể hết rong, ốc, cua, hà bám ở một tảng đá ven biển. Chưa kể đá, nước và nắng. Đây là gì?', 'List the seaweed, snails, crabs and barnacles on one rock by the sea. Leave out the rock, water and sun. What is this?'),
      why: q('Mấy loài khác nhau sống chung một chỗ. Tảng đá là nơi sống mà ở đây chưa kể.', 'Several species share one spot. The rock is the place they live in, and it is not counted here.') }
  ];

  /* game 3 (task chains): which way does the arrow go? Each case has its own three answers. */
  var NONE = q('Không có mũi tên', 'No arrow');
  var ARROW = [
    { id: 'mosquito', order: [q('Muỗi → trâu', 'Mosquito → buffalo'), q('Trâu → muỗi', 'Buffalo → mosquito'), NONE], result: 1, name: q('Muỗi và trâu', 'Mosquito, buffalo'), who: ['buffalo', 'mosquito'], dir: 1,
      say: q('Muỗi cái đậu lên lưng trâu và hút máu. Con vẽ thế nào?', 'A female mosquito lands on a buffalo and sucks its blood. What do you draw?'),
      why: q('Máu trâu nuôi con muỗi. Con ăn có thể bé hơn con bị ăn rất nhiều, và trâu vẫn sống.', 'The buffalo’s blood feeds the mosquito. The eater can be far smaller, and the buffalo stays alive.') },
    { id: 'pitcher', order: [q('Nắp ấm → ruồi', 'Pitcher plant → fly'), q('Ruồi → nắp ấm', 'Fly → pitcher plant'), NONE], result: 1, name: q('Cây nắp ấm', 'Pitcher plant'), who: ['fly', 'pitcher'], dir: 1,
      say: q('Ruồi trượt chân rơi vào chiếc ấm của cây nắp ấm và bị tiêu hoá. Con vẽ thế nào?', 'A fly slips into the jug of a pitcher plant and is digested. What do you draw?'),
      why: q('Lần này cây là bên ăn. Cây nắp ấm vẫn quang hợp, nhưng lấy thêm chất từ con ruồi.', 'This time the plant is the eater. It still makes food with light, but it takes extra matter from the fly.') },
    { id: 'orchid', order: [NONE, q('Cây to → phong lan', 'Tree → orchid'), q('Phong lan → cây to', 'Orchid → tree')], result: 0, name: q('Phong lan', 'Orchid'), who: ['orchid'], dir: 0,
      say: q('Phong lan bám trên cành cây to. Nó có lá xanh, không hút nhựa cây. Con vẽ thế nào?', 'An orchid sits on the branch of a big tree. It has green leaves and takes no sap from the tree. What do you draw?'),
      why: q('Phong lan chỉ mượn chỗ đứng. Không bên nào ăn bên nào thì không có mũi tên thức ăn.', 'The orchid only borrows a place to stand. If neither feeds on the other, there is no food arrow.') },
    { id: 'whale', order: [q('Krill → cá voi', 'Krill → whale'), NONE, q('Cá voi → krill', 'Whale → krill')], result: 0, name: q('Cá voi xanh', 'Blue whale'), who: ['krill', 'whale'], dir: 1,
      say: q('Krill trông như con tôm nhỏ. Cá voi xanh há miệng, lọc lấy cả đàn krill. Con vẽ thế nào?', 'Krill look like tiny shrimps. A blue whale opens its mouth and filters out a whole swarm. What do you draw?'),
      why: q('Krill nuôi cá voi. Con vật to thế mà sống nhờ những con bé xíu.', 'Krill feed the whale. Such a huge animal lives on tiny ones.') },
    { id: 'tick', order: [q('Chim → ve → hươu', 'Bird → tick → giraffe'), q('Hươu → chim → ve', 'Giraffe → bird → tick'), q('Hươu → ve → chim', 'Giraffe → tick → bird')], result: 2, name: q('Hươu cao cổ', 'Giraffe'), who: ['giraffe', 'tick', 'bird'], dir: 1,
      say: q('Ở châu Phi, con ve hút máu hươu cao cổ. Một loài chim nhỏ đậu trên mình hươu, mổ ve ăn. Con vẽ thế nào?', 'In Africa, a tick sucks the blood of a giraffe. A small bird on the giraffe picks off the tick and eats it. What do you draw?'),
      why: q('Máu hươu nuôi ve, rồi ve nuôi chim. Con hỏi từng cặp: ai được ăn?', 'Giraffe blood feeds the tick, then the tick feeds the bird. Ask for each pair: who gets the food?') },
    { id: 'bee', order: [NONE, q('Ong → hoa', 'Bee → flower'), q('Hoa → ong', 'Flower → bee')], result: 2, name: q('Ong và hoa', 'Bee and flower'), who: ['flower', 'bee'], dir: 1,
      say: q('Ong hút mật của hoa. Hoa nhờ ong mang phấn đi. Con vẽ mũi tên thức ăn thế nào?', 'A bee drinks nectar from a flower. The flower gets its pollen carried. How do you draw the food arrow?'),
      why: q('Hoa cũng có lợi, nhưng thức ăn chỉ đi một chiều: mật từ hoa sang ong.', 'The flower gains too, but food goes one way only: nectar from flower to bee.') }
  ];

  /* game 4 (task sort): producer, consumer or decomposer? */
  var ROLE = { producer: q('Sản xuất', 'Producer'), consumer: q('Tiêu thụ', 'Consumer'), decomposer: q('Phân giải', 'Decomposer') };
  var LIVING = [
    { id: 'mould', result: 'decomposer', order: ['producer', 'consumer', 'decomposer'], name: q('Mốc trên cam', 'Mould on an orange'),
      say: q('Quả cam rụng bị mốc phủ, mềm nhũn rồi rã dần vào đất. Mốc là nhóm nào?', 'A fallen orange is covered in mould, goes soft and slowly falls apart into the soil. Which group is the mould?'),
      why: q('Mốc là một loại nấm. Nó phân giải quả cam, chất vô cơ trở lại đất.', 'Mould is a kind of fungus. It breaks the orange down and minerals return to the soil.') },
    { id: 'moss', result: 'producer', order: ['producer', 'decomposer', 'consumer'], name: q('Rêu trên ngói', 'Moss on tiles'),
      say: q('Rêu xanh mọc trên mái ngói cũ, chẳng ai chăm bón. Rêu là nhóm nào?', 'Green moss grows on an old tiled roof and nobody looks after it. Which group is the moss?'),
      why: q('Rêu là cây, có diệp lục. Màu xanh ấy cho biết nó tự tạo chất hữu cơ nhờ ánh sáng.', 'Moss is a plant with chlorophyll. The green colour shows that it makes its own organic matter with light.') },
    { id: 'vulture', result: 'consumer', order: ['consumer', 'producer', 'decomposer'], name: q('Kền kền', 'Vulture'),
      say: q('Kền kền không săn mồi, nó tìm xác thú để ăn. Kền kền là nhóm nào?', 'A vulture does not hunt. It looks for dead animals to eat. Which group is it?'),
      why: q('Ăn thịt sống hay ăn xác thì vẫn là ăn sinh vật khác. Biến phần còn lại thành chất vô cơ là việc của nấm, vi khuẩn.', 'Live meat or dead meat, it still eats other living things. Turning what is left into minerals is the work of fungi and bacteria.') },
    { id: 'cicada', result: 'decomposer', order: ['consumer', 'decomposer', 'producer'], name: q('Xác ve sầu', 'Dead cicada'),
      say: q('Xác ve sầu nằm dưới gốc cây, ít lâu sau rã hết nhờ vi khuẩn trong đất. Vi khuẩn này là nhóm nào?', 'A dead cicada lies under a tree and soon falls apart, thanks to bacteria in the soil. Which group are these bacteria?'),
      why: q('Mắt mình không thấy vi khuẩn, chỉ thấy việc nó làm: xác biến thành chất vô cơ trong đất.', 'We cannot see the bacteria, only what they do: remains turn into minerals in the soil.') },
    { id: 'mimosa', result: 'producer', order: ['decomposer', 'producer', 'consumer'], name: q('Cây xấu hổ', 'Mimosa'),
      say: q('Con chạm vào lá cây xấu hổ, lá khép lại như con vật sợ hãi. Cây này là nhóm nào?', 'You touch a mimosa leaf and it folds up like a shy animal. Which group is this plant?'),
      why: q('Lá biết cử động nhưng nó không ăn con nào. Lá xanh tự tạo chất hữu cơ nhờ ánh sáng.', 'The leaves move, but the plant eats nobody. Its green leaves make organic matter with light.') },
    { id: 'people', result: 'consumer', order: ['producer', 'decomposer', 'consumer'], name: q('Con người', 'People'),
      say: q('Người ta trồng lúa, nuôi cá rồi ăn cơm, ăn cá. Con người là nhóm nào?', 'People grow rice, raise fish, and then eat rice and fish. Which group are people?'),
      why: q('Trồng lúa chưa phải là tự tạo chất hữu cơ, vì cây lúa làm việc đó. Người phải ăn mới sống.', 'Growing rice is not making organic matter, because the rice plant does that. People must eat to live.') }
  ];

  /* ---------- pictures of games 2, 3, 4 ---------- */
  function text(x, y, vi, en, color, size) { return KL.svg.t(x, y, vi, en, { size: size || 23, weight: 700, fill: color || INK }); }
  function back(h) { return '<rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>'; }
  function path(d, c, w, fill) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function oval(x, y, a, b, fill, c, w) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + fill + '" stroke="' + (c || fill) + '" stroke-width="' + (w || 2) + '"/>'; }
  function box(x, y, w, h, fill, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + fill + '" stroke="' + (c || fill) + '" stroke-width="2"/>'; }
  function at(x, y, s, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + inner + '</g>'; }
  function many(list, draw) { return list.map(function (p) { return draw(p[0], p[1], p[2]); }).join(''); }
  function flower(x, y, s) {
    return at(x, y, s || 1, path('M0,6 V44 M0,30 Q14,18 18,24 M0,36 Q-14,24 -18,30', '#15803d', 4) + [0, 72, 144, 216, 288].map(function (a) {
      var r = a * Math.PI / 180; return oval(f1(13 * Math.sin(r)), f1(-13 * Math.cos(r)), 9, 9, '#f9a8d4', '#be185d'); }).join('') + oval(0, 0, 7, 7, '#facc15', '#a16207'));
  }
  function bee(x, y, s) { return at(x, y, s || 1, oval(-6, -13, 8, 13, '#e0f2fe', '#0369a1') + oval(7, -13, 8, 13, '#e0f2fe', '#0369a1') + oval(0, 3, 20, 12, '#facc15', '#713f12') + path('M-7,-7 V13 M2,-8 V14 M10,-6 V12', INK, 4) + oval(20, 1, 7, 7, '#713f12') + path('M23,-5 L30,-12', INK, 2)); }
  function smallBird(x, y, s, bill) { return at(x, y, s || 1, path('M-18,4 L-36,14 L-20,12 Z', '#57534e', 2, '#78716c') + oval(0, 4, 21, 13, '#a8a29e', '#57534e') + path('M-12,2 Q2,-6 10,6 Q0,14 -12,2 Z', '#57534e', 2, '#78716c') + oval(19, -9, 10, 9, '#a8a29e', '#57534e') + path('M27,-12 L40,-7 L27,-4 Z', bill || '#b45309', 1.5, bill || '#f59e0b') + oval(21, -11, 1.6, 1.6, INK) + path('M-3,17 V28 M7,17 V28', '#57534e', 2.5)); }
  function ground(y, c) { return box(16, y, 368, 176 - y, c || '#d6a76c', '#92400e', 6); }
  var FRAME = box(12, 12, 376, 168, '#f0f9ff', '#94a3b8', 12);
  function fish(x, y, c) { return path('M' + (x - 15) + ',' + y + ' l-13,-9 v18 Z', '#9a3412', 1.5, c) + oval(x, y, 17, 9, c, '#9a3412') + oval(x + 9, y - 2, 1.8, 1.8, INK); }
  function pine(x, y, s) { return at(x, y, s, path('M0,0 V-14', '#78350f', 6) + path('M-20,-12 H20 L0,-38 Z M-16,-28 H16 L0,-52 Z M-11,-44 H11 L0,-66 Z', '#14532d', 2, '#15803d')); }

  var SCENE = {
    swifts: FRAME + path('M15,176 V60 Q60,16 200,20 Q340,16 385,60 V176 H350 V96 Q330,52 200,50 Q70,52 50,96 V176 Z', '#57534e', 2, '#a8a29e') +
      many([[110, 84], [200, 72], [290, 84]], function (x, y) { return path('M' + (x - 18) + ',' + y + ' Q' + x + ',' + (y + 26) + ' ' + (x + 18) + ',' + y + ' Z', '#a16207', 2, '#fef3c7'); }) +
      many([[110, 76], [200, 64], [290, 76], [130, 134], [210, 146], [280, 128]], function (x, y) { return path('M' + (x - 24) + ',' + (y - 8) + ' Q' + (x - 8) + ',' + (y - 10) + ' ' + x + ',' + y + ' Q' + (x + 8) + ',' + (y - 10) + ' ' + (x + 24) + ',' + (y - 8) + ' Q' + (x + 8) + ',' + (y - 2) + ' ' + x + ',' + (y + 9) + ' Q' + (x - 8) + ',' + (y - 2) + ' ' + (x - 24) + ',' + (y - 8) + ' Z', '#1c1917', 1.5, '#44403c'); }),
    park: FRAME + ground(160, '#86efac') + many([[50, 138], [150, 138], [350, 138]], function (x, y) { return icon('co', x, y, 0.62); }) + flower(98, 112, 1.05) + flower(210, 116, 0.95) + flower(300, 110, 1.05) +
      bee(140, 74, 0.8) + at(250, 66, 1, oval(-12, -8, 11, 9, '#fb923c', '#9a3412') + oval(12, -8, 11, 9, '#fb923c', '#9a3412') + oval(-9, 8, 8, 7, '#fdba74', '#9a3412') + oval(9, 8, 8, 7, '#fdba74', '#9a3412') + path('M0,-10 V12', INK, 4)) + smallBird(342, 60, 0.8) + smallBird(60, 62, 0.8),
    tank: box(12, 12, 376, 168, '#f8fafc', '#94a3b8', 12) + box(60, 52, 280, 118, '#bae6fd', '#0369a1', 6) + box(120, 26, 160, 14, '#fde047', '#a16207', 5) + path('M150,46 V56 M200,46 V56 M250,46 V56', '#f59e0b', 3) +
      many([[78, 160], [98, 164], [118, 160], [138, 164], [158, 160], [178, 164], [198, 160], [218, 164], [238, 160], [258, 164], [278, 160], [298, 164], [320, 160]], function (x, y) { return oval(x, y, 10, 5, '#a8a29e', '#57534e'); }) +
      path('M90,154 Q80,130 92,112 Q102,96 92,80 M106,154 Q116,134 106,116 M306,154 Q296,130 308,108 Q316,94 306,82 M290,154 Q282,138 290,122', '#15803d', 5) + fish(160, 90, '#fb923c') + fish(238, 112, '#fb923c') + fish(196, 134, '#facc15'),
    pines: FRAME + path('M15,176 Q200,84 385,176 Z', '#4d7c0f', 2, '#a3e635') + many([[70, 156, 1], [118, 142, 1.15], [172, 132, 1.3], [232, 132, 1.3], [286, 144, 1.15], [334, 158, 1], [146, 166, 0.4], [204, 164, 0.5], [260, 168, 0.4]], pine),
    pot: FRAME + sun(340, 52, 15) + path('M130,96 H270 L250,174 H150 Z', '#9a3412', 3, '#ea580c') + oval(200, 98, 66, 11, '#78350f') + path('M200,98 V44 M200,74 Q172,70 166,48 Q194,50 200,74 M200,64 Q226,60 234,36 Q206,40 200,64 M200,46 Q190,34 200,20 Q210,34 200,46', '#15803d', 4, '#4ade80') +
      path('M164,128 Q176,118 188,130 Q200,142 212,128', '#fda4af', 7) + many([[222, 146], [240, 134]], function (x, y) { return oval(x - 7, y, 4, 3, INK) + oval(x, y, 3, 3, INK) + oval(x + 6, y, 4, 3, INK); }) + drop(70, 70, 0.9) + drop(98, 96, 0.7),
    rock: FRAME + path('M15,150 Q50,142 90,150 Q130,158 170,150 Q210,142 250,150 Q290,158 330,150 Q360,144 385,150 V176 H15 Z', '#0369a1', 2, '#7dd3fc') + path('M70,166 Q84,80 160,58 Q240,40 300,84 Q340,120 334,166 Z', '#57534e', 3, '#a8a29e') +
      path('M104,150 Q92,130 104,116 M118,152 Q124,130 112,112 M302,150 Q314,132 304,116', '#4d7c0f', 6) + many([[150, 92], [168, 84], [186, 92], [168, 102]], function (x, y) { return path('M' + (x - 9) + ',' + (y + 7) + ' L' + (x - 4) + ',' + (y - 7) + ' H' + (x + 4) + ' L' + (x + 9) + ',' + (y + 7) + ' Z', '#57534e', 2, '#fef9c3'); }) +
      path('M232,86 q-16,14 -24,14 h46 q-2,-20 -22,-14 Z', '#78350f', 2, '#d97706') + path('M222,96 q8,-8 18,-2', '#78350f', 2) + path('M196,136 l-16,-8 M196,142 l-18,4 M240,136 l16,-8 M240,142 l18,4', '#b91c1c', 4) + oval(218, 138, 24, 14, '#f87171', '#b91c1c') + oval(210, 130, 2.5, 2.5, INK) + oval(226, 130, 2.5, 2.5, INK),

    mould: FRAME + ground(142) + oval(200, 104, 58, 48, '#fb923c', '#9a3412', 3) + path('M200,58 q4,-10 14,-12', '#15803d', 5) + path('M150,92 Q154,64 184,66 Q204,56 220,72 Q246,78 236,98 Q222,118 198,110 Q166,120 150,92 Z', '#475569', 2, '#cbd5e1') +
      many([[172, 88], [190, 78], [208, 88], [222, 92], [184, 100], [204, 102]], function (x, y) { return oval(x, y, 5, 5, '#64748b', '#334155'); }) + many([[120, 158], [146, 164], [262, 160], [288, 154]], function (x, y) { return oval(x, y, 9, 5, '#fdba74', '#9a3412'); }),
    moss: FRAME + many([[24, 124], [94, 124], [164, 124], [234, 124], [304, 124], [59, 76], [129, 76], [199, 76], [269, 76]], function (x, y) { return path('M' + x + ',' + y + ' h70 v34 q-35,22 -70,0 Z', '#7f1d1d', 2.5, '#c2410c'); }) +
      many([[70, 80], [150, 78], [216, 82], [290, 78], [110, 128], [196, 130], [262, 126], [336, 128]], function (x, y) { return path('M' + (x - 24) + ',' + y + ' q4,-14 14,-8 q8,-14 18,-2 q12,-8 16,10 Z', '#14532d', 2, '#4ade80') + path('M' + (x - 8) + ',' + (y - 8) + ' v-10 M' + (x + 6) + ',' + (y - 6) + ' v-10', '#15803d', 2.5); }) + sun(346, 42, 11),
    vulture: FRAME + ground(152, '#fde68a') + path('M150,146 q26,-34 74,-18 q20,8 18,18 Z', '#78350f', 2, '#d6a76c') + path('M176,144 q-2,-18 10,-20 M194,146 q-2,-20 10,-22 M212,146 q-2,-16 8,-18', '#fff7ed', 4) +
      path('M262,112 Q256,70 296,62 Q336,60 342,112 Q346,140 330,148 H290 Q266,140 262,112 Z', '#292524', 2, '#57534e') + path('M284,80 Q304,96 300,140 M306,76 Q326,96 322,138', '#292524', 3) + path('M280,76 Q262,72 256,88', '#be123c', 11) + oval(280, 70, 16, 8, '#f5f5f4', '#a8a29e') + oval(252, 92, 11, 9, '#fda4af', '#be123c') + path('M244,94 q-12,2 -10,14 q8,-2 14,-8 Z', '#78350f', 2, '#fbbf24') + oval(250, 90, 2, 2, INK) + path('M302,148 V156 M320,148 V156', '#a16207', 5) + path('M40,150 V108 M40,126 L24,112 M40,118 L56,104', '#78350f', 4),
    cicada: FRAME + ground(118) + path('M44,118 Q56,70 50,15 H94 Q88,70 104,118 Z', '#451a03', 2, '#92400e') + at(168, 108, 1, oval(-12, -4, 24, 8, '#e0f2fe', '#0369a1') + oval(0, 0, 22, 9, '#57534e', '#1c1917') + oval(20, 0, 8, 8, '#57534e', '#1c1917') + path('M-6,8 l-6,-20 M4,8 l2,-22', '#1c1917', 2)) +
      '<circle cx="306" cy="92" r="58" fill="#fffbeb" stroke="' + INK + '" stroke-width="5"/>' + icon('vi-khuan', 302, 92, 0.95) + path('M196,118 L250,104', INK, 3),
    mimosa: FRAME + ground(158, '#86efac') + path('M200,158 Q192,110 200,40 M200,120 Q150,108 104,72 M200,104 Q250,92 300,62', '#15803d', 5) + [0, 1, 2, 3, 4, 5].map(function (i) { var x = 188 - i * 15, y = 116 - i * 7.5; return oval(f1(x + 3), f1(y - 15), 5, 13, '#4ade80', '#15803d') + oval(f1(x - 3), f1(y + 13), 5, 13, '#4ade80', '#15803d'); }).join('') +
      [0, 1, 2, 3, 4, 5].map(function (i) { var x = 216 + i * 14, y = 97 - i * 5.8; return path('M' + x + ',' + f1(y) + ' l14,-9 M' + x + ',' + f1(y) + ' l15,1', '#15803d', 5); }).join('') + oval(200, 34, 13, 13, '#f0abfc', '#a21caf') + path('M384,44 Q350,40 318,56 Q312,64 322,68 Q352,66 384,74 Z', '#b45309', 2, '#fcd5b4'),
    people: FRAME + path('M130,176 Q134,118 200,116 Q266,118 270,176 Z', '#1e40af', 2, '#3b82f6') + oval(200, 76, 34, 36, '#fcd5b4', '#b45309') + path('M166,72 Q164,34 200,34 Q236,34 234,72 Q218,52 200,54 Q182,52 166,72 Z', '#1c1917', 2, '#292524') + oval(188, 78, 3, 3, INK) + oval(212, 78, 3, 3, INK) + path('M188,94 Q200,102 212,94', '#b45309', 3) +
      path('M160,134 H240 Q234,170 200,170 Q166,170 160,134 Z', '#0369a1', 2.5, '#e0f2fe') + path('M164,132 Q176,116 200,118 Q226,116 236,132 Z', '#94a3b8', 2, '#fff') + icon('lua', 66, 112, 1.1) + fish(334, 128, '#94a3b8')
  };

  /* organisms of the arrow game, each about 100 wide around (0, 0) */
  var BEING = {
    buffalo: { name: q('trâu', 'buffalo'), art: path('M-26,22 V46 M-10,24 V46 M12,24 V46 M26,22 V46', '#374151', 8) + oval(0, 8, 40, 24, '#6b7280', '#374151') + path('M-40,2 Q-54,14 -48,30', '#374151', 4) + path('M34,-12 Q18,-30 34,-40 M50,-12 Q68,-26 56,-40', '#1c1917', 5) + oval(42, 0, 15, 17, '#6b7280', '#374151') + oval(44, 10, 9, 7, '#9ca3af', '#374151') + oval(38, -3, 2, 2, INK) },
    mosquito: { name: q('muỗi', 'mosquito'), art: path('M0,0 L-26,22 L-32,40 M4,2 L-4,26 L-6,42 M10,2 L22,24 L28,42', INK, 2.5) + oval(-8, -20, 9, 22, '#e2e8f0', '#64748b') + oval(6, -20, 9, 22, '#e2e8f0', '#64748b') + oval(-20, 6, 22, 6, '#78716c', INK) + oval(4, 0, 9, 8, '#57534e', INK) + oval(18, 2, 6, 6, INK) + path('M23,5 L42,24', INK, 2.5) },
    fly: { name: q('ruồi', 'fly'), art: path('M-8,8 L-20,26 M2,10 L2,28 M10,8 L22,26', INK, 3) + oval(-14, -14, 20, 9, '#e0f2fe', '#64748b') + oval(8, -18, 18, 9, '#e0f2fe', '#64748b') + oval(-4, 2, 22, 12, '#3f3f46', INK) + oval(22, 0, 10, 10, '#52525b', INK) + oval(26, -4, 5, 5, '#dc2626', '#7f1d1d') },
    pitcher: { name: q('nắp ấm', 'pitcher plant'), art: path('M-46,-40 Q-22,-52 -2,-36 Q-22,-26 -46,-40 Z', '#14532d', 2, '#22c55e') + path('M-2,-36 Q26,-40 30,-14 Q34,44 6,50', '#15803d', 4) + path('M-24,-8 Q-34,30 -12,48 Q8,56 14,40 Q20,20 14,-8 Z', '#7f1d1d', 2.5, '#a3e635') + oval(-5, -8, 19, 7, '#7f1d1d', '#7f1d1d') + path('M14,-10 Q8,-32 -18,-28 Q-12,-14 14,-10 Z', '#7f1d1d', 2.5, '#84cc16') + path('M-14,12 q4,8 0,16 M2,10 q4,10 0,20', '#b91c1c', 3) },
    krill: { name: q('con krill', 'krill'), art: many([[-26, -18], [16, -26], [-10, 10], [30, 8], [-34, 34], [14, 38]], function (x, y) { return path('M' + (x - 14) + ',' + (y + 6) + ' q2,-16 18,-12 l8,-4 m-8,4 l8,3 M' + (x - 8) + ',' + (y + 4) + ' v7 M' + x + ',' + (y - 2) + ' v8', '#ea580c', 3.5); }) },
    whale: { name: q('cá voi xanh', 'blue whale'), art: path('M-52,-8 Q-20,-38 26,-20 Q48,-12 56,-30 Q62,-34 66,-24 Q72,-34 78,-24 Q74,-6 58,2 Q36,32 -10,30 Q-48,28 -52,14 L-18,8 Z', '#1e3a8a', 2.5, '#60a5fa') + path('M-50,16 L-18,10 Q-4,14 6,28 Q-40,30 -50,16 Z', '#1e3a8a', 2, '#dbeafe') + oval(-14, -4, 2.6, 2.6, INK) + path('M10,14 Q18,30 32,30', '#1e3a8a', 5) },
    giraffe: { name: q('hươu', 'giraffe'), art: path('M-16,50 Q-12,0 6,-30 L24,-24 Q18,8 24,50 Z', '#92400e', 2.5, '#fcd34d') + oval(22, -32, 18, 11, '#fcd34d', '#92400e', 2.5) + path('M8,-42 V-54 M18,-44 V-54', '#92400e', 4) + oval(20, -36, 2.2, 2.2, INK) + many([[-2, 36], [12, 24], [2, 8], [14, -4], [14, 42]], function (x, y) { return oval(x, y, 6, 5, '#b45309'); }) },
    tick: { name: q('ve', 'tick'), art: path('M-14,-6 L-28,-14 M-16,2 L-32,2 M-14,10 L-28,18 M14,-6 L28,-14 M16,2 L32,2 M14,10 L28,18', INK, 3) + oval(0, 4, 18, 21, '#7f1d1d', INK) + oval(0, -18, 7, 6, '#451a03', INK) },
    bird: { name: q('chim', 'bird'), art: smallBird(0, 0, 1.15, '#dc2626') },
    flower: { name: q('hoa', 'flower'), art: flower(0, -10, 1.35) },
    bee: { name: q('ong', 'bee'), art: bee(0, 6, 1.35) }
  };
  var ORCHID = path('M60,176 V14 H112 V60 Q200,70 384,48 V76 Q200,96 112,90 V176 Z', '#451a03', 2, '#92400e') + path('M250,70 Q220,42 196,50 Q214,72 250,72 M250,70 Q278,40 306,46 Q290,70 250,72', '#14532d', 2, '#22c55e') + path('M250,70 Q262,110 300,124 M240,76 Q232,96 222,104 M258,76 Q256,96 248,108', '#4d7c0f', 4) +
    many([[272, 108], [300, 126]], function (x, y) { return oval(x - 10, y, 9, 7, '#e879f9', '#86198f') + oval(x + 10, y, 9, 7, '#e879f9', '#86198f') + oval(x, y - 9, 7, 9, '#f0abfc', '#86198f') + oval(x, y + 6, 5, 6, '#facc15', '#a16207'); });

  function drawChange(c, open) {
    var e = model.effect(c.on, c.how), shown = {};
    if (c.how === 'more') shown[c.on] = 'up';
    if (open) { Object.keys(e).forEach(function (k) { if (e[k] !== 'same') shown[k] = e[k]; }); shown[c.ask] = c.result; }
    return '<rect width="400" height="400" rx="16" fill="#f8fafc"/>' + webSvg({ removed: c.how === 'remove' ? c.on : null, effects: shown, asked: c.ask });
  }
  function foot(open, l) { return open ? text(200, 210, l.vi, l.en, '#b91c1c', 26) : text(200, 216, '?', '?', '#64748b', 34); }
  function drawLevel(c, open) { return back(250) + SCENE[c.id] + foot(open, GROUP[c.result]); }
  function drawRole(c, open) { return back(250) + SCENE[c.id] + foot(open, ROLE[c.result]); }
  function drawArrow(c, open) {
    var s = back(270), n = c.who.length, xs = n === 3 ? [70, 200, 330] : [96, 304], r = n === 3 ? 48 : 68, l = c.order[c.result];
    if (c.id === 'orchid') s += FRAME + ORCHID;
    else {
      s += FRAME;
      c.who.forEach(function (k, i) { var b = BEING[k]; s += '<g class="being being-' + k + '">' + at(xs[i], 82, n === 3 ? 0.8 : 1, b.art) + '</g>' + text(xs[i], n === 3 ? 148 : 150, b.name.vi, b.name.en, INK, 22); });
      if (open) xs.slice(1).forEach(function (x, i) { s += '<g class="food">' + arrow(xs[i] + r, 82, x - r, 82, ORANGE, 6) + '</g>'; });
    }
    return s + (open ? text(200, 214, l.vi, l.en, '#b91c1c', 26) : text(200, 220, '?', '?', '#64748b', 34));
  }

  var SURE = q('Lưới này chỉ có 7 loài. Ruộng thật có nhiều loài hơn nên ta chỉ đoán lúc đầu và chỉ nói “có thể”. Mũi tên đi từ loài bị ăn tới loài ăn nó.', 'This web has only 7 species. A real field has more, so we guess only what happens at first and only say “may”. Arrows go from the eaten to the eater.');
  var GAMES = {
    change: { task: 'snake', list: CHANGE, draw: drawChange, height: 400, labels: FIRST, tab: q('Thêm, bớt một loài', 'One species changes'), pickCase: q('Chuyện gì xảy ra?', 'What happens?'), note: SURE,
      alt: q('Lưới thức ăn ruộng lúa có 7 loài. Vòng cam là loài đang hỏi. Đoán xong mới hiện dấu tăng, giảm.', 'Rice-field food web with 7 species. The orange ring marks the species asked about. Up and down marks show only after the guess.') },
    level: { task: 'pest', list: LEVEL, draw: drawLevel, labels: GROUP, tab: q('Gọi là gì?', 'What is it called?'), pickCase: q('Chọn một nơi', 'Pick a place'),
      note: q('Quần thể: chỉ một loài. Quần xã: nhiều loài sống chung. Hệ sinh thái: quần xã cùng nơi sống của nó.', 'Population: one species only. Community: many species living together. Ecosystem: a community and the place it lives in.'),
      alt: q('Hình nơi đang hỏi; đoán xong mới hiện tên gọi', 'The place asked about; its name shows only after the guess') },
    arrow: { task: 'chains', list: ARROW, draw: drawArrow, height: 270, labels: null, tab: q('Mũi tên đi đâu?', 'Which way?'), pickCase: q('Chọn một cặp', 'Pick a case'),
      note: q('Mũi tên thức ăn đi từ bên bị ăn sang bên được ăn. Con hỏi: thức ăn vào bụng ai?', 'A food arrow goes from the one that is eaten to the one that eats. Ask who gets the food.'),
      alt: q('Các sinh vật đang hỏi; đoán xong mới hiện mũi tên', 'The living things asked about; the arrows show only after the guess') },
    role: { task: 'sort', list: LIVING, draw: drawRole, labels: ROLE, tab: q('Sống bằng gì?', 'How does it live?'), pickCase: q('Chọn một sinh vật', 'Pick a living thing'),
      note: q('Sản xuất: tự tạo chất hữu cơ nhờ ánh sáng. Tiêu thụ: ăn sinh vật khác. Phân giải: biến xác, chất thải thành chất vô cơ.', 'Producer: makes its own organic matter with light. Consumer: eats other living things. Decomposer: turns remains and waste into minerals.'),
      alt: q('Hình sinh vật đang hỏi; đoán xong mới hiện nhóm', 'The living thing asked about; its group shows only after the guess') }
  };

  /* ------------------------------------------------------------------ widget */
  function foodWeb(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('b8-ecosystem', '.b8e .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8e .wk-seg{flex-wrap:wrap}.b8e .wk-seg button{min-height:46px;min-width:48px}.b8e .wk-group{margin-top:.6rem}');
    var wrap = h('div.b8e'), redraw = [], mode = 'change';
    host.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': label.vi + ' / ' + label.en }, btns.map(function (b) { return b.el; }))]);
    }

    wrap.appendChild(seg('mode', q('Con chơi trò nào?', 'Which game?'), Object.keys(GAMES), function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      function now() { return g.list[st.at]; }
      function label(c, i) { return g.labels ? g.labels[c.order[i]] : c.order[i]; }
      function isRight(c, i) { return (g.labels ? c.order[i] : i) === c.result; }
      function full(c) { var l = g.labels ? g.labels[c.result] : c.order[c.result]; return q(l.vi + '. ' + c.why.vi, l.en + '. ' + c.why.en); }
      var pic = S.create(400, g.height || 250, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', g.pickCase, g.list.map(function (_, i) { return i; }), function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: q(c.name.vi + t, c.name.en + t) };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg(key + '-pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: label(now(), i) }; }, function (i) {
          var c = now(), right = isRight(c, i), res, f = full(c), tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? q(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.') : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          if (b.count() >= NEED && ctx && ctx.done) ctx.done(g.task);
        }),
        msg, h('p.muted', { 'data-role': 'note-' + key }, [bi(g.note)])]);
      wrap.appendChild(panel);
      var was = '';
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(c.say)); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then see the result. Right so far: ' + b.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }
  model.marks = marks; model.GAMES = GAMES; model.NEED = NEED;
  foodWeb.model = model;

  KL.registerWidget('b8-ecosystem/food-web', foodWeb);
})(typeof window !== 'undefined' ? window : globalThis);
