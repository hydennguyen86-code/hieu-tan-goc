/* Widget for b8-rice-pests: (1) will this field have more, fewer or about as many planthoppers as its twin; (2) does this animal eat planthoppers, destroy their eggs or harm rice.
 * Every guess comes before its result; only the first guess of a case counts. The fields are made up (suppose); the facts about the animals are sourced in lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function q(vi, en) { return { vi: vi.replace(/(\d) (?=(?:con|loài|ngày|tuần)(?![\wà-ỹ]))/g, '$1\u00a0'), en: en }; }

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

  /* v: 1 more planthoppers than the twin field, 0 about the same, -1 fewer */
  var FIELDS = [
    { id: 'd1', art: 'spray', opts: [1, 0, -1], answer: 0, ask: q('Đầu vụ mới có vài con rầy. Ruộng này phun ba lần loại thuốc giết cả nhện lẫn ong. Vài tuần sau thì sao?', 'Early on there are only a few planthoppers. This field is sprayed three times with a product that kills spiders and wasps too. What about a few weeks later?'), why: q('Không còn ai canh, lứa rầy mới lớn lên gần như đủ cả.', 'With no guards left, nearly all of the new generation grows up.') },
    { id: 'd2', art: 'snail', opts: [-1, 1, 0], answer: 2, ask: q('Người lớn nhặt hết ốc bươu vàng ở ruộng này. Loài ốc ấy ăn lúa non, không ăn rầy. Số rầy thì sao?', 'Adults pick all the golden apple snails out of this field. The snails eat young rice, not planthoppers. What about the planthoppers?'), why: q('Ốc không ăn rầy, cũng không phải món ăn của nhện, nên rầy chẳng đổi mấy.', 'The snails do not eat planthoppers and do not feed the spiders, so little changes.') },
    { id: 'd3', art: 'duck', opts: [0, 1, -1], answer: 2, ask: q('Lúa đã cứng cây. Chủ ruộng thả một đàn vịt con vào đi khắp ruộng này. Số rầy thì sao?', 'The rice stems are firm now. The owner lets a flock of ducklings roam all over this field. What about the planthoppers?'), why: q('Vịt con vừa đi vừa rỉa sâu bọ trên lúa, cả rầy cũng bị ăn.', 'Ducklings peck insects off the rice as they walk, planthoppers included.') },
    { id: 'd4', art: 'feed', opts: [0, 1, -1], answer: 1, ask: q('Ruộng này được bón phân đạm gấp đôi mức cần, lá xanh mướt. Số rầy thì sao?', 'This field gets twice the nitrogen fertiliser it needs and its leaves are lush. What about the planthoppers?'), why: q('Cây thừa đạm nuôi rầy tốt hơn. Rầy sống lâu hơn và đẻ nhiều trứng hơn.', 'Rice with too much nitrogen feeds planthoppers better. They live longer and lay more eggs.') },
    { id: 'd5', art: 'shield', opts: [1, -1, 0], answer: 1, ask: q('Ruộng này trồng giống lúa kháng rầy, mới được đưa ra vụ đầu. Số rầy thì sao?', 'This field grows a planthopper-resistant variety in its very first season. What about the planthoppers?'), why: q('Rầy khó sống trên giống này. Nhưng trồng mãi một giống thì rầy có thể quen dần.', 'Planthoppers do badly on it. But if one variety is grown for years, they may adapt.') },
    { id: 'd6', art: 'worm', opts: [0, -1, 1], answer: 0, ask: q('Ruộng này dùng thứ thuốc chỉ giết sâu cuốn lá. Rầy, nhện và ong đều không sao. Số rầy thì sao?', 'This field uses a product that kills only leaf-rolling caterpillars. Planthoppers, spiders and wasps are unharmed. What about the planthoppers?'), why: q('Rầy còn nguyên, kẻ ăn rầy cũng còn nguyên, nên số rầy gần như cũ.', 'The planthoppers are all there and so are their enemies, so numbers stay much the same.') }
  ];
  /* v: 1 eats planthoppers, 0 destroys their eggs, -1 harms rice */
  var ANIMALS = [
    { id: 'e1', art: 'spider', name: q('nhện sói', 'wolf spider'), opts: [0, -1, 1], answer: 2, ask: q('Con này không giăng lưới. Nó chạy trên mặt nước, nấp ở gốc lúa rồi vồ những con biết nhảy.', 'This one spins no web. It runs over the water, hides at the base of the rice and pounces on things that hop.'), why: q('Gốc lúa đúng là chỗ rầy bám. Nhện sói vồ cả rầy non lẫn rầy lớn.', 'The base of the rice is where planthoppers sit. Wolf spiders catch young ones and adults.') },
    { id: 'e2', art: 'mirid', name: q('bọ xít mù xanh', 'green mirid bug'), opts: [0, 1, -1], answer: 0, ask: q('Miệng nó như chiếc kim, chọc vào lá lúa đúng chỗ rầy mẹ vừa đậu. Lúa không héo, mà mấy hôm sau chẳng có rầy con nào chui ra.', 'Its mouth is like a needle. It pricks the leaf just where a mother planthopper has been. The rice does not wilt, yet days later no young planthoppers come out.'), why: q('Nó hút trứng rầy giấu trong lá. Nhìn vội, dễ tưởng nó hút lúa.', 'It sucks out the eggs hidden in the leaf. At a quick glance you might think it feeds on rice.') },
    { id: 'e3', art: 'folder', name: q('sâu cuốn lá', 'leaf folder'), opts: [-1, 0, 1], answer: 0, ask: q('Nó nhả tơ kéo hai mép lá lại thành cái ống rồi nằm trong đó. Ít hôm sau lá có những vệt trắng dài.', 'It pulls the two edges of a leaf together with silk and lies inside the tube. Days later the leaf shows long white streaks.'), why: q('Vệt trắng là chỗ phần xanh của lá đã bị nó gặm mất.', 'The white streaks are where it has scraped away the green part of the leaf.') },
    { id: 'e4', art: 'wasp', name: q('ong kí sinh', 'parasitic wasp'), opts: [1, 0, -1], answer: 1, ask: q('Con này nhỏ hơn hạt vừng, thích uống mật hoa. Nó gửi con mình vào thứ rầy mẹ giấu trong lá.', 'This one is smaller than a sesame seed and loves nectar. It leaves its own young in what a mother planthopper hides in the leaf.'), why: q('Ong con lớn lên bên trong trứng rầy nên trứng ấy không nở ra rầy nữa.', 'The young wasp grows inside the planthopper egg, so no planthopper hatches from it.') },
    { id: 'e5', art: 'dragonfly', name: q('chuồn chuồn', 'dragonfly'), opts: [-1, 1, 0], answer: 1, ask: q('Nó đậu trên ngọn lúa mà không gặm lá. Thỉnh thoảng nó vụt bay lên rồi quay lại, chân ôm một con vật nhỏ có cánh.', 'It perches on the tips of the rice but never bites a leaf. Now and then it darts up and comes back holding a small winged creature.'), why: q('Chuồn chuồn bắt côn trùng đang bay, trong đó có cả rầy.', 'Dragonflies catch insects in flight, planthoppers among them.') },
    { id: 'e6', art: 'white', name: q('rầy lưng trắng', 'white-back hopper'), opts: [1, 0, -1], answer: 2, ask: q('Miệng nó cũng như chiếc kim. Cả đàn bám ở thân lúa suốt ngày, lá cứ vàng dần từ ngọn xuống.', 'Its mouth is a needle too. A whole crowd sits on the stems all day, and the leaves turn yellow from the tip down.'), why: q('Nó hút nhựa cây. Con so xem, chỗ bọ xít mù xanh chọc vào thì lúa đâu có héo.', 'It sucks sap. Compare: where the green mirid bug pricks, the rice does not wilt.') }
  ];
  var GAMES = [
    { id: 'fields', task: 'b8pp-t1', name: q('Ruộng nào nhiều rầy', 'Which field has more'), rule: q('Hai ruộng lúc đầu giống hệt nhau. Con xem ruộng bên trái có gì khác, rồi đoán số rầy của nó vài tuần sau so với ruộng bên phải. Các ruộng đều là giả sử.', 'Two fields start out exactly alike. See what is different in the left one, then guess how its planthoppers compare with the right one a few weeks later. All fields are made up (suppose).'), names: { '1': q('Nhiều hơn', 'More'), '0': q('Gần bằng nhau', 'About the same'), '-1': q('Ít hơn', 'Fewer') }, cases: FIELDS },
    { id: 'animals', task: 'b8pp-t2', name: q('Bạn hay thù của lúa', 'Friend or foe of rice'), rule: q('Con đọc xem con vật làm gì ngoài ruộng, rồi đoán nó thuộc nhóm nào.', 'Read what the animal does in the field, then guess which group it belongs to.'), names: { '1': q('Ăn rầy', 'Eats planthoppers'), '0': q('Phá trứng rầy', 'Destroys their eggs'), '-1': q('Hại lúa', 'Harms rice') }, cases: ANIMALS }
  ];
  var NEED = 4;

  var LINE = '#334155', INK = '#0f172a', BLUE = '#1d4ed8', RED = '#b91c1c', GREEN = '#166534';
  function path(d, stroke, w, fill) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function at(x, y, k, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + inner + '</g>'; }
  function many(list, draw) { return list.map(function (p) { return draw(p[0], p[1]); }).join(''); }
  function hopper(x, y, k) { return '<g class="ray">' + at(x, y, k, path('M-8,9 l-7,10 M2,10 l1,11 M10,8 l9,9', INK, 2.2) + '<ellipse cx="0" cy="4" rx="19" ry="8" fill="#b45309" stroke="' + INK + '" stroke-width="2"/>' + path('M-29,5 Q-12,-13 12,-5 L8,6 Z', INK, 2, '#d97706') + '<circle cx="18" cy="1" r="7" fill="#b45309" stroke="' + INK + '" stroke-width="2"/><circle cx="20" cy="-1" r="2.4" fill="' + INK + '"/>') + '</g>'; }
  function spider(x, y, k) {
    var legs = [[-34, -20], [-20, -27], [10, -27], [30, -20]].map(function (p, i) { var s = -8 + i * 6; return 'M' + s + ',-4 L' + ((s + p[0]) / 2) + ',' + (p[1] - 2) + ' L' + p[0] + ',' + (p[1] + 9) + ' M' + s + ',4 L' + ((s + p[0]) / 2) + ',' + (2 - p[1]) + ' L' + p[0] + ',' + (-p[1] - 9); }).join(' ');
    return '<g class="nhen">' + at(x, y, k, path(legs, INK, 2.6) + '<ellipse cx="-13" cy="0" rx="14" ry="11" fill="#57534e" stroke="' + INK + '" stroke-width="2"/><circle cx="8" cy="0" r="9" fill="#78716c" stroke="' + INK + '" stroke-width="2"/><circle cx="13" cy="-3" r="1.8" fill="#fff"/><circle cx="13" cy="3" r="1.8" fill="#fff"/>') + '</g>';
  }
  function wasp(x, y, k) { return at(x, y, k, path('M-2,6 l-5,11 M3,6 l1,12 M8,5 l7,10', INK, 2) + path('M0,-5 Q-26,-30 -30,-12 Q-22,-2 0,-3 Z', LINE, 2, '#e0f2fe') + '<ellipse cx="-20" cy="5" rx="13" ry="6" fill="#111827"/><circle cx="3" cy="0" r="7" fill="#374151"/><circle cx="15" cy="-2" r="6" fill="#111827"/>' + path('M18,-7 L30,-15 M20,-5 L33,-8', INK, 2)); }
  function mirid(x, y, k) { return at(x, y, k, path('M-8,8 l-8,11 M2,8 l0,12 M10,7 l8,10', '#14532d', 2.2) + '<ellipse cx="-2" cy="0" rx="23" ry="9" fill="#4ade80" stroke="#14532d" stroke-width="2.2"/>' + path('M-24,0 L4,-7', '#14532d', 2) + '<circle cx="23" cy="0" r="6" fill="#111827"/>' + path('M27,-4 L42,-14 M26,5 L25,20', INK, 2.2)); }
  function dragonfly(x, y, k) { return at(x, y, k, path('M6,-2 L-14,-28 L0,-30 Z M8,-2 L14,-31 L26,-26 Z M6,2 L-14,28 L0,30 Z M8,2 L14,31 L26,26 Z', LINE, 2, '#e0f2fe') + path('M6,0 L-46,0', RED, 7) + '<circle cx="8" cy="0" r="8" fill="' + RED + '"/><circle cx="20" cy="0" r="7" fill="' + INK + '"/>'); }
  function rice(x, y, k, dry) { var c = dry ? '#b45309' : '#16a34a', d = dry ? '#92400e' : '#15803d'; return '<g class="khom">' + at(x, y, k, path('M-3,0 Q-10,-46 -34,-66 M3,0 Q10,-46 34,-64 M-6,0 Q-22,-26 -42,-34 M6,0 Q22,-26 42,-32', d, 4.5) + path('M0,0 Q-3,-50 -9,-84 M1,0 Q7,-50 12,-80', c, 5)) + '</g>'; }
  function bottle(x, y, k) { return at(x, y, k, path('M-8,-34 H8 V-20 L18,-8 V32 H-18 V-8 L-8,-20 Z', LINE, 2.5, '#fca5a5') + '<rect x="-12" y="0" width="24" height="22" fill="#fff" stroke="' + LINE + '" stroke-width="2"/>' + path('M-6,5 l12,12 M6,5 l-12,12', RED, 3)); }
  function mud(x, y, w) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="14" rx="5" fill="#a16207"/>'; }
  function eggs(x, y, n) { var s = ''; for (var i = 0; i < n; i++) s += '<ellipse class="trung" cx="' + (x + i * 9) + '" cy="' + y + '" rx="3.6" ry="9" fill="#ffffff" stroke="' + INK + '" stroke-width="1.6"/>'; return s; }
  function lab(x, y, vi, en, fill) { return KL.svg.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK }); }
  function worm(x, y, k) { return at(x, y, k, [-30, -18, -6, 6, 18].map(function (d) { return '<ellipse cx="' + d + '" cy="0" rx="9" ry="8" fill="#bef264" stroke="#3f6212" stroke-width="2"/>'; }).join('') + '<circle cx="30" cy="0" r="8" fill="#a16207" stroke="' + INK + '" stroke-width="2"/><circle cx="33" cy="-2" r="1.8" fill="' + INK + '"/>'); }
  function snail(x, y) { return at(x, y, 1, path('M-28,16 H26 Q34,6 28,-2 L24,8 H-28 Z', LINE, 2, '#fde68a') + '<circle cx="-4" cy="-2" r="17" fill="#eab308" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M-4,-2 q7,-7 9,2 q0,10 -10,9 q-11,-2 -9,-13', LINE, 2.2)); }
  function duck(x, y) { return at(x, y, 1, path('M-5,16 v12 M7,16 v12', '#ea580c', 3) + path('M-20,0 L-34,-10 L-28,8 Z', LINE, 2, '#fde047') + '<ellipse cx="0" cy="4" rx="24" ry="15" fill="#fde047" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="21" cy="-14" r="10" fill="#fde047" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M30,-16 H44 Q44,-9 30,-10 Z', LINE, 2, '#fb923c') + '<circle cx="24" cy="-16" r="2.2" fill="' + INK + '"/>'); }
  var TOOL = {
    spray: function () { return bottle(96, 44, 0.85) + lab(142, 50, '× 3', '× 3', RED); },
    snail: function () { return snail(98, 44) + path('M70,20 L128,70', RED, 5); },
    duck: function () { return duck(62, 40) + duck(128, 40); },
    feed: function () { return [66, 124].map(function (x) { return path('M' + (x - 18) + ',22 H' + (x + 18) + ' L' + (x + 23) + ',72 H' + (x - 23) + ' Z', LINE, 2.5, '#e2e8f0') + path('M' + (x - 9) + ',48 H' + (x + 9) + ' M' + x + ',39 V57', GREEN, 4.5); }).join(''); },
    shield: function () { return path('M98,14 L124,24 Q124,58 98,74 Q72,58 72,24 Z', GREEN, 4, '#dcfce7') + path('M85,43 l10,11 l17,-22', GREEN, 5); },
    worm: function () { return worm(98, 44, 1.1) + path('M66,20 L130,70', RED, 5); }
  };
  var SPOTS = [[46, 158], [150, 150], [58, 138], [138, 130], [40, 118], [160, 112], [98, 162], [54, 98], [142, 92]];
  /** Left: this field; right: its twin. Planthoppers and the sign come only with the result. */
  function drawFields(c, open) {
    var v = c.opts[c.answer], n = v > 0 ? 9 : v < 0 ? 1 : 4, s = mud(8, 176, 178) + mud(214, 176, 178) + rice(50, 176, 1) + rice(144, 176, 1) + rice(256, 176, 1) + rice(350, 176, 1) + TOOL[c.art]();
    s += lab(97, 216, 'ruộng này', 'this field') + lab(303, 216, 'ruộng bên', 'next door');
    if (!open) return s;
    s += '<g class="mine">' + many(SPOTS.slice(0, n), function (x, y) { return hopper(x, y, 0.58); }) + '</g><g class="twin">' + many(SPOTS.slice(0, 4), function (x, y) { return hopper(x + 206, y, 0.58); }) + '</g>';
    return s + '<path class="move" data-v="' + v + '" d="' + (v > 0 ? 'M191,86 L210,100 L191,114' : v < 0 ? 'M210,86 L191,100 L210,114' : 'M190,94 H211 M190,107 H211') + '" fill="none" stroke="' + BLUE + '" stroke-width="6" stroke-linecap="round"/>';
  }
  var BODY = {
    spider: function () { return spider(112, 98, 1.7); }, mirid: function () { return mirid(108, 100, 1.7); }, wasp: function () { return wasp(112, 104, 1.8); }, dragonfly: function () { return dragonfly(120, 98, 1.5); },
    folder: function () { return path('M32,134 Q110,152 190,120 L176,60 Q100,86 34,72 Z', '#15803d', 3, '#86efac') + worm(112, 104, 1.35); },
    white: function () { return hopper(112, 98, 1.8) + path('M96,82 L128,88', '#ffffff', 7); }
  };
  /** The animal; what it does is drawn on the right only with the result. */
  function drawAnimal(c, open) {
    var v = c.opts[c.answer], s = '<rect x="12" y="20" width="196" height="156" rx="14" fill="#ecfccb"/>' + BODY[c.art]();
    if (!open) return s;
    s += lab(110, 208, c.name.vi, c.name.en);
    s += '<rect x="266" y="36" width="122" height="124" rx="14" fill="#ffffff" stroke="' + BLUE + '" stroke-width="3"/>' + (v > 0 ? hopper(328, 98, 1.3) : v === 0 ? '<rect x="278" y="72" width="98" height="52" rx="14" fill="#86efac" stroke="#15803d" stroke-width="2.5"/>' + eggs(305, 98, 6) : rice(327, 146, 1.05, true));
    return s + '<path class="move" data-v="' + v + '" d="M216,98 H254 M242,86 L256,98 L242,110" fill="none" stroke="' + BLUE + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function draw(c, open) { return '<rect width="400" height="250" rx="16" fill="#f8fafc"/>' + (c.name ? drawAnimal(c, open) : drawFields(c, open)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-rice-pests-w', '.b8pp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8pp .wk-seg{flex-wrap:wrap}.b8pp .wk-seg button{min-height:46px;min-width:48px}.b8pp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8pp'), redraw = [];
    container.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var pic = KL.svg.create(400, 250, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture of the chosen case. The result shows only after the guess.') });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: GAMES[st.game].names[now().opts[i]] };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a case first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, FIELDS: FIELDS, ANIMALS: ANIMALS, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b8-rice-pests/field', mount);
})(typeof window !== 'undefined' ? window : globalThis);
