/* b8-skin-temperature - Skin and thermoregulation (Science 8, Chapter VII, Lesson 39, SGK KHTN 8 KNTT pp. 160-164).
 * Reuses drawing helpers from lessons/b8-skin-temperature/widgets.js so pictures and lab stay consistent.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, arrow = KL.svg.arrow;
  var M = KL.widgets['b8-skin-temperature/thermo-lab'].model, D = M.draw;
  var INK = '#1e293b', MUTED = '#64748b', HEAT = '#ea580c', COLD = '#2563eb', GREEN = '#15803d', TEAL = '#0f766e';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function pic(inner, h) {
    h = h || 230;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 18, weight: 700, fill: color || INK, anchor: anchor }); }
  function box(x, y, w, h, stroke, fill) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (fill || '#fff') + '" stroke="' + stroke + '" stroke-width="2.5"/>'; }

  /* ---------------- figures ---------------- */
  var picHot = pic(D.thermoSvg('hot'), 260);
  var picCold = pic(D.thermoSvg('cold'), 260);
  var picLayers = pic(D.layersSvg({ active: 'dermis' }), 270);
  var picClean = pic(D.careSvg('clean'), 210);
  var picDirty = pic(D.careSvg('dirty'), 210);
  var picNerveSkin = pic(
    box(16, 40, 108, 114, HEAT, '#ffedd5') + lab(70, 84, 'Thụ quan', 'Receptors', HEAT, 18) + lab(70, 122, 'ở da', 'in skin', INK, 18) +
    arrow(126, 96, 152, 96, COLD, 5) +
    box(154, 40, 96, 114, COLD, '#dbeafe') + lab(202, 84, 'Não bộ', 'Brain', COLD, 18) + lab(202, 122, 'xử lí', 'decides', INK, 18) +
    arrow(252, 96, 278, 96, GREEN, 5) +
    box(280, 40, 104, 114, GREEN, '#dcfce7') + lab(332, 84, 'Mạch, mồ hôi', 'Vessels, sweat', GREEN, 18) + lab(332, 122, '& run cơ', '& shiver', INK, 18) +
    lab(200, 198, 'Phản xạ thần kinh điều hoà thân nhiệt', 'Nervous reflex regulates temperature', INK, 18), 224);

  var mapPic = pic(
    box(16, 16, 368, 56, HEAT, '#ffedd5') + lab(200, 50, 'DA VÀ ĐIỀU HOÀ THÂN NHIỆT', 'SKIN & THERMOREGULATION', HEAT, 20) +
    box(16, 88, 176, 114, TEAL, '#ccfbf1') + lab(104, 126, '3 lớp của da', '3 skin layers', TEAL, 18) + lab(104, 166, 'Biểu bì, bì, mỡ', 'Epidermis, dermis, fat', INK, 18) +
    box(208, 88, 176, 114, COLD, '#dbeafe') + lab(296, 126, 'Thân nhiệt ~37 °C', 'Body ~37 °C', COLD, 18) + lab(296, 166, 'Nóng dãn, lạnh co', 'Hot dilate, cold narrow', INK, 18) +
    box(16, 218, 368, 88, GREEN, '#dcfce7') + lab(200, 254, 'Giữ da sạch (diệt ~85% vi khuẩn)', 'Keep skin clean (~85% bacteria killed)', GREEN, 18) + lab(200, 286, 'Chống nắng nóng, giữ ấm đúng cách', 'Guard against heat and cold safely', INK, 18), 324);

  KL.registerLesson({
    id: 'b8-skin-temperature',
    version: 2,
    minutes: 30,
    summary: q('Nhận biết cấu tạo 3 lớp và vai trò của da; giải thích cơ chế đổ mồ hôi, co dãn mạch máu và run cơ khi nóng hoặc lạnh.',
      'Learn the 3 skin layers and their roles, and explain sweating, vessel responses and shivering in hot or cold weather.'),

    terms: [
      { vi: 'lớp biểu bì', en: 'epidermis', note: q('lớp ngoài cùng gồm tầng sừng chắn vi khuẩn và tầng tế bào sống tái tạo da', 'outer layer with protective horny layer and living renewing cells') },
      { vi: 'lớp bì', en: 'dermis', note: q('lớp giữa chứa mạch máu, tuyến mồ hôi, tuyến nhờn, cơ chân lông và thụ quan', 'middle layer holding vessels, sweat/oil glands, hair muscles and receptors') },
      { vi: 'lớp mỡ dưới da', en: 'subcutaneous fat', note: q('lớp trong cùng giúp cách nhiệt giữ ấm và đệm va đập', 'innermost layer that insulates heat and cushions impacts') },
      { vi: 'thân nhiệt', en: 'body temperature', note: q('nhiệt độ cơ thể người bình thường khoảng 37 °C, dao động không quá 0,5 °C', 'normal human body temperature around 37 °C, varying under 0.5 °C') },
      { vi: 'điều hoà thân nhiệt', en: 'thermoregulation', note: q('cơ chế giữ thân nhiệt ổn định do hệ thần kinh chủ đạo và da thực hiện chính', 'keeping body temperature steady, led by nerves and carried out mainly by skin') }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Da và điều hoà thân nhiệt (KHTN 8)', 'Skin and thermoregulation (Science 8, Vietnamese)'), url: search('da và điều hòa thân nhiệt KHTN 8 kết nối tri thức') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Da giúp làm mát và giữ ấm thế nào (tiếng Anh)', 'How does skin regulate body temperature?'), url: search('how does skin regulate body temperature sweating shivering') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Dù ngoài trời mùa đông xuống 12 °C hay mùa hè nắng gắt 38 °C, nhiệt độ bên trong cơ thể người khoẻ mạnh vẫn ổn định quanh 37 °C.',
          'Whether winter air drops to 12 °C or summer heat climbs to 38 °C, a healthy human body stays steady near 37 °C.'),
        figure: { svg: picHot, alt: q('Khi trời nóng, mao mạch dưới da dãn rộng và tuyến mồ hôi tiết mồ hôi để tăng toả nhiệt.', 'In hot weather, skin capillaries widen and sweat glands release sweat to boost heat loss.') },
        prompt: q('Cơ quan nào đóng vai trò quan trọng nhất trong việc toả nhiệt và giữ nhiệt cho cơ thể?', 'Which organ plays the largest role in releasing or conserving body heat?'),
        options: [
          { text: q('Làn da dưới sự điều khiển của hệ thần kinh', 'The skin, directed by the nervous system') },
          { text: q('Dạ dày và ruột non của hệ tiêu hoá', 'The stomach and small intestine') },
          { text: q('Bóng đái (bàng quang) của hệ bài tiết', 'The bladder of the urinary system') },
          { text: q('Các xương dài ở tay và chân', 'The long bones in the arms and legs') }
        ],
        answer: 0,
        reveal: q('Da giữ vai trò quan trọng nhất trong điều hoà thân nhiệt nhờ mao mạch dưới da, tuyến mồ hôi và cơ chân lông, tất cả đều là phản xạ do hệ thần kinh chỉ huy.',
          'Skin plays the key role in thermoregulation via capillaries, sweat glands and hair muscles—all controlled as reflexes by the nervous system.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Con làm lần lượt ba phần của mô hình: dự đoán rồi thử da khi trời nóng và trời lạnh, xem cấu tạo 3 lớp da và so sánh khả năng diệt vi khuẩn của da sạch với da bẩn.',
          'Work through all three tabs: predict and test skin in hot vs cold air, inspect the 3 skin layers, and compare clean vs dirty skin.'),
        widget: 'b8-skin-temperature/thermo-lab',
        tasks: [
          { id: 'predict', auto: true, text: q('Ở phần **1. Trời nóng và lạnh**, con chọn dự đoán trước về mao mạch dưới da khi trời nóng.', 'In **1. Hot and cold**, predict first how skin capillaries react to heat.') },
          { id: 'thermo', auto: true, text: q('Bấm thử cả **Trời nóng (38 °C)** và **Trời lạnh (10 °C)** để so sánh.', 'Test both **Hot (38 °C)** and **Cold (10 °C)** modes to compare.') },
          { id: 'layers', auto: true, text: q('Ở phần **2. 3 lớp của da**, con bấm xem đủ cả 3 lớp từ ngoài vào trong.', 'In **2. 3 skin layers**, inspect all 3 layers from outside in.') },
          { id: 'care', auto: true, text: q('Ở phần **3. Giữ da sạch**, con so sánh tỉ lệ diệt vi khuẩn của da sạch và da bẩn.', 'In **3. Clean skin**, compare bacteria killed by clean vs dirty skin.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Da bao bọc toàn bộ cơ thể với 4 vai trò chính: **bảo vệ** (chống va đập, vi khuẩn, mất nước), **điều hoà thân nhiệt**, **nhận biết kích thích** và **bài tiết** mồ hôi.',
            'Skin covers the whole body with 4 main roles: **protection** (impacts, microbes, water loss), **thermoregulation**, **sensing stimuli** and **excreting** sweat.') },
          { type: 'chain', title: q('Cấu tạo 3 lớp của da từ ngoài vào trong', 'Three layers of skin from outside in'), items: [
            { svg: picLayers, alt: q('Ba lớp của da: lớp biểu bì ở ngoài, lớp bì ở giữa và lớp mỡ dưới da ở trong cùng.', 'Three layers of skin: outer epidermis, middle dermis and inner fat layer.'),
              text: q('**Lớp biểu bì** ở ngoài chắn vi khuẩn; **lớp bì** chứa mạch máu, tuyến mồ hôi, thụ quan.', 'Outer **epidermis** blocks microbes; **dermis** holds blood vessels, sweat glands and receptors.') },
            { svg: picClean, alt: q('Lớp mỡ dưới da cách nhiệt và da sạch giúp diệt khoảng 85 phần trăm vi khuẩn.', 'Subcutaneous fat insulates heat and clean skin kills about 85 percent of bacteria.'),
              text: q('**Lớp mỡ dưới da** cách nhiệt giữ ấm và làm lớp đệm giảm va đập cơ học.', '**Subcutaneous fat** insulates body heat and cushions mechanical impacts.') }
          ] },
          { type: 'check', question: { id: 'b8-st-c1', type: 'mcq', kind: 'explain',
            prompt: q('Tuyến mồ hôi, mạch máu nhỏ và các thụ quan cảm giác nằm tập trung ở lớp nào của da?', 'Which skin layer holds sweat glands, small blood vessels and sensory receptors?'),
            options: [
              { text: q('Tầng sừng ngoài cùng của lớp biểu bì', 'The outer dead horny layer of the epidermis'), feedback: q('Tầng sừng gồm các tế bào chết xếp sát nhau để bảo vệ, không có mạch máu.', 'The horny layer consists of dead protective cells with no blood vessels.') },
              { text: q('Lớp bì nằm ở giữa của da', 'The middle dermis layer of the skin'), correct: true, feedback: q('Đúng rồi. Lớp bì chứa mạch máu, dây thần kinh, thụ quan, tuyến mồ hôi và cơ chân lông.', 'Right. The dermis houses vessels, nerves, receptors, sweat glands and hair muscles.') },
              { text: q('Lớp mỡ dưới da nằm sâu bên trong', 'The deep subcutaneous fat layer underneath'), feedback: q('Lớp mỡ dưới da chủ yếu chứa tế bào mỡ để cách nhiệt và giảm va đập.', 'Subcutaneous fat mainly holds fat cells for insulation and cushioning.') }
            ],
            explain: q('Lớp bì là nơi tập trung mạch máu, dây thần kinh, thụ quan, tuyến mồ hôi, tuyến nhờn và cơ co chân lông.', 'The dermis contains blood vessels, nerves, receptors, sweat and oil glands, and hair muscles.') } },
          { type: 'chain', title: q('Cơ chế điều hoà thân nhiệt khi nóng và khi lạnh', 'Thermoregulation in hot and cold weather'), items: [
            { svg: picHot, alt: q('Trời nóng: mao mạch dãn, cơ chân lông dãn, tiết mồ hôi làm tăng toả nhiệt.', 'Hot: capillaries widen, hair relaxes and sweat evaporates to increase heat loss.'),
              text: q('**Trời nóng**: mao mạch dưới da **dãn**, **đổ mồ hôi** bay hơi mang nhiệt ra ngoài → **tăng toả nhiệt**.', '**Hot**: skin capillaries **widen** and **sweat** evaporates, carrying heat out → **more heat loss**.') },
            { svg: picCold, alt: q('Trời lạnh: mao mạch co, cơ chân lông co nổi da gà, không tiết mồ hôi và run cơ sinh nhiệt.', 'Cold: capillaries narrow, goosebumps form, no sweat and shivering generates heat.'),
              text: q('**Trời lạnh**: mao mạch **co**, nổi da gà → **giảm toả nhiệt**; lạnh quá sẽ **run cơ** để **tăng sinh nhiệt**.', '**Cold**: capillaries **narrow** and goosebumps form → **less heat loss**; **shivering** adds heat.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**"Đổ mồ hôi mát là vì nước mồ hôi lạnh như nước đá."** Không đúng. Mồ hôi mới tiết ra ấm gần bằng thân nhiệt; nó làm mát cơ thể là nhờ **bay hơi** trên da và mang theo nhiệt ra ngoài.',
            '**"Sweat cools us because it comes out ice-cold."** Not true. Fresh sweat is near body temperature; cooling happens because **evaporation** absorbs heat from the skin.') },
          { type: 'check', question: { id: 'b8-st-c2', type: 'mcq', kind: 'explain',
            prompt: q('Vì sao đổ mồ hôi lại giúp làm mát cơ thể khi trời nắng nóng hoặc khi chạy bộ?', 'Why does sweating cool the body on a hot day or during a run?'),
            options: [
              { text: q('Vì mồ hôi mới tiết ra có nhiệt độ lạnh như nước đá', 'Because fresh sweat leaves the gland as cold as ice water'), feedback: q('Mồ hôi mới tiết ra ấm gần bằng thân nhiệt, không lạnh như nước đá.', 'Fresh sweat starts near body temperature, not ice-cold.') },
              { text: q('Vì mồ hôi bay hơi trên da sẽ mang theo nhiệt ra ngoài', 'Because evaporating sweat carries heat away from the skin'), correct: true, feedback: q('Chính xác. Quá trình bay hơi của mồ hôi thu nhiệt từ bề mặt da giúp hạ nhiệt cơ thể.', 'Exactly. Evaporating sweat absorbs heat from the skin surface and cools you.') },
              { text: q('Vì mồ hôi làm mao mạch dưới da co chặt chặn máu chảy tới', 'Because sweat narrows skin capillaries to block blood flow'), feedback: q('Khi nóng, mao mạch dưới da dãn rộng chứ không co lại.', 'In heat, skin capillaries widen rather than narrow.') }
            ],
            explain: q('Khi nước trong mồ hôi bay hơi từ bề mặt da, nó mang theo nhiệt lượng ra ngoài giúp làm mát cơ thể.', 'As water in sweat evaporates from the skin, it carries heat away and cools the body.') } },
          { type: 'chain', title: q('Giữ da sạch và phòng chống nóng, lạnh', 'Keeping skin clean and safe in heat or cold'), items: [
            { svg: picClean, alt: q('Da sạch diệt khoảng 85 phần trăm vi khuẩn.', 'Clean skin kills about 85 percent of bacteria.'),
              text: q('**Da sạch** diệt khoảng **85%** vi khuẩn (da bẩn chỉ **5%**). Tắm rửa sạch giúp giảm mụn trứng cá, hắc lào, lang ben.', '**Clean skin** kills about **85%** of bacteria (dirty skin only **5%**). Washing helps prevent acne and fungal rashes.') },
            { svg: picDirty, alt: q('Da bẩn chỉ diệt khoảng 5 phần trăm vi khuẩn và dễ bít lỗ chân lông.', 'Dirty skin kills only about 5 percent of bacteria and clogs pores.'),
              text: q('Trời nắng đội mũ; trời lạnh giữ ấm ngực, cổ, tay, chân; đang nhiều mồ hôi **không tắm ngay** hay ngồi trước quạt mạnh.', 'Wear a hat in sun; keep chest, neck, hands and feet warm in cold; **do not shower at once** when sweaty.') }
          ] },
          { type: 'callout', kind: 'tip', text: q('Thân nhiệt người bình thường quanh **37 °C** (dao động không quá **0,5 °C**). Dưới 35 °C hoặc trên 38 °C là dấu hiệu nguy hiểm cần chăm sóc y tế kịp thời.',
            'Normal body temperature is near **37 °C** (varying under **0.5 °C**). Below 35 °C or above 38 °C can disrupt organs and needs prompt care.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic, alt: q('Bản đồ tóm tắt bài Da và điều hoà thân nhiệt.', 'Summary map of Skin and Thermoregulation.'), caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picLayers, alt: q('Ba lớp của da.', 'Three skin layers.'), text: q('Da gồm 3 lớp: biểu bì, bì và mỡ dưới da.', 'Skin has 3 layers: epidermis, dermis and fat.') },
          { svg: picHot, alt: q('Da khi trời nóng.', 'Skin in hot weather.'), text: q('Khi nóng: dãn mạch, đổ mồ hôi để tăng toả nhiệt.', 'When hot: vessels widen and sweat cools skin.') },
          { svg: picCold, alt: q('Da khi trời lạnh.', 'Skin in cold weather.'), text: q('Khi lạnh: co mạch, nổi da gà, run cơ sinh nhiệt.', 'When cold: vessels narrow, goosebumps and shivering warm.') },
          { svg: picClean, alt: q('Giữ da sạch diệt 85% vi khuẩn.', 'Clean skin kills 85% bacteria.'), text: q('Da sạch diệt ~85% vi khuẩn; chống nóng lạnh đúng cách.', 'Clean skin kills ~85% bacteria; guard heat and cold.') }
        ],
        links: [
          { lesson: 'b8-nerves-senses', note: q('Các phản ứng co dãn mạch máu, đổ mồ hôi và run cơ đều là phản xạ do hệ thần kinh giữ vai trò chủ đạo điều khiển.', 'Vessel changes, sweating and shivering are reflexes directed by the nervous system.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'b8-st-p1', type: 'order', kind: 'explain',
            prompt: q('Xếp 3 lớp cấu tạo của da theo thứ tự từ ngoài vào trong cơ thể.', 'Order the 3 layers of skin from the outside inward.'),
            items: [
              { text: q('Lớp biểu bì', 'Epidermis') },
              { text: q('Lớp bì', 'Dermis') },
              { text: q('Lớp mỡ dưới da', 'Subcutaneous fat') }
            ],
            wrongFeedback: q('Lớp ngoài cùng tiếp xúc không khí là biểu bì, giữa là lớp bì, sâu nhất ở trong cùng là lớp mỡ dưới da.', 'The outer layer touching air is the epidermis, middle is the dermis, and deepest is subcutaneous fat.'),
            explain: q('Từ ngoài vào trong, da gồm lớp biểu bì, lớp bì và lớp mỡ dưới da.', 'From outside in, skin consists of the epidermis, dermis and subcutaneous fat.') },

          { id: 'b8-st-p2', type: 'mcq', kind: 'explain',
            prompt: q('Vì sao khi chạy bộ ngoài nắng, da mặt và tai của con thường ửng đỏ lên?', 'Why do your face and ears often turn red after running in warm sun?'),
            options: [
              { text: q('Mao mạch dưới da dãn rộng, đưa nhiều máu tới gần bề mặt toả nhiệt', 'Skin capillaries widen, bringing warm blood near the surface to lose heat'), correct: true, feedback: q('Đúng rồi. Dãn mạch giúp đưa nhiều máu ấm tới gần bề mặt da để tăng toả nhiệt nên da ửng đỏ.', 'Right. Dilated capillaries bring more warm blood near the surface to release heat, flushing the skin.') },
              { text: q('Mao mạch dưới da co nhỏ lại khiến máu ngừng chảy hoàn toàn qua mặt', 'Skin capillaries narrow so blood stops flowing through the face'), feedback: q('Khi mạch co, máu qua da ít đi nên da tái nhợt chứ không ửng đỏ.', 'When vessels narrow, less blood flows near the skin so it looks pale, not red.') },
              { text: q('Các tế bào mỡ dưới da dâng lên sát bề mặt để chắn ánh nắng mặt trời', 'Subcutaneous fat cells rise to the surface to block sunlight'), feedback: q('Lớp mỡ nằm cố định dưới lớp bì, không di chuyển lên bề mặt.', 'Subcutaneous fat stays beneath the dermis and does not move upward.') }
            ],
            explain: q('Khi nóng, mao mạch dưới da dãn rộng mang nhiều máu ấm tới sát bề mặt da để tăng toả nhiệt.', 'In heat, skin capillaries dilate to carry warm blood near the surface for faster heat loss.') },

          { id: 'b8-st-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Bộ phản ứng nào của cơ thể xảy ra khi trời rét đậm?', 'Which set of body responses happens in very cold weather?'),
            options: [
              { text: q('Mao mạch dưới da dãn rộng, tăng tiết mồ hôi và cơ chân lông dãn', 'Skin capillaries widen, sweating increases and hair muscles relax'), feedback: q('Dãn mạch và đổ mồ hôi là phản ứng làm mát khi trời nóng.', 'Widening vessels and sweating are cooling responses for heat.') },
              { text: q('Mao mạch co, cơ chân lông co (nổi da gà) và run cơ sinh nhiệt', 'Capillaries narrow, goosebumps form and shivering makes heat'), correct: true, feedback: q('Đúng rồi. Co mạch và nổi da gà giảm mất nhiệt, còn run cơ tăng phân giải chất để sinh nhiệt.', 'Right. Constricted vessels and goosebumps save heat while shivering produces extra heat.') },
              { text: q('Tuyến mồ hôi tăng tiết mồ hôi để tạo lớp nước ấm bao quanh da', 'Sweat glands pour out sweat to form a warm water coat'), feedback: q('Mồ hôi bay hơi sẽ làm cơ thể càng lạnh nhanh hơn.', 'Evaporating sweat cools you faster, so sweating stops in the cold.') }
            ],
            explain: q('Khi trời lạnh, co mạch và co cơ chân lông giảm toả nhiệt, còn phản xạ run cơ tăng sinh nhiệt.', 'In cold weather, vessel constriction and goosebumps reduce heat loss while shivering makes heat.') },

          { id: 'b8-st-p4', type: 'mcq', kind: 'explain',
            prompt: q('Lớp nào của da đóng vai trò cách nhiệt giữ ấm và làm lớp đệm giảm chấn động khi va đập?', 'Which layer of skin insulates body heat and cushions mechanical impacts?'),
            options: [
              { text: q('Lớp mỡ dưới da ở trong cùng', 'The innermost subcutaneous fat layer'), correct: true, feedback: q('Đúng rồi. Lớp mỡ dưới da cách nhiệt chống rét và đệm giảm lực va đập.', 'Right. Subcutaneous fat insulates against cold and cushions impacts.') },
              { text: q('Tầng sừng mỏng ở ngoài cùng lớp biểu bì', 'The thin outer horny layer of the epidermis'), feedback: q('Tầng sừng chắn vi khuẩn và chống thấm, nhưng quá mỏng để đệm va đập hay cách nhiệt sâu.', 'The horny layer blocks microbes and water but is too thin to cushion impacts.') },
              { text: q('Các tuyến mồ hôi nhỏ nằm trong lớp bì', 'The small sweat glands in the dermis'), feedback: q('Tuyến mồ hôi bài tiết mồ hôi để toả nhiệt, không làm lớp đệm va đập.', 'Sweat glands secrete sweat for cooling, not cushioning.') }
            ],
            explain: q('Lớp mỡ dưới da tích trữ tế bào mỡ giúp cách nhiệt và làm lớp đệm bảo vệ cơ quan bên dưới.', 'Subcutaneous fat stores fat cells that insulate and cushion underlying tissues.') },

          { id: 'b8-st-p5', type: 'mcq', kind: 'find-error',
            prompt: q('Vì sao da mặt không rửa sạch dễ bị mụn trứng cá hơn da sạch?', 'Why is unwashed facial skin more likely to develop acne than clean skin?'),
            options: [
              { text: q('Tế bào chết, bụi bẩn và chất nhờn bít tắc nang lông làm vi khuẩn phát triển', 'Dead cells, dirt and oil clog follicles so bacteria multiply'), correct: true, feedback: q('Đúng rồi. Nang lông bị bít tắc cùng vi khuẩn phát triển sẽ gây viêm và tạo mụn trứng cá.', 'Right. Plugged follicles let bacteria multiply and cause acne.') },
              { text: q('Rửa mặt làm mất hoàn toàn lớp mỡ dưới da nên mụn không còn chỗ mọc', 'Washing removes all subcutaneous fat so pimples have no room'), feedback: q('Rửa mặt chỉ làm sạch bề mặt biểu bì, không làm mất lớp mỡ dưới da.', 'Washing only cleans the surface epidermis, never removing subcutaneous fat.') },
              { text: q('Da bẩn tự động ngừng tiết hoàn toàn chất nhờn trong suốt cả tuần', 'Dirty skin automatically stops making oil for a whole week'), feedback: q('Da bẩn vẫn tiết chất nhờn; chính chất nhờn bị kẹt lại mới gây bít tắc nang lông.', 'Dirty skin still makes oil; trapped oil is what clogs follicles.') }
            ],
            explain: q('Tế bào chết, chất nhờn và bụi bẩn gây bít tắc nang lông tạo điều kiện cho vi khuẩn phát triển thành mụn.', 'Dead cells, oil and dirt clog follicles, encouraging bacterial growth and acne.') },

          { id: 'b8-st-p6', type: 'mcq', kind: 'real-world',
            prompt: q('Trong y học hiện đại, kỹ thuật ghép da được ứng dụng chủ yếu để cứu chữa trường hợp nào?', 'In modern medicine, skin grafting is mainly used to treat which condition?'),
            options: [
              { text: q('Người bị tổn thương da nặng do bỏng sâu hoặc nhiễm trùng da', 'Patients with severe skin damage from deep burns or infections'), correct: true, feedback: q('Đúng rồi. Ghép da chuyển vùng da lành tới nơi tổn thương nặng giúp che phủ vết thương và cứu chữa người bỏng.', 'Right. Skin grafting moves healthy skin onto severe burns or infections to restore protection.') },
              { text: q('Người bị cận thị nhẹ cần chỉnh ảnh rơi đúng lên màng lưới mắt', 'People with mild myopia needing images focused on the retina'), feedback: q('Cận thị khắc phục bằng kính phân kì, không liên quan đến ghép da.', 'Myopia is corrected with concave lenses, not skin grafting.') },
              { text: q('Người bị sỏi thận cần làm loãng muối khoáng trong nước tiểu', 'People with kidney stones needing more dilute urine'), feedback: q('Sỏi thận thuộc hệ bài tiết, không điều trị bằng ghép da.', 'Kidney stones belong to the urinary system, not skin grafting.') }
            ],
            explain: q('Ghép da giúp phục hồi hàng rào bảo vệ da cho người bị bỏng nặng hoặc nhiễm trùng da diện rộng.', 'Skin grafting restores the skin barrier for people with severe burns or wide skin infections.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Con vận dụng cơ chế điều hoà thân nhiệt để xử lí các tình huống nóng, lạnh thường gặp hằng ngày.',
          'Apply thermoregulation to handle everyday hot and cold weather situations safely.'),
        figure: { svg: picCold, alt: q('Phản ứng của da khi trời lạnh.', 'Skin response in cold weather.') },
        questions: [
          { id: 'b8-st-a1', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu thân nhiệt của một người tăng lên trên 38 °C hoặc tụt xuống dưới 35 °C kéo dài, điều gì có thể xảy ra?', 'If a person\'s body temperature stays above 38 °C or drops below 35 °C, what can happen?'),
            options: [
              { text: q('Các quá trình sống vẫn diễn ra bình thường vì thân nhiệt không quan trọng', 'Life processes stay normal because body temperature does not matter'), feedback: q('Các hoạt động sống của tế bào cần thân nhiệt ổn định quanh 37 °C.', 'Cell processes depend on body temperature staying near 37 °C.') },
              { text: q('Tim, hệ thần kinh và các cơ quan khác có thể bị rối loạn nguy hiểm', 'The heart, nervous system and other organs can malfunction dangerously'), correct: true, feedback: q('Đúng rồi. Sốt cao, say nắng hay hạ thân nhiệt đều làm rối loạn tim và hệ thần kinh.', 'Right. High fever, heatstroke or hypothermia disrupt heart and nervous functions.') },
              { text: q('Lớp biểu bì lập tức dày gấp mười lần để khoá chặt nhiệt bên trong', 'The epidermis instantly thickens tenfold to lock heat inside'), feedback: q('Lớp biểu bì không thể dày gấp mười lần ngay lập tức.', 'The epidermis cannot thicken tenfold on demand.') }
            ],
            explain: q('Duy trì thân nhiệt quanh 37 °C giúp quá trình sống diễn ra bình thường; dưới 35 °C hay trên 38 °C đều gây rối loạn cơ quan.', 'Keeping temperature near 37 °C supports life; below 35 °C or above 38 °C disrupts organs.') },

          { id: 'b8-st-a2', type: 'mcq', kind: 'connect',
            figure: { svg: picNerveSkin, alt: q('Sơ đồ phản xạ điều hoà thân nhiệt: thụ quan ở da báo về não bộ để ra lệnh co dãn mạch máu, đổ mồ hôi hoặc run cơ.', 'Thermoregulation reflex diagram: skin receptors signal the brain to command vessels, sweat or shivering.') },
            prompt: q('Dựa vào sơ đồ trên (kết nối bài Hệ thần kinh), vì sao hệ thần kinh giữ vai trò chủ đạo trong điều hoà thân nhiệt?', 'From the diagram above (connecting the Nervous System), why does the nervous system lead thermoregulation?'),
            options: [
              { text: q('Não nhận tin từ thụ quan ở da rồi lệnh co dãn mạch, đổ mồ hôi, run cơ', 'The brain reads skin receptors and commands vessel, sweat and shiver reflexes'), correct: true, feedback: q('Đúng rồi. Tất cả các phản ứng điều hoà thân nhiệt của da và cơ đều là phản xạ do não bộ chỉ huy.', 'Right. Skin and muscle thermoregulation responses are reflexes led by the brain.') },
              { text: q('Dây thần kinh tự tiết ra mồ hôi thay cho tuyến mồ hôi mỗi khi trời nóng', 'Nerves secrete sweat themselves instead of sweat glands in hot weather'), feedback: q('Tuyến mồ hôi mới tiết mồ hôi; hệ thần kinh phát lệnh điều khiển tuyến đó.', 'Sweat glands secrete sweat; nerves send the command.') },
              { text: q('Não nằm ngay trong lớp biểu bì của da nên trực tiếp toả nhiệt ra ngoài', 'The brain sits inside the epidermis and radiates heat straight out'), feedback: q('Não nằm trong hộp sọ và liên lạc với da qua dây thần kinh.', 'The brain sits inside the skull and communicates with skin via nerves.') }
            ],
            explain: q('Co dãn mạch máu, tăng giảm mồ hôi và run cơ đều là phản xạ do hệ thần kinh điều khiển.', 'Vessel changes, sweating and shivering are all reflexes directed by the nervous system.') },

          { id: 'b8-st-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Sau khi đá bóng về người đầm đìa mồ hôi, cách xử lí nào an toàn nhất cho sức khoẻ?', 'Right after playing football drenched in sweat, which action is safest?'),
            options: [
              { text: q('Tắm nước lạnh ngay lập tức hoặc ngồi sát trước quạt gió mạnh cho mau mát', 'Take a cold shower immediately or sit right in front of a strong fan'), feedback: q('Khi lỗ chân lông đang mở và mạch đang dãn, gặp lạnh đột ngột rất dễ gây cảm lạnh.', 'Cold water or strong wind while pores are open and vessels dilated can trigger sudden chills.') },
              { text: q('Nghỉ nơi thoáng mát, lau khô mồ hôi rồi đợi hạ nhiệt mới tắm', 'Rest in shade, dry sweat and wait to cool down before showering'), correct: true, feedback: q('Đúng rồi. Nghỉ mát và lau mồ hôi giúp mạch máu trở về bình thường, tránh sốc nhiệt hay cảm lạnh.', 'Right. Resting and drying sweat lets vessels return to normal safely.') },
              { text: q('Mặc thêm áo khoác dày kín mít để ngăn mồ hôi bay hơi ra ngoài', 'Put on a thick winter coat to stop sweat from evaporating'), feedback: q('Ngăn mồ hôi bay hơi khiến cơ thể tích nhiệt và dễ bị say nóng.', 'Blocking sweat evaporation traps heat and risks heatstroke.') }
            ],
            explain: q('Không tắm ngay hay ngồi trước gió mạnh khi đang nhiều mồ hôi; hãy nghỉ thoáng mát, lau khô và uống nước từng ngụm.', 'Avoid immediate showers or strong wind when drenched in sweat; rest in shade, dry off and sip water.') },

          { id: 'b8-st-a4', type: 'mcq', kind: 'real-world',
            prompt: q('Vào ngày mùa đông gió lạnh, để giữ thân nhiệt ổn định con nên ưu tiên cách nào?', 'On a cold windy winter day, how should you best keep your body temperature steady?'),
            options: [
              { text: q('Mặc đủ ấm, đặc biệt giữ ấm vùng ngực, cổ, bàn chân và bàn tay', 'Dress warmly, especially keeping chest, neck, feet and hands warm'), correct: true, feedback: q('Đúng rồi. Giữ ấm các vùng dễ mất nhiệt và rèn luyện thể dục đều giúp chống lạnh tốt.', 'Right. Keeping heat-loss areas warm plus regular exercise helps defend against cold.') },
              { text: q('Mặc thật mỏng để da tự tập chịu lạnh và không cần vận động gì thêm', 'Wear thin clothes to train your skin and avoid any movement'), feedback: q('Mặc quá mỏng khi trời rét làm cơ thể mất nhiệt nhanh, dễ bị cảm lạnh.', 'Thin clothes in cold air cause rapid heat loss and chills.') },
              { text: q('Đứng yên ngoài gió mạnh thật lâu để cơ thể run càng nhiều càng tốt', 'Stand still in strong wind so your body shivers as hard as possible'), feedback: q('Đứng lâu ngoài gió lạnh có thể gây hạ thân nhiệt nguy hiểm.', 'Standing long in cold wind risks dangerous hypothermia.') }
            ],
            explain: q('Khi trời lạnh cần giữ ấm cơ thể (nhất là ngực, cổ, chân, tay) kết hợp tập thể dục để nâng cao khả năng chống lạnh.', 'In cold weather, keep chest, neck, feet and hands warm and exercise regularly to build cold resilience.') }
        ],
        mission: q('Con thử dùng nhiệt kế điện tử đo thân nhiệt bản thân sáng nay (bình thường quanh 37 °C) và kiểm tra xem khi đi nắng hay trời lạnh mình đã che chắn, giữ ấm đúng cách chưa.',
          'Measure your temperature with a digital thermometer today (normal is around 37 °C) and check your sun or cold protection habits.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'skin-layers', front: q('Da người gồm 3 lớp nào từ ngoài vào trong?', 'What are the 3 skin layers from outside in?'),
            back: q('Lớp biểu bì (bảo vệ), lớp bì (mạch máu, tuyến mồ hôi, thụ quan) và lớp mỡ dưới da (cách nhiệt, đệm).', 'Epidermis (protection), dermis (vessels, sweat glands, receptors) and subcutaneous fat (insulation, cushioning).'),
            figure: { svg: picLayers, alt: q('Ba lớp của da.', 'Three layers of skin.') } },
          { id: 'normal-temp', front: q('Thân nhiệt người bình thường là bao nhiêu?', 'What is normal human body temperature?'),
            back: q('Khoảng 37 °C, dao động không quá 0,5 °C. Dưới 35 °C hoặc trên 38 °C gây rối loạn cơ quan.', 'About 37 °C, varying by no more than 0.5 °C. Below 35 °C or above 38 °C disrupts organs.') },
          { id: 'hot-response', front: q('Da phản ứng thế nào khi trời nóng?', 'How does skin respond when it is hot?'),
            back: q('Mao mạch dưới da dãn, cơ chân lông dãn, tuyến mồ hôi tăng tiết mồ hôi bay hơi mang nhiệt ra ngoài.', 'Skin capillaries widen, hair relaxes and evaporating sweat carries heat away.'),
            figure: { svg: picHot, alt: q('Da khi trời nóng.', 'Skin in hot weather.') } },
          { id: 'cold-response', front: q('Da và cơ phản ứng thế nào khi trời lạnh?', 'How do skin and muscles respond when it is cold?'),
            back: q('Mao mạch co, cơ chân lông co (nổi da gà), không tiết mồ hôi để giảm mất nhiệt; lạnh quá thì run cơ sinh nhiệt.', 'Capillaries narrow, goosebumps form and sweating stops to save heat; shivering produces heat.'),
            figure: { svg: picCold, alt: q('Da khi trời lạnh.', 'Skin in cold weather.') } },
          { id: 'clean-skin', front: q('Vì sao cần giữ da sạch hằng ngày?', 'Why should we keep skin clean every day?'),
            back: q('Da sạch diệt khoảng 85% vi khuẩn (da bẩn chỉ ~5%), giúp tránh bít tắc nang lông gây mụn và nấm da.', 'Clean skin kills about 85% of bacteria (dirty skin ~5%), helping prevent clogged pores, acne and fungal rashes.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
