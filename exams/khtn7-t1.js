/* Thi thử tháng 1 · Khoa học tự nhiên 7 (Kết nối tri thức): Chương VI · Từ (Bài 18–20) và
 * Chương VII · Khái quát về trao đổi chất và chuyển hoá năng lượng, Quang hợp ở thực vật (Bài 21–22).
 * Năm câu mượn nguyên từ bài p7-magnet, p7-electromagnet (không đổi id, đáp án); các câu khác viết riêng cho đề.
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', NRED = '#dc2626', SBLUE = '#2563eb', LINE = '#64748b';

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
  function borrow(lesson, id) { return { lesson: lesson, ref: id }; }

  /* ---------- hình: thanh nam châm và đường sức từ (không vẽ chiều, để con tự chọn) ---------- */
  function magnet() {
    return '<rect x="140" y="96" width="60" height="32" fill="' + NRED + '" stroke="' + INK + '" stroke-width="2.5"/><rect x="200" y="96" width="60" height="32" fill="' + SBLUE + '" stroke="' + INK + '" stroke-width="2.5"/>' +
      T(170, 121, 'N', '', { size: 22, weight: 900, fill: '#fff' }) + T(230, 121, 'S', '', { size: 22, weight: 900, fill: '#fff' });
  }
  function fieldLines() {
    var s = '';
    [[12, 34, 30], [9, 58, 70], [5, 84, 120]].forEach(function (l) {   // [khoảng cách từ trục ở đầu cực, độ phồng, độ loe]
      var d = l[0], hgt = l[1], a = l[2];
      s += '<path d="M140,' + (112 - d) + ' C' + (140 - a) + ',' + (112 - d - hgt * 1.6) + ' ' + (260 + a) + ',' + (112 - d - hgt * 1.6) + ' 260,' + (112 - d) + '" fill="none" stroke="' + LINE + '" stroke-width="2.5"/>';
      s += '<path d="M140,' + (112 + d) + ' C' + (140 - a) + ',' + (112 + d + hgt * 1.6) + ' ' + (260 + a) + ',' + (112 + d + hgt * 1.6) + ' 260,' + (112 + d) + '" fill="none" stroke="' + LINE + '" stroke-width="2.5"/>';
    });
    return s + '<line x1="40" y1="112" x2="140" y2="112" stroke="' + LINE + '" stroke-width="2.5"/><line x1="260" y1="112" x2="360" y2="112" stroke="' + LINE + '" stroke-width="2.5"/>';
  }
  var figLines = card(fieldLines() + magnet(), 224);
  function dot(x, y, label) { return '<circle cx="' + x + '" cy="' + y + '" r="8" fill="#f59e0b" stroke="' + INK + '" stroke-width="2"/>' + T(x + (label === 'A' ? -4 : 0), y - 14, label, '', { size: 20, weight: 900, fill: INK }); }
  var figDense = card(fieldLines() + magnet() + dot(126, 100, 'A') + dot(200, 18 + 12, 'B') + dot(372, 160, 'C'), 224);

  /* ---------- câu hỏi ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Nam châm (Bài 18)', en: 'Part 1 · Magnets (Lesson 18)' },
      recap: [
        { vi: 'Nam châm nào cũng có hai cực là cực Bắc (N) và cực Nam (S). Hai cực cùng tên đẩy nhau, khác tên hút nhau.', en: 'Every magnet has two poles, N and S. Like poles repel, unlike poles attract.' },
        { vi: 'Nam châm hút sắt, thép, niken, cobalt, nhưng không hút nhôm, đồng, nhựa, giấy.', en: 'Magnets attract iron, steel, nickel and cobalt, not aluminium, copper, plastic or paper.' }
      ],
      items: [
        q('k7-break', 'predict', 'Bẻ đôi một thanh nam châm thẳng. Mỗi nửa sẽ thế nào?', 'You break a bar magnet in half. What is each half like?', [
          o('Mỗi nửa vẫn có đủ hai cực N và S', 'Each half still has both N and S', 'Đúng. Mỗi mảnh là một nam châm mới có hai cực.', 'Correct. Each piece is a new magnet with two poles.', true),
          o('Một nửa chỉ có cực N, nửa kia chỉ có S', 'One half is only N, the other only S', 'Con đang tưởng tách riêng được từng cực. Thực ra chỗ gãy tự tạo thành hai cực mới.', 'You cannot get a single pole. New poles appear at the break.'),
          o('Hai nửa không còn là nam châm nữa', 'Neither half is a magnet any more', 'Con nhầm rằng bẻ gãy sẽ mất từ tính. Thực ra mỗi mảnh vẫn hút được sắt.', 'Breaking does not remove magnetism; each piece still attracts iron.')
        ], 'Nam châm nào cũng có hai cực, kể cả mảnh nhỏ bẻ ra.', 'Every magnet, even a small broken piece, has two poles.'),
        q('k7-materials', 'explain', 'Đưa một nam châm lại gần. Vật nào bị nam châm hút?', 'You bring a magnet close. Which object is clearly attracted?', [
          o('Cái đinh sắt', 'An iron nail', 'Đúng. Sắt là vật liệu từ nên bị nam châm hút.', 'Correct. Iron is a magnetic material.', true),
          o('Cái lon nhôm', 'An aluminium can', 'Con đang nhầm rằng kim loại nào cũng bị hút. Nhôm là kim loại nhưng không bị nam châm hút.', 'Aluminium is a metal but is not attracted. Not every metal is.'),
          o('Mẩu giấy vụn', 'Scraps of paper', 'Con nhầm với thước nhựa cọ xát bị nhiễm điện. Nam châm không hút giấy vụn.', 'A rubbed plastic ruler picks up paper (static). A magnet does not.')
        ], 'Nam châm hút vật liệu từ như sắt, thép, niken, cobalt.', 'Magnets attract magnetic materials such as iron and steel.'),
        borrow('p7-magnet', 'p-two-s'),
        q('k7-compass-n', 'find-error', 'Bạn Minh nói: "Đầu N của kim la bàn chỉ hướng Nam, vì N là chữ đầu của Nam." Lời Minh sai ở đâu?', 'Minh says: "The N end of a compass needle points south, because N stands for Nam (south)." What is wrong?', [
          o('N là cực Bắc, đầu N chỉ hướng Bắc', 'N is the north pole; it points north', 'Đúng. N viết tắt của North, cực Bắc. Đầu N chỉ hướng Bắc địa lí.', 'Correct. N is for North; it points to geographic north.', true),
          o('Đầu N của kim la bàn chỉ hướng Đông', 'The N end points east', 'Con nhớ nhầm hướng rồi. Kim la bàn luôn chỉ hướng Bắc – Nam, không chỉ Đông – Tây.', 'A compass needle lines up north–south, not east–west.'),
          o('Minh nói đúng, đầu N chỉ hướng Nam', 'Minh is right; it points south', 'Con bị nhầm giống Minh rồi. Chữ N là viết tắt của North (Bắc), đầu chỉ hướng Nam là S.', 'The end pointing south is S. N means North.')
        ], 'Kim la bàn là nam châm nhỏ. Đầu N (cực Bắc) chỉ hướng Bắc, đầu S chỉ hướng Nam.', 'The N end of the needle points north, the S end south.')
      ] },
    { title: { vi: 'Phần 2 · Từ trường (Bài 19)', en: 'Part 2 · Magnetic fields (Lesson 19)' },
      recap: [
        { vi: 'Xung quanh nam châm và dòng điện đều có **từ trường**. Đặt kim nam châm vào đó thì lực từ làm kim quay.', en: 'Around a magnet and around a current there is a **magnetic field**.' },
        { vi: 'Bên ngoài nam châm, đường sức từ **đi ra ở cực N, đi vào ở cực S**. Chỗ đường sức dày thì từ trường mạnh.', en: 'Outside a magnet, field lines **leave N and enter S**. Dense lines mean a strong field.' }
      ],
      items: [
        q('k7-field-where', 'explain', 'Từ trường có ở đâu?', 'Where is there a magnetic field?', [
          o('Xung quanh nam châm và quanh dòng điện', 'Around magnets and electric currents', 'Đúng. Kim la bàn đặt ở những chỗ đó đều bị lệch.', 'Correct. A compass turns near both.', true),
          o('Chỉ ở bên trong thanh nam châm', 'Only inside the bar magnet', 'Con nghĩ hẹp quá rồi. Đặt kim la bàn bên ngoài gần nam châm, kim vẫn quay, tức là bên ngoài cũng có từ trường.', 'A compass outside the magnet still turns, so the field is outside too.'),
          o('Chỉ ở hai đầu cực của nam châm', 'Only at the two ends (poles)', 'Con nhầm chỗ mạnh nhất với chỗ duy nhất. Quanh nam châm chỗ nào cũng có từ trường.', 'It is strongest at the poles but exists all around.')
        ], 'Vùng không gian xung quanh nam châm và dòng điện đều có từ trường.', 'The space around magnets and currents has a magnetic field.'),
        q('k7-line-dir', 'explain', 'Hình bên vẽ các đường sức từ nhưng chưa có mũi tên chỉ chiều. Bên ngoài nam châm, đường sức có chiều thế nào?', 'The picture shows field lines without arrows. Outside the magnet, which way do they go?', [
          o('Đi ra từ cực N, đi vào cực S', 'Out of N and into S', 'Đúng. Kim la bàn đặt trên đường sức thì đầu N chỉ theo chiều đó.', 'Correct. A compass on a line points its N end that way.', true),
          o('Đi ra từ cực S, đi vào cực N', 'Out of S and into N', 'Con nhớ ngược chiều rồi. Theo quy ước, bên ngoài nam châm, đường sức đi ra ở cực N.', 'Backwards. By convention, lines leave from N outside the magnet.'),
          o('Đường sức từ không có chiều', 'Field lines have no direction', 'Con quên mất đường sức từ có chiều. Chiều của đường sức là chiều đầu N kim la bàn chỉ.', 'They do: the way a compass N end points.')
        ], 'Bên ngoài nam châm, đường sức từ đi ra ở cực Bắc (N), đi vào ở cực Nam (S).', 'Outside a magnet, lines go from N to S.',
          { svg: figLines, alt: { vi: 'Thanh nam châm, nửa trái đỏ ghi N, nửa phải xanh ghi S, các đường cong nối hai cực, không có mũi tên.', en: 'A bar magnet, red N half on the left, blue S half on the right, curved lines joining the poles with no arrows.' } }),
        q('k7-strong', 'explain', 'Trong hình bên, từ trường của nam châm mạnh nhất ở điểm nào?', 'At which point in the picture is the field strongest?', [
          o('Điểm A, sát cực N', 'A, next to the N pole', 'Đúng. Đường sức dày nhất ở gần hai cực.', 'Correct. Lines are densest near the poles.', true),
          o('Điểm B, ở phía trên giữa thanh', 'B, above the middle of the bar', 'Con nhầm giữa thanh là chỗ mạnh nhất. Ở điểm B, đường sức thưa nên từ trường yếu hơn.', 'Lines are sparse above the middle. The middle is not the strongest place.'),
          o('Điểm C, nằm xa thanh nam châm', 'C, far from the magnet', 'Con chọn ngược rồi. Càng xa nam châm, đường sức càng thưa nên từ trường càng yếu.', 'Further away, lines are sparser and the field weaker.')
        ], 'Chỗ đường sức từ dày thì từ trường mạnh. Vì vậy, gần hai cực từ trường mạnh nhất.', 'Dense field lines mean a strong field: strongest near the poles.',
          { svg: figDense, alt: { vi: 'Thanh nam châm với các đường sức. Điểm A sát cực N, điểm B ở phía trên giữa thanh, điểm C ở xa phía dưới bên phải.', en: 'A bar magnet with field lines. A is next to the N pole, B is above the middle, C is far away bottom right.' } }),
        q('k7-filings', 'predict', 'Rắc mạt sắt lên tấm bìa đặt trên thanh nam châm rồi gõ nhẹ. Mạt sắt xếp thế nào?', 'You sprinkle iron filings on card over a bar magnet and tap it. How do they settle?', [
          o('Thành đường cong nối hai cực', 'In curves joining the two poles', 'Đúng. Hình mạt sắt đó gọi là từ phổ.', 'Correct. That is the magnetic field pattern.', true),
          o('Rải đều ra khắp trên mặt tấm bìa', 'Spread evenly over the card', 'Con quên nam châm hút mạt sắt. Lực từ kéo mạt sắt xếp theo đường sức, không rải đều.', 'The filings line up with the field, so they are not even.'),
          o('Dồn hết vào phần giữa thanh nam châm', 'All bunched at the middle of the magnet', 'Con nhớ ngược rồi. Giữa thanh hút yếu nhất, mạt sắt tụ dày ở hai cực.', 'The middle attracts least; filings gather at the poles.')
        ], 'Từ phổ cho thấy hình dạng đường sức từ là các đường cong nối hai cực và dày ở hai cực.', 'The filings show the field lines: curves between the poles.'),
        borrow('p7-magnet', 'a-earth')
      ] },
    { title: { vi: 'Phần 3 · Nam châm điện (Bài 20)', en: 'Part 3 · Electromagnets (Lesson 20)' },
      recap: [
        { vi: 'Nam châm điện đơn giản gồm ống dây dẫn quấn quanh **lõi sắt non** và có dòng điện chạy qua.', en: 'A simple electromagnet: a coil around a **soft-iron core**, with a current.' },
        { vi: 'Ngắt dòng điện thì gần như hết từ tính. Đổi chiều dòng điện thì hai cực đổi chỗ.', en: 'No current, almost no magnetism. Reverse the current and the poles swap.' }
      ],
      items: [
        q('k7-em-parts', 'explain', 'Nam châm điện đơn giản gồm những gì?', 'What is a simple electromagnet made of?', [
          o('Ống dây quấn lõi sắt non, có dòng điện', 'A coil around soft iron, with a current', 'Đúng. Có dòng điện thì lõi sắt non trở thành nam châm.', 'Correct. With a current, the soft iron becomes a magnet.', true),
          o('Thanh nam châm có quấn dây ở ngoài', 'A bar magnet wrapped in wire', 'Con nhầm lõi sắt non với thanh nam châm. Lõi chỉ là sắt non bình thường.', 'The core is ordinary soft iron, not a magnet already.'),
          o('Ống dây quấn quanh lõi sắt, không cần pin', 'A coil around iron, with no battery', 'Con thiếu dòng điện rồi. Không có pin thì ống dây không tạo ra từ trường.', 'Without a current the coil makes no magnetic field.')
        ], 'Ống dây + lõi sắt non + dòng điện = nam châm điện.', 'Coil + soft-iron core + current = electromagnet.'),
        q('k7-em-stronger', 'what-if', 'Con muốn nam châm điện hút được nhiều kẹp giấy hơn thì nên làm cách nào?', 'You want your electromagnet to pick up more paper clips. What works?', [
          o('Quấn thêm nhiều vòng dây', 'Wind more turns of wire', 'Đúng. Cùng dòng điện, nhiều vòng hơn thì từ trường mạnh hơn.', 'Correct. Same current, more turns: a stronger field.', true),
          o('Đổi chiều dòng điện', 'Reverse the current', 'Con nhầm rồi. Đổi chiều dòng điện chỉ làm hai cực đổi chỗ, không làm nam châm mạnh hơn.', 'That only swaps the poles; the strength stays the same.'),
          o('Thay lõi sắt bằng lõi nhựa', 'Use a plastic core instead of iron', 'Con chọn nhầm vật liệu lõi. Nhựa không nhiễm từ nên nam châm yếu đi nhiều.', 'Plastic is not magnetic, so it gets much weaker.')
        ], 'Tăng số vòng dây hoặc tăng dòng điện thì nam châm điện mạnh hơn.', 'More turns or more current make it stronger.'),
        borrow('p7-electromagnet', 'p-core'),
        borrow('p7-electromagnet', 'a-crane'),
        borrow('p7-electromagnet', 'a-bell')
      ] },
    { title: { vi: 'Phần 4 · Trao đổi chất và chuyển hoá năng lượng (Bài 21)', en: 'Part 4 · Metabolism and energy (Lesson 21)' },
      recap: [
        { vi: '**Trao đổi chất** là khi cơ thể lấy các chất từ môi trường rồi biến đổi thành chất cần thiết và năng lượng. Sau đó, cơ thể thải chất thải ra ngoài.', en: '**Metabolism**: taking in substances, changing them into what the body needs and energy, and giving out wastes.' },
        { vi: '**Chuyển hoá năng lượng** là khi năng lượng đổi từ dạng này sang dạng khác, ví dụ hoá năng thành nhiệt năng và động năng.', en: '**Energy conversion**: energy changes form, e.g. chemical energy into heat and movement.' }
      ],
      items: [
        q('k7-metab', 'explain', 'Câu nào nói đúng về trao đổi chất ở sinh vật?', 'Which sentence describes metabolism correctly?', [
          o('Lấy chất vào, biến đổi, thải chất thải ra', 'Take substances in, change them, give out wastes', 'Đúng. Trao đổi chất gồm cả lấy vào, biến đổi và thải ra.', 'Correct. It covers taking in, changing and giving out.', true),
          o('Chỉ lấy thức ăn và nước uống mỗi ngày', 'It is only eating and drinking each day', 'Con mới kể bước lấy chất vào. Trao đổi chất còn gồm biến đổi chất và thải chất thải ra ngoài.', 'Eating is only the taking-in part.'),
          o('Chỉ thải các chất thải ra bên ngoài', 'It is only getting rid of wastes', 'Con mới kể mỗi bước thải ra. Trao đổi chất còn có lấy chất vào và biến đổi chất.', 'Getting rid of wastes is just one part.')
        ], 'Trao đổi chất gồm lấy chất vào, biến đổi trong cơ thể và thải ra ngoài. Quá trình này luôn đi kèm chuyển hoá năng lượng.', 'Metabolism: in, changed, out, always with energy changes.'),
        q('k7-run-energy', 'real-world', 'Khi con chạy bộ, năng lượng trong cơ thể chuyển hoá thế nào?', 'When you go running, how does energy change in your body?', [
          o('Hoá năng thành động năng và nhiệt năng', 'Chemical energy into movement and heat', 'Đúng. Năng lượng trong chất dinh dưỡng giúp con chạy và làm người nóng lên.', 'Correct. Energy from food moves you and warms you.', true),
          o('Nhiệt năng thành hoá năng', 'Heat into chemical energy', 'Con nói ngược chiều rồi. Người nóng lên là do hoá năng chuyển thành nhiệt năng.', 'Backwards: you get hot because chemical energy becomes heat.'),
          o('Năng lượng tự sinh ra khi vận động', 'Energy appears by itself when you move', 'Con nghĩ năng lượng tự có là chưa đúng. Năng lượng đến từ thức ăn con nạp vào.', 'Energy does not appear from nothing; it comes from food.')
        ], 'Chất dinh dưỡng chứa hoá năng. Khi vận động, hoá năng chuyển thành động năng và nhiệt năng.', 'Food holds chemical energy that becomes movement and heat.')
      ] },
    { title: { vi: 'Phần 5 · Quang hợp ở thực vật (Bài 22)', en: 'Part 5 · Photosynthesis (Lesson 22)' },
      recap: [
        { vi: 'Nước + Carbon dioxide → Glucose + Oxygen (cần **ánh sáng** và **diệp lục**).', en: 'Water + carbon dioxide → glucose + oxygen (needs **light** and **chlorophyll**).' },
        { vi: 'Quang hợp diễn ra chủ yếu ở lá, trong lục lạp. Khí vào và ra qua khí khổng. Nhờ đó, quang năng chuyển thành hoá năng.', en: 'It happens mainly in leaves, in chloroplasts. Gases pass through stomata. Light energy becomes chemical energy.' }
      ],
      items: [
        q('k7-ps-in', 'explain', 'Nguyên liệu của quang hợp là gì?', 'What are the raw materials of photosynthesis?', [
          o('Nước và carbon dioxide', 'Water and carbon dioxide', 'Đúng. Rễ hút nước, lá lấy carbon dioxide từ không khí.', 'Correct. Roots take water; leaves take CO₂ from the air.', true),
          o('Glucose và oxygen', 'Glucose and oxygen', 'Con nhầm sản phẩm với nguyên liệu rồi. Glucose và oxygen là chất cây tạo ra.', 'Those are the products, not the raw materials.'),
          o('Đất và phân bón', 'Soil and fertiliser', 'Con nhầm rằng cây "ăn" đất. Đất chỉ cấp nước và chất khoáng, còn chất hữu cơ do lá tự tạo ra.', 'Plants do not eat soil; leaves make the food.')
        ], 'Quang hợp lấy nước và carbon dioxide, tạo ra glucose và oxygen.', 'Photosynthesis uses water and CO₂ to make glucose and oxygen.'),
        q('k7-ps-eq', 'explain', 'Phương trình chữ nào đúng với quá trình quang hợp?', 'Which word equation is photosynthesis?', [
          o('Nước + Carbon dioxide → Glucose + Oxygen', 'Water + carbon dioxide → glucose + oxygen', 'Đúng. Phản ứng cần ánh sáng và diệp lục.', 'Correct. It needs light and chlorophyll.', true),
          o('Glucose + Oxygen → Nước + Carbon dioxide', 'Glucose + oxygen → water + carbon dioxide', 'Con viết ngược chiều rồi. Chiều này giống hô hấp tế bào mà con sẽ học ở bài sau.', 'That is the reverse, like cellular respiration (a later lesson).'),
          o('Nước + Oxygen → Glucose + Carbon dioxide', 'Water + oxygen → glucose + carbon dioxide', 'Con nhầm chỗ hai khí rồi. Lá lấy carbon dioxide vào và thải oxygen ra.', 'You swapped the gases: leaves take in CO₂ and give out O₂.')
        ], 'Nước + Carbon dioxide → (ánh sáng, diệp lục) → Glucose + Oxygen.', 'Water + CO₂ → (light, chlorophyll) → glucose + O₂.'),
        q('k7-ps-energy', 'explain', 'Trong quang hợp, năng lượng chuyển hoá thế nào?', 'How does energy change in photosynthesis?', [
          o('Quang năng thành hoá năng', 'Light energy into chemical energy', 'Đúng. Cây tích lại năng lượng ánh sáng trong chất hữu cơ.', 'Correct. Light energy is stored in the food made.', true),
          o('Hoá năng thành quang năng', 'Chemical energy into light energy', 'Con nói ngược chiều rồi. Cây hấp thụ ánh sáng chứ không tự phát ra ánh sáng.', 'Backwards: the plant absorbs light; it does not make light.'),
          o('Nhiệt năng thành hoá năng', 'Heat into chemical energy', 'Con nhầm ánh sáng với nhiệt. Cây để trong phòng tối, dù ấm, vẫn không quang hợp được.', 'Leaves need light, not heat. A warm dark room is no good.')
        ], 'Diệp lục hấp thụ quang năng, chuyển thành hoá năng tích luỹ trong glucose.', 'Chlorophyll takes in light energy and stores it as chemical energy.'),
        q('k7-ps-stoma', 'explain', 'Khí carbon dioxide đi vào trong lá qua đâu?', 'How does carbon dioxide get into a leaf?', [
          o('Qua khí khổng', 'Through the stomata', 'Đúng. Khí khổng là những lỗ rất nhỏ, chủ yếu ở mặt dưới lá.', 'Correct. Stomata are tiny holes, mostly under the leaf.', true),
          o('Qua gân lá', 'Through the leaf veins', 'Con nhầm vai trò của gân lá. Gân lá dẫn nước và chất dinh dưỡng, không lấy khí vào.', 'Veins carry water and food, not air.'),
          o('Qua rễ, rồi đi lên lá', 'Through the roots, then up', 'Con nhầm đường đi của nước với khí rồi. Rễ hút nước, còn carbon dioxide đi từ không khí qua lá.', 'Roots take water; CO₂ comes from the air through the leaves.')
        ], 'Carbon dioxide vào lá, oxygen ra khỏi lá đều qua khí khổng.', 'CO₂ goes in and O₂ comes out through the stomata.'),
        q('k7-ps-organelle', 'explain', 'Trong tế bào lá, quang hợp diễn ra ở đâu?', 'Where in a leaf cell does photosynthesis happen?', [
          o('Lục lạp', 'Chloroplasts', 'Đúng. Lục lạp chứa diệp lục hấp thụ ánh sáng.', 'Correct. Chloroplasts hold the chlorophyll that absorbs light.', true),
          o('Nhân tế bào', 'The nucleus', 'Con nhầm chức năng của nhân. Nhân điều khiển tế bào, không phải nơi quang hợp.', 'The nucleus controls the cell; it does not do photosynthesis.'),
          o('Thành tế bào', 'The cell wall', 'Con nhầm rồi. Thành tế bào chỉ giúp tế bào cứng chắc, không chứa diệp lục.', 'The cell wall keeps the cell firm; it has no chlorophyll.')
        ], 'Lục lạp có diệp lục, là nơi quang hợp diễn ra.', 'Chloroplasts, with their chlorophyll, are where it happens.'),
        q('k7-ps-dark', 'what-if', 'Chậu cây vẫn đủ nước nhưng để trong phòng tối nhiều ngày. Lá vàng dần, cây yếu đi. Vì sao?', 'A well-watered plant is kept in a dark room for days. Its leaves yellow and it weakens. Why?', [
          o('Thiếu ánh sáng nên không quang hợp được', 'No light, so it cannot photosynthesise', 'Đúng. Không có ánh sáng thì lá không tạo được chất hữu cơ.', 'Correct. Without light the leaves cannot make food.', true),
          o('Trong phòng không có đủ oxygen cho cây', 'There is not enough oxygen in the room', 'Con nghĩ sai nguyên nhân rồi. Phòng tối vẫn có không khí, cây chỉ thiếu ánh sáng để quang hợp.', 'The room has air. What the plant lacks is light.'),
          o('Chậu cây thiếu nước vì tưới quá ít', 'It was not watered enough', 'Con đọc sót đề rồi. Đề đã nói cây đủ nước, vấn đề ở đây là cây bị thiếu ánh sáng.', 'It was watered enough. The difference is the darkness.')
        ], 'Ánh sáng là điều kiện cần cho quang hợp. Thiếu ánh sáng, cây thiếu chất hữu cơ và yếu dần.', 'Light is needed for photosynthesis; without it the plant starves.')
      ] }
  ];

  var written = [
    { id: 'w1', points: 1.5,
      prompt: { vi: '**Bài 1** (1,5 điểm). Con có một đinh sắt to, một đoạn dây đồng bọc cách điện, một pin 1,5 V, một công tắc và vài kẹp giấy.\na) Nêu cách làm một nam châm điện.\nb) Nêu hai cách giúp nam châm điện hút được nhiều kẹp giấy hơn.', en: '**Problem 1** (1.5 points). You have a big iron nail, insulated copper wire, a 1.5 V battery, a switch and some paper clips.\na) How do you make an electromagnet?\nb) Give two ways to make it pick up more clips.' },
      solution: { vi: 'a) Quấn dây đồng thành nhiều vòng sát nhau quanh đinh sắt (đinh làm lõi). Cạo sạch lớp cách điện ở hai đầu dây. Nối hai đầu dây với hai cực của pin qua công tắc. Đóng công tắc thì đinh hút được kẹp giấy.\nb) Hai cách:\n• Quấn thêm nhiều vòng dây quanh đinh.\n• Tăng dòng điện, ví dụ mắc thêm một pin nối tiếp.\nTự chấm: Đúng hết khi a) có đủ cuộn dây quanh đinh, cạo đầu dây, pin và công tắc, và b) nêu đủ hai cách. Đúng một phần khi chỉ đúng câu a), hoặc câu b) chỉ nêu một cách.\nAn toàn: chỉ dùng pin, không bao giờ nối vào ổ điện trong nhà; đóng mạch một lúc rồi ngắt để dây không nóng.',
        en: 'a) Wind the wire in many close turns around the nail, scrape the insulation off both ends, connect them to the battery through the switch, close the switch.\nb) Wind more turns; increase the current, e.g. add a second battery in series.\nSelf-marking: all right if a) has the coil, bare wire ends, battery and switch and b) gives both ways; partly right if only a) is right or b) gives one way.\nSafety: batteries only, never the mains; switch off so the wire does not get hot.' } },
    { id: 'w2', points: 1.5,
      prompt: { vi: '**Bài 2** (1,5 điểm).\na) Viết phương trình chữ của quá trình quang hợp.\nb) Vì sao trồng nhiều cây xanh giúp không khí trong lành hơn?', en: '**Problem 2** (1.5 points).\na) Write the word equation for photosynthesis.\nb) Why does planting many trees make the air cleaner?' },
      solution: { vi: 'a) Nước + Carbon dioxide → (ánh sáng, diệp lục) → Glucose + Oxygen.\nb) Khi quang hợp, cây lấy khí carbon dioxide từ không khí và thải ra khí oxygen. Nhiều cây xanh thì lượng carbon dioxide giảm, lượng oxygen tăng, nên không khí trong lành hơn. Lá cây còn giữ lại một phần bụi.\nTự chấm: Đúng hết khi a) đủ hai chất ở mỗi bên và ghi ánh sáng, diệp lục, và b) nói được cây lấy carbon dioxide, thải oxygen. Đúng một phần khi chỉ đúng một câu, hoặc a) thiếu ánh sáng, diệp lục.',
        en: 'a) Water + carbon dioxide → (light, chlorophyll) → glucose + oxygen.\nb) Plants take in carbon dioxide and give out oxygen, so the air has less CO₂ and more O₂; leaves also trap some dust.\nSelf-marking: all right if a) is complete with light and chlorophyll and b) says plants take in CO₂ and give out O₂; partly right if only one part is right or a) misses light and chlorophyll.' } }
  ];

  KL.mockExams.register({
    id: 'khtn7-t1', course: 'khtn7', grade: 7, month: 1, minutes: 45,
    title: { vi: 'Thi thử tháng 1 · Khoa học tự nhiên 7', en: 'January practice test · Grade 7 science' },
    scope: { vi: 'Chương VI · Từ (Bài 18–20); Chương VII · Trao đổi chất, quang hợp (Bài 21–22)', en: 'Chapter VI · Magnetism (Lessons 18–20); Chapter VII · Metabolism, photosynthesis (21–22)' },
    intro: [{ vi: 'Phần trắc nghiệm 7 điểm, tự luận 3 điểm. Tự luận con làm ra giấy, nộp xong mới xem lời giải để tự chấm.', en: 'Multiple choice 7 points, written part 3 points. Do the written part on paper and mark it after submitting.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);
