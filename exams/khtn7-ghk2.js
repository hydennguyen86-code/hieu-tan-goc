/* ==========================================================================
   Ôn giữa học kỳ 2 — Khoa học tự nhiên 7 (Kết nối tri thức, Bài 18–27)
   20 câu trắc nghiệm (7 điểm) + 3 bài tự luận (3 điểm) · 60 phút.
   Nguồn tham khảo: SGK Khoa học tự nhiên 7 — Bộ Kết nối tri thức với cuộc sống
   (NXB Giáo dục Việt Nam), Chương VI Từ (Bài 18–20, tr. 88–99) &
   Chương VII Trao đổi chất và chuyển hoá năng lượng (Bài 21–27, tr. 100–118).
   Bản quyền nội dung: 100% câu hỏi và hình SVG tự biên soạn mới cho lô LO-38,
   không sao chép từ đề tháng, đề cuối năm hay bài học trong REPO-GOC.
   ========================================================================== */
(function (root) {
  'use strict';
  var KL = root.KL;
  var T = KL.svg.t;

  function b(vi, en) { return { vi: vi, en: en }; }
  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: b(vi, en), feedback: b(fbVi, fbEn) };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, review, pVi, pEn, options, eVi, eEn, figure) {
    var x = {
      id: id,
      type: 'mcq',
      kind: kind,
      review: review,
      prompt: b(pVi, pEn),
      options: options,
      explain: b(eVi, eEn)
    };
    if (figure) x.figure = figure;
    return x;
  }
  function fig(svg, altVi, altEn) { return { svg: svg, alt: b(altVi, altEn) }; }

  function card360(inner, h) {
    return '<svg viewBox="0 0 360 ' + h + '" width="360" height="' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="6" y="6" width="348" height="' + (h - 12) + '" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
      inner + '</svg>';
  }

  /* Hình 1 (Câu 2): Thanh nam châm thẳng N–S và đường sức từ (không vẽ mũi tên) */
  var figMagnetField = fig((function () {
    var s = '';
    s += T(180, 30, 'Đường sức từ quanh nam châm', 'Field lines around a bar magnet', { size: 18, weight: 800, fill: '#0f172a' });
    s += '<path d="M126 104 C126 62, 234 62, 234 104" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="6 4"/>';
    s += '<path d="M126 140 C126 182, 234 182, 234 140" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="6 4"/>';
    s += '<rect x="110" y="104" width="70" height="36" fill="#ef4444" stroke="#991b1b" stroke-width="1.5"/>';
    s += '<rect x="180" y="104" width="70" height="36" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.5"/>';
    s += T(145, 129, 'N', '', { size: 20, weight: 800, fill: '#ffffff' });
    s += T(215, 129, 'S', '', { size: 20, weight: 800, fill: '#ffffff' });
    s += T(180, 74, '?', '', { size: 19, weight: 800, fill: '#b45309' });
    s += T(180, 202, 'Chiều đường sức từ bên ngoài?', 'Direction outside the magnet?', { size: 18, fill: '#334155' });
    return card360(s, 238);
  })(), 'Thanh nam châm thẳng gồm cực Bắc N màu đỏ và cực Nam S màu xanh lam, có hai đường cong nét đứt phía trên và dưới chưa ghi mũi tên.', 'A bar magnet with red North pole N and blue South pole S, with dashed field loops above and below without arrows.');

  /* Hình 2 (Câu 5): So sánh nam châm điện A (1 pin) và B (2 pin nối tiếp) */
  var figElectromagnetPins = fig((function () {
    var s = '';
    s += T(180, 30, 'Hai nam châm điện cùng số vòng', 'Two electromagnets, same turns', { size: 18, weight: 800, fill: '#0f172a' });
    // Khung A
    s += '<rect x="18" y="64" width="154" height="106" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>';
    s += T(95, 88, 'Hình A: 1 pin', '', { size: 18, weight: 700, fill: '#0369a1' });
    s += '<rect x="41" y="104" width="108" height="16" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="1.3"/>';
    for (var i = 0; i < 6; i++) {
      s += '<line x1="' + (53 + i * 16) + '" y1="100" x2="' + (53 + i * 16) + '" y2="124" stroke="#d97706" stroke-width="2.2"/>';
    }
    s += '<rect x="69" y="136" width="52" height="24" rx="4" fill="#fef08a" stroke="#ca8a04" stroke-width="1.4"/>';
    s += T(95, 154, '1,5 V', '', { size: 18, weight: 700, fill: '#854d0e' });
    // Khung B
    s += '<rect x="188" y="64" width="154" height="106" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>';
    s += T(265, 88, 'Hình B: 2 pin', '', { size: 18, weight: 700, fill: '#b45309' });
    s += '<rect x="211" y="104" width="108" height="16" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="1.3"/>';
    for (var j = 0; j < 6; j++) {
      s += '<line x1="' + (223 + j * 16) + '" y1="100" x2="' + (223 + j * 16) + '" y2="124" stroke="#d97706" stroke-width="2.2"/>';
    }
    s += '<rect x="206" y="136" width="54" height="24" rx="4" fill="#fef08a" stroke="#ca8a04" stroke-width="1.4"/>';
    s += '<rect x="270" y="136" width="54" height="24" rx="4" fill="#fef08a" stroke="#ca8a04" stroke-width="1.4"/>';
    s += T(233, 154, '1,5 V', '', { size: 18, weight: 700, fill: '#854d0e' });
    s += T(297, 154, '1,5 V', '', { size: 18, weight: 700, fill: '#854d0e' });
    s += T(180, 196, 'Lõi sắt non và số vòng dây như nhau', 'Same iron core and coil turns', { size: 18, fill: '#334155' });
    return card360(s, 232);
  })(), 'Hai sơ đồ nam châm điện có cùng lõi sắt non và 6 vòng dây: Hình A nối 1 pin 1,5 V; Hình B nối 2 pin 1,5 V.', 'Two electromagnet diagrams with identical soft iron cores and 6 coil turns: A uses one 1.5 V cell, B uses two 1.5 V cells.');

  /* Hình 3 (Câu 11): Lá cây bịt băng giấy đen ở giữa trước khi thử iodine */
  var figLeafStarch = fig((function () {
    var s = '';
    s += T(180, 30, 'Thí nghiệm lá bịt băng giấy đen', 'Leaf covered with black paper strip', { size: 18, weight: 800, fill: '#0f172a' });
    s += '<path d="M56 114 Q180 60 304 114 Q180 168 56 114 Z" fill="#86efac" stroke="#15803d" stroke-width="2"/>';
    s += '<line x1="56" y1="114" x2="304" y2="114" stroke="#166534" stroke-width="1.5"/>';
    s += '<rect x="142" y="74" width="76" height="80" fill="#1e293b" stroke="#0f172a" stroke-width="1.5"/>';
    s += T(180, 120, 'Bịt kín', '', { size: 18, weight: 700, fill: '#ffffff' });
    s += T(98, 120, '?', '', { size: 20, weight: 800, fill: '#14532d' });
    s += T(262, 120, '?', '', { size: 20, weight: 800, fill: '#14532d' });
    s += T(180, 190, 'Nhỏ dung dịch iodine lên phần ?', 'Add iodine solution to the ? parts', { size: 18, fill: '#334155' });
    return card360(s, 226);
  })(), 'Chiếc lá xanh bịt băng giấy đen ở phần giữa; hai phần hai bên không bị bịt ghi dấu hỏi.', 'A green leaf with a black paper strip covering the middle; the two uncovered sides are marked with question marks.');

  /* Hình 4 (Câu 17): Chuông thuỷ tinh kín chứa hạt đậu xanh đang nảy mầm và cốc nước vôi trong */
  var figSeedRespiration = fig((function () {
    var s = '';
    s += T(180, 30, 'Hạt nảy mầm trong chuông kín', 'Germinating seeds in sealed jar', { size: 18, weight: 800, fill: '#0f172a' });
    s += '<path d="M44 168 L44 98 A136 36 0 0 1 316 98 L316 168 Z" fill="#f1f5f9" stroke="#475569" stroke-width="2"/>';
    s += '<rect x="60" y="132" width="122" height="28" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>';
    s += T(121, 152, 'Hạt nảy mầm', '', { size: 18, weight: 700, fill: '#166534' });
    s += '<rect x="196" y="108" width="102" height="52" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>';
    s += T(247, 130, 'Nước vôi', '', { size: 18, weight: 700, fill: '#0369a1' });
    s += T(247, 152, 'trong (?)', '', { size: 18, weight: 700, fill: '#b45309' });
    s += T(180, 196, 'Sau vài giờ, nước vôi đổi ra sao?', 'After a few hours, what changes?', { size: 18, fill: '#334155' });
    return card360(s, 232);
  })(), 'Chuông thuỷ tinh kín đặt đĩa hạt đậu xanh đang nảy mầm cạnh một cốc nước vôi trong ghi dấu hỏi.', 'A sealed glass bell jar holding a dish of germinating mung beans next to a cup of clear limewater marked with a question mark.');

  var groups = [
    /* ══════════════════════════════════════════════════════════════════
       NHÓM 1: TỪ (6 câu)
       ══════════════════════════════════════════════════════════════════ */
    {
      title: b('Phần 1 · Từ trường, la bàn và nam châm điện', 'Part 1 · Magnetic fields, compasses, and electromagnets'),
      recap: [
        b('Bên ngoài thanh nam châm, đường sức từ đi ra từ cực Bắc (N) và đi vào cực Nam (S).', 'Outside a bar magnet, field lines leave the North (N) pole and enter the South (S) pole.'),
        b('Nam châm điện gồm ống dây, lõi sắt non và nguồn điện; tăng dòng điện làm lực từ mạnh hơn.', 'An electromagnet has a coil, soft iron core, and power source; higher current strengthens it.')
      ],
      items: [
        q('k7g2-1', 'explain', 'p7-magnet',
          'Vật liệu nào dưới đây là vật liệu có tính chất từ (bị nam châm hút mạnh)?',
          'Which material below is magnetic (strongly attracted by a magnet)?',
          [
            o('Thép', 'Steel', 'Thép là hợp kim của sắt nên có tính chất từ và bị nam châm hút mạnh.', 'Steel is an iron alloy, so it is a magnetic material.', true),
            o('Đồng', 'Copper', 'Đồng dẫn điện tốt nhưng không bị nam châm hút.', 'Copper conducts electricity well but is not attracted by magnets.'),
            o('Nhôm', 'Aluminium', 'Nhôm không phải vật liệu có tính chất từ nên nam châm không hút.', 'Aluminium is non-magnetic, so magnets do not attract it.'),
            o('Thuỷ tinh', 'Glass', 'Thuỷ tinh không có tính chất từ con nhé.', 'Glass is not a magnetic material.')
          ],
          'Sắt, thép, niken, côban là các vật liệu có tính chất từ; đồng, nhôm, thuỷ tinh không bị nam châm hút.',
          'Iron, steel, nickel, and cobalt are magnetic; copper, aluminium, and glass are not.'
        ),
        q('k7g2-2', 'explain', 'p7-magnet',
          'Ở bên ngoài thanh nam châm thẳng, đường sức từ có chiều như thế nào?',
          'Outside a bar magnet, what is the direction of the magnetic field lines?',
          [
            o('Đi ra từ cực Bắc (N), đi vào cực Nam (S)', 'Out of North (N) and into South (S)', 'Quy ước chiều đường sức từ bên ngoài nam châm đi từ N sang S.', 'Outside a magnet, field lines run from North to South.', true),
            o('Đi ra từ cực Nam (S), đi vào cực Bắc (N)', 'Out of South (S) and into North (N)', 'Con bị ngược chiều; bên ngoài nam châm đường sức đi ra từ cực Bắc (N).', 'That is reversed; outside the magnet, field lines leave the North pole.'),
            o('Đi thẳng song song từ cực trên xuống dưới', 'Straight parallel lines top to bottom', 'Đường sức từ của thanh nam châm là những đường cong nối giữa hai cực.', 'Bar magnet field lines are curved loops connecting the two poles.'),
            o('Chỉ tập trung ở phần giữa thanh nam châm', 'Concentrated only at the bar middle', 'Từ trường mạnh nhất ở hai cực nam châm, nơi đường sức dày nhất.', 'The field is strongest at the two poles, where lines are densest.')
          ],
          'Theo SGK KHTN 7, bên ngoài thanh nam châm, đường sức từ có chiều đi ra từ cực Bắc (N) và đi vào cực Nam (S).',
          'Outside a bar magnet, magnetic field lines point out of the North pole and into the South pole.',
          figMagnetField
        ),
        q('k7g2-3', 'real-world', 'p7-magnet',
          'Khi dùng la bàn xác định phương hướng lúc đi dã ngoại ở rừng Cúc Phương, con cần làm đúng điều nào?',
          'When using a compass during a field trip in Cuc Phuong forest, what should you do?',
          [
            o('Đặt la bàn nằm ngang, xa nam châm và sắt thép', 'Hold it flat, away from magnets and iron', 'Đặt ngang và tránh xa vật từ giúp kim chỉ đúng hướng Bắc – Nam.', 'Keeping it flat and away from magnetic objects ensures accurate direction.', true),
            o('Đặt sát chìa khoá sắt để giữ la bàn khỏi trượt', 'Place it beside iron keys to keep it steady', 'Vật bằng sắt làm lệch kim la bàn, cho kết quả sai hướng.', 'Iron objects deflect the compass needle and cause wrong readings.'),
            o('Cầm nghiêng la bàn để kim quay nhanh hơn nhiều', 'Tilt the compass so the needle spins faster', 'Nghiêng la bàn làm kim cọ vào vỏ, không thể quay tự do.', 'Tilting makes the needle rub against the case and stick.'),
            o('Đặt cạnh thanh nam châm để kim chỉ rõ hơn nữa', 'Place it beside a bar magnet for clarity', 'Từ trường thanh nam châm sẽ hút kim la bàn, không còn chỉ hướng Trái Đất.', 'A nearby magnet overrides Earth\'s magnetic field.')
          ],
          'Để đo đúng hướng địa lí, cần đặt la bàn nằm ngang, cách xa nam châm và các vật liệu có tính chất từ.',
          'For accurate navigation, keep the compass level and away from magnets and magnetic materials.'
        ),
        q('k7g2-4', 'explain', 'p7-electromagnet',
          'Cấu tạo của một nam châm điện đơn giản gồm các bộ phận chính nào?',
          'What are the main parts of a simple electromagnet?',
          [
            o('Ống dây dẫn, lõi sắt non và nguồn điện', 'A wire coil, soft iron core, and cell', 'Dòng điện qua ống dây làm lõi sắt non nhiễm từ mạnh.', 'Current in the coil magnetizes the soft iron core strongly.', true),
            o('Ống nhựa rỗng và hai thanh đồng thẳng', 'A hollow plastic tube and copper rods', 'Thiếu nguồn điện và lõi sắt non nên không tạo được từ trường mạnh.', 'Without current and a soft iron core, it cannot work as an electromagnet.'),
            o('Pin khô và một thanh thuỷ tinh trong', 'A dry cell and a clear glass rod', 'Thuỷ tinh không dẫn điện và không có tính chất từ con nhé.', 'Glass neither conducts electricity nor has magnetic properties.'),
            o('Nam châm vĩnh cửu và bóng đèn dây tóc', 'A permanent magnet and a small bulb', 'Nam châm điện tạo từ trường bằng dòng điện, không dùng nam châm vĩnh cửu.', 'Electromagnets use electric current, not a permanent magnet.')
          ],
          'Nam châm điện gồm ống dây dẫn quấn quanh lõi sắt non, hai đầu nối với nguồn điện.',
          'An electromagnet consists of a wire coil around a soft iron core connected to a power source.'
        ),
        q('k7g2-5', 'compute', 'p7-electromagnet',
          'Quan sát hai nam châm điện A và B có cùng lõi sắt non và số vòng dây. Khi đóng công tắc, nhận xét nào đúng?',
          'Compare electromagnets A and B with identical iron cores and coil turns. When closed, which statement is true?',
          [
            o('Nam châm B mạnh hơn, hút nhiều ghim hơn', 'Magnet B is stronger, lifts more clips', 'Tăng số pin làm dòng điện lớn hơn, nên lực từ nam châm B mạnh hơn.', 'Adding a second cell increases current, strengthening electromagnet B.', true),
            o('Cả hai nam châm hút số ghim bằng nhau', 'Both magnets attract the same clips', 'Số pin khác nhau làm cường độ dòng điện khác nhau nên lực từ không bằng nhau.', 'Different numbers of cells give different currents and magnetic strengths.'),
            o('Nam châm B mất từ tính vì nối hai pin', 'Magnet B loses magnetism with 2 cells', 'Hai pin mắc nối tiếp làm dòng điện mạnh lên chứ không làm mất từ tính.', 'Two cells in series increase current rather than removing magnetism.'),
            o('Nam châm A mạnh hơn, hút nhiều ghim hơn', 'Magnet A is stronger, lifts more clips', 'Nam châm A chỉ có 1 pin nên dòng điện yếu hơn nam châm B.', 'Electromagnet A has only 1 cell, so its current and force are weaker.')
          ],
          'Khi tăng nguồn điện (tăng số pin), dòng điện qua ống dây lớn hơn làm lực từ của nam châm điện mạnh hơn.',
          'Increasing the battery cells increases current through the coil, making the electromagnet stronger.',
          figElectromagnetPins
        ),
        q('k7g2-6', 'find-error', 'p7-electromagnet',
          'Bạn Minh nói: "Trong chuông điện, khi đã ngắt mạch hoàn toàn, nam châm điện vẫn hút chặt cần gõ." Minh sai ở đâu?',
          'Minh says: "In an electric bell, even when the circuit is completely off, the electromagnet still holds the striker." What is wrong?',
          [
            o('Ngắt điện thì lõi sắt non mất từ tính ngay', 'Without current, soft iron loses magnetism', 'Nhờ mất từ tính ngay khi ngắt điện mà cần gõ bật ra rồi gõ liên tục.', 'Losing magnetism when current stops lets the striker bounce back repeatedly.', true),
            o('Chuông điện không hề sử dụng nam châm điện', 'Electric bells never use electromagnets', 'Nam châm điện chính là bộ phận cơ bản tạo lực kéo cần gõ trong chuông điện.', 'The electromagnet is the core component that pulls the striker in an electric bell.'),
            o('Khi ngắt điện, nam châm điện hút mạnh gấp đôi', 'When turned off, the magnet pulls twice as hard', 'Không có dòng điện thì xung quanh ống dây không còn từ trường con nhé.', 'Without electric current, there is no magnetic field around the coil.'),
            o('Cần gõ làm bằng nhựa nên không bao giờ bị hút', 'The striker is plastic so it cannot be pulled', 'Cần gõ gắn lá sắt để nam châm điện hút vào quả chuông.', 'The striker has an iron piece so the electromagnet can pull it.')
          ],
          'Ưu điểm của nam châm điện dùng lõi sắt non là mất từ tính ngay khi ngắt dòng điện.',
          'A soft-iron-core electromagnet loses its magnetism immediately when the current is switched off.'
        )
      ]
    },

    /* ══════════════════════════════════════════════════════════════════
       NHÓM 2: TRAO ĐỔI CHẤT, QUANG HỢP (7 câu)
       ══════════════════════════════════════════════════════════════════ */
    {
      title: b('Phần 2 · Trao đổi chất và quang hợp ở thực vật', 'Part 2 · Metabolism and photosynthesis in plants'),
      recap: [
        b('Quang hợp chuyển quang năng thành hoá năng, biến nước và CO₂ thành glucose và khí O₂.', 'Photosynthesis turns light into chemical energy, converting water and CO₂ into glucose and O₂.'),
        b('Ánh sáng, nước, khí CO₂ và nhiệt độ đều ảnh hưởng đến hiệu quả quang hợp của cây xanh.', 'Light, water, CO₂, and temperature all affect how efficiently plants photosynthesize.')
      ],
      items: [
        q('k7g2-7', 'explain', 'b7-metabolism',
          'Khi chạy bộ buổi sáng, cơ thể con nóng lên, đổ mồ hôi và thở nhanh hơn. Đây là biểu hiện rõ của quá trình nào?',
          'During a morning run, your body warms up, sweats, and breathes faster. Which process does this show?',
          [
            o('Trao đổi chất và chuyển hoá năng lượng', 'Metabolism and energy conversion', 'Vận động cần nhiều năng lượng nên cơ thể tăng trao đổi khí và thải nhiệt.', 'Exercise demands more energy, increasing gas exchange and heat release.', true),
            o('Quá trình quang hợp diễn ra trên da', 'Photosynthesis occurring in the skin', 'Động vật và người không có lục lạp nên không thực hiện quang hợp.', 'Humans and animals lack chloroplasts and cannot photosynthesize.'),
            o('Cơ thể tạm ngừng toàn bộ trao đổi chất', 'The body pauses all metabolism', 'Ngược lại, khi chạy bộ trao đổi chất diễn ra mạnh mẽ hơn lúc nghỉ.', 'On the contrary, metabolism speeds up during running.'),
            o('Chỉ là sự tăng nhiệt độ của không khí', 'Merely a rise in air temperature', 'Nhịp thở tăng và mồ hôi ra là phản ứng bên trong cơ thể khi tiêu thụ năng lượng.', 'Faster breathing and sweating come from internal energy use.')
          ],
          'Khi chạy, cơ thể tăng lấy O₂, phân giải chất hữu cơ tạo năng lượng vận động và toả nhiệt qua mồ hôi.',
          'Running increases O₂ intake and breaks down nutrients for movement energy and heat release.'
        ),
        q('k7g2-8', 'explain', 'b7-photosynthesis',
          'Trong quá trình quang hợp ở thực vật, quang năng từ ánh sáng được chuyển hoá thành dạng năng lượng nào?',
          'During photosynthesis in plants, light energy is converted into which form of energy?',
          [
            o('Hoá năng trong chất hữu cơ', 'Chemical energy in organic matter', 'Quang năng được chuyển hoá thành hoá năng tích luỹ trong glucose.', 'Light energy becomes chemical energy stored in glucose.', true),
            o('Điện năng dọc theo thân cây', 'Electrical energy along the stem', 'Quang hợp tích luỹ năng lượng trong liên kết hoá học, không phải điện năng.', 'Photosynthesis stores energy in chemical bonds, not as electricity.'),
            o('Cơ năng làm cành lá lay động', 'Mechanical energy moving branches', 'Cơ năng không phải dạng năng lượng tích luỹ trong sản phẩm quang hợp.', 'Mechanical energy is not the energy stored in photosynthesis products.'),
            o('Âm năng phát ra quanh tán lá', 'Sound energy around the canopy', 'Quá trình quang hợp không tạo ra âm năng con nhé.', 'Photosynthesis does not produce sound energy.')
          ],
          'Lục lạp ở lá hấp thụ quang năng để tổng hợp chất hữu cơ, chuyển quang năng thành hoá năng.',
          'Chloroplasts absorb light energy and store it as chemical energy in organic molecules.'
        ),
        q('k7g2-9', 'explain', 'b7-photosynthesis',
          'Trên lá cây, bộ phận nào đảm nhiệm việc cho khí carbon dioxide đi vào và khí oxygen thoát ra?',
          'On a plant leaf, which structure lets carbon dioxide enter and oxygen exit?',
          [
            o('Khí khổng', 'Stomata', 'Khí khổng đóng mở giúp lá trao đổi khí CO₂, O₂ và thoát hơi nước.', 'Stomata open and close to exchange CO₂, O₂, and water vapour.', true),
            o('Cuống lá', 'Petiole', 'Cuống lá giúp gắn phiến lá vào thân, không trực tiếp trao đổi khí.', 'The petiole attaches the blade to the stem rather than exchanging gases.'),
            o('Vỏ rễ cây', 'Root bark', 'Rễ nằm dưới đất chủ yếu hút nước và muối khoáng.', 'Roots mainly absorb water and minerals underground.'),
            o('Lông hút', 'Root hairs', 'Lông hút ở rễ dùng để hút nước và khoáng, không nằm trên lá.', 'Root hairs are on roots for water absorption, not on leaves.')
          ],
          'Biểu bì lá có rất nhiều khí khổng giúp khí CO₂ khuếch tán vào lá và khí O₂ thoát ra môi trường.',
          'Leaf epidermis contains numerous stomata for CO₂ intake and O₂ release.'
        ),
        q('k7g2-10', 'explain', 'b7-metabolism',
          'Vì sao nói trao đổi chất và chuyển hoá năng lượng luôn gắn liền với nhau trong cơ thể sinh vật?',
          'Why are metabolism and energy conversion always closely linked in living organisms?',
          [
            o('Biến đổi chất luôn kèm tích luỹ hay giải phóng năng lượng', 'Changing substances always stores or releases energy', 'Tổng hợp chất thì tích luỹ năng lượng, phân giải chất thì giải phóng năng lượng.', 'Building substances stores energy, while breaking them down releases energy.', true),
            o('Hai quá trình diễn ra ở hai thời điểm hoàn toàn tách rời', 'The two processes occur at completely separate times', 'Chúng diễn ra đồng thời trong cùng các phản ứng sinh hoá của tế bào.', 'They occur simultaneously within the same cellular reactions.'),
            o('Chỉ thực vật có chuyển hoá năng lượng, động vật thì không', 'Only plants convert energy while animals do not', 'Mọi sinh vật sống (cả thực vật và động vật) đều trao đổi chất và chuyển hoá năng lượng.', 'All living organisms—both plants and animals—convert energy.'),
            o('Năng lượng tự sinh ra mà không cần lấy chất từ môi trường', 'Energy appears on its own without taking in substances', 'Cơ thể phải lấy chất dinh dưỡng hoặc ánh sáng mới có nguồn tạo năng lượng.', 'Organisms must take in nutrients or light to obtain energy.')
          ],
          'Mọi biến đổi hoá học trong trao đổi chất đều đi kèm chuyển hoá năng lượng (tích luỹ hoặc giải phóng).',
          'Every chemical transformation in metabolism is paired with energy storage or release.'
        ),
        q('k7g2-11', 'compute', 'b7-photosynthesis',
          'Trong thí nghiệm chứng minh lá tạo tinh bột, sau khi đun lá trong cồn 90° và nhỏ dung dịch iodine, phần lá không bị bịt giấy đen có màu gì?',
          'In the starch-in-leaf experiment, after boiling in 90° alcohol and adding iodine, what colour does the uncovered part turn?',
          [
            o('Màu xanh tím', 'Blue-black', 'Phần nhận ánh sáng tạo ra tinh bột, gặp iodine chuyển màu xanh tím.', 'The sunlit area produces starch, which turns blue-black with iodine.', true),
            o('Vẫn trắng nhạt', 'Still pale white', 'Phần không đổi màu là phần bị bịt băng giấy đen vì thiếu ánh sáng nên không tạo tinh bột.', 'The covered strip stays pale because it received no light to make starch.'),
            o('Màu đỏ tươi', 'Bright red', 'Dung dịch iodine phản ứng với tinh bột tạo màu xanh tím, không phải màu đỏ.', 'Iodine reacts with starch to turn blue-black, not red.'),
            o('Màu xanh lục đậm', 'Dark green', 'Diệp lục xanh đã bị tẩy sạch khi đun trong cồn 90° trước đó rồi con nhé.', 'Green chlorophyll was already removed when boiled in alcohol.')
          ],
          'Phần lá chiếu sáng thực hiện quang hợp tạo tinh bột; tinh bột gặp dung dịch iodine chuyển màu xanh tím.',
          'The illuminated leaf area makes starch, which turns blue-black upon contact with iodine.',
          figLeafStarch
        ),
        q('k7g2-12', 'real-world', 'b7-photosynthesis',
          'Cây xương rồng trồng ở vùng nắng gió Ninh Thuận có lá biến thành gai để giảm mất nước. Bộ phận nào của cây thực hiện quang hợp?',
          'Cacti in dry Ninh Thuan have leaves modified into spines to save water. Which part performs photosynthesis?',
          [
            o('Thân cây màu xanh chứa lục lạp', 'Green stem containing chloroplasts', 'Thân xương rồng màu xanh chứa nhiều lục lạp đảm nhận quang hợp thay lá.', 'The green stem holds chloroplasts and takes over photosynthesis.', true),
            o('Các gai nhọn màu nâu trên thân', 'Dry brown spines on the stem', 'Gai đã hoá cứng giúp giảm thoát hơi nước và tự vệ, không chứa lục lạp.', 'Spines reduce water loss and protect the plant; they lack chloroplasts.'),
            o('Rễ cây nằm sâu dưới lớp cát khô', 'Roots deep under the dry sand', 'Rễ nằm dưới đất không nhận ánh sáng và không có lục lạp để quang hợp.', 'Underground roots receive no light and have no chloroplasts.'),
            o('Cây xương rồng không cần quang hợp', 'Cacti do not need photosynthesis', 'Xương rồng vẫn là thực vật tự dưỡng, cần quang hợp để tạo chất hữu cơ nuôi cây.', 'Cacti are autotrophic plants and still need photosynthesis to make food.')
          ],
          'Ở thực vật có lá biến đổi thành gai như xương rồng, thân xanh chứa lục lạp thực hiện chức năng quang hợp.',
          'In plants whose leaves became spines like cacti, the green chloroplast-rich stem photosynthesizes.'
        ),
        q('k7g2-13', 'real-world', 'b7-photosynthesis',
          'Vào trưa hè nắng gắt ở miền Trung, người trồng rau thường căng lưới đen che bớt nắng cho luống cải. Việc này dựa trên cơ sở nào?',
          'On hot summer noons in Central Vietnam, farmers shade vegetable beds with black mesh. Why?',
          [
            o('Nắng quá gắt làm nóng lá, giảm quang hợp', 'Harsh sun overheats leaves, cuts photosynthesis', 'Che bớt nắng gắt giữ nhiệt độ và ánh sáng ở mức thuận lợi cho rau.', 'Shading prevents leaf overheating and keeps light at an optimal level.', true),
            o('Cây cải chỉ quang hợp trong bóng tối hoàn toàn', 'Vegetables only photosynthesize in total darkness', 'Quang hợp cần ánh sáng; lưới đen chỉ giảm bớt cường độ nắng gắt chứ không che tối hẳn.', 'Photosynthesis needs light; shade mesh only softens harsh sunlight.'),
            o('Lưới đen tự tạo thêm khí CO₂ cho luống rau', 'Black mesh generates extra CO₂ for the crop', 'Lưới đen không sinh ra khí CO₂, nó chỉ điều chỉnh cường độ ánh sáng.', 'Mesh does not generate CO₂; it simply moderates light intensity.'),
            o('Che lưới giúp nhiệt độ mặt lá tăng cao hơn', 'Shading makes leaf temperature rise higher', 'Che lưới giúp giảm nhiệt độ trên mặt lá chứ không làm tăng lên.', 'Shading lowers leaf temperature rather than raising it.')
          ],
          'Ánh sáng quá mạnh và nhiệt độ quá cao làm lá bị "đốt nóng", khí khổng đóng lại, giảm hiệu quả quang hợp.',
          'Excessive light and heat overheat leaves and close stomata, reducing photosynthesis.'
        )
      ]
    },

    /* ══════════════════════════════════════════════════════════════════
       NHÓM 3: HÔ HẤP TẾ BÀO (7 câu)
       ══════════════════════════════════════════════════════════════════ */
    {
      title: b('Phần 3 · Hô hấp tế bào và bảo quản nông sản', 'Part 3 · Cellular respiration and farm-produce storage'),
      recap: [
        b('Hô hấp tế bào diễn ra ở ti thể: Glucose + O₂ → Nước + CO₂ + Năng lượng (ATP, nhiệt).', 'Cellular respiration in mitochondria: Glucose + O₂ → Water + CO₂ + Energy (ATP, heat).'),
        b('Bảo quản nông sản (khô, lạnh, tăng CO₂) nhằm giảm hô hấp tế bào để hạn chế hao hụt chất hữu cơ.', 'Dry, cold, or high-CO₂ storage slows cellular respiration to preserve nutrients.')
      ],
      items: [
        q('k7g2-14', 'explain', 'b7-respiration',
          'Quá trình hô hấp tế bào ở sinh vật nhân thực diễn ra chủ yếu tại bào quan nào?',
          'In eukaryotic organisms, cellular respiration mainly takes place in which organelle?',
          [
            o('Ti thể', 'Mitochondria', 'Ti thể là "nhà máy năng lượng" thực hiện hô hấp tế bào.', 'Mitochondria are the powerhouses where cellular respiration happens.', true),
            o('Lục lạp', 'Chloroplasts', 'Lục lạp là nơi diễn ra quang hợp ở thực vật, không phải hô hấp tế bào.', 'Chloroplasts perform photosynthesis in plants, not cellular respiration.'),
            o('Không bào', 'Vacuole', 'Không bào chủ yếu dự trữ nước và chất tan, không thực hiện hô hấp.', 'Vacuoles mainly store water and solutes, not perform respiration.'),
            o('Thành tế bào', 'Cell wall', 'Thành tế bào giúp bảo vệ và quy định hình dạng tế bào thực vật.', 'The cell wall protects and shapes plant cells.')
          ],
          'Ở sinh vật nhân thực, quá trình hô hấp tế bào diễn ra chủ yếu tại ti thể.',
          'In eukaryotes, cellular respiration occurs mainly in the mitochondria.'
        ),
        q('k7g2-15', 'explain', 'b7-respiration',
          'Sản phẩm tạo thành của quá trình hô hấp tế bào gồm những gì?',
          'What are the products of cellular respiration?',
          [
            o('Nước, CO₂ và năng lượng', 'Water, CO₂, and energy', 'Phân giải glucose với O₂ tạo ra nước, khí CO₂ và năng lượng (ATP, nhiệt).', 'Breaking down glucose with O₂ yields water, CO₂, and energy (ATP, heat).', true),
            o('Glucose và khí oxygen', 'Glucose and oxygen gas', 'Glucose và O₂ là nguyên liệu đầu vào của hô hấp tế bào, không phải sản phẩm.', 'Glucose and O₂ are the reactants of cellular respiration, not the products.'),
            o('Tinh bột và khí nitrogen', 'Starch and nitrogen gas', 'Hô hấp tế bào phân giải chất hữu cơ chứ không tổng hợp tinh bột hay tạo N₂.', 'Cellular respiration breaks down glucose; it does not make starch or N₂.'),
            o('Chỉ khí oxygen và nước', 'Only oxygen and water', 'Hô hấp tế bào tiêu thụ O₂ và thải ra CO₂ cùng nước và năng lượng.', 'Respiration consumes O₂ and releases CO₂, water, and energy.')
          ],
          'Phương trình hô hấp tế bào: Glucose + Oxygen → Nước + Carbon dioxide + Năng lượng (ATP, nhiệt).',
          'Cellular respiration: Glucose + Oxygen → Water + Carbon dioxide + Energy (ATP, heat).'
        ),
        q('k7g2-16', 'explain', 'b7-respiration',
          'Trong tế bào, quá trình tổng hợp và quá trình phân giải chất hữu cơ có mối quan hệ như thế nào?',
          'Inside a cell, how are synthesis and breakdown of organic matter related?',
          [
            o('Trái ngược nhau nhưng phụ thuộc nhau', 'Opposite yet mutually dependent', 'Tổng hợp tạo nguyên liệu cho phân giải, phân giải cung cấp năng lượng cho tổng hợp.', 'Synthesis supplies fuel for breakdown, and breakdown supplies energy for synthesis.', true),
            o('Giống hệt nhau về nguyên liệu và sản phẩm', 'Identical in reactants and products', 'Nguyên liệu của quá trình này lại là sản phẩm của quá trình kia nên chúng trái ngược.', 'The reactants of one are the products of the other, so they are opposite.'),
            o('Hoàn toàn độc lập, không liên quan nhau', 'Completely independent and unrelated', 'Nếu ngừng một quá trình thì quá trình kia cũng thiếu nguyên liệu hoặc năng lượng.', 'If one stops, the other lacks either fuel or energy.'),
            o('Chỉ xảy ra phân giải, không có tổng hợp', 'Only breakdown happens, never synthesis', 'Cơ thể sống luôn cần cả hai quá trình để sinh trưởng và duy trì sự sống.', 'Living cells require both synthesis and breakdown to grow and survive.')
          ],
          'Tổng hợp tạo chất hữu cơ làm nguyên liệu cho hô hấp; hô hấp phân giải chất hữu cơ cung cấp năng lượng cho tế bào.',
          'Synthesis makes organic fuel for respiration; respiration releases energy needed by the cell.'
        ),
        q('k7g2-17', 'compute', 'b7-respiration',
          'Đặt cốc nước vôi trong vào chuông thuỷ tinh kín chứa hạt đậu xanh đang nảy mầm. Sau vài giờ, hiện tượng nào xảy ra?',
          'A cup of clear limewater is sealed with germinating mung beans. What happens after a few hours?',
          [
            o('Nước vôi bị vẩn đục do hạt thải CO₂', 'Limewater turns cloudy from seed CO₂', 'Hạt nảy mầm hô hấp mạnh, thải khí CO₂ làm đục nước vôi trong.', 'Germinating seeds respire actively, releasing CO₂ that clouds limewater.', true),
            o('Nước vôi vẫn trong vì hạt chưa có lá', 'Limewater stays clear without leaves', 'Hô hấp diễn ra ở mọi tế bào sống, đặc biệt rất mạnh ở hạt đang nảy mầm.', 'Respiration occurs in all living cells, especially rapidly in germinating seeds.'),
            o('Nước vôi đổi màu xanh tím do tinh bột', 'Limewater turns blue-black from starch', 'Xanh tím là màu phản ứng của iodine với tinh bột, không phải nước vôi trong.', 'Blue-black is the iodine-starch test, not limewater.'),
            o('Hạt thải O₂ làm cốc nước vôi sôi lên', 'Seeds release O₂ making limewater boil', 'Hạt nảy mầm tiêu thụ O₂ và thải CO₂, không làm nước vôi sôi.', 'Germinating seeds consume O₂ and release CO₂.')
          ],
          'Hạt đang nảy mầm hô hấp mạnh, thải ra khí carbon dioxide (CO₂) làm nước vôi trong bị vẩn đục.',
          'Germinating seeds respire intensely, releasing CO₂ that turns clear limewater milky.',
          figSeedRespiration
        ),
        q('k7g2-18', 'real-world', 'b7-respiration',
          'Sau vụ gặt ở Đồng bằng sông Cửu Long, bà con thường phơi lúa thật khô trước khi cất vào kho. Mục đích chính là gì?',
          'After harvest in the Mekong Delta, farmers dry paddy thoroughly before storage. What is the main reason?',
          [
            o('Giảm nước để hạ cường độ hô hấp của hạt', 'Lower moisture to slow seed respiration', 'Ít nước làm hô hấp hạt giảm mạnh, giữ được chất dinh dưỡng và tránh mốc.', 'Low moisture slows respiration, preserving nutrients and preventing mould.', true),
            o('Giúp hạt lúa hô hấp mạnh và nhanh nảy mầm', 'Help paddy respire faster and sprout', 'Khi bảo quản trong kho ta cần hạn chế hô hấp và không để hạt nảy mầm.', 'In storage we want to suppress respiration and prevent sprouting.'),
            o('Tăng lượng khí oxygen thấm vào trong hạt', 'Increase oxygen entering inside grains', 'Phơi khô làm giảm nước trong hạt, không nhằm tăng oxygen.', 'Drying removes moisture rather than increasing oxygen.'),
            o('Giúp hạt lúa quang hợp tốt trong kho tối', 'Help paddy photosynthesize in dark rooms', 'Hạt lúa khô trong kho tối không thực hiện quang hợp con nhé.', 'Stored dry grains in the dark do not photosynthesize.')
          ],
          'Nước là môi trường cho phản ứng hô hấp; phơi khô làm giảm nước trong hạt nên giảm cường độ hô hấp.',
          'Water is the medium for respiration; drying lowers moisture and slows cellular respiration.'
        ),
        q('k7g2-19', 'find-error', 'b7-respiration',
          'Bạn Hà bảo: "Muốn giữ rau cải bắp tươi lâu nhất, cứ bỏ vào ngăn đá −18 °C cho hô hấp dừng hẳn." Cách làm của Hà sai ở đâu?',
          'Ha says: "To keep cabbage fresh longest, put it in a −18 °C freezer to stop respiration completely." What is wrong?',
          [
            o('Đông đá làm hỏng tế bào; nên giữ khoảng 1 °C', 'Freezing ruins cells; store around 1 °C', 'Mỗi loại rau quả có nhiệt độ bảo quản mát thích hợp (cải bắp khoảng 1 °C).', 'Fresh produce needs cool, non-freezing storage (around 1 °C for cabbage).', true),
            o('Ngăn đá không hề làm giảm tốc độ hô hấp của rau', 'A freezer does not reduce respiration rate', 'Nhiệt độ thấp có làm giảm hô hấp, nhưng −18 °C lại phá vỡ tế bào làm rau dập nát.', 'Low temperature does slow respiration, but −18 °C freezes and damages cells.'),
            o('Rau cải bắp nên bảo quản ở nhiệt độ ấm 40 °C', 'Cabbage should be stored warmly at 40 °C', '40 °C quá nóng sẽ làm rau nhanh héo úa và hỏng.', '40 °C is far too hot and would quickly wilt and spoil the cabbage.'),
            o('Rau tươi phải phơi thật khô như hạt lúa mới tốt', 'Fresh cabbage must be sun-dried like rice', 'Phơi khô làm mất độ tươi của rau; rau tươi cần bảo quản lạnh đúng nhiệt độ.', 'Sun-drying removes freshness; fresh vegetables need cool storage.')
          ],
          'Theo SGK KHTN 7, mỗi loại rau quả có nhiệt độ bảo quản lạnh thích hợp (cải bắp 1 °C, khoai tây 4 °C, cam 6 °C).',
          'Each fresh crop has an ideal cool storage temperature (cabbage 1 °C, potato 4 °C, orange 6 °C).'
        ),
        q('k7g2-20', 'real-world', 'b7-respiration',
          'Kho lạnh bảo quản trái cây xuất khẩu thường vừa hạ nhiệt độ vừa tăng nồng độ khí CO₂ thích hợp (khoảng 3%–5%). Hai biện pháp này nhằm mục đích gì?',
          'Export fruit cold rooms both lower temperature and raise CO₂ to about 3%–5%. What is the goal?',
          [
            o('Ức chế hô hấp, giảm hao hụt giúp quả tươi lâu', 'Inhibit respiration so fruit stays fresh', 'Nhiệt độ thấp kết hợp nồng độ CO₂ 3%–5% ức chế hô hấp rất hiệu quả.', 'Low temperature plus 3%–5% CO₂ strongly suppresses respiration.', true),
            o('Kích thích quả hô hấp mạnh để nhanh chín đều', 'Boost respiration for rapid even ripening', 'Hô hấp mạnh làm quả mau hỏng và mất chất ngọt, trái ngược mục đích bảo quản.', 'Strong respiration spoils fruit faster and uses up sugars.'),
            o('Giúp quả tiếp tục quang hợp trong kho tối', 'Help fruit photosynthesize in dark rooms', 'Trong kho tối không có ánh sáng nên không diễn ra quang hợp.', 'Without light in a dark cold room, photosynthesis cannot occur.'),
            o('Tăng lượng nước trong quả để quả nặng cân hơn', 'Increase water inside fruit to add weight', 'Kho lạnh khí quyển điều chỉnh không bơm nước vào quả, mà kìm hãm hô hấp.', 'Controlled-atmosphere cold rooms suppress respiration rather than adding water.')
          ],
          'Hạ nhiệt độ và tăng nồng độ CO₂ lên 3%–5% đều gây ức chế hô hấp tế bào, giúp nông sản giữ chất lượng lâu dài.',
          'Lowering temperature and raising CO₂ to 3%–5% both inhibit respiration, keeping produce fresh longer.'
        )
      ]
    }
  ];

  var written = [
    {
      id: 'tl1',
      points: 1,
      review: 'p7-magnet',
      prompt: b(
        '**Bài 1** (1 điểm). Khi đi tham quan rừng tràm Trà Sư (An Giang), con mang theo một chiếc la bàn.\na) Giải thích vì sao kim la bàn luôn tự định hướng theo phương Bắc – Nam.\nb) Nêu các bước sử dụng la bàn để xác định hướng đi trước mặt.',
        '**Problem 1** (1 pt). On a trip to Tra Su cajuput forest (An Giang), you bring a compass.\na) Explain why the compass needle always aligns along the North–South direction.\nb) State the steps to use the compass to find the direction ahead.'
      ),
      solution: b(
        '• a) Trái Đất là một nam châm khổng lồ có từ trường bao quanh, với các đường sức từ chạy theo phương Bắc – Nam (0,25 điểm)\n' +
        '• Kim la bàn là một kim nam châm nhỏ quay tự do nên luôn chịu lực từ của Trái Đất và định hướng theo phương Bắc – Nam (0,25 điểm)\n' +
        '• b) Bước 1: Đặt la bàn nằm ngang, cách xa nam châm và các vật bằng sắt thép (0,25 điểm)\n' +
        '• Bước 2: Xoay vỏ la bàn sao cho đầu kim chỉ hướng bắc trùng vạch N, rồi đọc góc của hướng trước mặt so với hướng bắc trên mặt chia độ (0,25 điểm)',
        '• a) Earth acts like a giant magnet surrounded by a magnetic field running North–South (0.25 pts)\n' +
        '• The compass needle is a small freely pivoting magnet that aligns with Earth\'s North–South field (0.25 pts)\n' +
        '• b) Step 1: Hold the compass flat, away from magnets and iron or steel objects (0.25 pts)\n' +
        '• Step 2: Rotate the housing until the north-pointing needle aligns with N, then read the angle of the forward direction from North (0.25 pts)'
      )
    },
    {
      id: 'tl2',
      points: 1,
      review: 'b7-photosynthesis',
      prompt: b(
        '**Bài 2** (1 điểm). Trong thí nghiệm chứng minh quang hợp giải phóng khí oxygen với hai cốc chứa cành rong đuôi chó (cốc A để chỗ tối, cốc B để ngoài nắng trong 6 giờ):\na) Nêu hiện tượng quan sát được ở hai ống nghiệm và khi đưa que đóm còn tàn đỏ vào miệng mỗi ống nghiệm.\nb) Rút ra kết luận về điều kiện và sản phẩm khí của quang hợp.',
        '**Problem 2** (1 pt). In the oxygen-release experiment using two beakers with hydrilla twigs (Beaker A in the dark, Beaker B in sunlight for 6 hours):\na) Describe what is observed in both test tubes and when a glowing splint is held at each mouth.\nb) State the conclusion about the condition and gas product of photosynthesis.'
      ),
      solution: b(
        '• a) Ở cốc B (ngoài nắng): xuất hiện nhiều bọt khí nổi lên tụ ở đáy ống nghiệm úp ngược; ở cốc A (chỗ tối): không có hoặc hầu như không có bọt khí (0,25 điểm)\n' +
        '• Khi đưa que đóm còn tàn đỏ vào miệng ống nghiệm lấy từ cốc B, que đóm bùng cháy sáng hơn; ở ống nghiệm cốc A que đóm không bùng cháy (0,25 điểm)\n' +
        '• b) Kết luận 1: Quá trình quang hợp cần có điều kiện ánh sáng (0,25 điểm)\n' +
        '• Kết luận 2: Quá trình quang hợp ở cây xanh giải phóng khí oxygen (O₂) (0,25 điểm)',
        '• a) In Beaker B (sunlight): many gas bubbles rise and collect in the inverted tube; in Beaker A (dark): no bubbles appear (0.25 pts)\n' +
        '• A glowing splint reignites brightly at the mouth of tube B, while it does not relight at tube A (0.25 pts)\n' +
        '• b) Conclusion 1: Photosynthesis requires light (0.25 pts)\n' +
        '• Conclusion 2: Photosynthesis in green plants releases oxygen gas (O₂) (0.25 pts)'
      )
    },
    {
      id: 'tl3',
      points: 1,
      review: 'b7-respiration',
      prompt: b(
        '**Bài 3** (1 điểm). Gia đình con vừa thu hoạch hạt đậu phộng (lạc) để cất giữ lâu dài và cam tươi cần giữ ngon trong vài tuần.\na) Nên chọn biện pháp bảo quản nào cho mỗi loại? Giải thích dựa vào yếu tố ảnh hưởng đến hô hấp tế bào.\nb) Vì sao không nên phơi khô cam tươi hay cất hạt đậu phộng còn ẩm trong bao kín?',
        '**Problem 3** (1 pt). Your family harvested peanuts for long-term storage and fresh oranges to keep tasty for a few weeks.\na) Which storage method suits each crop? Explain using factors affecting cellular respiration.\nb) Why should you avoid drying fresh oranges or sealing damp peanuts in a bag?'
      ),
      solution: b(
        '• a) Hạt đậu phộng: bảo quản khô (phơi khô giảm hàm lượng nước) để giảm cường độ hô hấp tế bào vì nước là môi trường của phản ứng hô hấp (0,25 điểm)\n' +
        '• Cam tươi: bảo quản lạnh ở khoảng 6 °C (ngăn mát tủ lạnh hoặc kho lạnh) để hạ nhiệt độ, làm chậm hô hấp mà không hỏng tế bào (0,25 điểm)\n' +
        '• b) Không phơi khô cam tươi vì làm mất nước, mất độ tươi ngon và hư hỏng chất lượng quả (0,25 điểm)\n' +
        '• Không cất hạt đậu phộng ẩm trong bao kín vì độ ẩm cao làm hạt hô hấp mạnh, sinh nhiệt, hao hụt chất hữu cơ và dễ nấm mốc hoặc nảy mầm (0,25 điểm)',
        '• a) Peanuts: dry storage (sun-drying lowers moisture) to slow respiration since water is the reaction medium (0.25 pts)\n' +
        '• Fresh oranges: cold storage around 6 °C to slow respiration without freezing cells (0.25 pts)\n' +
        '• b) Do not sun-dry fresh oranges because they lose water, freshness, and eating quality (0.25 pts)\n' +
        '• Do not seal damp peanuts because high moisture boosts respiration, heats the bag, depletes nutrients, and causes mould or sprouting (0.25 pts)'
      )
    }
  ];

  KL.mockExams.register({
    id: 'khtn7-ghk2',
    course: 'khtn7',
    grade: 7,
    month: 3,
    final: 'mid',
    minutes: 60,
    title: b('Ôn giữa học kỳ 2 · Khoa học tự nhiên 7', 'Mid-semester 2 review · Grade 7 Natural Science'),
    scope: b('Nửa đầu học kỳ 2: Chương VI–VII (Bài 18–27)', 'First half of Semester 2: Chapters VI–VII (Lessons 18–27)'),
    intro: [
      b(
        'Đề ôn giữa học kỳ 2 Khoa học tự nhiên 7 gồm 20 câu trắc nghiệm (7 điểm) và 3 bài tự luận (3 điểm). Con làm bài tự luận ra giấy, nộp xong rồi tự chấm theo lời giải từng bước.',
        'Grade 7 Natural Science mid-semester 2 review: 20 multiple-choice questions (7 pts) and 3 written problems (3 pts). Solve the written problems on paper and self-mark after submitting.'
      )
    ],
    groups: groups,
    written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
