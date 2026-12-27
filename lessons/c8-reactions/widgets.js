/* c8-reactions widgets: "c8-reactions/change-lab".
 *
 * Four games, guess first, then see (only the first guess of each case counts; NEED right first guesses finish a task):
 *   sort     physical, chemical, or both?            bubbles  where does the gas in the bubbles come from?
 *   water    2H2 + O2 -> 2H2O: bonds and atoms       more     HCl, burning methane, burning charcoal
 * When all four are done the old "take apart and rebuild" bench opens; no task depends on it. No timers, no random order.
 *
 * Pure model (no DOM): KL.widgets['c8-reactions/change-lab'].model, unit-tested in tests/c8-reactions.test.js.
 *   countAtoms(side)      side = '2H2 + O2' | ['H2', 'H2', 'O2'] | [[2, 'H2'], [1, 'O2']] | [{ formula: 'H2', n: 2 }]
 *                         -> { H: 4, O: 2 }  (unicode subscripts such as 'H₂O' are accepted too)
 *   isChemical(caseId)    -> true (only chemical) | false (only physical) | null (both, or unknown id)
 *   create / breakOne / canBuild / build / total / isDone for the bench (states are never mutated).
 * model.draw holds the SVG STRING helpers (balls, molecules, situation icons) that lesson.js reuses, so the
 * pictures in the lesson and in the widget are the same. Every atom ball is a <circle class="atom atom-X">,
 * so a test can count the atoms of each element in any figure.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#2563eb', RED = '#dc2626', ORANGE = '#ea580c', BROWN = '#92400e';

  /* ------------------------------------------------------------------ formulas and atom counting */
  var SUB = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9' };
  var TO_SUB = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };
  function plain(s) { return String(s).replace(/[₀-₉]/g, function (c) { return SUB[c]; }).replace(/\s+/g, ''); }
  /** 'H2O' -> 'H₂O' (digits after a symbol become subscripts; a leading coefficient stays normal). */
  function pretty(f) {
    var p = plain(f), m = /^(\d*)(.*)$/.exec(p);
    return m[1] + m[2].replace(/\d/g, function (d) { return TO_SUB[d]; });
  }
  /** Atoms in ONE molecule: 'H2O' -> { H: 2, O: 1 }. */
  function parse(formula) {
    var out = {}, re = /([A-Z][a-z]?)(\d*)/g, m, f = plain(formula), seen = '';
    while ((m = re.exec(f))) { out[m[1]] = (out[m[1]] || 0) + (m[2] ? +m[2] : 1); seen += m[0]; }
    if (!seen || seen !== f) throw new Error('bad formula: ' + formula);
    return out;
  }
  function addInto(acc, atoms, k) { Object.keys(atoms).forEach(function (e) { acc[e] = (acc[e] || 0) + atoms[e] * k; }); return acc; }
  function terms(side) {
    if (typeof side === 'string') {
      return plain(side).split('+').filter(Boolean).map(function (t) { var m = /^(\d*)(.+)$/.exec(t); return [m[1] ? +m[1] : 1, m[2]]; });
    }
    return side.map(function (x) {
      if (typeof x === 'string') { var m = /^(\d*)(.+)$/.exec(plain(x)); return [m[1] ? +m[1] : 1, m[2]]; }
      if (Array.isArray(x)) return [x[0], x[1]];
      return [x.n == null ? 1 : x.n, x.formula];
    });
  }
  function countAtoms(side) {
    var acc = {};
    terms(side).forEach(function (t) { addInto(acc, parse(t[1]), t[0]); });
    return acc;
  }
  function sameAtoms(a, b) {
    var keys = Object.keys(a).concat(Object.keys(b));
    return keys.every(function (k) { return (a[k] || 0) === (b[k] || 0); });
  }

  /* ------------------------------------------------------------------ the games: order = the options left to right, result = the right one */
  var NEED = 4;
  function q(vi, en) { return { vi: vi, en: en }; }
  function same(s) { return q(s, s); }

  var KIND = { phys: q('Chỉ biến đổi vật lí', 'Only a physical change'), chem: q('Chỉ biến đổi hoá học', 'Only a chemical change'), both: q('Có cả hai', 'Both kinds') };
  var SORT = [
    { id: 'ice-melt', result: 'phys', order: ['phys', 'both', 'chem'], name: q('Nước đá', 'Ice'),
      say: q('Viên nước đá tan thành nước lỏng.', 'An ice cube melts into liquid water.'), tag: q('Vẫn là nước', 'Still water'),
      why: q('Cho vào ngăn đá, nước lại đông thành đá. Chất không đổi, chỉ đổi thể.', 'Put it in the freezer and it is ice again. The substance is the same; only its state changed.') },
    { id: 'candle', result: 'both', order: ['phys', 'chem', 'both'], name: q('Cây nến', 'Candle'),
      say: q('Cây nến đang cháy. Sáp gần ngọn lửa chảy ra, còn cây nến ngắn dần.', 'A candle is burning. Wax near the flame melts, and the candle gets shorter.'), tag: q('Sáp chảy và sáp cháy', 'Wax melts and wax burns'),
      why: q('Sáp chảy lỏng vẫn là sáp. Phần sáp cháy thì thành khí carbon dioxide và hơi nước, là chất mới.', 'Melted wax is still wax. The wax that burns turns into carbon dioxide and water vapour, which are new.') },
    { id: 'burn-paper', result: 'chem', order: ['phys', 'both', 'chem'], name: q('Tờ giấy', 'Paper'),
      say: q('Một tờ giấy khô cháy thành tro và khói.', 'A dry sheet of paper burns to ash and smoke.'), tag: q('Chất mới: tro, khói', 'New: ash and smoke'),
      why: q('Tro không còn là giấy, và không ghép lại thành giấy được nữa.', 'Ash is no longer paper, and it cannot be put back together into paper.') },
    { id: 'salt-dissolve', result: 'phys', order: ['both', 'phys', 'chem'], name: q('Muối ăn', 'Table salt'),
      say: q('Khuấy muối ăn vào nước tới khi không thấy hạt nào.', 'Table salt is stirred into water until no grain can be seen.'), tag: q('Vẫn là muối', 'Still salt'),
      why: q('Để nước bay hơi hết, ta lấy lại được muối. Muối không thành chất khác.', 'Let the water evaporate and the salt is back. It has not become anything else.') },
    { id: 'toast', result: 'both', order: ['chem', 'both', 'phys'], name: q('Bánh mì', 'Bread'),
      say: q('Nướng lát bánh mì. Hơi nước bay ra, rồi mặt bánh hoá nâu và thơm.', 'A slice of bread is toasted. Water vapour leaves, then the surface turns brown and smells good.'), tag: q('Nước bay hơi, bánh hoá nâu', 'Water leaves, bread browns'),
      why: q('Nước bay hơi vẫn là nước. Màu nâu và mùi thơm là của các chất mới sinh ra khi bánh nóng.', 'The water that leaves is still water. The brown colour and the smell come from new substances made in the heat.') },
    { id: 'iron-rust', result: 'chem', order: ['chem', 'both', 'phys'], name: q('Đinh sắt', 'Iron nail'),
      say: q('Đinh sắt xám để chỗ ẩm, lâu ngày phủ một lớp gỉ nâu.', 'A grey iron nail left in a damp place is covered in brown rust after many days.'), tag: q('Chất mới: gỉ sắt', 'New: rust'),
      why: q('Gỉ không phải bụi bám vào. Chính sắt đã biến thành gỉ, xốp và dễ bong.', 'Rust is not dirt on the nail. The iron itself has turned into rust, which is crumbly and flakes off.') }
  ];

  var GAS = { steam: q('Nước hoá hơi', 'Water turned to vapour'), old: q('Khí có sẵn từ trước', 'Gas that was already there'), fresh: q('Khí mới sinh ra', 'A newly made gas') };
  var BUBBLES = [
    { id: 'boil-water', result: 'steam', order: ['old', 'steam', 'fresh'], name: q('Nồi nước sôi', 'Boiling pot'),
      say: q('Nước lọc sôi sùng sục trong nồi.', 'Plain water is boiling hard in a pot.'), tag: q('Trong bọt: hơi nước', 'Inside: water vapour'),
      why: q('Nước lỏng hoá hơi ngay trong nồi. Hơi nước vẫn là nước.', 'Liquid water turns to vapour inside the pot. Water vapour is still water.') },
    { id: 'vinegar-soda', result: 'fresh', order: ['fresh', 'old', 'steam'], name: q('Giấm', 'Vinegar'),
      say: q('Rót giấm nguội vào muối nở, bọt trào lên.', 'Cold vinegar is poured on baking soda and foam rises.'), tag: q('Trong bọt: carbon dioxide', 'Inside: carbon dioxide'),
      why: q('Giấm phản ứng với muối nở và tạo ra khí carbon dioxide, một chất mới.', 'Vinegar reacts with baking soda and makes carbon dioxide gas, a new substance.') },
    { id: 'glass-air', result: 'old', order: ['old', 'fresh', 'steam'], name: q('Cốc để lâu', 'Glass left out'),
      say: q('Rót cốc nước lạnh rồi để trong phòng. Lâu sau, thành cốc bám đầy bọt nhỏ.', 'A glass of cold water is left in a room. Later, small bubbles cover the inside of the glass.'), tag: q('Trong bọt: không khí', 'Inside: air'),
      why: q('Không khí vốn tan sẵn trong nước. Nước ấm lên giữ được ít khí hơn nên khí tách ra.', 'Air was already dissolved in the water. Warmer water holds less gas, so some comes out.') },
    { id: 'fry', result: 'steam', order: ['old', 'fresh', 'steam'], name: q('Khoai chiên', 'Frying potato'),
      say: q('Người lớn thả khoai tây tươi vào dầu nóng. Quanh miếng khoai sủi bọt rất mạnh.', 'An adult puts raw potato into hot oil. Bubbles rush out around each piece.'), tag: q('Trong bọt: hơi nước', 'Inside: water vapour'),
      why: q('Dầu chưa sôi. Nước trong khoai gặp dầu nóng thì hoá hơi rồi thoát ra.', 'The oil is not boiling. Water in the potato turns to vapour in the hot oil and escapes.') },
    { id: 'dough', result: 'fresh', order: ['old', 'steam', 'fresh'], name: q('Bột ủ men', 'Yeast dough'),
      say: q('Bột mì trộn men, ủ ở chỗ ấm. Khối bột phồng lên, bên trong đầy bọt.', 'Flour is mixed with yeast and left in a warm place. The dough swells and fills with bubbles.'), tag: q('Trong bọt: carbon dioxide', 'Inside: carbon dioxide'),
      why: q('Men dùng đường trong bột và nhả ra khí carbon dioxide. Khí ấy lúc đầu chưa có.', 'Yeast uses sugar in the flour and gives off carbon dioxide. That gas was not there at first.') },
    { id: 'pump', result: 'old', order: ['fresh', 'old', 'steam'], name: q('Bể cá', 'Fish tank'),
      say: q('Máy bơm thổi vào bể cá, bọt nổi lên từng chuỗi.', 'A pump blows into a fish tank and strings of bubbles rise.'), tag: q('Trong bọt: không khí', 'Inside: air'),
      why: q('Máy chỉ đẩy không khí trong phòng xuống nước. Không có chất nào mới.', 'The pump only pushes air from the room into the water. Nothing new is made.') }
  ];

  /* l = what is there before, r = after; the picture draws exactly these molecules */
  var WATER = [
    { id: 'w-count', l: [[4, 'H2'], [2, 'O2']], r: [[4, 'H2O']], result: 'c4', order: ['c6', 'c2', 'c4'],
      say: q('4 phân tử H₂ và 2 phân tử O₂ biến hết thành nước. Có mấy phân tử nước?', '4 H₂ and 2 O₂ molecules all turn into water. How many water molecules?'),
      opt: { c6: same('6'), c2: same('2'), c4: same('4') }, why: q('Hai phân tử O₂ có 4 nguyên tử O. Mỗi phân tử nước cần một.', 'Two O₂ molecules have 4 O atoms. Each water molecule needs one.') },
    { id: 'w-bond', l: [[2, 'H2'], [1, 'O2']], r: [[2, 'H2O']], result: 'both', order: ['o', 'both', 'none'],
      say: q('Muốn thành nước, liên kết nào phải bị phá trước?', 'To make water, which bonds must break first?'),
      opt: { o: q('Chỉ trong O₂', 'Only in O₂'), both: q('Trong cả H₂ và O₂', 'In both H₂ and O₂'), none: q('Không liên kết nào', 'No bonds at all') },
      why: q('Trong nước không còn cặp H–H hay O–O nào, nên cả hai loại liên kết cũ đều bị phá.', 'Water has no H–H or O–O pair left, so both kinds of old bond were broken.') },
    { id: 'w-atoms', l: [[4, 'H2'], [2, 'O2']], r: [[4, 'H2O']], result: 'n8', order: ['n4', 'n8', 'n16'],
      say: q('Lúc đầu có 4 phân tử H₂. Phản ứng xong, trong nước có mấy nguyên tử H?', 'There were 4 H₂ molecules. After the reaction, how many H atoms are in the water?'),
      opt: { n4: same('4'), n8: same('8'), n16: same('16') }, why: q('4 phân tử H₂ có 4 × 2 nguyên tử H. Chúng vào hết trong nước.', '4 H₂ molecules have 4 × 2 H atoms. All of them are in the water.') },
    { id: 'w-where', l: [[2, 'H2'], [1, 'O2']], r: [[2, 'H2O']], result: 'two', order: ['two', 'one', 'lost'],
      say: q('Hai nguyên tử O của một phân tử O₂ đi đâu?', 'Where do the two O atoms of one O₂ molecule go?'),
      opt: { two: q('Vào hai phân tử nước', 'Into two water molecules'), one: q('Vào chung một phân tử nước', 'Into the same water molecule'), lost: q('Mất đi khi cháy', 'They are lost in the fire') },
      why: q('Mỗi phân tử nước chỉ có một O, nên hai nguyên tử O phải chia tay.', 'A water molecule has only one O, so the two O atoms must part.') },
    { id: 'w-gone', l: [[2, 'H2'], [1, 'O2']], r: [[2, 'H2O']], result: 'mol', order: ['mol', 'h', 'o'],
      say: q('Khí hydrogen và khí oxygen vừa hết. Thứ gì không còn nữa?', 'The hydrogen and oxygen gases are just used up. What is no longer there?'),
      opt: { mol: q('Phân tử H₂', 'H₂ molecules'), h: q('Nguyên tử H', 'H atoms'), o: q('Nguyên tử O', 'O atoms') },
      why: q('Phân tử cũ bị tháo ra. Các nguyên tử H và O vẫn còn, nay nằm trong nước.', 'The old molecules were taken apart. The H and O atoms are still there, now in water.') },
    { id: 'w-join', l: [[2, 'H2'], [1, 'O2']], r: [[2, 'H2O']], result: 'o', order: ['h', 'mix', 'o'],
      say: q('Trong phân tử nước mới, mỗi nguyên tử H nối với gì?', 'In a new water molecule, what is each H atom joined to?'),
      opt: { h: q('Với H còn lại', 'The other H'), mix: q('Với cả H và O', 'Both H and O'), o: q('Chỉ với O', 'Only O') },
      why: q('O nằm giữa, hai H nối vào O. Liên kết H–H cũ không còn.', 'O sits in the middle with two H joined to it. The old H–H bond is gone.') }
  ];
  var MORE = [
    { id: 'm-hcl', name: same('H₂ + Cl₂'), l: [[1, 'H2'], [1, 'Cl2']], r: [[2, 'HCl']], result: 'two', order: ['one', 'two', 'odd'],
      say: q('Trên mô hình, 1 phân tử H₂ gặp 1 phân tử Cl₂, tạo ra hydrogen chloride HCl. Được gì?', 'In the model, 1 H₂ molecule meets 1 Cl₂ molecule and makes hydrogen chloride, HCl. What do we get?'),
      opt: { one: q('1 phân tử HCl', '1 HCl molecule'), two: q('2 phân tử HCl', '2 HCl molecules'), odd: q('1 phân tử H₂Cl₂', '1 H₂Cl₂ molecule') },
      why: q('Có 2 H và 2 Cl. Mỗi phân tử HCl chỉ lấy một H và một Cl.', 'There are 2 H and 2 Cl. Each HCl molecule takes one H and one Cl.') },
    { id: 'm-left', name: same('H₂ + 2Cl₂'), l: [[1, 'H2'], [2, 'Cl2']], r: [[2, 'HCl'], [1, 'Cl2']], result: 'rest', order: ['four', 'gone', 'rest'],
      say: q('Vẫn 1 phân tử H₂, nhưng có tới 2 phân tử Cl₂. Cuối cùng có gì?', 'Still 1 H₂ molecule, but now 2 Cl₂ molecules. What is there at the end?'),
      opt: { four: q('4 HCl', '4 HCl'), gone: q('Chỉ có 2 HCl', 'Only 2 HCl'), rest: q('2 HCl và 1 Cl₂', '2 HCl and 1 Cl₂') },
      why: q('H hết trước. Phân tử Cl₂ không gặp được H thì vẫn nằm đó.', 'H runs out first. The Cl₂ molecule that finds no H is still there.') },
    { id: 'm-h', name: q('H của CH₄', 'H of CH₄'), l: [[1, 'CH4'], [2, 'O2']], r: [[1, 'CO2'], [2, 'H2O']], result: 'water', order: ['water', 'co2', 'heat'],
      say: q('Khí methane CH₄ cháy hết. Các nguyên tử H của nó đi đâu?', 'Methane gas, CH₄, burns completely. Where do its H atoms go?'),
      opt: { water: q('Vào nước', 'Into water'), co2: q('Vào carbon dioxide', 'Into carbon dioxide'), heat: q('Biến thành nhiệt', 'They turn into heat') },
      why: q('Carbon dioxide CO₂ không có H. Cả 4 nguyên tử H nằm trong 2 phân tử nước.', 'Carbon dioxide, CO₂, has no H. All 4 H atoms are in 2 water molecules.') },
    { id: 'm-o', name: q('O của nước', 'O of water'), l: [[1, 'CH4'], [2, 'O2']], r: [[1, 'CO2'], [2, 'H2O']], result: 'air', order: ['air', 'fuel', 'fire'],
      say: q('Methane cháy sinh ra hơi nước. Nguyên tử O trong hơi nước đó từ đâu tới?', 'Burning methane makes water vapour. Where do the O atoms in that vapour come from?'),
      opt: { air: q('Từ khí oxygen', 'From oxygen gas'), fuel: q('Từ khí methane', 'From methane gas'), fire: q('Từ ngọn lửa', 'From the flame') },
      why: q('Methane CH₄ chỉ có C và H. Ngọn lửa không làm ra nguyên tử.', 'Methane, CH₄, has only C and H. A flame does not make atoms.') },
    { id: 'm-word', name: q('Than cháy', 'Burning carbon'), l: [[1, 'C'], [1, 'O2']], r: [[1, 'CO2']], result: 'ok', order: ['ok', 'back', 'mix'],
      say: q('Than (carbon) cháy trong khí oxygen dư, sinh ra khí carbon dioxide. Viết bằng chữ thế nào?', 'Charcoal (carbon) burns in plenty of oxygen and makes carbon dioxide. How is that written in words?'),
      opt: { ok: q('carbon + oxygen → carbon dioxide', 'carbon + oxygen → carbon dioxide'), back: q('carbon dioxide → carbon + oxygen', 'carbon dioxide → carbon + oxygen'), mix: q('carbon + carbon dioxide → oxygen', 'carbon + carbon dioxide → oxygen') },
      why: q('Chất có lúc đầu đứng trước mũi tên. Chất sinh ra đứng sau mũi tên.', 'What you start with goes before the arrow. What is made goes after it.') },
    { id: 'm-count', name: q('Đếm O', 'Count O'), l: [[1, 'CH4'], [2, 'O2']], r: [[1, 'CO2'], [2, 'H2O']], result: 'n4', order: ['n3', 'n4', 'n2'],
      say: q('CH₄ + 2O₂ → CO₂ + 2H₂O. Vế phải có mấy nguyên tử O?', 'CH₄ + 2O₂ → CO₂ + 2H₂O. How many O atoms are on the right side?'),
      opt: { n3: same('3'), n4: same('4'), n2: same('2') }, why: q('CO₂ góp 2 O. Số 2 đứng trước H₂O nghĩa là hai phân tử nước, góp thêm 2 O.', 'CO₂ gives 2 O. The 2 in front of H₂O means two water molecules, which give 2 more O.') }
  ];
  WATER.forEach(function (c, i) { c.name = q('Câu ' + (i + 1), 'Case ' + (i + 1)); });
  function find(id) { return SORT.concat(BUBBLES).filter(function (c) { return c.id === id; })[0] || null; }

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

  /* ------------------------------------------------------------------ the bench: reactions */
  var REACTIONS = [
    { id: 'water', reactants: [[2, 'H2'], [1, 'O2']], products: [[2, 'H2O']],
      words: { vi: 'khí hydrogen + khí oxygen → nước', en: 'hydrogen + oxygen → water' } },
    { id: 'hcl', reactants: [[1, 'H2'], [1, 'Cl2']], products: [[2, 'HCl']],
      words: { vi: 'khí hydrogen + khí chlorine → hydrogen chloride', en: 'hydrogen + chlorine → hydrogen chloride' } },
    { id: 'carbon', reactants: [[1, 'C'], [1, 'O2']], products: [[1, 'CO2']],
      words: { vi: 'carbon + khí oxygen → khí carbon dioxide', en: 'carbon + oxygen → carbon dioxide' } },
    { id: 'methane', reactants: [[1, 'CH4'], [2, 'O2']], products: [[1, 'CO2'], [2, 'H2O']],
      words: { vi: 'khí methane + khí oxygen → khí carbon dioxide + nước', en: 'methane + oxygen → carbon dioxide + water' } }
  ];
  function reaction(id) { return REACTIONS.filter(function (r) { return r.id === id; })[0] || REACTIONS[0]; }
  function expand(list) { var out = []; list.forEach(function (t) { for (var i = 0; i < t[0]; i++) out.push(t[1]); }); return out; }
  function equation(id) {
    var r = reaction(id);
    function side(list) { return list.map(function (t) { return (t[0] > 1 ? t[0] : '') + pretty(t[1]); }).join(' + '); }
    return side(r.reactants) + ' → ' + side(r.products);
  }
  function clone(st) { var f = {}; Object.keys(st.free).forEach(function (k) { f[k] = st.free[k]; });
    return { rxn: st.rxn, slots: st.slots.slice(), free: f, made: st.made.slice() }; }

  var ORDER = ['C', 'H', 'O', 'Cl'];
  var model = {
    NEED: NEED, SORT: SORT, BUBBLES: BUBBLES, WATER: WATER, MORE: MORE, marks: marks,
    REACTIONS: REACTIONS, parse: parse, pretty: pretty, countAtoms: countAtoms, sameAtoms: sameAtoms, reaction: reaction, equation: equation,
    /** true = only a chemical change (or a newly made gas), false = only a physical one, null = both kinds or unknown id. */
    isChemical: function (id) { var c = find(id); return !c || c.result === 'both' ? null : c.result === 'chem' || c.result === 'fresh'; },
    /** Every reaction in the lab keeps the atoms of each element (left side = right side). */
    balanced: function (id) { var r = reaction(id); return sameAtoms(countAtoms(r.reactants), countAtoms(r.products)); },
    /** Bench state. slots[i] = reactant formula still whole, or null once taken apart. made = product molecules joined. */
    create: function (id) { var r = reaction(id); return { rxn: r.id, slots: expand(r.reactants), free: {}, made: [] }; },
    breakOne: function (st, i) {
      if (!st.slots[i]) return st;
      var n = clone(st); addInto(n.free, parse(n.slots[i]), 1); n.slots[i] = null; return n;
    },
    /** Products still to be made, as a list of formulas. */
    todo: function (st) {
      var left = expand(reaction(st.rxn).products);
      st.made.forEach(function (f) { var k = left.indexOf(f); if (k >= 0) left.splice(k, 1); });
      return left;
    },
    canBuild: function (st, formula) {
      if (model.todo(st).indexOf(formula) < 0) return { ok: false, reason: 'notNeeded' };
      var need = parse(formula), miss = {};
      Object.keys(need).forEach(function (e) { if ((st.free[e] || 0) < need[e]) miss[e] = need[e] - (st.free[e] || 0); });
      return Object.keys(miss).length ? { ok: false, reason: 'missing', missing: miss } : { ok: true };
    },
    build: function (st, formula) {
      if (!model.canBuild(st, formula).ok) return st;
      var n = clone(st), need = parse(formula);
      Object.keys(need).forEach(function (e) { n.free[e] -= need[e]; });
      n.made.push(formula);
      return n;
    },
    /** Atoms in all three zones together (reactants still whole + free atoms + products made). */
    total: function (st) {
      var acc = {};
      st.slots.forEach(function (f) { if (f) addInto(acc, parse(f), 1); });
      addInto(acc, st.free, 1);
      st.made.forEach(function (f) { addInto(acc, parse(f), 1); });
      Object.keys(acc).forEach(function (k) { if (!acc[k]) delete acc[k]; });
      return acc;
    },
    start: function (st) { return countAtoms(reaction(st.rxn).reactants); },
    freeCount: function (st) { return Object.keys(st.free).reduce(function (s, k) { return s + st.free[k]; }, 0); },
    isDone: function (st) { return st.slots.every(function (f) { return !f; }) && model.freeCount(st) === 0 && model.todo(st).length === 0; },
    /** A list of actions that finishes the reaction (used by tests). */
    solve: function (id) {
      var st = model.create(id), steps = [];
      st.slots.forEach(function (f, i) { st = model.breakOne(st, i); steps.push({ act: 'break', i: i }); });
      expand(reaction(id).products).forEach(function (f) { st = model.build(st, f); steps.push({ act: 'build', formula: f }); });
      return { steps: steps, state: st };
    },
    /** '4 H · 2 O' style text of an atom map (same style as the lesson pictures), elements in a fixed order. */
    atomsText: function (map) {
      return ORDER.filter(function (e) { return map[e]; }).map(function (e) { return map[e] + ' ' + e; }).join(' · ');
    }
  };

  /* ------------------------------------------------------------------ SVG string kit (shared with lesson.js) */
  var BALL = { H: { r: 13, fill: '#f8fafc', stroke: '#475569' }, O: { r: 16, fill: '#fecaca', stroke: RED },
    C: { r: 15, fill: '#cbd5e1', stroke: INK }, Cl: { r: 18, fill: '#bbf7d0', stroke: '#15803d' } };
  function f1(v) { return (+v).toFixed(1); }
  /** One atom: <circle class="atom atom-X">; label = draw the symbol (font 21). */
  function ball(x, y, sym, label, r) {
    var b = BALL[sym], rr = r || b.r;
    return '<circle class="atom atom-' + sym + '" cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + rr + '" fill="' + b.fill + '" stroke="' + b.stroke + '" stroke-width="2.5"/>' +
      (label === false ? '' : '<text x="' + f1(x) + '" y="' + f1(y + 7.5) + '" text-anchor="middle" font-size="21" font-weight="800" fill="' + b.stroke + '">' + sym + '</text>');
  }
  function polar(cx, cy, r, deg) { var a = deg * Math.PI / 180; return { x: cx + r * Math.cos(a), y: cy - r * Math.sin(a) }; }
  /** A space-filling molecule centred near (cx, cy). Balls overlap a little = bonded. Supported: H2 O2 Cl2 HCl H2O CO2 CH4 C. */
  function mol(formula, cx, cy, label) {
    var f = plain(formula), s = '';
    if (f === 'H2') return ball(cx - 12, cy, 'H', label) + ball(cx + 12, cy, 'H', label);
    if (f === 'O2') return ball(cx - 14, cy, 'O', label) + ball(cx + 14, cy, 'O', label);
    if (f === 'Cl2') return ball(cx - 15, cy, 'Cl', label) + ball(cx + 15, cy, 'Cl', label);
    if (f === 'HCl') return ball(cx - 18, cy, 'H', label) + ball(cx + 9, cy, 'Cl', label);
    if (f === 'C') return ball(cx, cy, 'C', label);
    if (f === 'H2O') {
      var a = polar(cx, cy - 4, 27, 217.75), b = polar(cx, cy - 4, 27, 322.25);
      return ball(a.x, a.y, 'H', label) + ball(b.x, b.y, 'H', label) + ball(cx, cy - 4, 'O', label);
    }
    if (f === 'CO2') return ball(cx - 29, cy, 'O', label) + ball(cx + 29, cy, 'O', label) + ball(cx, cy, 'C', label);
    if (f === 'CH4') {
      [45, 135, 225, 315].forEach(function (d) { var p = polar(cx, cy, 27, d); s += ball(p.x, p.y, 'H', label); });
      return s + ball(cx, cy, 'C', label);
    }
    throw new Error('no drawing for ' + formula);
  }
  /** Arrow with an open head (string). */
  function arrow(x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 13;
    return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + ' M' + f1(x2 - L * Math.cos(a - 0.5)) + ',' + f1(y2 - L * Math.sin(a - 0.5)) + ' L' + x2 + ',' + y2 +
      ' L' + f1(x2 - L * Math.cos(a + 0.5)) + ',' + f1(y2 - L * Math.sin(a + 0.5)) + '" fill="none" stroke="' + (color || MUTED) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function glass(cx, top, bottom, level, water, stroke) {
    var w = 36, n = 6;
    var lx = cx - w + n * (level - top) / (bottom - top), rx = cx + w - n * (level - top) / (bottom - top);
    return '<path d="M' + f1(lx) + ',' + level + ' L' + f1(rx) + ',' + level + ' L' + (cx + w - n) + ',' + bottom + ' L' + (cx - w + n) + ',' + bottom + ' Z" fill="' + (water || '#bfdbfe') + '"/>' +
      '<path d="M' + (cx - w) + ',' + top + ' L' + (cx - w + n) + ',' + bottom + ' L' + (cx + w - n) + ',' + bottom + ' L' + (cx + w) + ',' + top + '" fill="none" stroke="' + (stroke || INK) + '" stroke-width="3" stroke-linejoin="round"/>';
  }
  function flame(cx, base, hgt, color) {
    var w = hgt * 0.42, gas = color === '#60a5fa';
    return '<path d="M' + cx + ',' + (base - hgt) + ' C' + f1(cx + w) + ',' + f1(base - hgt * 0.55) + ' ' + f1(cx + w * 1.1) + ',' + base + ' ' + cx + ',' + base +
      ' C' + f1(cx - w * 1.1) + ',' + base + ' ' + f1(cx - w) + ',' + f1(base - hgt * 0.55) + ' ' + cx + ',' + (base - hgt) + ' Z" fill="' + (color || '#fb923c') + '" stroke="' + (gas ? '#1d4ed8' : '#c2410c') + '" stroke-width="2"/>' +
      '<path d="M' + cx + ',' + f1(base - hgt * 0.5) + ' C' + f1(cx + w * 0.45) + ',' + f1(base - hgt * 0.28) + ' ' + f1(cx + w * 0.5) + ',' + base + ' ' + cx + ',' + base +
      ' C' + f1(cx - w * 0.5) + ',' + base + ' ' + f1(cx - w * 0.45) + ',' + f1(base - hgt * 0.28) + ' ' + cx + ',' + f1(base - hgt * 0.5) + ' Z" fill="' + (gas ? '#bfdbfe' : '#fde047') + '"/>';
  }
  function candle(cx, base, tall) {
    var t = tall || 70;
    return '<rect x="' + (cx - 16) + '" y="' + (base - t) + '" width="32" height="' + t + '" rx="4" fill="#fef3c7" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<path d="M' + cx + ',' + (base - t) + ' L' + cx + ',' + (base - t - 8) + '" stroke="' + INK + '" stroke-width="2.5"/>' + flame(cx, base - t - 4, 44);
  }
  function bubbles(list, stroke) {
    return list.map(function (b) { return '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="#fff" fill-opacity="0.7" stroke="' + (stroke || BLUE) + '" stroke-width="2"/>'; }).join('');
  }
  function steam(x, y) {
    return '<path d="M' + x + ',' + y + ' c-8,-10 8,-16 0,-26 c-8,-10 8,-16 0,-26" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>';
  }
  function nail(x, top, len, rusty) {
    var body = rusty ? '#b45309' : '#94a3b8', edge = rusty ? '#78350f' : '#475569', s = '';
    s += '<rect x="' + (x - 18) + '" y="' + top + '" width="36" height="9" rx="3" fill="' + body + '" stroke="' + edge + '" stroke-width="2.5"/>';
    s += '<path d="M' + (x - 6) + ',' + (top + 9) + ' L' + (x + 6) + ',' + (top + 9) + ' L' + (x + 6) + ',' + (top + len - 18) + ' L' + x + ',' + (top + len) + ' L' + (x - 6) + ',' + (top + len - 18) + ' Z" fill="' + body + '" stroke="' + edge + '" stroke-width="2.5" stroke-linejoin="round"/>';
    if (rusty) {
      [[x - 3, top + 30, 5], [x + 3, top + 58, 4], [x - 2, top + 84, 5], [x + 9, top + 44, 4], [x - 10, top + 70, 4], [x + 12, top + 6, 4]].forEach(function (p) {
        s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#ea580c" stroke="#7c2d12" stroke-width="1.5"/>';
      });
    } else s += '<path d="M' + (x - 2) + ',' + (top + 16) + ' L' + (x - 2) + ',' + (top + len - 24) + '" stroke="#f8fafc" stroke-width="2.5" stroke-linecap="round"/>';
    return s;
  }
  function pan(cx, y, fill) {
    return '<path d="M' + (cx - 70) + ',' + y + ' Q' + cx + ',' + (y + 40) + ' ' + (cx + 70) + ',' + y + ' Z" fill="' + (fill || '#e2e8f0') + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M' + (cx + 68) + ',' + (y + 2) + ' L' + (cx + 120) + ',' + (y - 8) + '" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>';
  }
  function grains(list, fill) {
    return list.map(function (g) { return '<rect x="' + (g[0] - 3.5) + '" y="' + (g[1] - 3.5) + '" width="7" height="7" fill="' + (fill || '#fff') + '" stroke="' + MUTED + '" stroke-width="1.5" transform="rotate(' + (g[2] || 0) + ' ' + g[0] + ' ' + g[1] + ')"/>'; }).join('');
  }
  function spoon(x, y, ang) {
    return '<g transform="rotate(' + ang + ' ' + x + ' ' + y + ')"><ellipse cx="' + x + '" cy="' + y + '" rx="20" ry="11" fill="#e2e8f0" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<path d="M' + (x + 19) + ',' + y + ' L' + (x + 70) + ',' + y + '" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/></g>';
  }

  /** Situation icons, each drawn in a 400 x 200 box (no words inside: the label lives outside). */
  var ICON = {
    'ice-melt': function () {
      return '<rect x="62" y="56" width="76" height="76" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="3" transform="rotate(-8 100 94)"/>' +
        '<path d="M80,74 L104,70 M78,88 L92,86" stroke="#fff" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M96,146 q-6,10 0,14 q6,-4 0,-14 Z M120,140 q-5,8 0,11 q5,-3 0,-11 Z" fill="#60a5fa"/>' +
        arrow(165, 100, 235, 100) + glass(300, 46, 160, 92);
    },
    'cut-paper': function () {
      return '<rect x="44" y="40" width="92" height="120" rx="4" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
        '<path d="M58,66 L122,66 M58,86 L122,86 M58,106 L122,106 M58,126 L104,126" stroke="#cbd5e1" stroke-width="3"/>' +
        '<circle cx="180" cy="132" r="13" fill="none" stroke="' + RED + '" stroke-width="5"/><circle cx="220" cy="132" r="13" fill="none" stroke="' + RED + '" stroke-width="5"/>' +
        '<path d="M188,121 L224,62 M212,121 L176,62" stroke="#475569" stroke-width="6" stroke-linecap="round"/>' +
        [[284, 60, -12], [336, 70, 14], [290, 120, 8], [344, 132, -18]].map(function (p) {
          return '<rect x="' + (p[0] - 24) + '" y="' + (p[1] - 22) + '" width="48" height="44" rx="3" fill="#fff" stroke="' + INK + '" stroke-width="3" transform="rotate(' + p[2] + ' ' + p[0] + ' ' + p[1] + ')"/>';
        }).join('');
    },
    'salt-dissolve': function () {
      return glass(100, 46, 160, 80) + spoon(84, 30, 18) + grains([[78, 30, 10], [88, 28, 30], [96, 32, 0]]) +
        grains([[92, 104, 20], [108, 122, 0], [96, 140, 40], [112, 150, 10], [86, 152, 0], [102, 92, 30]]) +
        arrow(165, 100, 235, 100) + glass(300, 46, 160, 80) +
        '<path d="M300,60 L318,156" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>';
    },
    'sugar-dissolve': function () {
      return ICON['salt-dissolve'](); // Both soluble solids use the same unlabelled particle sketch.
    },
    'boil-water': function () {
      return '<rect x="120" y="76" width="160" height="88" rx="10" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/>' +
        '<rect x="128" y="92" width="144" height="64" rx="6" fill="#bfdbfe"/>' +
        '<path d="M120,84 L100,84 M280,84 L300,84" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>' +
        bubbles([[150, 140, 6], [172, 116, 8], [200, 136, 5], [226, 110, 7], [250, 132, 6], [186, 100, 5], [240, 96, 4]]) +
        steam(170, 70) + steam(205, 66) + steam(240, 70) +
        flame(160, 192, 24, '#60a5fa') + flame(200, 192, 28, '#60a5fa') + flame(240, 192, 24, '#60a5fa');
    },
    'burn-paper': function () {
      return '<rect x="56" y="88" width="84" height="84" rx="4" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
        '<path d="M56,88 L140,88" stroke="#7c2d12" stroke-width="5"/>' + flame(98, 92, 70) +
        arrow(165, 120, 235, 120) +
        '<path d="M262,172 Q300,128 338,172 Z" fill="#475569" stroke="' + INK + '" stroke-width="2.5"/>' +
        '<path d="M282,160 l6,-6 M306,150 l4,-8 M320,162 l6,-4" stroke="#94a3b8" stroke-width="3"/>' +
        '<circle cx="290" cy="96" r="16" fill="#cbd5e1"/><circle cx="312" cy="78" r="20" fill="#e2e8f0"/><circle cx="296" cy="54" r="16" fill="#e2e8f0"/><circle cx="322" cy="38" r="12" fill="#f1f5f9"/>';
    },
    'iron-rust': function () {
      return nail(110, 34, 130, false) + arrow(165, 100, 235, 100) + nail(300, 34, 130, true) +
        '<path d="M344,70 q-6,10 0,14 q6,-4 0,-14 Z M256,120 q-6,10 0,14 q6,-4 0,-14 Z M340,140 q-5,8 0,11 q5,-3 0,-11 Z" fill="#60a5fa"/>';
    },
    candle: function () {
      return '<rect x="26" y="176" width="348" height="6" rx="3" fill="#94a3b8"/>' + candle(100, 176, 112) + arrow(165, 110, 235, 110) +
        '<path d="M258,176 Q262,160 284,160 L284,118 Q300,126 316,118 L316,158 Q340,160 344,176 Z" fill="#fef3c7" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<path d="M300,121 L300,110" stroke="' + INK + '" stroke-width="2.5"/>' + flame(300, 114, 44);
    },
    toast: function () {
      function slice(cx, crust, crumb) {
        return '<path d="M' + (cx - 46) + ',170 L' + (cx - 46) + ',104 C' + (cx - 74) + ',84 ' + (cx - 50) + ',58 ' + cx + ',58 C' + (cx + 50) + ',58 ' + (cx + 74) + ',84 ' + (cx + 46) + ',104 L' + (cx + 46) + ',170 Z" fill="' + crumb + '" stroke="' + crust + '" stroke-width="7" stroke-linejoin="round"/>';
      }
      return slice(100, '#d97706', '#fef3c7') + arrow(172, 118, 230, 118) + slice(306, '#78350f', '#b45309') +
        '<path d="M284,92 L328,92 M280,116 L332,116 M280,140 L332,140" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>' + steam(286, 52) + steam(326, 52);
    },
    'glass-air': function () {
      return '<path d="M142,42 L262,42 L250,180 L154,180 Z" fill="#dbeafe"/>' +
        bubbles([[156, 70, 4], [160, 92, 5], [158, 112, 4], [164, 134, 5], [162, 156, 4], [244, 60, 5], [246, 84, 4], [240, 104, 5], [242, 128, 4], [237, 150, 5], [176, 170, 4], [198, 172, 5], [222, 170, 4]]) +
        '<path d="M138,20 L154,182 L250,182 L266,20" fill="none" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>';
    },
    fry: function () {
      var chip = function (x, y, r) { return '<rect x="' + x + '" y="' + y + '" width="50" height="15" rx="3" fill="#fde68a" stroke="#b45309" stroke-width="2.5" transform="rotate(' + r + ' ' + (x + 25) + ' ' + (y + 7) + ')"/>'; };
      return '<rect x="100" y="60" width="200" height="104" rx="10" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/><rect x="109" y="78" width="182" height="78" rx="6" fill="#fbbf24"/>' +
        '<path d="M300,76 L366,68" stroke="' + INK + '" stroke-width="8" stroke-linecap="round"/>' + chip(122, 124, -10) + chip(178, 130, 8) + chip(230, 122, -6) +
        bubbles([[126, 112, 5], [146, 104, 7], [168, 110, 5], [188, 116, 6], [206, 104, 7], [226, 110, 5], [246, 102, 7], [268, 108, 5], [150, 86, 6], [196, 86, 6], [240, 84, 6], [274, 88, 5]], '#92400e') +
        flame(160, 194, 24, '#60a5fa') + flame(200, 194, 28, '#60a5fa') + flame(240, 194, 24, '#60a5fa');
    },
    dough: function () {
      return '<path d="M96,112 C100,22 300,22 304,112 Z" fill="#fef3c7" stroke="#b45309" stroke-width="3"/>' +
        bubbles([[140, 92, 8], [166, 70, 9], [196, 88, 11], [204, 58, 7], [232, 74, 9], [258, 94, 8], [170, 98, 6], [230, 100, 6]], '#b45309') +
        '<path d="M80,112 L320,112 Q312,184 236,184 L164,184 Q88,184 80,112 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
    },
    pump: function () {
      return '<rect x="110" y="48" width="264" height="132" fill="#dbeafe"/><path d="M110,24 L110,182 L374,182 L374,24" fill="none" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<rect x="20" y="128" width="58" height="44" rx="8" fill="#475569" stroke="' + INK + '" stroke-width="2.5"/><path d="M49,128 L49,14 L160,14 L160,160" fill="none" stroke="#0f766e" stroke-width="5" stroke-linejoin="round"/>' +
        '<rect x="142" y="160" width="36" height="14" rx="5" fill="#64748b"/>' + bubbles([[184, 148, 5], [178, 128, 6], [188, 108, 6], [180, 88, 7], [190, 66, 7], [204, 138, 4], [202, 116, 5], [206, 82, 6]]) +
        '<ellipse cx="292" cy="112" rx="32" ry="17" fill="#fb923c" stroke="#9a3412" stroke-width="2.5"/><path d="M322,112 L346,96 L346,128 Z" fill="#fb923c" stroke="#9a3412" stroke-width="2.5" stroke-linejoin="round"/><circle cx="274" cy="108" r="3.5" fill="' + INK + '"/>';
    },
    'vinegar-soda': function () {
      return glass(200, 54, 170, 112, '#fef9c3') +
        bubbles([[176, 150, 7], [196, 132, 9], [220, 152, 6], [210, 120, 6], [186, 116, 5], [228, 132, 7]], '#a16207') +
        bubbles([[172, 52, 11], [192, 42, 13], [214, 46, 12], [232, 56, 9], [200, 26, 9], [180, 30, 7], [222, 30, 7]], '#a16207') +
        '<path d="M62,170 L62,98 Q62,86 74,80 L74,58 L92,58 L92,80 Q104,86 104,98 L104,170 Z" fill="#fef3c7" stroke="' + INK + '" stroke-width="3"/>' +
        '<rect x="72" y="46" width="22" height="12" rx="3" fill="' + RED + '"/>' +
        spoon(306, 120, -18) + grains([[300, 120, 0], [310, 116, 20], [316, 124, 40], [304, 128, 10]]);
    },
    'sugar-caramel': function () {
      return pan(170, 120, '#b45309') + '<path d="M124,124 Q170,148 216,124" fill="none" stroke="#78350f" stroke-width="3"/>' +
        flame(140, 186, 24, '#60a5fa') + flame(170, 186, 28, '#60a5fa') + flame(200, 186, 24, '#60a5fa') +
        spoon(270, 50, 0) + grains([[262, 48, 0], [272, 46, 30], [280, 52, 10], [268, 54, 40]]) +
        '<path d="M150,94 c-6,-8 6,-12 0,-20 M184,94 c-6,-8 6,-12 0,-20" fill="none" stroke="#a16207" stroke-width="3" stroke-linecap="round"/>';
    }
  };
  /** Icon of change `id` placed with its 400x200 box scaled by s and moved to (dx, dy). */
  function icon(id, dx, dy, s) {
    return '<g transform="translate(' + (dx || 0) + ' ' + (dy || 0) + ') scale(' + (s || 1) + ')">' + ICON[id]() + '</g>';
  }

  model.draw = { ball: ball, mol: mol, arrow: arrow, glass: glass, flame: flame, bubbles: bubbles, steam: steam, nail: nail, pan: pan,
    grains: grains, spoon: spoon, candle: candle, icon: icon, polar: polar, BALL: BALL };

  /* ------------------------------------------------------------------ pictures of the games */
  function text(x, y, v, size, color) { return KL.svg.t(x, y, v.vi, v.en, { size: size || 23, weight: 800, fill: color || INK }); }
  function back(hh) { return '<rect width="400" height="' + hh + '" rx="16" fill="#f8fafc"/>'; }
  var ASK = same('?');
  function drawIcon(c, open) { return back(252) + icon(c.id, 10, 6, 0.95) + (open ? text(200, 214, c.tag, 23, '#0f766e') : text(200, 232, ASK, 32, ORANGE)); }
  function commas(map) { return ORDER.filter(function (e) { return map[e]; }).map(function (e) { return map[e] + ' ' + e; }).join(', '); }
  /** Molecules of one side, at most two in a row, centred on (cx, 102). */
  function pack(side, cx) {
    var rows = [];
    side.forEach(function (t) { for (var n = t[0]; n > 0; n -= 2) rows.push(n > 1 ? [t[1], t[1]] : [t[1]]); });
    var gap = rows.length > 2 ? 54 : 78, top = 102 - gap * (rows.length - 1) / 2;
    return rows.map(function (r, i) { return r.map(function (f, k) { return mol(f, cx + (r.length > 1 ? 80 * k - 40 : 0), top + gap * i); }).join(''); }).join('');
  }
  function drawSides(c, open) {
    var frame = function (x, color) { return '<rect x="' + x + '" y="12" width="176" height="180" rx="14" fill="#fff" stroke="' + color + '" stroke-width="2.5"/>'; };
    var s = back(236) + frame(8, '#cbd5e1') + frame(216, '#86efac') + pack(c.l, 96) + arrow(187, 102, 212, 102);
    if (!open) return s + text(304, 114, ASK, 34, ORANGE);
    return s + pack(c.r, 304) + text(96, 220, same(commas(countAtoms(c.l))), 21, '#0f766e') + text(304, 220, same(commas(countAtoms(c.r))), 21, '#0f766e');
  }

  var GAMES = {
    sort: { task: 'sort', list: SORT, draw: drawIcon, height: 252, tab: q('Chất cũ hay chất mới?', 'Old or new substance?'), end: q('Đó là loại biến đổi nào?', 'Which kind of change is it?'), label: function (c, k) { return KIND[k]; },
      alt: q('Hình một biến đổi; đoán xong mới hiện lời kết luận', 'A picture of a change; the conclusion shows only after the guess') },
    bubbles: { task: 'bubbles', list: BUBBLES, draw: drawIcon, height: 252, tab: q('Bọt từ đâu ra?', 'Where do bubbles come from?'), end: q('Khí trong bọt từ đâu ra?', 'Where does the gas in the bubbles come from?'), label: function (c, k) { return GAS[k]; },
      alt: q('Hình một chỗ đang sủi bọt; đoán xong mới hiện chất ở trong bọt', 'A picture of something bubbling; what is inside the bubbles shows only after the guess') },
    water: { task: 'water', list: WATER, draw: drawSides, height: 236, tab: q('Tạo ra nước', 'Making water'), label: function (c, k) { return c.opt[k]; },
      alt: q('Bên trái là các phân tử H₂ và O₂; đoán xong bên phải mới hiện sau phản ứng có gì', 'H₂ and O₂ molecules on the left; what is there after the reaction shows on the right only after the guess') },
    more: { task: 'more', list: MORE, draw: drawSides, height: 236, tab: q('Phản ứng khác', 'Other reactions'), label: function (c, k) { return c.opt[k]; },
      alt: q('Bên trái là các phân tử lúc đầu; đoán xong bên phải mới hiện sau phản ứng có gì', 'The starting molecules on the left; what is there after the reaction shows on the right only after the guess') }
  };

  /* ------------------------------------------------------------------ widget */
  function lab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg, KEYS = Object.keys(GAMES);
    KL.ui.addStyle('c8-reactions', '.c8r .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8r .wk-seg{flex-wrap:wrap}.c8r .wk-seg button,.c8r .wk-btn{min-height:48px;min-width:48px}.c8r .wk-group{margin-top:.6rem}.c8r-acts{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}');
    var wrap = h('div.c8r'), redraw = [], mode = 'sort', won = {};
    host.appendChild(wrap);
    function free() { return KEYS.every(function (k) { return won[k]; }); }

    function seg(role, label, values, look, press) {   // buttons are made once, so the one in use keeps the keyboard focus
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.hidden = !!o.hidden;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': KL.i18n.plain(label) }, btns.map(function (b) { return b.el; }))]);
    }

    wrap.appendChild(seg('mode', q('Con chơi trò nào?', 'Which game?'), KEYS.concat('bench'), function (v) {
      return { pressed: mode === v, hidden: v === 'bench' && !free(), label: v === 'bench' ? q('Tự tháo và lắp', 'Take apart and rebuild') : GAMES[v].tab };
    }, function (v) { mode = v; }));

    KEYS.forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      function now() { return g.list[st.at]; }
      var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      var pic = S.create(400, g.height, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', q('Con chọn câu', 'Pick a case'), g.list.map(function (_, i) { return i; }), function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: q(c.name.vi + t, c.name.en + t) };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = now().why; }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg(key + '-pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.label(now(), now().order[i]) }; }, function (i) {
          var c = now(), right = c.order[i] === c.result, res, tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? q(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.') : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          if (b.count() >= NEED && !won[key]) {
            won[key] = true; ctx.done(g.task);
            if (free()) tail = q(tail.vi + ' Bàn tự tháo và lắp đã mở ở phía trên.', tail.en + ' The bench to take apart and rebuild is now open above.');
          }
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + c.why.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + c.why.en + tail.en);
        }),
        msg]);
      wrap.appendChild(panel);
      var was = '';
      redraw.push(function () {
        var c = now(), end = g.end || q('', '');
        panel.hidden = mode !== key;
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(q((c.say.vi + ' ' + end.vi).trim(), (c.say.en + ' ' + end.en).trim()))); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then see the result. Right so far: ' + b.count() + '.')));
      });
    });
    bench(wrap);
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };

    /* ---------- the free bench: take molecules apart, join the atoms again; no task depends on it ---------- */
    function bench(box) {
      var bs = model.create('water'), XR = 84, XF = 226, XP = 342;   // centres of the three zones
      var INTRO = q('Con bấm **Tách** để phá liên kết, rồi bấm **Ghép** để nối các nguyên tử rời thành phân tử mới.', 'Press **Take apart** to break bonds, then **Join** to link free atoms into new molecules.');
      var note = INTRO, breaks = [], joins = [];
      REACTIONS.forEach(function (r) {
        r.reactants.forEach(function (t) { if (breaks.indexOf(t[1]) < 0) breaks.push(t[1]); });
        r.products.forEach(function (t) { if (joins.indexOf(t[1]) < 0) joins.push(t[1]); });
      });
      function has(list, f) { return list.some(function (t) { return t[1] === f; }); }
      var pic = S.create(400, 298, { alt: q('Ba vùng: phân tử lúc đầu, nguyên tử tách rời và phân tử mới', 'Three zones: the starting molecules, the free atoms and the new molecules') });
      pic.setAttribute('data-role', 'picture');
      var eq = h('div.wk-value', { 'data-role': 'equation' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-bench' }), counter = h('div.wk-readout', { 'data-role': 'counter' });
      function act(role, f, vi, en, press) {
        return h('button.wk-btn', { type: 'button', 'data-role': role, 'data-formula': f || '', onclick: function () { press(); render(); } }, [bi(q(vi, en))]);
      }
      var bBtns = breaks.map(function (f) { return act('break', f, 'Tách ' + pretty(f), 'Take apart ' + pretty(f), function () {
        var i = bs.slots.indexOf(f);
        if (i < 0) { note = q('Không còn ' + pretty(f) + ' nào để tách.', 'There is no ' + pretty(f) + ' left to take apart.'); return; }
        bs = model.breakOne(bs, i);
        note = f === 'C' ? q('Một nguyên tử C đã rời khỏi khối than.', 'One C atom has left the charcoal.')
          : q('Liên kết trong ' + pretty(f) + ' bị phá. Các nguyên tử rời ra nhưng không mất đi.', 'The bonds in ' + pretty(f) + ' are broken. The atoms come apart but are not lost.');
      }); });
      var jBtns = joins.map(function (f) { return act('build', f, 'Ghép ' + pretty(f), 'Join ' + pretty(f), function () {
        var chk = model.canBuild(bs, f);
        if (chk.ok) { bs = model.build(bs, f); note = q('Liên kết mới đã hình thành, thêm một phân tử ' + pretty(f) + '.', 'New bonds have formed: one more ' + pretty(f) + ' molecule.'); }
        else if (chk.reason === 'missing') note = q('Chưa đủ nguyên tử rời để ghép ' + pretty(f) + ', còn thiếu ' + commas(chk.missing) + '. Con tách thêm nhé.', 'Not enough free atoms to make ' + pretty(f) + '. Missing: ' + commas(chk.missing) + '. Take apart some more.');
        else note = q('Đã ghép đủ ' + pretty(f) + ' rồi.', 'All the ' + pretty(f) + ' is already made.');
      }); });
      var reset = act('reset', '', 'Làm lại', 'Start again', function () { bs = model.create(bs.rxn); note = INTRO; });
      var panel = h('div', { 'data-role': 'panel-bench' }, [
        seg('reaction', q('Chọn phản ứng', 'Choose a reaction'), REACTIONS.map(function (r) { return r.id; }), function (id) { return { pressed: bs.rxn === id, label: same(equation(id).split(' → ')[0]) }; }, function (id) { bs = model.create(id); note = INTRO; }),
        pic, eq, h('div.c8r-acts', null, bBtns.concat(jBtns, reset)), msg, counter]);
      box.appendChild(panel);
      function ys(n) { return n === 1 ? [174] : n === 2 ? [128, 222] : [102, 176, 250]; }
      function gap(x, y, color) { return '<rect x="' + (x - 45) + '" y="' + (y - 24) + '" width="90" height="48" rx="12" fill="none" stroke="' + color + '" stroke-width="2" stroke-dasharray="5 5"/>'; }
      function draw() {
        var want = expand(reaction(bs.rxn).products), made = bs.made.slice(), atoms = [], yr = ys(bs.slots.length), yp = ys(want.length);
        ORDER.forEach(function (e) { for (var k = 0; k < (bs.free[e] || 0); k++) atoms.push(e); });
        return back(298) + '<path d="M168,62 L168,286 M284,62 L284,286" stroke="#cbd5e1" stroke-width="2.5" stroke-dasharray="6 6" fill="none"/>' +
          text(XR, 28, q('Trước', 'Before'), 23) + text(XF, 28, q('Tách rời', 'Apart'), 23, MUTED) + text(XP, 28, q('Sau', 'After'), 23, '#15803d') +
          bs.slots.map(function (f, i) { return f ? mol(f, XR, yr[i]) : gap(XR, yr[i], '#cbd5e1'); }).join('') +
          atoms.map(function (e, k) { var row = Math.floor(k / 3), n = Math.min(3, atoms.length - row * 3); return ball(XF + (k % 3 - (n - 1) / 2) * 38, 92 + row * 44, e); }).join('') +
          want.map(function (f, i) { var k = made.indexOf(f); if (k < 0) return gap(XP, yp[i], '#86efac'); made.splice(k, 1); return mol(f, XP, yp[i]); }).join('');
      }
      redraw.push(function () {
        var r = reaction(bs.rxn), a = commas(model.start(bs)), n = commas(model.total(bs)), done = model.isDone(bs);
        panel.hidden = mode !== 'bench';
        pic.innerHTML = draw();
        bBtns.forEach(function (b, i) { b.hidden = !has(r.reactants, breaks[i]); });
        jBtns.forEach(function (b, i) { b.hidden = !has(r.products, joins[i]); });
        clear(eq).appendChild(bi(q(equation(r.id) + ' (' + r.words.vi + ')', equation(r.id) + ' (' + r.words.en + ')')));
        clear(msg).appendChild(bi(done ? q('Xong. Liên kết cũ đã bị phá, liên kết mới đã hình thành.', 'Done. The old bonds are broken and new ones have formed.') : note));
        clear(counter).appendChild(bi(q('Lúc đầu có ' + a + '. Bây giờ cả ba vùng có ' + n + '.', 'At the start: ' + a + '. Now, in all three zones: ' + n + '.')));
      });
    }
  }
  lab.model = model;

  KL.registerWidget('c8-reactions/change-lab', lab);
})(typeof window !== 'undefined' ? window : globalThis);
