(function (root) {
  'use strict';
  var KL = root.KL;
  var T = KL.svg.t;
  function bi(vi, en) { return { vi: vi, en: en }; }

  function option(vi, en, feedVi, feedEn, correct) {
    return { text: bi(vi, en), feedback: bi(feedVi, feedEn), correct: !!correct };
  }

  function q(id, kind, vi, en, options, whyVi, whyEn) {
    return { id: id, type: 'mcq', kind: kind, prompt: bi(vi, en), options: options, explain: bi(whyVi, whyEn) };
  }

  function card(id, askVi, askEn, answerVi, answerEn) {
    return { id: id, front: bi(askVi, askEn), back: bi(answerVi, answerEn) };
  }

  function svg(content, height) {
    return '<svg viewBox="0 0 640 ' + height + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="640" height="' + height + '" rx="12" fill="#f8fafc"/>' + content + '</svg>';
  }

  function label(x, y, vi, en, color, size) {
    return T(x, y, vi, en, { size: size || 17, fill: color || '#172554', weight: 700 });
  }

  function bar(x, y, width, reverse) {
    var left = reverse ? 'N' : 'S';
    var right = reverse ? 'S' : 'N';
    var colors = { N: '#b91c1c', S: '#1d4ed8' };
    return '<rect x="' + x + '" y="' + y + '" width="' + width / 2 + '" height="38" fill="' + colors[left] + '"/>' +
      '<rect x="' + (x + width / 2) + '" y="' + y + '" width="' + width / 2 + '" height="38" fill="' + colors[right] + '"/>' +
      label(x + width / 4, y + 25, left, left, '#fff', 19) + label(x + 3 * width / 4, y + 25, right, right, '#fff', 19);
  }

  var hookFig = svg(
    '<rect x="337" y="32" width="23" height="138" rx="8" fill="#fbbf24" stroke="#92400e" stroke-width="3"/>' +
    bar(117, 66, 164, false) + bar(416, 66, 112, true) +
    label(199, 135, 'Nam châm cầm tay', 'Handheld magnet') +
    label(472, 135, 'Nam châm trên xe', 'Magnet on cart') +
    '<path d="M408 107h128v10H408z" fill="#475569"/><circle cx="432" cy="118" r="7" fill="#172554"/><circle cx="512" cy="118" r="7" fill="#172554"/>' +
    label(349, 23, 'Bìa', 'Card', '#78350f', 15), 180);

  var mapFig = svg(
    '<path d="M320 87v21m-170 0H490M150 108v23m340-23v23" fill="none" stroke="#64748b" stroke-width="3"/>' +
    '<rect x="204" y="15" width="232" height="72" rx="12" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/>' +
    label(320, 43, 'Nam châm và từ trường', 'Magnets and magnetic fields', '#1e3a8a', 18) +
    '<rect x="13" y="132" width="296" height="194" rx="12" fill="#fff" stroke="#94a3b8" stroke-width="3"/>' +
    '<rect x="330" y="132" width="297" height="194" rx="12" fill="#fff" stroke="#94a3b8" stroke-width="3"/>' +
    label(161, 155, 'Hai cực tương tác', 'Poles interact') +
    bar(57, 181, 90, false) + bar(174, 181, 90, true) + label(161, 244, 'N gặp N: đẩy', 'N faces N: repel') +
    label(161, 291, 'N gặp S: hút', 'N faces S: attract') +
    label(479, 155, 'Kim dò hướng từ trường', 'A compass probes field direction') +
    bar(427, 221, 104, false) +
    '<path d="M531 226Q543 179 479 184Q416 185 427 226M486 177l-9 7 9 6" fill="none" stroke="#475569" stroke-width="3"/>' +
    '<path d="M542 241h45m-9-7l9 7-9 7" fill="none" stroke="#b91c1c" stroke-width="3"/>' +
    label(479, 291, 'Ngoài thanh: từ N về S', 'Outside the magnet: N to S'), 342);

  KL.registerLesson({
    id: 'p7-magnet',
    version: 1,
    minutes: 27,
    summary: bi('Hai nam châm có thể đẩy nhau qua tấm bìa. Con dùng la bàn để dò hướng của từ trường quanh một thanh nam châm.', 'Two magnets can repel through card. Use a compass to probe field direction around a bar magnet.'),
    terms: [
      bi('nam châm', 'magnet'), bi('cực Bắc (N)', 'north pole (N)'), bi('cực Nam (S)', 'south pole (S)'),
      bi('từ trường', 'magnetic field'), bi('đường sức từ', 'magnetic field line'), bi('kim la bàn', 'compass needle')
    ],
    videos: [
      { lang: 'vi', kind: 'search', source: 'YouTube', title: bi('Nam châm và từ trường KHTN 7', 'Magnets and fields in Vietnamese'),
        url: 'https://www.youtube.com/results?search_query=KHTN+7+Ket+noi+tri+thuc+nam+cham+tu+truong+la+ban' },
      { lang: 'en', kind: 'search', source: 'YouTube', title: bi('Thí nghiệm la bàn quanh nam châm', 'Compass experiment around a bar magnet'),
        url: 'https://www.youtube.com/results?search_query=bar+magnet+compass+magnetic+field+lines+school+experiment' }
    ],
    steps: {
      hook: {
        scenario: bi('Một nam châm nằm trên xe đồ chơi. Con đưa thanh thứ hai lại gần, hai cực N đối diện nhau. Giữa chúng có một tấm bìa mỏng, không thanh nào chạm bìa.', 'One magnet sits on a toy cart. You bring another bar close so the N poles face. A thin sheet of card stands between them, and neither bar touches it.'),
        figure: { svg: hookFig, alt: bi('Hai cực N đối diện, tấm bìa đứng giữa. Nam châm bên phải đặt trên xe.', 'Both north poles face the card between them. The right magnet is on a cart.') },
        prompt: bi('Nếu xe lăn dễ, nó có thể làm gì?', 'If the cart rolls freely, what might it do?'),
        options: [
          { text: bi('Lăn ra xa', 'Roll away') }, { text: bi('Lăn lại gần', 'Roll closer') }, { text: bi('Không đổi vì có bìa chắn', 'Stay still because the card blocks it') }
        ],
        answer: 0,
        reveal: bi('Hai cực N đẩy nhau. Nếu lực đủ thắng lực cản của xe, xe lăn ra xa dù hai thanh cách nhau và có bìa mỏng ở giữa.', 'The N poles repel. If the force overcomes the cart’s resistance, it rolls away even though the magnets are apart with thin card between them.')
      },
      explore: {
        widget: 'p7-magnet/lab',
        intro: bi('Nhìn hai chữ ở hai đầu gần nhau. Thử đổi một yếu tố mỗi lần, rồi chuyển sang la bàn.', 'Look at the letters on the facing ends. Change one thing at a time, then switch to the compass.'),
        tasks: [
          { id: 'poles', auto: true, text: bi('Giữ nguyên khoảng cách. Lật thanh bên phải và so hướng hai mũi tên trước và sau.', 'Keep the gap fixed. Flip the right bar and compare the arrow directions before and after.') },
          { id: 'distance', auto: true, text: bi('Giữ nguyên hai cực đối diện. Chọn Đặt gần và Đặt xa để so chiều dài mũi tên.', 'Keep the same poles facing. Compare the arrows with the magnets close and far apart.') },
          { id: 'probe', auto: true, text: bi('Mở Dò từ trường. Đặt la bàn ở ít nhất ba điểm và so hướng đầu N màu đỏ.', 'Open Probe the field. Put the compass at three or more points and compare the red N end.') },
          { id: 'reverse', auto: true, text: bi('Giữ nguyên chỗ đặt la bàn. Đảo đầu thanh nam châm và theo dõi đầu N.', 'Keep the compass in place. Reverse the bar magnet and watch the N end.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: bi('Từ lực đến hướng tại một điểm', 'From a force to a direction at a point'), items: [
            bi('Khi hai thanh còn cách nhau, ta vẫn thấy chúng kéo hoặc đẩy nhau. Nam châm có thể tác dụng lực từ từ xa.', 'Even with a gap, the bars pull or push each other. A magnet can exert a magnetic force at a distance.'),
            bi('Quanh nam châm có từ trường. Đặt một kim nam châm nhỏ ở đó, kim tự xoay nếu được quay tự do.', 'There is a magnetic field around the magnet. A small magnetic needle placed there turns if it can rotate freely.'),
            bi('Ở mỗi điểm, đầu N của kim đã đứng yên chỉ hướng của từ trường tại điểm đó. Con có thể dời kim để tìm hướng ở điểm khác.', 'At each point, the N end of the settled needle shows the local field direction. Move the compass to find the direction at a different point.'),
            bi('Đường sức từ là nét vẽ đi theo hướng đó tại từng điểm. Bên ngoài thanh, chúng đi ra từ N và đi vào S.', 'A magnetic field line follows that direction from point to point. Outside the bar, field lines run out of N and into S.')
          ] },
          { type: 'callout', kind: 'model', text: bi('Mô phỏng dùng hai cực hiệu dụng để vẽ hướng từ trường quanh thanh, bỏ qua từ trường Trái Đất và các vật khác. Mũi tên lực dài hơn thể hiện lực mạnh hơn; chúng không cho số đo niutơn. Mũi tên xám bằng nhau chỉ biểu diễn hướng.', 'The simulation uses two effective poles to show field directions outside the bar and leaves out Earth’s field and other objects. Longer force arrows mean stronger force, without giving a reading in newtons. The equal grey arrows show direction alone.') },
          { type: 'callout', kind: 'myth', text: bi('“Nam châm hút mọi kim loại.” Con có thể thấy một nam châm hút kẹp thép thường, nhưng lá nhôm không bị hút rõ trong thử nghiệm tĩnh đơn giản.', '“Magnets attract every metal.” A magnet can pick up an ordinary steel paper clip, but aluminium foil shows no noticeable attraction in this simple, still test.') },
          { type: 'callout', kind: 'myth', text: bi('“Đầu N của la bàn luôn chỉ về cùng một phía.” Gần thanh nam châm, kim chỉ theo từ trường tổng hợp tại chỗ. Xa nam châm và các nguồn gây nhiễu, đầu N chỉ gần hướng Bắc địa lí.', '“The N end of a compass always points the same way.” Near a bar magnet it follows the combined field where it sits. Away from magnets and other sources of interference, it points roughly towards geographic north.') },
          { type: 'check', question: q('c-gap', 'explain', 'Vì sao kim có thể đổi hướng dù không chạm thanh nam châm?', 'Why can the needle turn without touching the bar magnet?', [
            option('Kim chịu tác dụng của từ trường tại chỗ.', 'The magnetic field acts on the needle where it sits.', 'Kim là một nam châm nhỏ có thể xoay trên trục.', 'The needle is a small magnet that can pivot.', true),
            option('Kim chỉ phản ứng nếu luồng gió từ thanh thổi đến.', 'The needle reacts to air blowing from the bar.', 'Luồng gió có thể xoay vật nhẹ, nhưng thử nghiệm giữ không khí yên khi đổi đầu thanh.', 'Air can turn something light, but the experiment keeps the air still when the bar is reversed.'),
            option('Kim phải có dây nối ngầm với thanh.', 'There must be a hidden wire joining the parts.', 'Dây có thể truyền tác dụng, nhưng giữa hai vật chỉ có khoảng trống.', 'A wire can transmit a pull, but there is only a gap between the objects.')
          ], 'Một kim quay tự do có thể phản ứng với từ trường dù không chạm vật tạo từ trường.', 'A freely pivoting needle can respond to a magnetic field without touching its source.') }
        ]
      },
      summary: {
        figure: { svg: mapFig, alt: bi('Hai nhánh. Bên trái: N gặp N thì đẩy, N gặp S thì hút. Bên phải: đường sức ngoài thanh đi từ N về S; la bàn dò hướng.', 'Two branches. Left: N facing N repels, N facing S attracts. Right: outside a magnet field lines run from N to S; a compass probes their direction.') },
        keyPoints: [
          bi('Hai cực cùng tên đẩy nhau; hai cực khác tên hút nhau.', 'Like poles repel; unlike poles attract.'),
          bi('Cùng hai thanh đặt dọc trục như trong bàn thử, lực mạnh hơn khi hai đầu ở gần hơn.', 'For the same two aligned bars in the lab, the force is stronger when their ends are closer.'),
          bi('Đầu N của kim chỉ hướng từ trường tại nơi đặt kim.', 'The N end of a compass shows the field direction at its location.'),
          bi('Bên ngoài thanh, đường sức từ đi ra từ cực N và đi vào cực S.', 'Outside the bar, field lines leave N and enter S.')
        ]
      },
      practice: {
        questions: [
          q('p-two-s', 'what-if', 'Hai đầu N đẩy nhau. Nếu con lật cả hai thanh để hai đầu S đối diện, điều gì xảy ra?', 'Two N ends repel. If you flip both bars so two S ends face, what happens?', [
            option('Vẫn đẩy nhau.', 'They still repel.', 'Cặp S–S vẫn là hai cực cùng tên.', 'S–S is still a pair of like poles.', true),
            option('Chuyển sang hút nhau.', 'They now attract.', 'Thay cả hai chữ cùng lúc không tạo ra hai chữ khác nhau.', 'Changing both letters does not give two different letters.'),
            option('Hết lực vì đã bỏ cả hai đầu N.', 'The force vanishes because neither end is N.', 'Hai cực S cũng là cực của nam châm; lật thanh không làm mất từ tính.', 'An S end is still a magnetic pole; flipping a bar does not demagnetise it.')
          ], 'Hãy so hai đầu đang đối diện. Quy tắc giống nhau đối với cặp N–N và cặp S–S.', 'Compare the two facing ends. The rule is the same for N–N and S–S.'),
          q('p-two-arrows', 'find-error', 'Bình nói “Thanh giữ bằng tay không chạy, nên nó không chịu lực từ”. Con kiểm tra thế nào?', 'Binh says “The magnet held in my hand does not move, so it feels no magnetic force.” What would you check?', [
            option('Chỉ xem xe chuyển động; lực từ chỉ có ở vật đang chạy.', 'Only watch the moving cart; magnetic forces act only on moving objects.', 'Chuyển động cho ta một dấu hiệu, nhưng nhìn riêng chiếc xe chưa cho biết tay đang làm gì.', 'Motion gives one clue, but watching the cart alone cannot tell you what the hand does.'),
            option('Xem tay có cần giữ thanh lại khi đưa thanh kia tới gần.', 'Check if the hand must hold the bar in place as the other bar approaches.', 'Tay có thể giữ thanh ở nguyên chỗ dù thanh chịu lực từ.', 'A hand can keep the bar still even when a magnetic force acts.', true),
            option('Chỉ so kích thước hai thanh.', 'Only compare the sizes of the bars.', 'Kích thước có thể ảnh hưởng kết quả, nhưng chưa thử xem vật giữ đứng yên có chịu lực hay không.', 'Size may affect the result, but it does not test whether the held bar feels a force.')
          ], 'Một vật đứng yên vẫn có thể chịu lực. Lực từ trên hai thanh hướng ngược nhau; tay có thể cân bằng lực trên thanh được giữ.', 'An object can feel a force while resting. The forces on the magnets point in opposite directions; the hand can balance the force on the held bar.'),
          q('p-distance', 'explain', 'Muốn biết khoảng cách ảnh hưởng thế nào trong bàn thử, con chọn hai lượt nào?', 'Which two runs let you test the effect of distance in the lab?', [
            option('N–S đặt gần và N–N đặt xa.', 'Compare N–S close with N–N far apart.', 'Đổi cả cách đặt cực lẫn khoảng cách khiến hai tác dụng lẫn vào nhau.', 'Changing both the pole arrangement and the gap mixes their effects.'),
            option('Hai lượt N–N ở đúng cùng khoảng cách.', 'Compare two N–N trials at the same gap.', 'Lặp lại giúp kiểm tra phép thử, nhưng khoảng cách ở đây chưa thay đổi.', 'Repeating a trial checks consistency, but the distance has not changed here.'),
            option('Hai lượt đều N–S; chỉ đổi khoảng cách.', 'Keep N–S facing and change only the gap.', 'Giữ nguyên hai đầu và thanh giúp con xem riêng tác dụng của khoảng cách.', 'Keeping the same ends and bars isolates the effect of the gap.', true)
          ], 'Muốn thử một yếu tố, đổi đúng yếu tố đó và giữ các điều kiện còn lại như cũ.', 'To test one factor, change that factor and keep the remaining conditions the same.'),
          q('p-compass-end', 'explain', 'Thanh nằm ngang: S bên trái, N bên phải. Kim nằm trên trục, ngoài đầu N. Bỏ qua từ trường khác. Đầu N của kim chỉ thế nào?', 'A horizontal bar has S on the left and N on the right. A compass is on the axis beyond N. Ignore other fields. Where does its N end point?', [
            option('Sang trái, chĩa vào cực N của thanh.', 'Left, into the N pole.', 'Hai chữ N không tự tìm nhau. Hãy xem chiều mũi tên xám ngay ngoài đầu thanh.', 'The two N labels do not seek each other. Check the grey arrows beyond the pole.'),
            option('Sang phải, ra xa thanh.', 'Right, away from the bar.', 'Ngay ngoài đầu N trên trục, từ trường hướng ra khỏi thanh.', 'On the axis beyond N, the field points outwards.', true),
            option('Lên trên trang giấy vì đó là hướng Bắc trên bản đồ.', 'Up the page, as north is up on a map.', 'Quy ước đặt bản đồ không phải là một tác dụng lên kim.', 'How a map is usually drawn does not exert any effect on the needle.')
          ], 'Đầu N của kim chỉ hướng từ trường tại điểm đặt kim. Ở phía ngoài cực N trên trục, hướng đó đi ra xa thanh.', 'The N end follows the local field. On the axis beyond N, that direction is away from the magnet.'),
          q('p-move', 'what-if', 'Giữ S bên trái và N bên phải. Dời la bàn từ bên phải trên trục sang điểm ngay trên giữa thanh. Bỏ qua từ trường khác. Đầu N đổi thế nào?', 'Keep S on the left and N on the right. Move a compass from the right-hand axis to directly above the middle. Ignore other fields. What happens to its N end?', [
            option('Ban đầu chỉ phải, sau đó chỉ trái.', 'It points right first, then left.', 'Ngoài đầu N, hướng là ra xa thanh. Trên giữa thanh, hướng là từ phía N về phía S.', 'Beyond N the field points away from the bar. Above the middle it points from the N side towards S.', true),
            option('Vẫn chỉ phải vì không lật thanh.', 'It keeps pointing right because the bar was not flipped.', 'Giữ thanh đứng yên không giữ la bàn ở cùng điểm trong từ trường.', 'Keeping the bar still does not hold the compass at the same point in the field.'),
            option('Luôn chỉ thẳng vào tâm thanh.', 'It always points straight at the centre of the bar.', 'Từ trường của thanh liên quan đến cả hai đầu. Chỉ nhìn tâm thanh là chưa đủ.', 'Both ends shape the field. The centre alone does not tell you the direction.')
          ], 'Hướng từ trường có thể khác ở những vị trí khác nhau quanh cùng một thanh.', 'Field direction can differ from point to point around the same magnet.'),
          q('p-flip', 'predict', 'Giữ la bàn ở một điểm ngoài thanh, rồi đổi chỗ N và S. Trong mô hình, đầu N của kim sẽ thế nào?', 'Keep a compass fixed at a point outside the bar, then swap N and S. What happens to the N end in the model?', [
            option('Giữ nguyên vì la bàn chưa dời chỗ.', 'It stays the same because the compass has not moved.', 'Điểm đặt kim không đổi, nhưng nguồn tạo từ trường đã thay hướng.', 'The needle is in the same place, but the field source has changed orientation.'),
            option('Đổi chỗ hai đầu trên chính cây kim.', 'The two ends of the needle change their identities.', 'N và S là tên hai đầu của kim. Hãy phân biệt tên trên đầu kim với hướng kim quay.', 'N and S name the ends of the needle. Distinguish these labels from the way the needle turns.'),
            option('Quay về hướng ngược lại.', 'It turns to face the opposite way.', 'Đổi hai đầu đảo hướng từ trường do thanh tạo ra.', 'Swapping the ends reverses the field made by the bar.', true)
          ], 'Tại một điểm cố định, đảo thanh đảo hướng từ trường của riêng thanh trong mô hình.', 'At a fixed point in the model, reversing the bar reverses the direction of its own field.'),
          q('p-lines', 'find-error', 'Mai nói giữa hai nét đường sức không có từ trường. Dùng la bàn kiểm tra ra sao?', 'Mai says there is no magnetic field between two drawn field lines. How can you check with a compass?', [
            option('Chỉ đặt la bàn đúng lên một nét đã vẽ.', 'Place the compass only on one drawn line.', 'Điểm nằm trên nét không kiểm tra được khẳng định về khoảng ở giữa.', 'A point on a line cannot test a claim about the gap between lines.'),
            option('Đặt la bàn tại một điểm giữa hai nét và xem kim định hướng.', 'Place the compass at a point between the lines and see how it settles.', 'Con đang thử đúng chỗ Mai cho rằng không có từ trường.', 'You are testing exactly where Mai says there is no field.', true),
            option('Vẽ thêm một nét bằng thước, rồi coi đó là kết quả.', 'Draw an extra line with a ruler and use that as the result.', 'Thêm nét bằng thước không cung cấp phép đo hướng nào.', 'Adding a line with a ruler does not measure any direction.')
          ], 'Đường sức là cách vẽ một số hướng của trường. Từ trường vẫn có ở giữa các đường đã vẽ.', 'Field lines represent some paths through the field. The field also exists between the drawn lines.')
        ]
      },
      apply: {
        intro: bi('Con có thể dùng một nam châm hoặc la bàn để kiểm tra các ý vừa học ở nhà.', 'You can use a magnet or compass to examine these ideas at home.'),
        questions: [
          q('a-fridge', 'real-world', 'Nam châm dính vào mặt tủ thép qua một tờ giấy mỏng. Quan sát chứng tỏ điều gì?', 'A magnet sticks to steel through a sheet of paper. What does this show?', [
            option('Tờ giấy tự trở thành một nam châm vĩnh cửu.', 'The paper becomes a permanent magnet.', 'Tờ giấy nằm giữa hai vật trong thử nghiệm. Con chưa kiểm tra tính từ của giấy khi đứng riêng.', 'The paper is between two objects in the test. You have not tested it on its own.'),
            option('Tất cả vật bằng kim loại đều bị hút qua giấy.', 'All metal objects are attracted through paper.', 'Chỉ có mặt tủ thép được thử. Con chưa thử những kim loại khác.', 'Only the steel surface was tested. Other metals have not been tested.'),
            option('Lực hút vẫn có thể tác dụng khi giữa hai vật có giấy mỏng.', 'There can still be attraction with thin paper between the objects.', 'Giấy tạo một khoảng ngăn tiếp xúc, nhưng không chặn hết tác dụng của từ trường.', 'The paper separates the surfaces, but it does not block all effects of the magnetic field.', true)
          ], 'Nam châm có thể hút thép qua khoảng cách nhỏ. Quan sát với một vật liệu chưa cho kết luận về mọi vật liệu.', 'A magnet can attract steel across a small gap. A test with one material cannot establish what all materials do.'),
          q('a-sort', 'real-world', 'Con đưa cùng một nam châm lại gần một kẹp thép và một miếng lá nhôm, từng vật một. Kết quả điển hình dễ thấy là gì?', 'You bring the same magnet close to a steel paper clip and a piece of aluminium foil, one at a time. What typical result can you see?', [
            option('Kẹp thép bị hút rõ; lá nhôm không bị hút rõ.', 'The steel clip is clearly attracted; the foil shows no obvious attraction.', 'Nhiều loại thép thông thường bị nam châm hút mạnh hơn nhiều so với lá nhôm trong phép thử này.', 'Ordinary steel is attracted much more strongly than aluminium foil in this test.', true),
            option('Cả hai bị hút mạnh như nhau vì cùng là kim loại.', 'Both are pulled equally hard because both are metals.', '“Kim loại” là tên một nhóm rộng. Hãy kiểm tra từng vật thay vì gộp theo vẻ ngoài.', 'Metal is a broad group. Test the objects individually rather than grouping them by appearance.'),
            option('Lá nhôm bị hút mạnh hơn vì nó mỏng.', 'The foil is attracted more strongly because it is thin.', 'Độ mỏng không cho biết vật liệu phản ứng mạnh hay yếu với từ trường.', 'Thickness alone does not tell you how a material responds to a magnetic field.')
          ], 'So sánh các vật bằng phép thử cụ thể. Tên chung “kim loại” chưa đủ để dự đoán mức hút.', 'Compare objects in a direct test. The label “metal” is not enough to predict strong attraction.'),
          q('a-hike', 'real-world', 'Khi con đặt la bàn áp sát khoá túi có nam châm, kim lệch đi. Con nên làm gì trước khi dò đường?', 'Your compass shifts when it is next to a magnetic bag clasp. What should you do before finding your way?', [
            option('Đọc ngay vì địa lí phía Bắc không đổi.', 'Read it immediately because geographic north does not move.', 'Hướng địa lí không đổi, nhưng ở đó còn có nguồn từ trường ở gần kim.', 'Geographic north does not move, but there is another field source near the needle.'),
            option('Dời la bàn xa khoá và nhìn lại khi kim đứng yên.', 'Move the compass away from the clasp and read it once the needle settles.', 'Dời xa giúp giảm ảnh hưởng của nam châm trên khoá.', 'Moving away reduces the influence of the clasp magnet.', true),
            option('Xoay mặt số tới khi chữ N nằm ở trên màn hình.', 'Turn the dial until N is at the top of your view.', 'Xoay mặt số đổi vị trí chữ, chưa thay thế phép đọc hướng kim đứng yên.', 'Turning the dial moves the label; the needle reading still matters.')
          ], 'Khi dò hướng, để la bàn xa nam châm và các vật gây nhiễu để kim chủ yếu đáp ứng từ trường Trái Đất.', 'To find a direction, keep a compass clear of magnets and other sources of interference so it responds mainly to Earth’s field.')
        ],
        mission: bi('Dùng một nam châm tủ lạnh loại lớn và một chiếc kẹp thép. Đặt kẹp trên bàn, thử qua một tờ giấy rồi chồng thêm giấy để so sánh. Giữ nguyên nam châm, kẹp và cách đặt. Làm cùng người lớn nếu có em nhỏ ở gần.', 'Use one large fridge magnet and a steel paper clip. Put the clip on a table, try with one sheet of paper, then add more sheets to compare. Keep the magnet, clip and arrangement the same. Work with an adult if small children are nearby.')
      },
      review: {
        cards: [
          card('r-like', 'Đặt N đối diện N thì lực hướng ra sao?', 'What happens with N facing N?', 'Hai thanh đẩy nhau. S đối diện S cũng vậy.', 'The bars repel. S facing S behaves the same way.'),
          card('r-unlike', 'Đặt N đối diện S thì lực hướng ra sao?', 'What happens with N facing S?', 'Hai thanh hút nhau.', 'The bars attract.'),
          card('r-gap', 'Muốn thử ảnh hưởng của khoảng cách, con cần giữ nguyên gì?', 'What should stay fixed when testing how the gap changes the force?', 'Dùng cùng hai thanh và giữ nguyên hai đầu đối diện.', 'Use the same bars and keep the same ends facing.'),
          card('r-probe', 'Đầu N của kim la bàn đứng yên cho biết gì?', 'What does the N end of a settled compass show?', 'Nó chỉ hướng từ trường tại chỗ đặt kim.', 'It shows the direction of the field where it sits.'),
          card('r-line', 'Ngoài thanh nam châm, đường sức từ đi theo chiều nào?', 'Which way do field lines run outside a bar magnet?', 'Chúng đi ra từ N và đi vào S.', 'They leave N and enter S.'),
          card('r-metal', 'Mọi kim loại có bị nam châm hút rõ không? Cho ví dụ.', 'Are all metals noticeably attracted to a magnet? Give an example.', 'Không. Một nam châm thường hút kẹp thép rõ, còn lá nhôm thì không.', 'No. An ordinary magnet can clearly attract a steel clip, while foil shows no obvious attraction.'),
          card('r-earth', 'Vì sao để la bàn xa một chiếc khoá có nam châm khi tìm hướng?', 'Why keep a compass away from a magnetic clasp when finding a direction?', 'Nam châm trên khoá có thể làm kim lệch khỏi hướng chỉ bởi từ trường Trái Đất.', 'The clasp magnet can deflect the needle away from the direction it shows in Earth’s field.'),
          card('r-distance', 'Nam châm có cần chạm vào kẹp thép mới hút được kẹp không?', 'Must a magnet touch a steel clip to attract it?', 'Không. Con có thể quan sát lực hút qua một khoảng nhỏ, chẳng hạn qua một tờ giấy.', 'No. Attraction can act across a small gap, such as through a sheet of paper.')
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
