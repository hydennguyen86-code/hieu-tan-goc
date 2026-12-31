/* Bộ luyện Sinh học 6 trong đời thực, phần 1: 13 kĩ năng, mỗi kĩ năng 2 câu ứng dụng.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài b6-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-khtn6-ung-dung.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  /* ---------- Hình vẽ từ dữ liệu: chữ ≥ 20, nhãn một dòng nằm giữa ô ở cả ba chế độ (js không tự đo chữ, nên bề rộng ước theo số kí tự) ---------- */
  var INK = '#0f172a', LINE = '#94a3b8', RED = '#dc2626', BLUE = '#2563eb', MID = 'middle';
  function r1(v) { return Math.round(v * 10) / 10; }
  function two(v) { return v && typeof v === 'object' ? v : { vi: String(v), en: String(v) }; }
  function long(v) { v = two(v); return Math.max(v.vi.length, v.en.length); }
  function tx(x, y, s, a, cls) { return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (a || MID) + '" font-size="20" font-weight="700" fill="' + INK + '">' + s + '</text>'; }
  /** Nhãn: tiếng Anh cùng chỗ với tiếng Việt, chỉ hiện ở chế độ EN. */
  function sw(x, y, v, a) { v = two(v); return v.vi === v.en ? tx(x, y, v.vi, a) : '<g class="bi-svg">' + tx(x, y, v.vi, a, 'vi') + tx(x, y, v.en, a, 'en en-swap') + '</g>'; }
  /** Ngắt một chuỗi thành các dòng tối đa n kí tự; phần trong ngoặc luôn sang dòng mới khi phải ngắt. */
  function cut(s, n) {
    if (s.length <= n) return [s];
    var i = s.indexOf(' ('), out = [];
    if (i > 0) return cut(s.slice(0, i), n).concat(cut(s.slice(i + 1), n));
    s.split(' ').forEach(function (w) { var k = out.length - 1; if (k >= 0 && (out[k] + ' ' + w).length <= n) out[k] += ' ' + w; else out.push(w); });
    return out;
  }
  function rows(v, n) { v = two(v); return Math.max(cut(v.vi, n).length, cut(v.en, n).length); }
  function label(x, y, v, n, a) {
    v = two(v);
    var p = cut(v.vi, n), e = cut(v.en, n), s = '', i;
    for (i = 0; i < Math.max(p.length, e.length); i++) s += sw(x, y + i * 23, { vi: p[i] || '', en: e[i] || '' }, a);
    return s;
  }
  function ln(x1, y1, x2, y2, c, w, ex) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || '') + '/>'; }
  function box(x, y, w, h, fill, stroke, rx, ex) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 0) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="2"' + (ex || '') + '/>'; }
  function dot(x, y, r, fill, ex) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2"' + (ex || '') + '/>'; }
  function poly(pts, fill, ex) { return '<polygon points="' + pts.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"' + (ex || '') + '/>'; }
  var DRAW = {
    'bang': function (h) {
      var need = h.cot.map(function (c, i) { return Math.max.apply(null, [long(c)].concat(h.hang.map(function (r) { return long(r[i]); }))) * 11 + 16; });
      var sum = need.reduce(function (a, b) { return a + b; }, 0), W = Math.min(376, Math.max(280, sum)), x0 = 200 - W / 2, edge = [x0], s, H = 42;
      need.forEach(function (w, i) { edge.push(edge[i] + w * W / sum); });
      s = box(x0, 14, W, H, '#e0f2fe', LINE, 0, ' data-part="head"');
      h.hang.forEach(function (r, k) { s += box(x0, 14 + (k + 1) * H, W, H, '#ffffff', LINE, 0, ' data-part="row"'); });
      [h.cot].concat(h.hang).forEach(function (r, k) { r.forEach(function (c, i) { s += sw((edge[i] + edge[i + 1]) / 2, 14 + k * H + 28, c); }); });
      edge.slice(1, -1).forEach(function (x) { s += ln(x, 14, x, 14 + (h.hang.length + 1) * H, LINE); });
      return [28 + (h.hang.length + 1) * H, s];
    },
    'cot': function (h) {
      var n = h.cot.length, top = Math.ceil(Math.max.apply(null, h.cot.map(function (c) { return c.so; })) / h.vach), g = 26, y0 = 44 + top * g, x0 = top * h.vach > 999 ? 78 : 62, w = (388 - x0) / n, s = label(12, 28, h.donVi, 30, 'start'), k, most = 1, fit = Math.floor((w - 6) / 11);
      for (k = 0; k <= top; k++) s += ln(x0, y0 - k * g, 388, y0 - k * g, k ? '#cbd5e1' : INK, k ? 1.5 : 2.5) + tx(x0 - 8, y0 - k * g + 7, String(k * h.vach).replace(/\B(?=(\d{3})+$)/g, ' '), 'end');
      h.cot.forEach(function (c, i) {
        s += box(x0 + (i + 0.5) * w - 20, y0 - c.so / h.vach * g, 40, c.so / h.vach * g, '#7dd3fc', '#0369a1', 0, ' data-part="bar"') + label(x0 + (i + 0.5) * w, y0 + 26, c.nhan, fit);
        most = Math.max(most, rows(c.nhan, fit));
      });
      return [y0 + 16 + most * 23, s];
    },
    'goc-giao': function (h) { return [190, cross(h, 200, 95, h.goc, 0, 80)]; },
    'day': function (h) {
      var s = '', y = 14;
      h.o.forEach(function (c, i) {
        var m = rows(c, 32), H = 20 + m * 23;
        if (i) { s += ln(200, y, 200, y + 14, INK, 3) + poly([[193, y + 12], [207, y + 12], [200, y + 22]], INK); y += 24; }
        s += box(20, y, 360, H, '#f0f9ff', '#0369a1', 10, ' data-part="step"') + label(200, y + 28, c, 32); y += H;
      });
      return [y + 14, s];
    }
  };
  function fig(h) {
    var d = DRAW[h.loai](h);
    return { svg: '<svg viewBox="0 0 400 ' + r1(d[0]) + '" xmlns="http://www.w3.org/2000/svg" role="img"><rect x="2" y="2" width="396" height="' + r1(d[0] - 4) + '" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' + d[1] + '</svg>', alt: h.alt };
  }

  /** at: chỗ của đáp án đúng (0–3); hình là dữ liệu cho DRAW. */
  function q(id, review, at, prompt, right, wrong, explain, hinh) {
    var list = wrong.map(function (w) { return { text: { vi: w.vi, en: w.en }, feedback: w.loi }; });
    list.splice(at, 0, { text: right, correct: true, feedback: { vi: 'Con chọn đúng rồi.', en: 'You chose correctly.' } });
    var x = { id: id, type: 'mcq', kind: /sai ở/.test(prompt.vi) ? 'find-error' : 'real-world', level: id.replace(/-tt\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu: dùng khoa học vào việc thật hằng ngày.', en: 'Two questions per skill: using science in everyday life.' };

  KL.sinhhoc6UngDung1Drills = [
    {
      id: "sinhhoc6-ud-te-bao", title: {"vi":"Sinh học 6 · Tế bào trong đời thực","en":"Biology 6 · Cells in real life"}, goal: GOAL,
      levels: [
        lv("b6-cl-size", "Kích thước tế bào và quan sát bằng kính hiển vi", "Cell sizes and observing under a microscope"),
        lv("b6-cl-parts", "Ba thành phần chính, tế bào nhân sơ và nhân thực", "Three main cell parts, prokaryotic and eukaryotic cells"),
        lv("b6-cl-plant-animal", "Phân biệt tế bào thực vật, động vật và lục lạp", "Comparing plant and animal cells and chloroplasts"),
        lv("b6-cd-process", "Sự lớn lên, phân chia tế bào và nối với cấu tạo tế bào", "Cell growth, division and link to cell parts"),
        lv("b6-cd-math", "Tính số tế bào sau các lần phân chia", "Calculating cell counts after repeated divisions"),
        lv("b6-cd-meaning", "Ý nghĩa sinh sản tế bào trong lớn lên và hàn gắn vết thương", "Role of cell division in growth and healing")
      ],
      questions: [
        q("b6-cl-size-tt1", "b6-cells", 1,
          {"vi":"Trên lớp vảy hành, các tế bào nối nhau thành hàng. Mỗi tế bào dài 200 µm (giả sử). Một hàng dài 1 cm có bao nhiêu tế bào? (1 mm = 1 000 µm)","en":"On an onion skin, cells line up end to end. Each is 200 µm long (assumed). How many cells are in a row 1 cm long? (1 mm = 1 000 µm)"},
          {"vi":"50 tế bào","en":"50 cells"},
          [{"vi":"5 tế bào","en":"5 cells","loi":{"vi":"Hàng 5 tế bào mới dài 1 000 µm. Con đổi số ấy ra milimét rồi so với 1 cm.","en":"A row of 5 cells is only 1 000 µm long. Change that to millimetres and compare with 1 cm."}},
            {"vi":"200 tế bào","en":"200 cells","loi":{"vi":"200 là chiều dài một tế bào, tính bằng µm. Con đổi 1 cm ra µm trước.","en":"200 is the length of one cell in µm. Change 1 cm into µm first."}},
            {"vi":"500 tế bào","en":"500 cells","loi":{"vi":"Con thử lại: 500 tế bào, mỗi tế bào 200 µm thì dài mấy xentimét?","en":"Check: how many centimetres long are 500 cells of 200 µm each?"}}],
          {"vi":"1 cm = 10 mm = 10 000 µm. Số tế bào là 10 000 : 200 = 50.","en":"1 cm = 10 mm = 10 000 µm. The number of cells is 10 000 : 200 = 50."}),
        q("b6-cl-size-tt2", "b6-cells", 3,
          {"vi":"Thấy lòng đỏ trứng gà to khoảng 30 mm, Mai kết luận mọi tế bào động vật đều thấy được bằng mắt thường, chỉ tế bào thực vật mới cần kính hiển vi. Mai hiểu sai ở đâu?","en":"Seeing a 30 mm chicken egg yolk, Mai concludes all animal cells are visible to the naked eye and only plant cells need a microscope. Where is Mai's mistake?"},
          {"vi":"Phần lớn tế bào động vật rất nhỏ, chỉ vài loại như trứng lớn","en":"Most animal cells are microscopic; only a few like eggs are large"},
          [{"vi":"Lòng đỏ trứng gà là cơ quan chứ không phải tế bào động vật","en":"A chicken egg yolk is a complete organ rather than an animal cell","loi":{"vi":"Lòng đỏ trứng chim đúng là một tế bào có kích thước lớn; hãy nghĩ xem các tế bào động vật khác có lớn như vậy không.","en":"A bird egg yolk is indeed a large single cell; think about whether other animal cells share that size."}},
            {"vi":"Mọi tế bào thực vật đều thấy bằng mắt, còn động vật thì không","en":"All plant cells are visible to bare eyes while animal cells are not","loi":{"vi":"Ở cả thực vật lẫn động vật, phần lớn tế bào đều rất nhỏ và cần kính hiển vi để quan sát.","en":"In both plants and animals, most cells are microscopic and require a microscope to observe."}},
            {"vi":"Kính hiển vi chỉ soi vi khuẩn, không dùng cho tế bào động vật","en":"Microscopes are only for observing bacteria and not for animal cells","loi":{"vi":"Tế bào da, tế bào máu hay tế bào cơ động vật đều rất nhỏ nên vẫn cần kính hiển vi.","en":"Animal skin, blood, and muscle cells are all tiny, so they still require a microscope."}}],
          {"vi":"Phần lớn tế bào động vật và thực vật đều rất nhỏ, phải dùng kính hiển vi mới thấy. Chỉ vài tế bào đặc biệt như trứng chim, trứng cá hay tép bưởi mới nhìn rõ bằng mắt thường.","en":"Most animal and plant cells are microscopic and require a microscope. Only a few specialised cells, such as fish eggs, bird eggs, or pomelo sacs, are visible to the naked eye."}),
        q("b6-cl-parts-tt1", "b6-cells", 0,
          {"vi":"Nhóm học sinh ghi lại cấu tạo của ba mẫu tế bào quan sát được vào bảng dưới đây. Mẫu nào là tế bào nhân sơ?","en":"A student group recorded the structures of three observed cell samples in the table below. Which sample is a prokaryotic cell?"},
          {"vi":"Mẫu A, vì chỉ có vùng nhân chưa có màng nhân bao bọc","en":"Sample A, since it has a nucleoid without a nuclear membrane"},
          [{"vi":"Mẫu B, vì không có thành tế bào nên cấu tạo đơn giản nhất","en":"Sample B, since lacking a cell wall makes it the simplest cell","loi":{"vi":"Thành tế bào không phải dấu hiệu phân biệt nhân sơ với nhân thực; hãy xem đặc điểm của nhân tế bào.","en":"A cell wall does not distinguish prokaryotes from eukaryotes; focus on how the nucleus is structured."}},
            {"vi":"Mẫu C, vì có đủ cả màng nhân lẫn thành tế bào bao ngoài","en":"Sample C, since it has both a nuclear membrane and a cell wall","loi":{"vi":"Tế bào có màng nhân bao bọc vật chất di truyền thuộc nhóm nhân thực, không phải nhân sơ.","en":"A cell whose genetic material is enclosed by a nuclear membrane is eukaryotic, not prokaryotic."}},
            {"vi":"Cả mẫu A và C, vì cả hai đều có thành tế bào","en":"Both Sample A and Sample C, since both have a rigid cell wall","loi":{"vi":"Cả vi khuẩn nhân sơ và tế bào thực vật nhân thực đều có thể có thành tế bào; hãy nhìn cột nhân.","en":"Both prokaryotic bacteria and eukaryotic plant cells can have a cell wall; check the nucleus column."}}],
          {"vi":"Tế bào nhân sơ chưa có màng nhân bao bọc mà chỉ có vùng nhân, nên đó là mẫu A. Mẫu B và mẫu C đều có màng nhân nên là tế bào nhân thực.","en":"A prokaryotic cell has a nucleoid rather than a membrane-bound nucleus, so Sample A is prokaryotic. Samples B and C both have nuclear membranes, making them eukaryotic."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Sample"},{"vi":"Nhân","en":"Nucleus"},{"vi":"Thành TB","en":"Cell wall"}],"hang":[[{"vi":"Mẫu A","en":"Sample A"},{"vi":"Vùng nhân","en":"Nucleoid"},{"vi":"Có","en":"Yes"}],[{"vi":"Mẫu B","en":"Sample B"},{"vi":"Có màng","en":"Membrane"},{"vi":"Không","en":"No"}],[{"vi":"Mẫu C","en":"Sample C"},{"vi":"Có màng","en":"Membrane"},{"vi":"Có","en":"Yes"}]],"alt":{"vi":"Bảng cấu tạo ba mẫu: Mẫu A có vùng nhân và thành TB, Mẫu B có nhân có màng và không có thành TB, Mẫu C có nhân có màng và thành TB","en":"Table of three samples: Sample A has nucleoid and cell wall, Sample B has membrane-bound nucleus and no cell wall, Sample C has both"}}),
        q("b6-cl-parts-tt2", "b6-cells", 2,
          {"vi":"Nga so tế bào lá với một nhà máy như bảng. Dòng nào so sánh chưa đúng việc của bộ phận ấy?","en":"Nga compares a leaf cell to a factory, as shown. Which row does not match what that part does?"},
          {"vi":"Nhân","en":"Nucleus"},
          [{"vi":"Màng tế bào","en":"Cell membrane","loi":{"vi":"Cổng cho người và hàng ra vào có chọn lọc. Con nhớ lại màng tế bào làm gì với các chất.","en":"A gate controls who and what goes in and out. What does the membrane do with substances?"}},
            {"vi":"Tế bào chất","en":"Cytoplasm","loi":{"vi":"Xưởng là nơi diễn ra phần lớn công việc. Con nhớ lại các hoạt động sống của tế bào diễn ra ở đâu.","en":"A workshop is where most of the work is done. Where in a cell do most activities happen?"}},
            {"vi":"Lục lạp","en":"Chloroplast","loi":{"vi":"Tấm pin mặt trời dùng ánh sáng. Con nhớ lại lục lạp dùng gì để tạo ra chất dinh dưỡng.","en":"A solar panel uses light. What does a chloroplast use to make food?"}}],
          {"vi":"Nhân điều khiển mọi hoạt động sống của tế bào, nên giống phòng điều hành hơn là nhà để xe.","en":"The nucleus controls the cell’s activities, so it is like the control room, not the parking garage."},
          {"loai":"bang","cot":[{"vi":"Bộ phận","en":"Cell part"},{"vi":"Trong nhà máy","en":"In the factory"}],"hang":[[{"vi":"Màng tế bào","en":"Membrane"},{"vi":"Cổng bảo vệ","en":"Guarded gate"}],[{"vi":"Tế bào chất","en":"Cytoplasm"},{"vi":"Xưởng làm việc","en":"Workshop"}],[{"vi":"Nhân","en":"Nucleus"},{"vi":"Nhà để xe","en":"Garage"}],[{"vi":"Lục lạp","en":"Chloroplast"},{"vi":"Pin mặt trời","en":"Solar panel"}]],"alt":{"vi":"Bảng hai cột: màng tế bào, cổng bảo vệ; tế bào chất, xưởng làm việc; nhân, nhà để xe; lục lạp, pin mặt trời.","en":"Two-column table: membrane, guarded gate; cytoplasm, workshop; nucleus, garage; chloroplast, solar panel."}}),
        q("b6-cl-plant-animal-tt1", "b6-cells", 2,
          {"vi":"Trong phòng thực hành mát 25 °C, ba mẫu vật được soi dưới kính hiển vi và ghi vào bảng. Mẫu nào là tế bào động vật?","en":"In a cool 25 °C lab room, three samples were viewed under a microscope and recorded below. Which sample is an animal cell?"},
          {"vi":"Da ếch, vì không có thành tế bào bao quanh bên ngoài","en":"Frog skin, since it has no outer cell wall"},
          [{"vi":"Cánh hoa, vì không có lục lạp màu xanh như ở lá cây","en":"Petal, since it lacks the green chloroplasts found in leaves","loi":{"vi":"Nhiều bộ phận thực vật không có màu xanh nên không có lục lạp; hãy kiểm tra thêm cột thành tế bào.","en":"Many non-green plant parts lack chloroplasts; check the cell wall column as well."}},
            {"vi":"Cả ba mẫu, vì không mẫu nào trong bảng có lục lạp","en":"All three samples, since none of them contain chloroplasts","loi":{"vi":"Không có lục lạp chưa đủ để kết luận là tế bào động vật; tế bào thực vật có cấu trúc vỏ cứng đặc trưng.","en":"Lacking chloroplasts alone does not prove a cell is animal; plant cells have a characteristic rigid outer layer."}},
            {"vi":"Củ khoai, vì nằm dưới đất và không quang hợp như lá xanh","en":"Potato, since it grows underground and does not photosynthesise","loi":{"vi":"Củ khoai vẫn là bộ phận của cây và tế bào của nó có thành tế bào; hãy đối chiếu lại bảng.","en":"A potato tuber is still a plant part whose cells have cell walls; check the table again."}}],
          {"vi":"Cánh hoa và củ khoai đều có thành tế bào nên là tế bào thực vật dù không có lục lạp. Chỉ da ếch không có thành tế bào nên là tế bào động vật. Nhiệt độ 25 °C thừa.","en":"Petal and potato cells have cell walls, so they are plant cells despite lacking chloroplasts. Only frog skin lacks a cell wall, matching animal cells. The 25 °C temperature is extra."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Sample"},{"vi":"Thành TB","en":"Cell wall"},{"vi":"Lục lạp","en":"Chlorop."}],"hang":[[{"vi":"Cánh hoa","en":"Petal"},{"vi":"Có","en":"Yes"},{"vi":"Không","en":"No"}],[{"vi":"Da ếch","en":"Frog skin"},{"vi":"Không","en":"No"},{"vi":"Không","en":"No"}],[{"vi":"Củ khoai","en":"Potato"},{"vi":"Có","en":"Yes"},{"vi":"Không","en":"No"}]],"alt":{"vi":"Bảng ba mẫu soi trong phòng 25 °C: Cánh hoa và Củ khoai đều có thành TB, không có lục lạp; Da ếch không có thành TB, không có lục lạp","en":"Table of three samples in a 25 °C room: Petal and Potato have cell walls and no chloroplasts; Frog skin lacks both"}}),
        q("b6-cl-plant-animal-tt2", "b6-cells", 0,
          {"vi":"Giấy làm từ sợi gỗ. Sợi gỗ là lớp vỏ cứng còn lại của các tế bào cây. Vì sao không làm được sợi như thế từ thịt?","en":"Paper is made from wood fibres. These are the stiff outer layers left from plant cells. Why can’t such fibres be made from meat?"},
          {"vi":"Tế bào động vật không có thành tế bào","en":"Animal cells have no cell wall"},
          [{"vi":"Tế bào động vật không có màng tế bào","en":"Animal cells have no cell membrane","loi":{"vi":"Con nhớ lại phần nào có ở mọi tế bào.","en":"Recall which parts every cell has."}},
            {"vi":"Tế bào động vật không có lục lạp","en":"Animal cells have no chloroplasts","loi":{"vi":"Đúng là thịt không có lục lạp, nhưng lục lạp có phải lớp vỏ cứng không?","en":"True, meat has none. But is a chloroplast a stiff outer layer?"}},
            {"vi":"Tế bào động vật nhỏ hơn mọi tế bào cây","en":"Animal cells are smaller than all plant cells","loi":{"vi":"Có tế bào động vật rất to, như trứng cá. Con nghĩ về lớp bọc ngoài cùng.","en":"Some animal cells are very large, like fish eggs. Think about the outermost layer."}}],
          {"vi":"Lớp vỏ cứng ấy là thành tế bào. Tế bào thực vật có, tế bào động vật thì không, nên thịt không cho loại sợi này.","en":"That stiff layer is the cell wall. Plant cells have one and animal cells do not, so meat cannot give these fibres."}),
        q("b6-cd-process-tt1", "b6-cell-division", 3,
          {"vi":"Bác sĩ nuôi một mảnh da nhỏ thành tấm da lớn để ghép cho người bị bỏng. Trong lúc nuôi, mỗi tế bào da lặp lại những việc nào, theo thứ tự nào?","en":"Doctors grow a small piece of skin into a large sheet for burn patients. What does each skin cell do again and again, and in what order?"},
          {"vi":"Lớn lên, nhân chia, tế bào chất chia","en":"Grow, nucleus divides, cytoplasm divides"},
          [{"vi":"Lớn lên, tế bào chất chia, nhân chia","en":"Grow, cytoplasm divides, nucleus divides","loi":{"vi":"Con thử vẽ: tách đôi tế bào khi mới có một nhân thì hai nửa thế nào?","en":"Try drawing it: split a cell that has only one nucleus. What are the two halves like?"}},
            {"vi":"Nhân chia, lớn lên, nhân chia tiếp","en":"Nucleus divides, grow, nucleus divides again","loi":{"vi":"Làm như vậy thì số tế bào có tăng không? Con vẽ ra rồi đếm.","en":"Would the number of cells go up this way? Draw it and count."}},
            {"vi":"Tế bào chất chia, nhân chia, lớn lên","en":"Cytoplasm divides, nucleus divides, grow","loi":{"vi":"Con thử vẽ từng việc rồi xem mỗi tế bào con có đủ các phần không.","en":"Draw each step and see whether each new cell has all its parts."}}],
          {"vi":"Tế bào lớn lên tới cỡ nhất định, nhân chia thành hai, rồi tế bào chất chia. Hai tế bào con đều có nhân và lại lớn lên.","en":"A cell grows to a certain size, its nucleus divides in two, then the cytoplasm divides. Both new cells have a nucleus and grow again."}),
        q("b6-cd-process-tt2", "b6-cell-division", 1,
          {"vi":"An theo dõi một tế bào non trong một ngày, thấy nó to lên rồi thôi không xem nữa. An đã đủ căn cứ để nói tế bào này đã phân chia chưa?","en":"An watches a young cell for a day, sees it get bigger and then stops watching. Does An have enough evidence that it has divided?"},
          {"vi":"Chưa đủ, cần xem nhân và tế bào chất đã tách thành hai chưa","en":"Not enough; must see whether nucleus and cytoplasm split into two"},
          [{"vi":"Đủ rồi, hễ tế bào to lên là đã tách thành hai tế bào","en":"Enough; whenever a cell enlarges, it has already split into two","loi":{"vi":"Sự lớn lên và sự phân chia là hai giai đoạn nối tiếp nhau, không phải cứ lớn lên là đã tách đôi ngay.","en":"Cell growth and cell division are consecutive stages; growing larger does not mean splitting has already occurred."}},
            {"vi":"Đủ rồi, một ngày là đủ lâu để phân chia xong","en":"Enough; one day is long enough to finish dividing","loi":{"vi":"Mỗi loại tế bào cần thời gian khác nhau. Con nghĩ xem An đã nhìn thấy điều gì.","en":"Different cells need different times. What did An actually see?"}},
            {"vi":"Chưa đủ, chỉ cần đo màu xanh lục lạp là biết đã chia","en":"Not enough; measuring chloroplast greenness alone shows division","loi":{"vi":"Màu của lục lạp không cho biết một tế bào đã tách thành hai hay chưa; hãy chú ý dấu hiệu tách nhân và tách tế bào.","en":"Chloroplast colour does not show whether one cell has split into two; look for nuclear and cell separation."}}],
          {"vi":"Sự lớn lên chỉ là giai đoạn chuẩn bị trước khi phân chia. Muốn biết tế bào đã phân chia xong chưa, cần quan sát xem nhân và tế bào chất đã tách thành hai tế bào riêng biệt chưa.","en":"Growth is only preparation before division. Knowing whether division has finished requires observing whether the nucleus and cytoplasm have actually separated into two distinct cells."}),
        q("b6-cd-math-tt1", "b6-cell-division", 1,
          {"vi":"Biểu đồ ghi số tế bào sinh ra từ 3 tế bào ban đầu sau 1, 2 và 3 lần phân chia. Nếu tất cả tiếp tục phân chia thêm 1 lần nữa (lần 4), sẽ có tất cả bao nhiêu tế bào?","en":"The chart shows the cell count starting from 3 cells after 1, 2, and 3 divisions. If all cells divide 1 more time (division 4), how many cells will there be?"},
          {"vi":"48 tế bào","en":"48 cells"},
          [{"vi":"36 tế bào","en":"36 cells","loi":{"vi":"Mỗi lần phân chia, số tế bào không tăng thêm một số cố định mà mỗi tế bào hiện có đều tách đôi.","en":"Each division does not add a fixed amount; every existing cell splits into two."}},
            {"vi":"27 tế bào","en":"27 cells","loi":{"vi":"Chỉ tăng thêm bằng số tế bào ban đầu là chưa đúng vì cả 24 tế bào ở lần trước đều tham gia phân chia.","en":"Adding only the starting count misses that all 24 cells from the prior round divide."}},
            {"vi":"30 tế bào","en":"30 cells","loi":{"vi":"Hãy quan sát quy luật giữa hai cột liền kề trong biểu đồ thay vì cộng thêm một lượng nhỏ.","en":"Check the pattern between each pair of adjacent bars rather than adding a small fixed number."}}],
          {"vi":"Mỗi lần phân chia, số tế bào tăng gấp đôi. Sau lần 3 có 24 tế bào, nên sau lần 4 có 24 · 2 = 48 tế bào.","en":"Each division doubles the cell count. After division 3 there are 24 cells, so after division 4 there are 24 · 2 = 48 cells."},
          {"loai":"cot","donVi":{"vi":"tế bào","en":"cells"},"vach":3,"cot":[{"nhan":{"vi":"Ban đầu","en":"Start"},"so":3},{"nhan":{"vi":"Lần 1","en":"Div. 1"},"so":6},{"nhan":{"vi":"Lần 2","en":"Div. 2"},"so":12},{"nhan":{"vi":"Lần 3","en":"Div. 3"},"so":24}],"alt":{"vi":"Biểu đồ cột số tế bào: Ban đầu 3, Lần 1 là 6, Lần 2 là 12, Lần 3 là 24 tế bào","en":"Bar chart of cell counts: Start 3, Div. 1 is 6, Div. 2 is 12, Div. 3 is 24 cells"}}),
        q("b6-cd-math-tt2", "b6-cell-division", 3,
          {"vi":"Một mảnh mô có 5 tế bào. Muốn có 40 tế bào thì mọi tế bào phải phân chia mấy lần liên tiếp?","en":"A piece of tissue has 5 cells. How many times in a row must all the cells divide to reach 40 cells?"},
          {"vi":"3 lần","en":"3 times"},
          [{"vi":"8 lần","en":"8 times","loi":{"vi":"40 gấp 8 lần 5, nhưng mỗi lần phân chia số tế bào tăng thế nào? Con viết số tế bào sau từng lần.","en":"40 is 8 times 5, but how does the number change at each division? Write it down after each one."}},
            {"vi":"7 lần","en":"7 times","loi":{"vi":"Mỗi lần phân chia không chỉ thêm 5 tế bào. Con viết số tế bào sau từng lần.","en":"Each division does not just add 5 cells. Write the number after each one."}},
            {"vi":"4 lần","en":"4 times","loi":{"vi":"Con viết số tế bào sau từng lần, rồi đếm số lần phân chia, đừng đếm cả lúc đầu.","en":"Write the number after each division, then count the divisions, not the start."}}],
          {"vi":"Lúc đầu 5 tế bào, sau mỗi lần số tế bào gấp đôi: 10, 20, 40. Vậy cần 3 lần.","en":"Start with 5 cells; the number doubles each time: 10, 20, 40. So it takes 3 divisions."}),
        q("b6-cd-meaning-tt1", "b6-cell-division", 0,
          {"vi":"Khi làm vườn ở trường, An bị trầy nhẹ ở ngón tay. Sau khi rửa sạch bằng nước sạch và báo người lớn, quá trình nào ở tế bào giúp da liền lại sau vài ngày?","en":"While gardening at school, An gets a minor finger scratch. After washing it with clean water and telling an adult, what cellular process heals the skin over the next few days?"},
          {"vi":"Tế bào da quanh vết trầy lớn lên, phân chia tạo tế bào mới","en":"Healthy skin cells nearby grow and divide into new cells"},
          [{"vi":"Các tế bào da bong tróc tự dính chặt lại như ban đầu","en":"Detached skin cells glue themselves back together as before","loi":{"vi":"Tế bào đã bị tổn thương và bong ra không tự gắn lại; cơ thể cần tạo thêm tế bào mới thay thế.","en":"Damaged, shed cells do not reattach; the body must produce new cells to replace them."}},
            {"vi":"Một tế bào da phình to ra phủ kín toàn bộ chỗ trầy","en":"One single skin cell swells to cover the entire scratched area","loi":{"vi":"Mỗi tế bào chỉ lớn đến giới hạn nhất định; để lấp kín vết thương cần tăng thêm số lượng tế bào.","en":"Each cell only grows to a limited size; closing a wound requires increasing the number of cells."}},
            {"vi":"Da không tạo tế bào mới mà chờ lớp da cũ dày lên","en":"The skin makes no new cells and waits for old skin to thicken","loi":{"vi":"Vết thương chỉ lành khi có các tế bào mới được sinh ra để thay thế phần tế bào bị hỏng.","en":"A wound heals only when new cells are produced to replace the damaged ones."}}],
          {"vi":"Sự lớn lên và phân chia của các tế bào da lành xung quanh tạo ra tế bào mới thay thế các tế bào bị tổn thương, giúp hàn gắn vết thương.","en":"Healthy skin cells nearby grow and divide to produce new cells that replace damaged ones, healing the scratch."}),
        q("b6-cd-meaning-tt2", "b6-cell-division", 2,
          {"vi":"Mỗi ngày da của con đều rụng đi nhiều tế bào chết. Vì sao da không mỏng dần?","en":"Every day your skin sheds many dead cells. Why does it not get thinner and thinner?"},
          {"vi":"Tế bào ở lớp dưới phân chia, tạo tế bào mới thay vào","en":"Cells deeper down divide and make new ones"},
          [{"vi":"Các tế bào còn lại to mãi ra để lấp chỗ trống","en":"The cells left keep getting bigger to fill the gaps","loi":{"vi":"Tế bào có to mãi được không? Con nhớ lại khi lớn tới một cỡ nào đó thì nó làm gì.","en":"Can a cell keep growing forever? What does it do at a certain size?"}},
            {"vi":"Tế bào chết hút nước rồi sống lại","en":"Dead cells soak up water and come back to life","loi":{"vi":"Tế bào chết không sống lại được. Con nghĩ xem tế bào mới từ đâu ra.","en":"Dead cells cannot come back to life. Where do new cells come from?"}},
            {"vi":"Cơ thể có sẵn đủ tế bào da cho cả đời","en":"The body starts with enough skin cells for life","loi":{"vi":"Nếu chỉ có sẵn mà không thêm thì rụng mãi sẽ thế nào? Con nghĩ xem tế bào mới từ đâu ra.","en":"If none were added, what would years of shedding do? Where do new cells come from?"}}],
          {"vi":"Tế bào da ở lớp dưới lớn lên và phân chia, tạo tế bào mới thay cho tế bào chết đã rụng. Nhờ vậy da không mỏng dần.","en":"Skin cells deeper down grow and divide, making new cells to replace the dead ones that fall off. So the skin does not wear thin."})
      ]
    },
    {
      id: "sinhhoc6-ud-co-the-phan-loai", title: {"vi":"Sinh học 6 · Soi kính, cơ thể, phân loại trong đời thực","en":"Biology 6 · Microscopes, organisms and sorting in real life"}, goal: GOAL,
      levels: [
        lv("b6-lc-slide", "Làm tiêu bản và lấy nét kính hiển vi", "Making slides and focusing a microscope"),
        lv("b6-lc-organisms", "Nhận ra tế bào, cơ thể đơn bào và đa bào khi quan sát", "Recognising cells, single-celled and multicellular organisms"),
        lv("b6-or-cells", "Cơ thể đơn bào và đa bào", "Unicellular and multicellular organisms"),
        lv("b6-or-levels", "Các cấp độ tổ chức cơ thể", "Levels of body organisation"),
        lv("b6-cf-ranks", "Bậc phân loại sinh vật và cách viết tên khoa học", "Taxonomic ranks and scientific naming"),
        lv("b6-cf-kingdoms", "Năm giới sinh vật và nối với cấu tạo tế bào", "Five kingdoms of life and link to cell structure"),
        lv("b6-cf-key", "Xây dựng và sử dụng khoá lưỡng phân", "Building and using dichotomous keys")
      ],
      questions: [
        q("b6-lc-slide-tt1", "b6-lab-cells", 2,
          {"vi":"Hoa ghi lại bốn bước làm tiêu bản biểu bì vảy hành và chuẩn bị soi kính hiển vi. Cách làm của Hoa mất an toàn ở đâu?","en":"Hoa wrote four steps for making an onion skin slide and preparing to view it under a microscope. Where is the safety mistake?"},
          {"vi":"Hứng ánh nắng trực tiếp vào gương kính có thể làm hại mắt","en":"Aiming the mirror at direct sunlight can harm your eyes"},
          [{"vi":"Nhỏ nước lên lam kính trước làm mẫu biểu bì hành tan mất","en":"Adding water to the slide first dissolves the onion skin sample","loi":{"vi":"Giọt nước giúp mẫu phẳng ra và không bị khô. Con đọc từng bước và nghĩ xem ai hay vật gì có thể bị hại.","en":"The water drop keeps the sample flat and moist. Read each step and ask who or what could be harmed."}},
            {"vi":"Hạ lamen nghiêng 45 độ dễ làm vỡ kính hơn là thả thẳng xuống","en":"Lowering the coverslip at 45 degrees breaks glass more easily","loi":{"vi":"Hạ nghiêng giúp đẩy bọt khí ra ngoài. Con đọc từng bước và nghĩ xem ai hay vật gì có thể bị hại.","en":"Lowering it at a slant pushes air bubbles out. Read each step and ask who or what could be harmed."}},
            {"vi":"Đặt mảnh biểu bì mỏng làm kính hiển vi không lấy nét được","en":"Placing a thin onion strip stops the microscope from focusing","loi":{"vi":"Mẫu mỏng thì ánh sáng dễ đi qua. Con đọc từng bước và nghĩ xem ai hay vật gì có thể bị hại.","en":"Light passes through a thin sample easily. Read each step and ask who or what could be harmed."}}],
          {"vi":"Tuyệt đối không chỉnh gương kính hiển vi hứng trực tiếp ánh nắng Mặt Trời vì ánh sáng mạnh tập trung qua thấu kính có thể gây tổn thương mắt. Chỉ dùng ánh sáng tán xạ hoặc đèn kính.","en":"Never aim a microscope mirror at direct sunlight because intense light focused through lenses can damage the eyes. Use indirect ambient light or a microscope lamp."},
          {"loai":"day","o":[{"vi":"Nhỏ giọt nước lên lam kính","en":"Add water drop on slide"},{"vi":"Đặt mảnh biểu bì mỏng","en":"Place thin onion skin"},{"vi":"Hạ lamen nghiêng 45 độ","en":"Lower coverslip at 45 degrees"},{"vi":"Chỉnh gương hứng nắng trực tiếp","en":"Aim mirror at direct sunlight"}],"alt":{"vi":"Sơ đồ bốn bước: Nhỏ giọt nước lên lam kính → Đặt mảnh biểu bì mỏng → Hạ lamen nghiêng 45 độ → Chỉnh gương hứng nắng trực tiếp","en":"Four-step flow: Add water drop on slide → Place thin onion skin → Lower coverslip at 45 degrees → Aim mirror at direct sunlight"}}),
        q("b6-lc-slide-tt2", "b6-lab-cells", 0,
          {"vi":"Trong giờ thực hành làm tiêu bản, Nam lỡ tay làm rơi lamen thuỷ tinh xuống bàn khiến nó vỡ thành nhiều mảnh sắc. Nam cần làm gì ngay lúc đó?","en":"During slide prep in lab, Nam accidentally drops a glass coverslip and it shatters into sharp pieces on the table. What should Nam do right away?"},
          {"vi":"Lùi ra an toàn và báo ngay thầy cô dọn mảnh thuỷ tinh vỡ","en":"Step back safely and tell the teacher immediately to clean up"},
          [{"vi":"Dùng ngón tay nhặt nhanh các mảnh kính vỡ bỏ vào thùng rác","en":"Pick up the broken glass pieces quickly with bare fingers","loi":{"vi":"Mảnh lamen thuỷ tinh rất mỏng và sắc, nhặt bằng tay trần dễ bị đứt tay chảy máu; cần để thầy cô xử lí.","en":"Coverslip glass is razor-thin and sharp, so bare fingers can be cut badly; let the teacher handle it."}},
            {"vi":"Dùng quyển vở gạt nhanh các mảnh vỡ xuống sàn để khỏi vướng bàn","en":"Sweep the glass shards onto the floor with a notebook","loi":{"vi":"Gạt mảnh vỡ xuống sàn khiến mảnh thuỷ tinh văng xa và dễ gây đứt chân cho các bạn trong phòng.","en":"Sweeping shards onto the floor scatters glass and risks cutting classmates' feet."}},
            {"vi":"Chọn một mảnh lamen vỡ còn lớn đặt tiếp lên tiêu bản để soi","en":"Use one larger broken piece on the slide to finish viewing","loi":{"vi":"Dùng mảnh kính vỡ vừa dễ làm đứt tay khi thao tác vừa có thể làm trầy xước vật kính.","en":"Handling broken glass risks cutting your fingers and can scratch the microscope objective lens."}}],
          {"vi":"Lamen rất mỏng và sắc nhọn. Khi làm vỡ, học sinh không tự nhặt bằng tay hay gạt xuống sàn mà phải báo ngay thầy cô dùng dụng cụ chuyên dụng dọn sạch an toàn.","en":"Coverslips are very thin and sharp. When one breaks, students must not pick it up or brush it onto the floor; immediately notify the teacher to clean it up safely."}),
        q("b6-lc-organisms-tt1", "b6-lab-cells", 3,
          {"vi":"Bảng ghi đặc điểm ba mẫu sinh vật quan sát được dưới kính hiển vi trong giờ thực hành. Những mẫu nào là cơ thể đơn bào?","en":"The table lists traits of three organisms viewed under a microscope during lab. Which samples are unicellular organisms?"},
          {"vi":"Mẫu 1 và mẫu 3","en":"Sample 1 and Sample 3"},
          [{"vi":"Chỉ có mẫu 1","en":"Only Sample 1","loi":{"vi":"Cách di chuyển bằng roi hay chân giả không loại trừ cơ thể đơn bào; hãy kiểm tra lại cột số tế bào của cả ba mẫu.","en":"Moving by a flagellum or pseudopod does not exclude unicellular organisms; recheck the cell-count column."}},
            {"vi":"Chỉ có mẫu 2","en":"Only Sample 2","loi":{"vi":"Cơ thể gồm nhiều tế bào là cơ thể đa bào, không phải đơn bào; hãy đọc kĩ tên gọi đơn bào.","en":"An organism made of many cells is multicellular, not unicellular; review what unicellular means."}},
            {"vi":"Cả ba mẫu","en":"All three samples","loi":{"vi":"Không phải mọi vật quan sát dưới kính hiển vi đều là cơ thể đơn bào; hãy đối chiếu cột số tế bào.","en":"Not everything viewed under a microscope is unicellular; check the cell-count column."}}],
          {"vi":"Cơ thể đơn bào chỉ cấu tạo từ 1 tế bào. Theo bảng, mẫu 1 và mẫu 3 đều có 1 tế bào nên là đơn bào, còn mẫu 2 có nhiều tế bào nên là đa bào.","en":"A unicellular organism consists of just 1 cell. In the table, Sample 1 and Sample 3 each have 1 cell, whereas Sample 2 has many cells and is multicellular."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Sample"},{"vi":"Số TB","en":"Cells"},{"vi":"Di chuyển","en":"Movement"}],"hang":[[{"vi":"Mẫu 1","en":"Sample 1"},{"vi":"1 tế bào","en":"1 cell"},{"vi":"Bằng roi","en":"Flagellum"}],[{"vi":"Mẫu 2","en":"Sample 2"},{"vi":"Nhiều TB","en":"Many"},{"vi":"Đứng yên","en":"Still"}],[{"vi":"Mẫu 3","en":"Sample 3"},{"vi":"1 tế bào","en":"1 cell"},{"vi":"Chân giả","en":"Pseudopod"}]],"alt":{"vi":"Bảng ba mẫu sinh vật: Mẫu 1 gồm 1 tế bào di chuyển bằng roi, Mẫu 2 gồm nhiều tế bào đứng yên, Mẫu 3 gồm 1 tế bào di chuyển bằng chân giả","en":"Table of three organisms: Sample 1 has 1 cell moving by flagellum, Sample 2 has many cells and stays still, Sample 3 has 1 cell moving by pseudopod"}}),
        q("b6-lc-organisms-tt2", "b6-lab-cells", 1,
          {"vi":"Soi giọt nước ao, Linh thấy một sinh vật nhỏ di chuyển chỉ gồm đúng một tế bào nên bảo đó chắc là tế bào rời ra từ con cá chứ không phải cơ thể sống độc lập. Linh hiểu sai ở đâu?","en":"Viewing pond water, Linh sees a tiny moving single-celled organism and says it must be a loose cell from a fish rather than an independent living organism. Where is Linh wrong?"},
          {"vi":"Một tế bào vẫn có thể là cơ thể đơn bào sống độc lập","en":"A single cell can be a complete, independent unicellular organism"},
          [{"vi":"Tế bào rời từ con cá vẫn tự bơi và lớn thành cá mới","en":"A loose fish cell can swim around and grow into new fish","loi":{"vi":"Một tế bào tách rời khỏi cơ thể đa bào như cá không thể tự sống độc lập lâu dài như sinh vật đơn bào.","en":"A single cell detached from a multicellular animal like a fish cannot live independently like a unicellular organism."}},
            {"vi":"Trong nước ao chỉ có sinh vật đa bào, không có đơn bào","en":"Pond water contains only multicellular life, never single-celled life","loi":{"vi":"Nước ao tự nhiên có rất nhiều sinh vật đơn bào như trùng giày, trùng roi xanh hay tảo đơn bào.","en":"Natural pond water hosts many unicellular organisms such as Paramecium, Euglena, and unicellular algae."}},
            {"vi":"Sinh vật di chuyển được phải có chân hoặc vây gồm nhiều tế bào","en":"Any moving organism must have multicellular legs or fins","loi":{"vi":"Nhiều cơ thể đơn bào vẫn tự di chuyển nhờ roi bơi, lông bơi hoặc chân giả ngay trên một tế bào duy nhất.","en":"Many unicellular organisms move using a flagellum, cilia, or pseudopods on their single cell."}}],
          {"vi":"Cơ thể đơn bào như trùng giày, trùng roi, trùng biến hình chỉ gồm một tế bào nhưng vẫn thực hiện đủ mọi hoạt động sống (trao đổi chất, di chuyển, sinh sản) như một cơ thể độc lập.","en":"Unicellular organisms such as Paramecium, Euglena, or Amoeba consist of one cell yet carry out all life functions—feeding, moving, and reproducing—as complete independent organisms."}),
        q("b6-or-cells-tt1", "b6-organisms", 1,
          {"vi":"Bảng dưới đây liệt kê bốn sinh vật cùng nơi sống quen thuộc của chúng. Sinh vật nào trong bảng là cơ thể đa bào?","en":"The table lists four organisms along with their common habitats. Which organism in the table is a multicellular organism?"},
          {"vi":"Cây rêu","en":"Moss"},
          [{"vi":"Trùng roi xanh","en":"Euglena","loi":{"vi":"Trùng roi xanh có lục lạp nhưng cơ thể chỉ gồm một tế bào duy nhất; hãy tìm sinh vật gồm nhiều tế bào.","en":"Euglena has chloroplasts, yet its body consists of only one cell; look for an organism with many cells."}},
            {"vi":"Nấm men","en":"Yeast","loi":{"vi":"Khác với nấm rơm hay nấm hương, nấm men là sinh vật đơn bào chỉ gồm một tế bào.","en":"Unlike mushrooms, yeast is a unicellular fungus made of just one cell."}},
            {"vi":"Vi khuẩn lam","en":"Cyanobacteria","loi":{"vi":"Vi khuẩn lam là sinh vật nhân sơ đơn bào; nơi sống dưới nước hay trên cạn không quyết định đơn bào hay đa bào.","en":"Cyanobacteria are unicellular prokaryotes; habitat does not determine whether an organism is multicellular."}}],
          {"vi":"Cây rêu là thực vật đa bào gồm nhiều tế bào phối hợp với nhau. Trùng roi xanh, nấm men và vi khuẩn lam đều là cơ thể đơn bào. Cột nơi sống là thông tin thừa.","en":"Moss is a multicellular plant made of many coordinated cells. Euglena, yeast, and cyanobacteria are all unicellular organisms. The habitat column is extra information."},
          {"loai":"bang","cot":[{"vi":"Sinh vật","en":"Organism"},{"vi":"Nơi sống","en":"Habitat"}],"hang":[[{"vi":"Trùng roi xanh","en":"Euglena"},{"vi":"Ao hồ","en":"Pond"}],[{"vi":"Nấm men","en":"Yeast"},{"vi":"Vỏ quả chín","en":"Ripe fruit"}],[{"vi":"Cây rêu","en":"Moss"},{"vi":"Tường ẩm","en":"Damp wall"}],[{"vi":"Vi khuẩn lam","en":"Cyanobacteria"},{"vi":"Nước ngọt","en":"Freshwater"}]],"alt":{"vi":"Bảng bốn sinh vật và nơi sống: Trùng roi xanh ở ao hồ, Nấm men ở vỏ quả chín, Cây rêu ở tường ẩm, Vi khuẩn lam ở nước ngọt","en":"Table of four organisms and habitats: Euglena in pond, Yeast on ripe fruit, Moss on damp wall, Cyanobacteria in freshwater"}}),
        q("b6-or-cells-tt2", "b6-organisms", 3,
          {"vi":"Thấy con kiến rất nhỏ, chỉ dài vài mi-li-mét, Hùng bảo con kiến chắc chắn là cơ thể đơn bào vì sinh vật đa bào phải to như chó hay cây xanh. Hùng hiểu sai ở đâu?","en":"Seeing a tiny ant only a few millimetres long, Hung says an ant must be unicellular because multicellular organisms have to be large like dogs or trees. Where is Hung wrong?"},
          {"vi":"Đơn bào hay đa bào theo số tế bào, kiến có nhiều tế bào","en":"Cell count defines unicellular vs. multicellular; an ant has many cells"},
          [{"vi":"Con kiến là đơn bào nhưng có vỏ cứng nên mắt thấy được","en":"An ant is indeed unicellular with a hard shell visible to eyes","loi":{"vi":"Con kiến có đầu, ngực, bụng, chân, râu và các cơ quan bên trong nên được cấu tạo từ rất nhiều tế bào.","en":"An ant has a head, thorax, abdomen, legs, antennae, and internal organs made of countless cells."}},
            {"vi":"Mọi sinh vật thấy bằng mắt thường đều là đa bào không ngoại lệ","en":"Every organism visible to bare eyes is multicellular without exception","loi":{"vi":"Tiêu chí phân biệt là số lượng tế bào cấu tạo nên cơ thể, không dựa vào kích thước nhìn thấy.","en":"The criterion is the number of cells making up the body, not simply visible size."}},
            {"vi":"Chỉ thực vật đa bào mới nhỏ, còn động vật đa bào phải lớn","en":"Only multicellular plants are tiny; multicellular animals must be big","loi":{"vi":"Nhiều động vật rất nhỏ như kiến, muỗi, bọ chét vẫn là cơ thể đa bào gồm hàng nghìn đến hàng triệu tế bào.","en":"Many tiny animals like ants, mosquitoes, and fleas are multicellular with thousands to millions of cells."}}],
          {"vi":"Đơn bào hay đa bào phân biệt theo số tế bào (1 hay nhiều tế bào), không theo kích thước. Con kiến tuy nhỏ nhưng có nhiều cơ quan cấu tạo từ rất nhiều tế bào.","en":"Unicellular and multicellular organisms are defined by cell count (one vs. many), not body size. Though tiny, an ant has organs built from many cells."}),
        q("b6-or-levels-tt1", "b6-organisms", 0,
          {"vi":"Sơ đồ biểu diễn các cấp độ tổ chức trong hệ tiêu hoá người từ nhỏ đến lớn. Bộ phận nào thích hợp điền vào dấu \"?\" để đúng cấp độ cơ quan?","en":"The flow shows levels of organisation in the human digestive system from smallest to largest. Which part fits \"?\" to represent the organ level?"},
          {"vi":"Ruột non","en":"Small intestine"},
          [{"vi":"Cơ thể người","en":"Human body","loi":{"vi":"Cơ thể là cấp độ cao nhất, lớn hơn cả hệ cơ quan; cần chọn cấp độ nằm giữa mô và hệ cơ quan.","en":"The whole organism is the highest level, above an organ system; pick the level between tissue and system."}},
            {"vi":"Mô cơ trơn","en":"Smooth muscle tissue","loi":{"vi":"Mô cơ trơn vẫn ở cấp độ mô chứ chưa phải tập hợp nhiều mô tạo thành một cơ quan hoàn chỉnh.","en":"Smooth muscle tissue is still at the tissue level rather than a complete organ built from multiple tissues."}},
            {"vi":"Hệ tuần hoàn","en":"Circulatory system","loi":{"vi":"Hệ tuần hoàn là một hệ cơ quan khác, không phải cơ quan nằm trong hệ tiêu hoá.","en":"The circulatory system is a different organ system, not an organ inside the digestive system."}}],
          {"vi":"Các cấp độ tổ chức lần lượt là: tế bào → mô → cơ quan → hệ cơ quan → cơ thể. Trong hệ tiêu hoá, ruột non là một cơ quan do nhiều loại mô tạo thành.","en":"Organisation levels run cell → tissue → organ → organ system → organism. Inside the digestive system, the small intestine is an organ made of several tissues."},
          {"loai":"day","o":[{"vi":"Tế bào biểu bì ruột","en":"Intestinal cell"},{"vi":"Mô biểu bì","en":"Epithelial tissue"},{"vi":"?","en":"?"},{"vi":"Hệ tiêu hoá","en":"Digestive system"}],"alt":{"vi":"Sơ đồ bốn cấp độ: Tế bào biểu bì ruột → Mô biểu bì → dấu hỏi → Hệ tiêu hoá","en":"Four-level flow: Intestinal cell → Epithelial tissue → question mark → Digestive system"}}),
        q("b6-or-levels-tt2", "b6-organisms", 2,
          {"vi":"Mai sắp xếp các bộ phận của cây xoài theo thứ tự cấp độ tổ chức từ nhỏ đến lớn như sơ đồ dưới đây. Sơ đồ của Mai sai ở đâu?","en":"Mai arranged parts of a mango tree from smallest to largest level of organisation as shown below. Where is Mai's diagram wrong?"},
          {"vi":"Mô lá nhỏ hơn lá xoài nên Mô lá phải đứng trước","en":"Leaf tissue is smaller than the leaf organ, so it comes first"},
          [{"vi":"Hệ chồi nhỏ hơn lá xoài nên phải đứng trước Tế bào lá","en":"The shoot system is smaller than a leaf and belongs first","loi":{"vi":"Hệ chồi gồm thân, cành, lá, hoa, quả nên là cấp độ hệ cơ quan lớn hơn từng chiếc lá riêng lẻ.","en":"The shoot system includes stems, branches, leaves, and flowers, so it is a larger level than a single leaf."}},
            {"vi":"Thực vật không có mô mà đi thẳng từ tế bào lên hệ chồi","en":"Plants lack the tissue level and go straight from cell to shoot","loi":{"vi":"Cơ thể thực vật vẫn có đủ các cấp độ tế bào, mô, cơ quan và hệ cơ quan.","en":"Plants still have all levels: cell, tissue, organ, and organ system."}},
            {"vi":"Tế bào lá lớn hơn mô lá vì lá chỉ có một tế bào","en":"A leaf cell is larger than leaf tissue since a leaf has one cell","loi":{"vi":"Một mô được tập hợp từ rất nhiều tế bào giống nhau, nên tế bào luôn là cấp độ nhỏ hơn mô.","en":"A tissue is a group of many similar cells, so a cell is always a smaller level than a tissue."}}],
          {"vi":"Nhiều tế bào giống nhau tập hợp thành mô (mô lá), nhiều mô phối hợp tạo thành cơ quan (lá xoài), nhiều cơ quan hợp thành hệ cơ quan (hệ chồi). Vì vậy Mô lá phải đứng trước Lá xoài.","en":"Many similar cells form a tissue (leaf tissue), tissues combine to form an organ (mango leaf), and organs form an organ system (shoot system). Thus leaf tissue comes before mango leaf."},
          {"loai":"day","o":[{"vi":"Tế bào lá","en":"Leaf cell"},{"vi":"Lá xoài","en":"Mango leaf"},{"vi":"Mô lá","en":"Leaf tissue"},{"vi":"Hệ chồi","en":"Shoot system"}],"alt":{"vi":"Sơ đồ bốn cấp độ cây xoài: Tế bào lá → Lá xoài → Mô lá → Hệ chồi","en":"Four-level mango tree flow: Leaf cell → Mango leaf → Leaf tissue → Shoot system"}}),
        q("b6-cf-ranks-tt1", "b6-classification", 2,
          {"vi":"Quang vẽ sơ đồ bảy bậc phân loại sinh vật theo thứ tự từ lớn đến nhỏ lên thẻ ôn tập. Sơ đồ của Quang sai ở đâu?","en":"Quang drew the seven taxonomic ranks from largest to smallest on a study card. Where is Quang's diagram wrong?"},
          {"vi":"Bộ là bậc lớn hơn Họ nên Bộ phải đứng trước Họ","en":"Order is larger than Family, so Order must come before Family"},
          [{"vi":"Loài là bậc lớn nhất nên phải đảo ngược toàn bộ sơ đồ","en":"Species is the largest rank, so the whole chain is reversed","loi":{"vi":"Giới là bậc lớn nhất, loài là bậc nhỏ nhất. Con đọc lại từng cặp bậc trong hình.","en":"Kingdom is the largest rank and species the smallest. Read each pair of ranks again."}},
            {"vi":"Lớp lớn hơn Ngành nên Lớp phải đứng trước Ngành","en":"Class is larger than Phylum, so Class must come before Phylum","loi":{"vi":"Một ngành gồm nhiều lớp, nên Ngành đứng trước Lớp là đúng thứ tự từ lớn đến nhỏ.","en":"One phylum contains multiple classes, so Phylum before Class is already in largest-to-smallest order."}},
            {"vi":"Loài lớn hơn Chi nên Loài phải đứng trước Chi","en":"Species is larger than Genus, so Species must come before Genus","loi":{"vi":"Một chi gồm nhiều loài có họ hàng gần nhau, nên Chi luôn lớn hơn Loài.","en":"One genus contains closely related species, so Genus is always larger than Species."}}],
          {"vi":"Thứ tự đúng từ lớn đến nhỏ của bảy bậc phân loại là: Giới → Ngành → Lớp → Bộ → Họ → Chi → Loài. Vì một bộ gồm nhiều họ nên Bộ phải đứng trước Họ.","en":"The correct order from largest to smallest is Kingdom → Phylum → Class → Order → Family → Genus → Species. Since an order contains families, Order comes before Family."},
          {"loai":"day","o":[{"vi":"Giới","en":"Kingdom"},{"vi":"Ngành → Lớp","en":"Phylum → Class"},{"vi":"Họ → Bộ","en":"Family → Order"},{"vi":"Chi → Loài","en":"Genus → Species"}],"alt":{"vi":"Sơ đồ bậc phân loại: Giới → Ngành → Lớp → Họ → Bộ → Chi → Loài","en":"Taxonomic rank chain: Kingdom → Phylum → Class → Family → Order → Genus → Species"}}),
        q("b6-cf-ranks-tt2", "b6-classification", 0,
          {"vi":"Bảng ghi tên khoa học của bốn cây trong vườn. Bốn cây này thuộc mấy chi?","en":"The table gives the scientific names of four garden plants. How many genera do they belong to?"},
          {"vi":"3 chi","en":"3 genera"},
          [{"vi":"4 chi","en":"4 genera","loi":{"vi":"Bốn cây là bốn loài. Con xem trong tên khoa học, từ nào là tên chi.","en":"Four plants are four species. Which word in a scientific name is the genus?"}},
            {"vi":"2 chi","en":"2 genera","loi":{"vi":"Con gạch chân tên chi ở từng dòng rồi đếm các tên khác nhau.","en":"Underline the genus name in each row, then count the different ones."}},
            {"vi":"1 chi","en":"1 genus","loi":{"vi":"Cùng là cây thì cùng giới, chưa chắc cùng chi. Con xem lại từ đầu tiên của mỗi tên.","en":"All plants share a kingdom, but not always a genus. Look at the first word of each name."}}],
          {"vi":"Từ đầu của tên khoa học là tên chi. Bưởi và quýt cùng chi Citrus; xoài thuộc chi Mangifera; lúa thuộc chi Oryza. Có 3 chi.","en":"The first word of a scientific name is the genus. Pomelo and mandarin are both Citrus; mango is Mangifera; rice is Oryza. That makes 3 genera."},
          {"loai":"bang","cot":[{"vi":"Cây","en":"Plant"},{"vi":"Tên khoa học","en":"Scientific name"}],"hang":[[{"vi":"Bưởi","en":"Pomelo"},{"vi":"Citrus maxima","en":"Citrus maxima"}],[{"vi":"Xoài","en":"Mango"},{"vi":"Mangifera indica","en":"Mangifera indica"}],[{"vi":"Quýt","en":"Mandarin"},{"vi":"Citrus reticulata","en":"Citrus reticulata"}],[{"vi":"Lúa","en":"Rice"},{"vi":"Oryza sativa","en":"Oryza sativa"}]],"alt":{"vi":"Bảng hai cột: bưởi, Citrus maxima; xoài, Mangifera indica; quýt, Citrus reticulata; lúa, Oryza sativa.","en":"Two-column table: pomelo, Citrus maxima; mango, Mangifera indica; mandarin, Citrus reticulata; rice, Oryza sativa."}}),
        q("b6-cf-kingdoms-tt1", "b6-classification", 3,
          {"vi":"Bảng mô tả cấu tạo tế bào của bốn sinh vật thường gặp. Sinh vật nào thuộc giới Nguyên sinh?","en":"The table describes the cellular structure of four common organisms. Which organism belongs to the Protista kingdom?"},
          {"vi":"Trùng giày","en":"Paramecium"},
          [{"vi":"Vi khuẩn sữa","en":"Yogurt bacteria","loi":{"vi":"Sinh vật đơn bào nhân sơ thuộc giới Khởi sinh, khác với sinh vật đơn bào nhân thực.","en":"Unicellular prokaryotes belong to the Monera kingdom, distinct from unicellular eukaryotes."}},
            {"vi":"Nấm rơm","en":"Straw fungus","loi":{"vi":"Nấm đa bào sống dị dưỡng bằng cách hấp thụ chất hữu cơ thuộc giới Nấm.","en":"Multicellular heterotrophic fungi that absorb organic matter belong to the Fungi kingdom."}},
            {"vi":"Rêu tường","en":"Wall moss","loi":{"vi":"Sinh vật đa bào nhân thực có lục lạp tự quang hợp thuộc giới Thực vật.","en":"Multicellular eukaryotes with chloroplasts that photosynthesise belong to the Plantae kingdom."}}],
          {"vi":"Giới Nguyên sinh gồm phần lớn các sinh vật đơn bào nhân thực như trùng giày. Vi khuẩn sữa thuộc giới Khởi sinh (nhân sơ), nấm rơm thuộc giới Nấm, còn rêu tường thuộc giới Thực vật.","en":"Protista consists mostly of unicellular eukaryotes such as Paramecium. Yogurt bacteria belong to Monera (prokaryotic), straw fungus to Fungi, and wall moss to Plantae."},
          {"loai":"bang","cot":[{"vi":"Sinh vật","en":"Organism"},{"vi":"Cấu tạo chính","en":"Main traits"}],"hang":[[{"vi":"Trùng giày","en":"Paramecium"},{"vi":"1 TB nhân thực","en":"1 euk. cell"}],[{"vi":"Vi khuẩn sữa","en":"Yogurt bact."},{"vi":"1 TB nhân sơ","en":"Prokaryote"}],[{"vi":"Nấm rơm","en":"Straw fungus"},{"vi":"Đa bào, hệ sợi","en":"Multi, hyphae"}],[{"vi":"Rêu tường","en":"Wall moss"},{"vi":"Đa bào lục lạp","en":"Multi, green"}]],"alt":{"vi":"Bảng bốn sinh vật: Trùng giày 1 TB nhân thực, Vi khuẩn sữa 1 TB nhân sơ, Nấm rơm đa bào hệ sợi, Rêu tường đa bào có lục lạp","en":"Table of four organisms: Paramecium 1 eukaryotic cell, Yogurt bacteria prokaryote, Straw fungus multicellular hyphae, Wall moss multicellular with chloroplasts"}}),
        q("b6-cf-kingdoms-tt2", "b6-classification", 1,
          {"vi":"Khi đi dã ngoại, nhóm học sinh thấy một sinh vật trên đất ẩm và chỉ ghi lại hai ý: \"đa bào\" và \"nhân thực\". Nhóm đã đủ thông tin để xếp nó vào giới Thực vật chưa?","en":"On a field trip, students find an organism on damp soil and note only \"multicellular\" and \"eukaryotic\". Do they have enough data to place it in the Plantae kingdom?"},
          {"vi":"Chưa đủ, cần biết thêm cách dinh dưỡng và có lục lạp hay không","en":"Not enough; must check its nutrition and whether it has chloroplasts"},
          [{"vi":"Đủ rồi, trên đất ẩm chỉ có thực vật là đa bào","en":"Enough, since only plants are multicellular on damp soil","loi":{"vi":"Trên đất ẩm có cả nấm, giun đất hay côn trùng đều là sinh vật đa bào nhân thực.","en":"Damp soil also hosts fungi, earthworms, and insects, which are all multicellular eukaryotes."}},
            {"vi":"Đủ rồi, mọi sinh vật đa bào nhân thực đều thuộc giới Thực vật","en":"Enough, since all multicellular eukaryotes belong to Plantae","loi":{"vi":"Cả ba giới Nấm, Thực vật và Động vật đều có sinh vật đa bào nhân thực; cần thêm đặc điểm phân biệt.","en":"Fungi, Plantae, and Animalia all include multicellular eukaryotes; another trait is needed."}},
            {"vi":"Chưa đủ, chỉ cần đo chiều cao là xếp giới được ngay","en":"Not enough; measuring the organism's height settles its kingdom","loi":{"vi":"Chiều cao không phân biệt được nấm, cây nhỏ hay động vật; hãy nghĩ tới cách lấy thức ăn và lục lạp.","en":"Height cannot separate fungi, small plants, and animals; think about nutrition and chloroplasts."}}],
          {"vi":"Nấm, Thực vật và Động vật đều có sinh vật đa bào nhân thực. Để xác định có phải giới Thực vật không, cần biết thêm sinh vật có lục lạp để tự dưỡng (quang hợp) hay sống dị dưỡng.","en":"Fungi, Plantae, and Animalia all contain multicellular eukaryotes. Identifying Plantae requires checking whether the organism has chloroplasts for autotrophic photosynthesis or is heterotrophic."}),
        q("b6-cf-key-tt1", "b6-classification", 1,
          {"vi":"Trong bốn loài ở vườn gồm ốc sên, kiến, chim sẻ và thằn lằn, nhánh khoá lưỡng phân dưới đây dẫn tới loài nào?","en":"Among four garden animals—snail, ant, sparrow, and lizard—which animal does this dichotomous key branch identify?"},
          {"vi":"Thằn lằn","en":"Lizard"},
          [{"vi":"Ốc sên","en":"Snail","loi":{"vi":"Ốc sên di chuyển bằng thân mềm và không có chân; hãy kiểm tra ngay đặc điểm đầu tiên của nhánh khoá.","en":"A snail glides on a soft muscular foot without legs; recheck the first trait in the branch."}},
            {"vi":"Kiến","en":"Ant","loi":{"vi":"Kiến là côn trùng có sáu chân và vỏ cứng, không có da vảy khô hay bốn chân.","en":"An ant is an insect with six legs and a hard exoskeleton, not dry scaly skin or four legs."}},
            {"vi":"Chim sẻ","en":"Sparrow","loi":{"vi":"Chim sẻ có lông vũ và hai chân, không khớp với đặc điểm da vảy khô và bốn chân.","en":"A sparrow has feathers and two legs, which does not match dry scaly skin and four legs."}}],
          {"vi":"Trong bốn loài, ốc sên không có chân; chim sẻ có lông vũ và hai chân; kiến có sáu chân; chỉ thằn lằn có đủ các đặc điểm: có chân, da vảy khô và bốn chân.","en":"Among the four, the snail lacks legs, the sparrow has feathers and two legs, and the ant has six legs; only the lizard has legs, dry scaly skin, and four legs."},
          {"loai":"day","o":[{"vi":"Có chân","en":"Has legs"},{"vi":"Da có vảy khô","en":"Dry scaly skin"},{"vi":"Có bốn chân","en":"Has four legs"}],"alt":{"vi":"Nhánh khoá lưỡng phân: Có chân → Da có vảy khô → Có bốn chân","en":"Dichotomous key branch: Has legs → Dry scaly skin → Has four legs"}}),
        q("b6-cf-key-tt2", "b6-classification", 3,
          {"vi":"Để lập khoá lưỡng phân cho bốn loài cá chép, rùa nước, vịt trời và thỏ trắng, Vy chia bước đầu thành hai nhóm: \"Sống dưới nước\" và \"Sống trên cạn\". Cách chia của Vy sai ở đâu?","en":"To make a dichotomous key for carp, water turtle, wild duck, and white rabbit, Vy splits them first into \"Lives in water\" and \"Lives on land\". Where is Vy's mistake?"},
          {"vi":"Rùa nước và vịt trời sống cả hai nơi nên hai nhóm trùng nhau","en":"Water turtles and ducks use both habitats, so the groups overlap"},
          [{"vi":"Khoá lưỡng phân chỉ dùng cho thực vật, không lập được cho động vật","en":"Dichotomous keys work only for plants and never for animals","loi":{"vi":"Khoá lưỡng phân dùng được cho mọi nhóm sinh vật miễn là chọn cặp đặc điểm phân chia rõ ràng.","en":"Dichotomous keys work for any group of organisms as long as the chosen traits divide them cleanly."}},
            {"vi":"Bước đầu luôn phải chia bốn loài thành hai nhóm hai loài","en":"The first split must always divide four species into two pairs","loi":{"vi":"Một nhánh có thể tách 1 loài với 3 loài; điều bắt buộc là mỗi loài chỉ rơi vào đúng một nhánh.","en":"A split can separate 1 species from 3; what matters is that each species fits cleanly into only one branch."}},
            {"vi":"Bốn loài có lông và vảy khác nhau nên không xếp chung khoá","en":"These four animals have different coverings so they cannot share a key","loi":{"vi":"Sự khác biệt rõ ràng về vảy, mai, lông vũ hay lông mao chính là cơ sở tốt để lập khoá lưỡng phân.","en":"Clear differences in scales, shells, feathers, or fur are actually great traits for building a dichotomous key."}}],
          {"vi":"Cặp đặc điểm trong khoá lưỡng phân phải đối lập rõ ràng để mỗi loài chỉ thuộc một nhánh. Rùa nước và vịt trời sống cả dưới nước lẫn trên cạn nên cách chia bị trùng.","en":"Traits in a dichotomous key must be mutually exclusive so each species fits one branch. Water turtles and wild ducks live in both water and on land, making this split invalid."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { sinhhoc6: KL.sinhhoc6UngDung1Drills };
})(typeof window === 'undefined' ? globalThis : window);
