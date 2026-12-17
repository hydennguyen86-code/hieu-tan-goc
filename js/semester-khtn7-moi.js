/* Phần tuỳ chọn: 12 câu trắc nghiệm MỚI cho đề ôn học kỳ 1 · Khoa học tự nhiên 7
 * (Kết nối tri thức với cuộc sống, NXB Giáo dục Việt Nam, GDPT 2018; phạm vi Bài 1–17).
 * Nạp sau js/semester-review.js (và sau semester-khtn7-tuluan.js nếu có).
 * Nguồn đối chiếu: mục lục SGK-OCR/k7/005.txt, các bài HK1 trong lessons/c7-* và p7-*,
 * khuôn mã js/semester-math7.js và js/semester-review.js.
 * Bản quyền: Toàn bộ 12 câu hỏi song ngữ, 3 hình SVG và lời giải được biên soạn mới hoàn toàn cho Hiểu Tận Gốc,
 * không sao chép hay chuyển thể câu hỏi hoặc hình vẽ từ bài học hay nguồn bên ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var ex = KL && KL.semesterExams && KL.semesterExams.science7;
  if (!ex) return;

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }

  var svgSpeedGraph =
    '<svg viewBox="0 0 340 215" xmlns="http://www.w3.org/2000/svg" role="img">' +
    '<rect x="0" y="0" width="340" height="215" rx="10" fill="#f8fafc"/>' +
    '<line x1="60" y1="170" x2="310" y2="170" stroke="#334155" stroke-width="2"/>' +
    '<line x1="60" y1="170" x2="60" y2="28" stroke="#334155" stroke-width="2"/>' +
    '<polygon points="310,170 301,165 301,175" fill="#334155"/>' +
    '<polygon points="60,28 55,37 65,37" fill="#334155"/>' +
    '<line x1="60" y1="110" x2="290" y2="110" stroke="#cbd5e1" stroke-dasharray="4 4"/>' +
    '<line x1="60" y1="50" x2="290" y2="50" stroke="#cbd5e1" stroke-dasharray="4 4"/>' +
    '<line x1="140" y1="170" x2="140" y2="110" stroke="#cbd5e1" stroke-dasharray="4 4"/>' +
    '<line x1="180" y1="170" x2="180" y2="110" stroke="#cbd5e1" stroke-dasharray="4 4"/>' +
    '<line x1="260" y1="170" x2="260" y2="50" stroke="#cbd5e1" stroke-dasharray="4 4"/>' +
    '<polyline points="60,170 140,110 180,110 260,50" fill="none" stroke="#2563eb" stroke-width="3.5"/>' +
    '<circle cx="60" cy="170" r="4.5" fill="#1d4ed8"/>' +
    '<circle cx="140" cy="110" r="4.5" fill="#1d4ed8"/>' +
    '<circle cx="180" cy="110" r="4.5" fill="#1d4ed8"/>' +
    '<circle cx="260" cy="50" r="4.5" fill="#1d4ed8"/>' +
    '<text x="72" y="34" font-size="18" font-weight="700" fill="#0f172a">s (km)</text>' +
    '<text x="275" y="196" font-size="18" font-weight="700" fill="#0f172a">t (phút)</text>' +
    '<text x="42" y="176" font-size="18" fill="#334155">0</text>' +
    '<text x="42" y="116" font-size="18" fill="#334155">3</text>' +
    '<text x="42" y="56" font-size="18" fill="#334155">6</text>' +
    '<text x="129" y="194" font-size="18" fill="#334155">10</text>' +
    '<text x="171" y="194" font-size="18" fill="#334155">15</text>' +
    '<text x="248" y="194" font-size="18" fill="#334155">25</text>' +
    '<text x="70" y="162" font-size="18" font-weight="700" fill="#1d4ed8">O</text>' +
    '<text x="128" y="100" font-size="18" font-weight="700" fill="#1d4ed8">A</text>' +
    '<text x="184" y="102" font-size="18" font-weight="700" fill="#1d4ed8">B</text>' +
    '<text x="268" y="54" font-size="18" font-weight="700" fill="#1d4ed8">C</text>' +
    '</svg>';

  var svgConvergeBeam =
    '<svg viewBox="0 0 340 165" xmlns="http://www.w3.org/2000/svg" role="img">' +
    '<rect x="0" y="0" width="340" height="165" rx="10" fill="#f8fafc"/>' +
    '<line x1="36" y1="30" x2="275" y2="85" stroke="#d97706" stroke-width="3"/>' +
    '<line x1="36" y1="85" x2="275" y2="85" stroke="#d97706" stroke-width="3"/>' +
    '<line x1="36" y1="140" x2="275" y2="85" stroke="#d97706" stroke-width="3"/>' +
    '<polygon points="168,60 154,51 151,63" fill="#d97706"/>' +
    '<polygon points="168,85 154,79 154,91" fill="#d97706"/>' +
    '<polygon points="168,110 151,107 154,119" fill="#d97706"/>' +
    '<circle cx="275" cy="85" r="6" fill="#dc2626"/>' +
    '<text x="286" y="92" font-size="18" font-weight="700" fill="#dc2626">F</text>' +
    '<text x="36" y="156" font-size="18" fill="#334155">Tia sáng</text>' +
    '</svg>';

  var svgMirrorAngle =
    '<svg viewBox="0 0 340 195" xmlns="http://www.w3.org/2000/svg" role="img">' +
    '<rect x="0" y="0" width="340" height="195" rx="10" fill="#f8fafc"/>' +
    '<line x1="35" y1="150" x2="305" y2="150" stroke="#0f172a" stroke-width="4"/>' +
    '<line x1="50" y1="150" x2="40" y2="164" stroke="#64748b" stroke-width="2"/>' +
    '<line x1="90" y1="150" x2="80" y2="164" stroke="#64748b" stroke-width="2"/>' +
    '<line x1="130" y1="150" x2="120" y2="164" stroke="#64748b" stroke-width="2"/>' +
    '<line x1="170" y1="150" x2="160" y2="164" stroke="#64748b" stroke-width="2"/>' +
    '<line x1="210" y1="150" x2="200" y2="164" stroke="#64748b" stroke-width="2"/>' +
    '<line x1="250" y1="150" x2="240" y2="164" stroke="#64748b" stroke-width="2"/>' +
    '<line x1="290" y1="150" x2="280" y2="164" stroke="#64748b" stroke-width="2"/>' +
    '<line x1="170" y1="150" x2="170" y2="28" stroke="#64748b" stroke-width="2" stroke-dasharray="6 5"/>' +
    '<line x1="65" y1="76" x2="170" y2="150" stroke="#2563eb" stroke-width="3"/>' +
    '<line x1="170" y1="150" x2="275" y2="76" stroke="#dc2626" stroke-width="3"/>' +
    '<polygon points="124,117 118,105 110,115" fill="#2563eb"/>' +
    '<polygon points="228,109 214,111 222,121" fill="#dc2626"/>' +
    '<path d="M 134 125 A 44 44 0 0 1 206 125" fill="none" stroke="#0f172a" stroke-width="2"/>' +
    '<text x="150" y="106" font-size="18" font-weight="700" fill="#0f172a">110°</text>' +
    '<text x="50" y="72" font-size="18" font-weight="700" fill="#2563eb">S</text>' +
    '<text x="278" y="72" font-size="18" font-weight="700" fill="#dc2626">R</text>' +
    '<text x="176" y="40" font-size="18" font-weight="700" fill="#475569">N</text>' +
    '<text x="165" y="182" font-size="18" font-weight="700" fill="#0f172a">I</text>' +
    '</svg>';

  var extra = {
    title: { vi: 'Ôn thêm · 12 câu mới (chưa có trong bài học)', en: 'Extra · 12 new questions (not in the lessons)' },
    optional: true,
    optionalLabel: { vi: 'Thêm 12 câu mới để tự kiểm', en: 'Add 12 new questions to test yourself' },
    items: [
      {
        lesson: 'c7-periodic-table',
        question: q(
          'k7m-c1', 'explain',
          'Nguyên tử phosphorus (P) có 15 electron xếp lần lượt vào các lớp 2, 8, 5. Trong bảng tuần hoàn, P nằm ở đâu?',
          'A phosphorus (P) atom has 15 electrons arranged in shells 2, 8, 5. Where is P in the periodic table?',
          [
            o('Chu kì 3, nhóm VA', 'Period 3, group VA', 'Đúng.', 'Correct.', true),
            o('Chu kì 5, nhóm IIIA', 'Period 5, group IIIA',
              'Con đổi ngược rồi: số lớp electron là số thứ tự chu kì, còn số electron lớp ngoài cùng là số thứ tự nhóm.',
              'You swapped them: the number of shells gives the period, and outer-shell electrons give the group.'),
            o('Chu kì 3, nhóm IIIA', 'Period 3, group IIIA',
              'P có 3 lớp nên ở chu kì 3, nhưng lớp ngoài cùng có 5 electron nên thuộc nhóm VA, không phải IIIA.',
              'P has 3 shells (period 3), but 5 outer electrons place it in group VA, not IIIA.'),
            o('Chu kì 2, nhóm VA', 'Period 2, group VA',
              'P có 3 lớp electron (2, 8, 5) nên ở chu kì 3. Chu kì 2 chỉ gồm các nguyên tố có 2 lớp.',
              'P has 3 electron shells (2, 8, 5), so it is in period 3, not period 2.')
          ],
          'Số lớp electron cho biết số thứ tự chu kì (3 lớp nên chu kì 3). Số electron lớp ngoài cùng cho biết nhóm A (5 electron nên nhóm VA).',
          'The number of shells gives the period (3 shells -> period 3). The outer-shell electrons give group A (5 -> group VA).'
        )
      },
      {
        lesson: 'c7-bonds',
        question: q(
          'k7m-c2', 'find-error',
          'Minh nói: "Phân tử khí chlorine (Cl₂) có liên kết ion vì tạo bởi hai nguyên tử phi kim." Minh nhầm ở đâu?',
          'Minh says: "Chlorine gas (Cl₂) has an ionic bond because it is made of two non-metal atoms." What is Minh\'s mistake?',
          [
            o('Hai nguyên tử Cl dùng chung cặp electron nên là liên kết cộng hoá trị',
              'Two Cl atoms share an electron pair, so it is a covalent bond',
              'Đúng.', 'Correct.', true),
            o('Chlorine là kim loại nên không tạo được liên kết ion',
              'Chlorine is a metal, so it cannot form an ionic bond',
              'Chlorine là phi kim. Minh sai ở chỗ hai nguyên tử phi kim góp chung electron tạo liên kết cộng hoá trị.',
              'Chlorine is a non-metal. Two non-metal atoms share electrons to form a covalent bond.'),
            o('Phân tử Cl₂ không có liên kết hoá học nào',
              'A Cl₂ molecule has no chemical bond at all',
              'Hai nguyên tử Cl liên kết bền với nhau bằng một cặp electron dùng chung tạo thành phân tử Cl₂.',
              'The two Cl atoms are held together by a shared pair of electrons in the Cl₂ molecule.'),
            o('Liên kết ion chỉ có khi phân tử gồm từ ba nguyên tử trở lên',
              'Ionic bonds only happen with three or more atoms',
              'Muối ăn NaCl chỉ có hai loại ion Na⁺ và Cl⁻. Liên kết ion hình thành giữa kim loại và phi kim.',
              'Table salt NaCl has just Na⁺ and Cl⁻ ions. Ionic bonds form between metals and non-metals.')
          ],
          'Mỗi nguyên tử Cl (phi kim) góp 1 electron tạo cặp dùng chung. Liên kết tạo bằng cặp electron dùng chung là liên kết cộng hoá trị.',
          'Each Cl atom (non-metal) contributes 1 electron to a shared pair, which forms a covalent bond.'
        )
      },
      {
        lesson: 'c7-formula-write',
        question: q(
          'k7m-c3', 'compute',
          'Đá vôi ở Ninh Bình giàu calcium carbonate (CaCO₃). Biết Ca = 40, C = 12, O = 16 amu. Khối lượng phân tử CaCO₃ bằng bao nhiêu?',
          'Limestone in Ninh Binh is rich in calcium carbonate (CaCO₃). Given Ca = 40, C = 12, O = 16 amu, what is the molecular mass of CaCO₃?',
          [
            o('100 amu', '100 amu', 'Đúng.', 'Correct.', true),
            o('68 amu', '68 amu',
              'Con mới cộng 40 + 12 + 16 mà quên nhân 3 cho ba nguyên tử oxygen (O₃).',
              'You added 40 + 12 + 16 and forgot to multiply oxygen by 3 for O₃.'),
            o('204 amu', '204 amu',
              'Chỉ số 3 chỉ thuộc về nguyên tử O, không nhân cả tổng (40 + 12 + 16) lên 3 lần.',
              'The subscript 3 applies only to O, not to the whole sum (40 + 12 + 16).'),
            o('84 amu', '84 amu',
              'Con tính nhầm 16 × 3 thành 32. Vì 16 × 3 = 48 nên 40 + 12 + 48 = 100 amu.',
              'Check 16 × 3: it is 48, not 32, so 40 + 12 + 48 = 100 amu.')
          ],
          'Phân tử CaCO₃ gồm 1 nguyên tử Ca, 1 nguyên tử C và 3 nguyên tử O: 40 + 12 + 16 × 3 = 100 amu.',
          'CaCO₃ has 1 Ca, 1 C, and 3 O atoms: 40 + 12 + 16 × 3 = 100 amu.'
        )
      },
      {
        lesson: 'p7-speed',
        question: q(
          'k7m-s1', 'compute',
          'Nhìn đồ thị quãng đường – thời gian chuyến đi xe đạp của Nam. Đoạn nào xe đứng yên và trong bao lâu?',
          'Look at the distance-time graph of Nam\'s bike ride. Which segment shows the bike stopped, and for how long?',
          [
            o('Đoạn AB, trong 5 phút', 'Segment AB, for 5 minutes', 'Đúng.', 'Correct.', true),
            o('Đoạn AB, trong 15 phút', 'Segment AB, for 15 minutes',
              'Con đọc nhầm mốc thời gian tại B (15 phút) thành thời gian dừng. Phải lấy 15 − 10 = 5 phút.',
              '15 minutes is the clock time at B. Subtract the start time: 15 − 10 = 5 minutes.'),
            o('Đoạn OA, trong 10 phút', 'Segment OA, for 10 minutes',
              'Trên đoạn OA, quãng đường tăng đều từ 0 đến 3 km nên xe đang chạy, không đứng yên.',
              'On OA, distance rises steadily from 0 to 3 km, so the bike is moving.'),
            o('Đoạn BC, trong 10 phút', 'Segment BC, for 10 minutes',
              'Trên đoạn BC, quãng đường tăng từ 3 km lên 6 km nên xe đang đi tiếp.',
              'On BC, distance increases from 3 km to 6 km, so the bike is moving again.')
          ],
          'Trên đồ thị s–t, đoạn nằm ngang AB ứng với quãng đường không đổi (3 km), nên xe đứng yên từ phút 10 đến phút 15, tức 5 phút.',
          'On an s-t graph, the flat line AB means constant distance (3 km), so the bike rests from 10 to 15 minutes: 5 minutes.',
          {
            svg: svgSpeedGraph,
            alt: {
              vi: 'Đồ thị quãng đường theo thời gian gồm ba đoạn OA đi lên từ 0 đến 3 km trong 10 phút, AB nằm ngang từ phút 10 đến 15, và BC đi lên đến 6 km ở phút 25.',
              en: 'Distance-time graph with OA rising from 0 to 3 km in 10 minutes, AB flat from 10 to 15 minutes, and BC rising to 6 km at 25 minutes.'
            }
          }
        )
      },
      {
        lesson: 'p7-speed',
        question: q(
          'k7m-s2', 'real-world',
          'Tàu hoả Thống Nhất chạy đều 72 km/h trên đoạn đường thẳng dài 18 km. Tàu đi hết đoạn đó trong bao nhiêu phút?',
          'A Thong Nhat train travels steadily at 72 km/h along a straight 18 km stretch. How many minutes does it take?',
          [
            o('15 phút', '15 minutes', 'Đúng.', 'Correct.', true),
            o('4 phút', '4 minutes',
              'Con chia ngược v : s = 72 : 18 = 4. Phải dùng t = s : v rồi đổi giờ sang phút.',
              'You divided v / s instead of s / v. Use t = s / v, then convert hours to minutes.'),
            o('25 phút', '25 minutes',
              '0,25 giờ là một phần tư giờ (15 phút), không phải 25 phút vì 1 giờ chỉ có 60 phút.',
              '0.25 hours is a quarter of an hour (15 minutes), not 25 minutes.'),
            o('4 giờ', '4 hours',
              'Quãng đường 18 km ngắn hơn 72 km nên thời gian đi phải nhỏ hơn 1 giờ.',
              '18 km is shorter than 72 km, so the trip takes less than 1 hour.')
          ],
          'Thời gian tàu chạy là t = s : v = 18 : 72 = 0,25 giờ. Đổi sang phút: 0,25 × 60 = 15 phút.',
          'Time taken: t = s / v = 18 / 72 = 0.25 h. In minutes: 0.25 × 60 = 15 minutes.'
        )
      },
      {
        lesson: 'p7-braking',
        question: q(
          'k7m-s3', 'find-error',
          'Trên quốc lộ có biển giới hạn 60 km/h. Huy nói: "Trời mưa to cứ chạy đúng 60 km/h là luôn an toàn." Huy sai ở đâu?',
          'A national road has a 60 km/h speed-limit sign. Huy says: "In heavy rain, driving at 60 km/h is always safe." What is Huy\'s mistake?',
          [
            o('Trời mưa đường trơn và tầm nhìn kém nên phải giảm tốc độ thấp hơn 60 km/h',
              'Wet roads are slippery and visibility is poor, so speed must be lower than 60 km/h',
              'Đúng.', 'Correct.', true),
            o('Biển 60 km/h là tốc độ tối thiểu nên xe phải chạy nhanh hơn mức đó',
              'The 60 km/h sign is a minimum speed, so vehicles must go faster',
              'Biển giới hạn tốc độ quy định tốc độ tối đa cho phép, không phải tốc độ tối thiểu.',
              'A speed-limit sign sets the maximum allowed speed, not the minimum.'),
            o('Trời mưa xe nặng hơn nên phanh sẽ dừng nhanh hơn ngày nắng',
              'In rain a vehicle is heavier, so it brakes faster than on a dry day',
              'Nước mưa làm giảm ma sát giữa lốp và mặt đường, khiến quãng đường phanh dài hơn.',
              'Rain lowers tyre grip on the road, making the braking distance longer.'),
            o('Chỉ cần bật đèn pha là chạy 60 km/h trời mưa vẫn dừng kịp như trời nắng',
              'Turning on headlights lets a car at 60 km/h stop just as quickly in rain',
              'Bật đèn giúp dễ nhìn hơn nhưng mặt đường vẫn trơn, nên vẫn cần giảm tốc độ.',
              'Headlights help you see better, but the road is still slippery, so you must slow down.')
          ],
          'Biển báo chỉ nêu tốc độ tối đa khi đường thuận lợi. Trời mưa đường trơn làm tăng quãng đường phanh, nên con cần đi chậm hơn và giữ khoảng cách lớn hơn.',
          'The sign gives the limit for good conditions. In rain, slippery roads increase braking distance, so drivers must slow down and leave more space.'
        )
      },
      {
        lesson: 'p7-sound',
        question: q(
          'k7m-a1', 'explain',
          'Khi đánh mạnh hơn vào cùng một chỗ trên mặt trống trường, âm thanh nghe to hơn vì sao?',
          'When the school drum is hit harder at the same spot, why does the sound become louder?',
          [
            o('Mặt trống dao động với biên độ lớn hơn', 'The drumhead vibrates with a larger amplitude', 'Đúng.', 'Correct.', true),
            o('Mặt trống dao động với tần số lớn hơn nhiều', 'The drumhead vibrates at a much higher frequency',
              'Tần số quyết định độ cao (bổng hay trầm) của âm, còn độ to phụ thuộc vào biên độ dao động.',
              'Frequency controls pitch (high or low), while loudness depends on amplitude.'),
            o('Sóng âm truyền trong không khí nhanh hơn', 'Sound waves travel faster through the air',
              'Tốc độ truyền âm phụ thuộc vào môi trường, không phụ thuộc việc đánh trống mạnh hay nhẹ.',
              'Sound speed depends on the medium, not on how hard the drum is hit.'),
            o('Không khí trước mặt trống nóng lên đột ngột', 'The air in front of the drum suddenly heats up',
              'Đánh mạnh làm mặt trống rung lệch xa vị trí cân bằng hơn (biên độ lớn hơn), không phải do nóng lên.',
              'Hitting harder makes the drumhead move further from rest (larger amplitude), not heat the air.')
          ],
          'Độ to của âm phụ thuộc vào biên độ dao động của nguồn âm. Đánh mạnh làm biên độ mặt trống lớn hơn nên âm to hơn.',
          'Loudness depends on vibration amplitude. Hitting harder gives the drumhead a larger amplitude, making a louder sound.'
        )
      },
      {
        lesson: 'p7-sound',
        question: q(
          'k7m-a2', 'compute',
          'Cánh ong đập 500 lần trong 2 giây, cánh muỗi đập 1 650 lần trong 3 giây. Con nào phát âm cao hơn?',
          'A bee flaps its wings 500 times in 2 s; a mosquito flaps 1,650 times in 3 s. Which makes a higher-pitched sound?',
          [
            o('Muỗi, vì tần số 550 Hz lớn hơn 250 Hz của ong',
              'The mosquito, because 550 Hz is higher than the bee\'s 250 Hz',
              'Đúng.', 'Correct.', true),
            o('Ong, vì tần số 1 000 Hz lớn hơn muỗi',
              'The bee, because its frequency is 1,000 Hz',
              'Con nhân số dao động với thời gian thay vì chia. Tần số bằng số dao động chia cho thời gian.',
              'You multiplied instead of dividing. Frequency equals vibrations divided by time.'),
            o('Muỗi, vì tổng số lần đập lớn hơn mà không cần xét thời gian',
              'The mosquito, just because its total flaps are larger without checking time',
              'Muốn so độ cao phải so tần số (số dao động trong 1 giây), không thể chỉ nhìn tổng số lần đập.',
              'Pitch depends on frequency (vibrations per second), not just the total count.'),
            o('Hai con phát âm cao bằng nhau vì đều là côn trùng',
              'Both have the same pitch because both are insects',
              'Độ cao phụ thuộc vào tần số dao động: 550 Hz lớn hơn 250 Hz nên tiếng muỗi bổng hơn.',
              'Pitch depends on frequency: 550 Hz is higher than 250 Hz, so the mosquito sounds higher.')
          ],
          'Tần số cánh ong: 500 : 2 = 250 Hz; cánh muỗi: 1 650 : 3 = 550 Hz. Vì 550 Hz > 250 Hz nên muỗi phát âm cao hơn.',
          'Bee frequency: 500 / 2 = 250 Hz; mosquito: 1,650 / 3 = 550 Hz. Since 550 Hz > 250 Hz, the mosquito has a higher pitch.'
        )
      },
      {
        lesson: 'p7-sound-reflection',
        question: q(
          'k7m-a3', 'real-world',
          'Trong không khí (tốc độ âm 340 m/s), muốn nghe tiếng vang khi vỗ tay trước tường gạch, con cần đứng cách tường ít nhất bao nhiêu?',
          'In air (sound speed 340 m/s), how far from a brick wall must you stand at least to hear an echo when clapping?',
          [
            o('Khoảng 11,3 m', 'About 11.3 m', 'Đúng.', 'Correct.', true),
            o('Khoảng 22,7 m', 'About 22.7 m',
              '22,7 m là tổng quãng đường âm vừa đi tới tường vừa dội về. Khoảng cách tới tường chỉ bằng một nửa.',
              '22.7 m is the round-trip distance to the wall and back; divide by 2 for the distance to the wall.'),
            o('Khoảng 34 m', 'About 34 m',
              'Con đang tính cho 0,1 giây đi một chiều. Thời gian tối thiểu để tai phân biệt tiếng vang là 1/15 giây.',
              'That assumes 0.1 s one way. The minimum time gap to hear an echo is 1/15 s.'),
            o('Đứng cách 2 m cũng nghe được tiếng vang', 'Standing 2 m away is enough for an echo',
              'Ở khoảng cách 2 m, âm phản xạ dội về quá nhanh (chưa tới 1/15 giây) nên hoà lẫn vào âm trực tiếp.',
              'At 2 m, the reflected sound returns in far less than 1/15 s and blends with the direct sound.')
          ],
          'Để nghe tiếng vang, âm phản xạ phải đến tai chậm hơn ít nhất 1/15 giây. Khoảng cách tối thiểu: (340 × 1/15) : 2 ≈ 11,3 m.',
          'An echo needs at least a 1/15 s delay. Minimum distance to the wall: (340 × 1/15) / 2 ≈ 11.3 m.'
        )
      },
      {
        lesson: 'p7-light-shadow',
        question: q(
          'k7m-l1', 'explain',
          'Nhìn hình biểu diễn đường truyền của ba tia sáng. Đây là loại chùm sáng nào?',
          'Look at the diagram showing three light rays. What kind of light beam is this?',
          [
            o('Chùm sáng hội tụ', 'Converging beam', 'Đúng.', 'Correct.', true),
            o('Chùm sáng phân kì', 'Diverging beam',
              'Chùm phân kì gồm các tia loe rộng ra xa nhau, ngược với các tia đang chụm lại tại điểm F.',
              'A diverging beam spreads apart, opposite to rays meeting at point F.'),
            o('Chùm sáng song song', 'Parallel beam',
              'Chùm song song gồm các tia không giao nhau trên đường truyền, còn ở hình này các tia gặp nhau tại F.',
              'Parallel rays never meet, whereas these rays meet at point F.'),
            o('Chùm sáng phản xạ', 'Reflected beam',
              'Hình chỉ biểu diễn các tia sáng truyền thẳng rồi chụm lại tại một điểm, không có mặt phản xạ.',
              'The diagram shows straight rays meeting at a point, with no reflecting surface.')
          ],
          'Chùm sáng hội tụ gồm các tia sáng giao nhau (chụm lại) tại một điểm trên đường truyền của chúng.',
          'A converging beam consists of light rays that meet at a single point along their path.',
          {
            svg: svgConvergeBeam,
            alt: {
              vi: 'Ba tia sáng có mũi tên hướng từ trái sang phải, chụm lại giao nhau tại điểm F.',
              en: 'Three light rays with arrows pointing left to right, converging to meet at point F.'
            }
          }
        )
      },
      {
        lesson: 'p7-reflection',
        question: q(
          'k7m-l2', 'compute',
          'Chiếu tia sáng SI tới gương phẳng, góc hợp bởi tia tới SI và tia phản xạ IR bằng 110°. Góc tới bằng bao nhiêu?',
          'A light ray SI strikes a plane mirror so the angle between incident ray SI and reflected ray IR is 110°. What is the angle of incidence?',
          [
            o('55°', '55°', 'Đúng.', 'Correct.', true),
            o('110°', '110°',
              '110° là tổng cả góc tới và góc phản xạ, không phải riêng góc tới.',
              '110° is the sum of the angles of incidence and reflection, not the angle of incidence alone.'),
            o('35°', '35°',
              '35° là góc giữa tia tới và mặt gương (90° − 55°), không phải góc tới hợp với pháp tuyến.',
              '35° is the angle with the mirror surface (90° − 55°), not with the normal.'),
            o('70°', '70°',
              'Con lấy 180° − 110° = 70°. Góc tới chỉ bằng một nửa góc hợp bởi tia tới và tia phản xạ.',
              'Do not subtract from 180°. The angle of incidence is half the angle between SI and IR.')
          ],
          'Theo định luật phản xạ ánh sáng, góc phản xạ bằng góc tới (i\' = i). Do đó 2i = 110°, suy ra góc tới i = 55°.',
          'By the law of reflection, i\' = i. Thus 2i = 110°, giving an angle of incidence i = 55°.',
          {
            svg: svgMirrorAngle,
            alt: {
              vi: 'Tia tới SI chiếu vào gương phẳng tại I tạo tia phản xạ IR, góc SIR bằng 110 độ, có pháp tuyến IN nét đứt.',
              en: 'Incident ray SI hits a plane mirror at I and reflects as IR, with angle SIR equal to 110 degrees and dashed normal IN.'
            }
          }
        )
      },
      {
        lesson: 'p7-reflection',
        question: q(
          'k7m-l3', 'find-error',
          'Khi lùi ra xa gương phẳng ở tiệm cắt tóc, Trang nói ảnh của mình trong gương nhỏ lại. Nhận xét nào đúng?',
          'Stepping back from a flat mirror at a barbershop, Trang says her image shrinks. Which comment is correct?',
          [
            o('Trang nhầm: ảnh luôn cao bằng vật, chỉ trông nhỏ đi vì ở xa mắt hơn',
              'Trang is wrong: the image always matches the object\'s height and only looks smaller because it is further away',
              'Đúng.', 'Correct.', true),
            o('Trang đúng: càng xa gương phẳng thì ảnh ảo càng bị thu nhỏ',
              'Trang is right: moving further from a flat mirror shrinks the virtual image',
              'Ảnh tạo bởi gương phẳng luôn có độ lớn bằng vật, không phụ thuộc khoảng cách tới gương.',
              'A plane mirror image always has the same size as the object, regardless of distance.'),
            o('Trang nhầm: lùi xa gương thì ảnh sẽ phóng to hơn vật thật',
              'Trang is wrong: stepping further away makes the image larger than the object',
              'Gương phẳng không phóng to hay thu nhỏ vật; kích thước ảnh luôn đúng bằng kích thước vật.',
              'A flat mirror neither magnifies nor shrinks; the image size always equals the object size.'),
            o('Trang đúng: ánh sáng đi xa hơn nên yếu đi làm ảnh co lại',
              'Trang is right: light travels further and weakens, making the image shrink',
              'Khoảng cách xa hơn chỉ làm góc nhìn nhỏ đi, còn độ lớn thật của ảnh qua gương phẳng không đổi.',
              'Greater distance only narrows the viewing angle; the image\'s actual size stays unchanged.')
          ],
          'Ảnh của vật tạo bởi gương phẳng luôn có độ lớn bằng vật. Khi con lùi xa, ảnh cũng lùi xa mắt hơn nên trông nhỏ đi.',
          'A plane mirror image is always the same size as the object. Stepping back moves the image further from your eyes, so it only looks smaller.'
        )
      }
    ]
  };

  var base = ex.groups;
  ex.groups = function () { return base().concat([extra]); };
})(typeof window === 'undefined' ? globalThis : window);
