/* p8-current-effects/device-lab: two guess-first games. Game 1 (warm): heat and light. Game 2 (body): plating and living bodies.
 * Only the first guess of a question counts. The switch closes and the result is drawn only after the guess. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, INK = '#334155', RED = '#b91c1c', BLUE = '#1e3a8a', COPPER = '#b45309', NEED = 4, PAIR = 2, HEIGHT = 254;

  /** First tries of a group of questions. A miss locks the question until a NEW one is right the first time;
   *  when every question left is locked, all of them open again. */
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

  /* ---------- effects of the current ---------- */
  var EFFECT = {
    thermal: { task: 't-thermal', vi: 'Tác dụng nhiệt', en: 'Thermal effect' },
    light: { task: 't-light', vi: 'Tác dụng phát sáng', en: 'Light effect' },
    chemical: { task: 't-chemical', vi: 'Tác dụng hoá học', en: 'Chemical effect' },
    physiological: { task: 't-physio', vi: 'Tác dụng sinh lí', en: 'Physiological effect' }
  };
  var EFFECTS = Object.keys(EFFECT);
  var DEVICES = [{ id: 'kettle', main: 'thermal' }, { id: 'led', main: 'light' }, { id: 'plating', main: 'chemical' }, { id: 'therapy', main: 'physiological' }];
  function devices() { return DEVICES.map(function (d) { return { id: d.id, main: d.main, useful: [d.main] }; }); }
  function mainEffect(id) { var d = DEVICES.find(function (x) { return x.id === id; }); return d ? d.main : null; }
  function isUseful(id, effect) { return !!effect && mainEffect(id) === effect; }

  /* ---------- questions; opts: the three buttons in their places, ok: the key of the right one ---------- */
  function o(k, vi, en) { return { k: k, vi: vi, en: en }; }
  var WARM = [
    { id: 'heater', kind: 'thermal', ok: 'heater', name: { vi: 'Dây đốt', en: 'Heating wire' },
      ask: { vi: 'Một dây đốt mảnh được nối vào nguồn bằng dây đồng to. Đóng công tắc một lúc thì chỗ nào nóng lên nhiều nhất?', en: 'A thin heating wire is joined to the source by thick copper wires. A while after the switch closes, which part gets hottest?' },
      opts: [o('heater', 'Dây đốt', 'The heating wire'), o('lead', 'Dây nối bằng đồng', 'The copper wires'), o('same', 'Nóng như nhau', 'All equally hot')],
      why: { vi: 'Dây đốt cản dòng điện nhiều hơn dây đồng nên toả nhiều nhiệt hơn. Dây nối cũng ấm lên, nhưng rất ít.', en: 'The heating wire resists the current more than copper does, so it gives off more heat. The copper wires warm up too, but only a little.' },
      cap: { vi: 'Dây đốt nóng nhất', en: 'The heating wire is hottest' },
      alt: { vi: 'Mạch có nguồn, công tắc, dây nối và một dây đốt uốn lượn', en: 'A circuit with a source, a switch, connecting wires and a wavy heating wire' } },
    { id: 'led-back', kind: 'light', ok: 'dark', name: { vi: 'LED ngược', en: 'LED reversed' },
      ask: { vi: 'Đèn LED này lắp ngược: cực + của đèn nối về cực − của nguồn. Đóng công tắc thì đèn thế nào?', en: 'This LED is the wrong way round: its + side is joined to the − pole of the source. What happens when the switch closes?' },
      opts: [o('bright', 'Sáng như thường', 'Lights as usual'), o('dim', 'Sáng yếu hơn', 'Lights more weakly'), o('dark', 'Không sáng', 'Does not light')],
      why: { vi: 'Đèn LED chỉ cho dòng điện đi qua theo một chiều. Lắp ngược thì dòng điện bị chặn, nên không có ánh sáng.', en: 'An LED lets current through in one direction only. Reversed, it blocks the current, so there is no light.' },
      cap: { vi: 'Đèn LED vẫn tối', en: 'The LED stays dark' },
      alt: { vi: 'Mạch có nguồn, công tắc, điện trở R và một đèn LED lắp ngược', en: 'A circuit with a source, a switch, a resistor R and an LED the wrong way round' } },
    { id: 'heater-back', kind: 'thermal', ok: 'hot', name: { vi: 'Đảo cực', en: 'Poles swapped' },
      ask: { vi: 'Lại là mạch dây đốt, nhưng hai cực của nguồn đã đổi chỗ. Dòng điện chạy ngược lại thì dây đốt thế nào?', en: 'The heating wire again, but the two poles of the source are swapped. The current runs the other way. What does the heating wire do?' },
      opts: [o('cold', 'Lạnh đi', 'It cools down'), o('none', 'Không đổi gì', 'Nothing changes in it'), o('hot', 'Vẫn nóng lên', 'It still heats up')],
      why: { vi: 'Electron chạy theo chiều nào cũng va vào nguyên tử trong dây. Vì vậy dây vẫn nóng, khác với đèn LED.', en: 'Whichever way the electrons run, they hit atoms in the wire. So the wire still heats up, unlike the LED.' },
      cap: { vi: 'Dây đốt vẫn nóng', en: 'The wire still heats up' },
      alt: { vi: 'Mạch dây đốt với cực trừ ở trên, cực cộng ở dưới', en: 'The heating wire circuit with the minus pole on top and the plus pole below' } },
    { id: 'filament', kind: 'light', ok: 'hot', name: { vi: 'Bóng sợi đốt', en: 'Filament lamp' },
      ask: { vi: 'Dòng điện chạy qua dây tóc mảnh trong bóng đèn sợi đốt. Vì sao dây tóc phát ra ánh sáng?', en: 'Current runs through the thin filament in a filament lamp. Why does the filament give off light?' },
      opts: [o('burn', 'Vì dây tóc đang cháy', 'It is burning'), o('hot', 'Vì dây tóc nóng rực', 'It is glowing hot'), o('gas', 'Vì khí trong bóng cháy', 'Gas in the lamp burns')],
      why: { vi: 'Dây tóc nóng tới mức phát sáng. Nó không cháy, vì trong bóng không có oxygen. Ở đây nhiệt và ánh sáng đi cùng nhau.', en: 'The filament is so hot that it glows. It does not burn, because there is no oxygen in the lamp. Here heat and light come together.' },
      cap: { vi: 'Nóng rực nên sáng', en: 'So hot that it glows' },
      alt: { vi: 'Mạch có nguồn, công tắc và một bóng đèn sợi đốt', en: 'A circuit with a source, a switch and a filament lamp' } },
    { id: 'window', kind: 'thermal', ok: 'lines', name: { vi: 'Kính ô tô', en: 'Car window' },
      ask: { vi: 'Kính sau ô tô mờ hơi nước. Trên kính có nhiều đường kẻ mảnh dẫn điện. Bật nút sấy kính thì lớp nước đọng thế nào?', en: 'The rear window of a car is fogged up. Thin lines on the glass carry current. What happens to the fog when the window heater is on?' },
      opts: [o('more', 'Dày thêm khắp mặt kính', 'It thickens all over'), o('lines', 'Tan dần từ các đường kẻ', 'It clears from the lines'), o('gather', 'Dồn về các đường kẻ', 'It gathers on the lines')],
      why: { vi: 'Dòng điện làm các đường kẻ nóng lên. Nước đọng sát đó bay hơi trước, nên kính trong dần từ các đường kẻ.', en: 'The current heats the lines. Water next to them evaporates first, so the glass clears from the lines.' },
      cap: { vi: 'Trong dần từ đường kẻ', en: 'Clearing from the lines' },
      alt: { vi: 'Kính sau ô tô có bốn đường kẻ ngang', en: 'The rear window of a car with four thin lines across it' } },
    { id: 'two-lamps', kind: 'light', ok: 'none', name: { vi: 'Hai đèn', en: 'Two lamps' },
      ask: { vi: 'Bóng sợi đốt và đèn LED mắc nối tiếp, nhưng đèn LED lắp ngược. Đóng công tắc thì đèn nào sáng?', en: 'A filament lamp and an LED are in series, but the LED is the wrong way round. Which one lights when the switch closes?' },
      opts: [o('none', 'Không đèn nào', 'Neither lamp'), o('bulb', 'Chỉ bóng sợi đốt', 'Only the filament lamp'), o('led', 'Chỉ đèn LED', 'Only the LED')],
      why: { vi: 'Đèn LED lắp ngược chặn dòng điện của cả mạch. Dây tóc không có dòng điện nên không nóng, cũng không sáng.', en: 'The reversed LED blocks the current in the whole circuit. With no current, the filament neither heats up nor glows.' },
      cap: { vi: 'Cả hai đèn đều tối', en: 'Both lamps stay dark' },
      alt: { vi: 'Mạch có nguồn, công tắc, một bóng sợi đốt nối tiếp với một đèn LED lắp ngược', en: 'A circuit with a source, a switch, and a filament lamp in series with a reversed LED' } }
  ];
  var BODY = [
    { id: 'key', kind: 'chemical', ok: 'key', name: { vi: 'Chìa khoá', en: 'Key' },
      ask: { vi: 'Tấm đồng nối cực +, chìa khoá nối cực −, cả hai ngâm trong dung dịch muối đồng. Đóng công tắc thì đồng bám thêm vào đâu?', en: 'A copper plate is on the + pole and a key on the − pole, both dipped in a copper salt solution. Where does copper build up when the switch closes?' },
      opts: [o('plate', 'Vào tấm đồng', 'On the plate'), o('both', 'Vào cả hai', 'On both'), o('key', 'Vào chìa khoá', 'On the key')],
      why: { vi: 'Hạt đồng trong dung dịch mang điện dương nên bị hút về cực −. Tới chìa khoá, chúng thành lớp đồng.', en: 'The copper particles in the solution are positive, so they are pulled to the − pole. On the key they become a layer of copper.' },
      cap: { vi: 'Chìa khoá phủ đồng', en: 'The key is coated' },
      alt: { vi: 'Bể dung dịch muối đồng có tấm đồng nối cực cộng và chìa khoá nối cực trừ', en: 'A bath of copper salt solution with a copper plate on the plus pole and a key on the minus pole' } },
    { id: 'muscle', kind: 'physiological', ok: 'tight', name: { vi: 'Bắp cơ', en: 'Muscle' },
      ask: { vi: 'Trong phòng khám, nhân viên y tế cho xung điện đã chỉnh sẵn đi qua bắp cơ của người bệnh. Bắp cơ thế nào?', en: 'In a clinic, a health worker sends carefully set electric pulses through a patient’s muscle. What does the muscle do?' },
      opts: [o('tight', 'Co lại', 'It contracts'), o('soft', 'Mềm ra', 'It goes soft'), o('same', 'Không đổi gì', 'Nothing')],
      why: { vi: 'Xung điện làm cơ co lại dù người bệnh không tự gồng. Nhân viên y tế dùng cách này để giúp tập cơ. Con không bao giờ tự thử.', en: 'The pulses make the muscle contract even though the patient is not tensing it. Health workers use this to train muscles. Never try it yourself.' },
      cap: { vi: 'Cơ ngắn lại, phồng lên', en: 'Shorter and thicker' },
      alt: { vi: 'Nhân viên y tế đứng cạnh máy, bên phải là hình phóng to một bắp cơ', en: 'A health worker beside a machine; on the right, a muscle drawn large' } },
    { id: 'plate', kind: 'chemical', ok: 'less', name: { vi: 'Tấm đồng', en: 'Copper plate' },
      ask: { vi: 'Vẫn là bể mạ chìa khoá, tấm đồng nối cực +. Mạ nhiều giờ liền thì khối lượng tấm đồng thế nào?', en: 'The same key bath, with the copper plate on the + pole. After many hours of plating, what happens to the mass of the plate?' },
      opts: [o('less', 'Giảm đi', 'It goes down'), o('more', 'Tăng lên', 'It goes up'), o('same', 'Không đổi', 'It stays the same')],
      why: { vi: 'Đồng ở tấm này tan dần vào dung dịch, bù cho phần đồng đã bám lên chìa khoá.', en: 'Copper from the plate slowly goes into the solution. It replaces the copper that has settled on the key.' },
      cap: { vi: 'Tấm đồng mòn đi', en: 'The plate wears thin' },
      alt: { vi: 'Bể dung dịch muối đồng có tấm đồng nối cực cộng và chìa khoá nối cực trừ', en: 'A bath of copper salt solution with a copper plate on the plus pole and a key on the minus pole' } },
    { id: 'nerve', kind: 'physiological', ok: 'signal', name: { vi: 'Lệnh từ não', en: 'Brain order' },
      ask: { vi: 'Con muốn gập tay. Cái gì chạy theo dây thần kinh để bảo bắp cơ co lại?', en: 'You want to bend your arm. What runs along the nerve to tell the muscle to contract?' },
      opts: [o('heat', 'Hơi nóng', 'Heat'), o('signal', 'Tín hiệu điện', 'An electric signal'), o('blood', 'Máu', 'Blood')],
      why: { vi: 'Dây thần kinh truyền tín hiệu điện rất nhỏ tới cơ. Vì vậy dòng điện từ bên ngoài cũng làm cơ co được.', en: 'Nerves carry tiny electric signals to the muscles. That is why a current from outside can make muscles contract too.' },
      cap: { vi: 'Tín hiệu điện tới cơ', en: 'Electric signals arrive' },
      alt: { vi: 'Não nối với một bắp cơ bằng dây thần kinh', en: 'A brain joined to a muscle by a nerve' } },
    { id: 'time', kind: 'chemical', ok: 'second', name: { vi: 'Mạ lâu hơn', en: 'Longer plating' },
      ask: { vi: 'Hai chìa khoá giống nhau, mạ đồng bằng dòng điện như nhau: chiếc 1 trong 5 phút, chiếc 2 trong 20 phút. Lớp đồng nào dày hơn?', en: 'Two equal keys are plated with copper by equal currents: key 1 for 5 minutes, key 2 for 20 minutes. Which copper layer is thicker?' },
      opts: [o('same', 'Dày bằng nhau', 'Both the same'), o('second', 'Lớp trên chiếc 2', 'The one on key 2'), o('first', 'Lớp trên chiếc 1', 'The one on key 1')],
      why: { vi: 'Dòng điện chạy càng lâu thì đồng tách ra càng nhiều, nên lớp mạ càng dày.', en: 'The longer the current runs, the more copper is separated out, so the coat gets thicker.' },
      cap: { vi: 'Mạ lâu hơn, dày hơn', en: 'Longer time, thicker coat' },
      alt: { vi: 'Hai bể mạ, mỗi bể một chìa khoá, ghi 5 phút và 20 phút', en: 'Two plating baths with one key each, marked 5 minutes and 20 minutes' } },
    { id: 'hand', kind: 'physiological', ok: 'grip', name: { vi: 'Bàn tay', en: 'Hand' },
      ask: { vi: 'Giả sử một người lỡ nắm phải dây điện hở. Dòng điện chạy qua tay làm bàn tay thế nào?', en: 'Suppose someone grabs a bare live wire by accident. What does the current through the arm make the hand do?' },
      opts: [o('open', 'Bật mở ra ngay', 'Spring open at once'), o('free', 'Cử động như thường', 'Move as usual'), o('grip', 'Nắm chặt, khó buông', 'Grip and not let go')],
      why: { vi: 'Dòng điện làm các cơ co mạnh. Cơ gập ngón khoẻ hơn cơ duỗi nên tay nắm lại. Vì vậy không ai được chạm vào dây hở.', en: 'The current makes the muscles contract hard. Those that close the fingers are stronger, so the hand grips. That is why nobody may touch a bare wire.' },
      cap: { vi: 'Tay nắm chặt lại', en: 'The hand grips' },
      alt: { vi: 'Biển cảnh báo điện và một bàn tay chạm vào dây điện bị hở', en: 'An electricity warning sign and a hand touching a damaged cable' } }
  ];
  function place(c) { return c.opts.findIndex(function (x) { return x.k === c.ok; }); }
  /** At least NEED right in a game, and PAIR of them about the task's own effect. */
  function tasksDone(state) {
    var out = {};
    [[WARM, state.warm || {}], [BODY, state.body || {}]].forEach(function (g) {
      var got = g[0].filter(function (c) { return g[1][c.id]; });
      if (got.length >= NEED) EFFECTS.forEach(function (e) { if (got.filter(function (c) { return c.kind === e; }).length >= PAIR) out[EFFECT[e].task] = true; });
    });
    return out;
  }

  /* ---------- drawing (the first group is the same as in lesson.js) ---------- */
  function label(x, y, vi, en, fill, size) { return S.t(x, y, vi, en, { size: size || 22, weight: 800, fill: fill || INK }); }
  function sign(x, y, s) { return label(x, y, s, s, s === '+' ? RED : BLUE, 24); }
  function line(d, color, width, cls) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + width + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function wire(d) { return line(d, INK, 3, 'wire'); }
  function solution(x, y, w, h) { return '<rect class="solution" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>'; }
  /** Three rising heat waves, 60 wide and 28 high; x = the left one, y = their foot. */
  function heat(x, y) { return line([0, 30, 60].map(function (d) { return 'M' + (x + d) + ',' + y + ' Q' + (x + d + 7) + ',' + (y - 9) + ' ' + (x + d) + ',' + (y - 16) + ' Q' + (x + d - 6) + ',' + (y - 22) + ' ' + (x + d) + ',' + (y - 28); }).join(' '), '#ef4444', 3.5, 'heat'); }
  /** An LED: (x, y) = middle of its rim; the long leg (left) is its + leg. */
  function led(x, y, on) {
    return '<path class="dome" d="M' + (x - 15) + ',' + y + ' V' + (y - 20) + ' Q' + (x - 15) + ',' + (y - 38) + ' ' + x + ',' + (y - 38) + ' Q' + (x + 15) + ',' + (y - 38) + ' ' + (x + 15) + ',' + (y - 20) + ' V' + y + ' Z" fill="' + (on ? '#fde047' : '#e2e8f0') + '" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="' + (x - 19) + '" y="' + y + '" width="38" height="6" rx="2" fill="#94a3b8"/>' + wire('M' + (x - 7) + ',' + (y + 6) + ' V' + (y + 44) + ' M' + (x + 7) + ',' + (y + 6) + ' V' + (y + 32)) +
      (on ? line('M' + x + ',' + (y - 58) + ' V' + (y - 47) + ' M' + (x - 38) + ',' + (y - 22) + ' H' + (x - 25) + ' M' + (x + 25) + ',' + (y - 22) + ' H' + (x + 38) + ' M' + (x - 29) + ',' + (y - 50) + ' L' + (x - 20) + ',' + (y - 41) + ' M' + (x + 29) + ',' + (y - 50) + ' L' + (x + 20) + ',' + (y - 41), '#f59e0b', 3.5, 'rays') : '');
  }
  /** Filament lamp: (x, y) = middle of the glass, radius 40; its two contacts are at (x - 14, y + 50) and (x + 14, y + 50). */
  function bulb(x, y, on) {
    var rays = [-150, -120, -90, -60, -30].map(function (a) { var c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return 'M' + (x + 47 * c).toFixed(1) + ',' + (y + 47 * s).toFixed(1) + ' L' + (x + 57 * c).toFixed(1) + ',' + (y + 57 * s).toFixed(1); }).join(' ');
    return '<circle class="glass" cx="' + x + '" cy="' + y + '" r="40" fill="' + (on ? '#fef9c3' : '#f1f5f9') + '" stroke="' + INK + '" stroke-width="2.5"/>' +
      line('M' + (x - 10) + ',' + (y + 38) + ' L' + (x - 16) + ',' + y + ' L' + (x - 8) + ',' + (y - 10) + ' L' + x + ',' + (y + 2) + ' L' + (x + 8) + ',' + (y - 10) + ' L' + (x + 16) + ',' + y + ' L' + (x + 10) + ',' + (y + 38), on ? '#ea580c' : '#64748b', on ? 5 : 3, 'filament') +
      '<rect x="' + (x - 14) + '" y="' + (y + 37) + '" width="28" height="22" rx="4" fill="#94a3b8" stroke="' + INK + '" stroke-width="2"/>' + (on ? line(rays, '#f59e0b', 3.5, 'rays') : '');
  }
  /** A key hanging by its ring from (x, y), 56 high; coat = width of the copper drawn around it, 0 for none. */
  function key(x, y, coat) {
    var d = 'M' + x + ',' + (y + 20) + ' V' + (y + 54) + ' H' + (x + 9) + ' M' + x + ',' + (y + 42) + ' H' + (x + 8);
    function shape(color, extra) { return '<circle cx="' + x + '" cy="' + (y + 10) + '" r="10" fill="none" stroke="' + color + '" stroke-width="' + (5 + extra) + '"/>' + line(d, color, 5 + extra); }
    return (coat ? '<g class="copper" data-coat="' + coat + '">' + shape(COPPER, 2 * coat) + '</g>' : '') + shape(coat ? '#f59e0b' : '#64748b', 0);
  }
  /** A muscle held at both ends; middle at (x, y). Short and thick when it contracts. */
  function muscle(x, y, tight) {
    var a = tight ? 46 : 64, b = tight ? 56 : 26;
    return line('M' + (x - 74) + ',' + y + ' H' + (x - a) + ' M' + (x + a) + ',' + y + ' H' + (x + 74), '#94a3b8', 6) +
      '<path class="muscle" d="M' + (x - a) + ',' + y + ' Q' + x + ',' + (y - b) + ' ' + (x + a) + ',' + y + ' Q' + x + ',' + (y + b) + ' ' + (x - a) + ',' + y + ' Z" fill="#fca5a5" stroke="#b91c1c" stroke-width="2.5"/>' +
      line('M' + (x - a + 16) + ',' + y + ' H' + (x + a - 16), '#dc2626', 2);
  }
  /** Brain seen from the side, about 76 x 60, middle at (x, y). */
  function brain(x, y) {
    return '<path class="brain" d="M' + (x - 34) + ',' + (y + 10) + ' Q' + (x - 44) + ',' + (y - 16) + ' ' + (x - 18) + ',' + (y - 24) + ' Q' + x + ',' + (y - 38) + ' ' + (x + 20) + ',' + (y - 24) + ' Q' + (x + 44) + ',' + (y - 12) + ' ' + (x + 34) + ',' + (y + 12) + ' Q' + (x + 18) + ',' + (y + 28) + ' ' + x + ',' + (y + 20) + ' Q' + (x - 22) + ',' + (y + 28) + ' ' + (x - 34) + ',' + (y + 10) + ' Z" fill="#fbcfe8" stroke="#9d174d" stroke-width="2.5"/>' +
      line('M' + (x - 18) + ',' + (y - 24) + ' Q' + (x - 6) + ',' + (y - 10) + ' ' + (x - 18) + ',' + (y + 2) + ' M' + (x + 6) + ',' + (y - 30) + ' Q' + (x + 14) + ',' + (y - 10) + ' ' + x + ',' + (y + 4) + ' M' + (x + 34) + ',' + (y - 6) + ' Q' + (x + 20) + ',' + (y - 4) + ' ' + (x + 18) + ',' + (y + 10), '#9d174d', 2);
  }
  /** Small electric signals riding on a nerve at height y. */
  function pulses(list, y) { return line(list.map(function (x) { return 'M' + (x - 10) + ',' + y + ' L' + (x - 4) + ',' + (y - 11) + ' L' + (x + 4) + ',' + (y + 11) + ' L' + (x + 10) + ',' + y; }).join(' '), '#2563eb', 3.5, 'pulses'); }
  function contact(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="4" fill="#fff" stroke="' + INK + '" stroke-width="2"/>'; }
  function lever(x, y, on) { return line('M' + (x - 19) + ',' + y + ' L' + (x + 19) + ',' + (on ? y : y - 22), INK, 3, 'switch') + contact(x - 19, y) + contact(x + 19, y); }
  /** Low-voltage source with its switch. Upper wire leaves at (158, 60), lower one at (64, 100). */
  function feed(on, swapped) {
    return '<rect class="source" x="24" y="40" width="40" height="80" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>' + sign(44, 68, swapped ? '−' : '+') + sign(44, 106, swapped ? '+' : '−') + wire('M64,60 H120') + lever(139, 60, on);
  }
  function heaterScene(on, swapped) {
    return feed(on, swapped) + wire('M158,60 H206 V100 H220 M340,100 H372 V188 H90 V100 H64') +
      line('M220,100 Q230,68 240,100 Q250,132 260,100 Q270,68 280,100 Q290,132 300,100 Q310,68 320,100 Q330,132 340,100', on ? '#dc2626' : '#94a3b8', 5, 'coil') + (on ? heat(250, 72) : '') +
      label(280, 146, 'Dây đốt', 'Heating wire', on ? RED : INK) + label(148, 146, 'Dây nối', 'Copper');
  }
  function bath(on, worn) {
    return feed(on) + wire('M158,60 H216 V92 M64,100 H90 V192 H384 V60 H322 V108') + solution(180, 100, 180, 82) +
      '<rect class="plate" x="' + (worn ? 211 : 204) + '" y="90" width="' + (worn ? 10 : 24) + '" height="84" rx="3" fill="' + COPPER + '"/>' +
      (worn ? '<path class="before" d="M204,104 V174 H228 V104" fill="none" stroke="' + COPPER + '" stroke-width="2" stroke-dasharray="5 5"/>' : '') +
      wire('M322,60 V112') + key(322, 112, on ? 3 : 0) + sign(184, 88, '+') + sign(346, 90, '−');
  }
  /** Closed machine on a stand: no cable to anybody. Origin = top left, 96 x 114. */
  function machine(x, y, on) {
    return '<g transform="translate(' + x + ' ' + y + ')"><rect x="0" y="0" width="96" height="100" rx="10" fill="#f5f3ff" stroke="#6d28d9" stroke-width="2.5"/>' +
      '<rect x="10" y="10" width="76" height="44" rx="5" fill="#1e293b"/>' + line(on ? 'M16,34 H32 L38,20 L46,48 L52,34 H80' : 'M16,34 H80', on ? '#a7f3d0' : '#64748b', 3, 'pulse') +
      '<path d="M30,66 V88 M19,77 H41" fill="none" stroke="#dc2626" stroke-width="7"/><circle class="light" cx="70" cy="77" r="7" fill="' + (on ? '#22c55e' : '#94a3b8') + '"/>' +
      '<rect x="8" y="100" width="14" height="14" fill="#64748b"/><rect x="74" y="100" width="14" height="14" fill="#64748b"/></g>';
  }
  /** Health worker in a white coat with one hand on the machine on the right. Origin = middle of the head. */
  function doctor(x, y) {
    return '<g transform="translate(' + x + ' ' + y + ')">' + line('M16,32 L46,46', '#94a3b8', 11) + line('M16,32 L44,45', '#fff', 7) +
      '<polygon points="-16,20 16,20 24,102 -24,102" fill="#fff" stroke="#94a3b8" stroke-width="2.5"/>' + line('M0,22 V100 M-8,20 Q0,46 8,20', '#0369a1', 2.5) +
      '<circle cx="0" cy="0" r="16" fill="#fcd9b6" stroke="#92400e" stroke-width="2"/><path d="M-16,-3 Q-14,-19 0,-18 Q14,-19 16,-3 Q0,-13 -16,-3 Z" fill="' + INK + '"/></g>';
  }
  function windowScene(on) {
    var rows = [62, 88, 114, 140];
    return '<polygon points="44,168 92,34 308,34 356,168" fill="#dbeafe" stroke="' + INK + '" stroke-width="7" stroke-linejoin="round"/><polygon class="fog" points="52,163 97,39 303,39 348,163" fill="#cbd5e1"/>' +
      rows.map(function (y) {
        var half = 108 + (y - 34) * 0.358 - 10, a = (200 - half).toFixed(1), b = (200 + half).toFixed(1);
        return (on ? line('M' + a + ',' + y + ' H' + b, '#bfdbfe', 15, 'clear') : '') + line('M' + a + ',' + y + ' H' + b, on ? '#dc2626' : '#78350f', 2.5, 'heat-line');
      }).join('');
  }
  function handScene(on) {
    var skin = 'fill="#fcd9b6" stroke="#92400e" stroke-width="2.5"', top = on ? 74 : 34, high = on ? 44 : 86;
    return '<polygon points="80,44 138,146 22,146" fill="#fde047" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/><polygon points="86,70 66,108 79,108 73,136 97,98 83,98" fill="' + INK + '"/>' +
      line('M176,92 H384', '#1e293b', 16) + line('M232,92 H328', COPPER, 9, 'bare') +
      '<rect x="262" y="150" width="36" height="42" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="2.5"/><rect x="242" y="104" width="76" height="56" rx="16" ' + skin + '/>' +
      [244, 262, 280, 298].map(function (x) { return '<rect class="finger" x="' + x + '" y="' + top + '" width="18" height="' + high + '" rx="9" ' + skin + '/>'; }).join('') +
      (on ? line('M222,60 L230,72 L224,76 L232,88 M338,60 L330,72 L336,76 L328,88', '#dc2626', 3.5, 'shock') : '');
  }
  var DRAW = {
    heater: function (on) { return heaterScene(on, false); },
    'heater-back': function (on) { return heaterScene(on, true); },
    'led-back': function (on) {
      return feed(on) + wire('M158,60 H196 M244,60 H350 V168 H307 M64,100 H90 V180 H293') + '<rect x="196" y="50" width="48" height="20" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' + label(220, 40, 'R', 'R') + led(300, 136, false) + sign(270, 168, '+');
    },
    filament: function (on) { return feed(on) + wire('M158,60 H190 V140 H256 M284,140 H350 V188 H90 V100 H64') + bulb(270, 90, on); },
    'two-lamps': function (on) { return feed(on) + wire('M158,60 H168 V140 H206 M234,140 H272 V46 H376 V158 H337 M323,170 V188 H90 V100 H64') + bulb(220, 90, false) + led(330, 126, false) + sign(300, 158, '+'); },
    window: windowScene,
    key: function (on) { return bath(on, false); },
    plate: function (on) { return bath(on, on); },
    time: function (on) {
      return [[20, 5, 2], [212, 20, 5]].map(function (t, i) {
        return solution(t[0], 44, 168, 100) + wire('M' + (t[0] + 84) + ',22 V68') + key(t[0] + 84, 66, on ? t[2] : 0) + label(t[0] + 28, 78, String(i + 1), String(i + 1), INK, 26) + label(t[0] + 84, 170, t[1] + ' phút', t[1] + ' minutes');
      }).join('');
    },
    muscle: function (on) {
      return doctor(46, 58) + machine(96, 46, on) + '<rect x="206" y="20" width="180" height="150" rx="14" fill="#fff" stroke="#94a3b8" stroke-width="2.5"/>' + label(296, 48, 'Bắp cơ', 'Muscle') + muscle(296, 118, on);
    },
    nerve: function (on) {
      return line('M84,108 H238', '#ca8a04', 5, 'nerve') + brain(54, 108) + muscle(306, 108, on) + (on ? pulses([116, 160, 204], 108) : '') + label(166, 58, 'Dây thần kinh', 'Nerve', '#854d0e') + label(54, 164, 'Não', 'Brain') + label(306, 164, 'Bắp cơ', 'Muscle');
    },
    hand: handScene
  };
  var WAITING = { heater: 'off', 'led-back': 'off', 'heater-back': 'off', filament: 'off', 'two-lamps': 'off', key: 'off', plate: 'off' };
  function caption(c, seen) { return seen ? c.cap : WAITING[c.id] ? { vi: 'Công tắc mở', en: 'Switch open' } : { vi: 'Con đoán trước nhé', en: 'Guess first' }; }
  function picture(c, seen) { var t = caption(c, seen); return S.card(DRAW[c.id](!!seen) + label(200, 224, t.vi, t.en, seen ? RED : '#475569'), HEIGHT); }
  function altText(c, seen) { var t = caption(c, seen); return { vi: c.alt.vi + '. ' + t.vi + '.', en: c.alt.en + '. ' + t.en + '.' }; }

  var WAIT = { vi: 'Câu này đang để sau. Con đoán đúng một câu mới đã.', en: 'This question is waiting. Get a new one right first.' };
  var GAMES = [
    { key: 'warm', list: WARM, name: { vi: 'Trò 1: Nóng và sáng', en: 'Game 1: Heat and light' }, start: { vi: 'Con đoán trước, rồi công tắc mới đóng.', en: 'Guess first; then the switch closes.' } },
    { key: 'body', list: BODY, name: { vi: 'Trò 2: Dung dịch và cơ thể', en: 'Game 2: Solutions and bodies' }, start: { vi: 'Con đoán trước, rồi hình mới cho xem kết quả.', en: 'Guess first; then the picture shows the result.' } }
  ];
  function deviceLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-current-effects-w', '.p8ce .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8ce .wk-seg{flex-wrap:wrap}.p8ce .wk-seg button{min-height:46px;min-width:48px}.p8ce .wk-group{margin-top:.6rem}');
    var wrap = h('div.p8ce'), redraw = [], reported = {}, g = 0, was = '';
    var st = GAMES.map(function (x) { return { at: 0, pick: null, seen: false, note: null, b: marks(x.list.map(function (c) { return c.id; })) }; });
    function me() { return st[g]; }
    function now() { return GAMES[g].list[me().at]; }
    function full(c) { var a = c.opts[place(c)], e = EFFECT[c.kind]; return { vi: a.vi + '. ' + c.why.vi + ' (' + e.vi + ')', en: a.en + '. ' + c.why.en + ' (' + e.en + ')' }; }

    function seg(role, title, n, look, press) {
      var btns = Array.from({ length: n }, function (_, i) { return { was: '', el: h('button', { type: 'button', 'data-value': String(i), onclick: function () { press(i); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (x, i) {
          var t = look(i);
          x.el.setAttribute('aria-pressed', t.pressed ? 'true' : 'false');
          x.el.setAttribute('data-mark', t.mark || '');
          if (x.was !== t.label.vi) { clear(x.el).appendChild(bi({ vi: t.label.vi, en: t.label.en })); x.was = t.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(title)]), h('div.wk-seg', { role: 'group', 'aria-label': KL.i18n.plain(title), 'data-role': role }, btns.map(function (x) { return x.el; }))]);
    }
    var pic = S.create(400, HEIGHT, { alt: altText(WARM[0], false) });
    pic.setAttribute('data-role', 'picture');
    var ask = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var hint = h('p.wk-label', { 'data-role': 'hint' }, [bi({
      vi: 'Đây chỉ là mô phỏng. Con không tháo đồ cắm điện 220 V và không tự dùng máy y tế.',
      en: 'This is only a simulation. Never open mains appliances (220 V) and never use a medical machine yourself.'
    })]);

    var games = seg('game', { vi: 'Con chơi trò nào?', en: 'Which game?' }, 2, function (i) { return { pressed: g === i, label: GAMES[i].name }; }, function (i) { g = i; });
    var cases = seg('case', { vi: 'Con chọn câu nào?', en: 'Which question?' }, 6, function (i) {
      var c = GAMES[g].list[i], b = me().b, m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
      return { pressed: me().at === i, mark: m, label: { vi: c.name.vi + t, en: c.name.en + t } };
    }, function (i) {
      var s = me(), c;
      s.at = i; c = now(); s.pick = null; s.seen = !!s.b.ok[c.id];
      s.note = s.seen ? full(c) : s.b.lock[c.id] ? WAIT : null;
      if (s.seen) s.pick = place(c);
    });
    var picks = seg('pick', { vi: 'Con đoán', en: 'Your guess' }, 3, function (i) {
      return { pressed: me().pick === i, label: now().opts[i] };
    }, function (i) {
      var s = me(), c = now(), right = i === place(c), res, f = full(c), tail, done;
      if (s.b.lock[c.id]) { s.note = WAIT; return; }
      if (s.b.ok[c.id]) { s.note = { vi: 'Câu này con đã đoán đúng. Con chọn câu khác nhé.', en: 'You already have this one. Pick another.' }; return; }
      res = s.b.guess(c.id, right); s.pick = i; s.seen = true;
      tail = right ? (res.freed ? { vi: ' Câu sai lúc trước đã mở lại.', en: ' The question you missed is open again.' } : { vi: '', en: '' })
        : res.reopened ? { vi: ' Con được thử lại các câu còn lại.', en: ' You can try the remaining questions again.' } : { vi: ' Con đoán đúng một câu mới rồi quay lại câu này.', en: ' Get a new question right, then come back to this one.' };
      s.note = { vi: (right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, en: (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en };
      done = tasksDone({ warm: st[0].b.ok, body: st[1].b.ok });
      Object.keys(done).forEach(function (id) { if (!reported[id]) { reported[id] = true; ctx.done(id); } });
    });
    [games, cases, ask, pic, picks, msg, hint].forEach(function (x) { wrap.appendChild(x); });
    host.appendChild(wrap);

    redraw.push(function () {
      var c = now(), s = me(), n = s.b.count(), start = GAMES[g].start;
      pic.innerHTML = picture(c, s.seen).replace(/^<svg[^>]*>|<\/svg>$/g, '');
      pic.setAttribute('aria-label', KL.i18n.plain(altText(c, s.seen)));
      if (was !== g + c.id) { clear(ask).appendChild(bi(c.ask)); was = g + c.id; }
      clear(msg).appendChild(bi(s.note || { vi: start.vi + ' Đã đúng ' + n + ' câu.', en: start.en + ' Right so far: ' + n + '.' }));
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  deviceLab.model = {
    EFFECTS: EFFECTS, devices: devices, mainEffect: mainEffect, isUseful: isUseful, tasksDone: tasksDone,
    WARM: WARM, BODY: BODY, NEED: NEED, PAIR: PAIR, marks: marks, place: place, picture: picture
  };

  KL.registerWidget('p8-current-effects/device-lab', deviceLab);
})(typeof window === 'undefined' ? globalThis : window);
