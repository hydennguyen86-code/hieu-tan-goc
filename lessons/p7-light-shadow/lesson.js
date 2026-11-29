(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var ink = '#172554', edge = '#334155', gold = '#b45309';

  function bi(vi, en) { return { vi: vi, en: en }; }
  function a(vi, en, fv, fe, correct) {
    return { text: bi(vi, en), feedback: bi(fv, fe), correct: correct === true };
  }
  function q(id, kind, vi, en, options, ev, ee) {
    return { id: id, type: 'mcq', kind: kind, prompt: bi(vi, en), options: options, explain: bi(ev, ee) };
  }
  function card(id, vi, en, bv, be) { return { id: id, front: bi(vi, en), back: bi(bv, be) }; }
  function label(x, y, vi, en, size) { return T(x, y, vi, en, { fill: ink, weight: 700, size: size }); }
  function line(x1, y1, x2, y2, color, width) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + width + '"/>';
  }
  function panel(x, y, width, height) {
    return '<rect x="' + x + '" y="' + y + '" width="' + width + '" height="' + height + '" rx="12" fill="#fff" stroke="#94a3b8"/>';
  }
  function canvas(w, h, content) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="#f8fafc"/>' + content + '</svg>';
  }
  function diagram(x, width) {
    var middle = 156, source = x + 22, object = x + 114, screen = x + width - 16;
    var ratio = (screen - source) / (object - source);
    var block = 18, lamp = 22;
    var outer = -lamp + ratio * (block + lamp), inner = lamp + ratio * (block - lamp);
    var shapes = '<path d="M' + object + ' ' + (middle - block) + ' L' + screen + ' ' + (middle - outer) +
      ' V' + (middle + outer) + ' L' + object + ' ' + (middle + block) + ' Z" fill="#93c5fd"/>' +
      '<path d="M' + object + ' ' + (middle - block) + ' L' + screen + ' ' + (middle - inner) +
      ' V' + (middle + inner) + ' L' + object + ' ' + (middle + block) + ' Z" fill="#1e293b"/>';
    [-lamp, lamp].forEach(function (s) {
      [-block, block].forEach(function (b) {
        shapes += line(source, middle + s, screen, middle + s + ratio * (b - s), gold, 1.4);
      });
    });
    return shapes + line(source, middle - lamp, source, middle + lamp, gold, 7) +
      line(object, middle - block, object, middle + block, edge, 8) +
      line(screen, middle - outer - 8, screen, middle + outer + 8, edge, 2);
  }
  var shadowFigure = {
    svg: canvas(640, 290, panel(8, 10, 624, 272) +
      label(320, 40, 'Nguồn rộng tạo vùng nửa tối', 'Wide sources create partial shadow', 24) +
      diagram(113, 385) +
      label(135, 250, 'Nguồn', 'Source', 17) + label(227, 250, 'Vật chắn', 'Blocker', 17) + label(482, 250, 'Màn', 'Screen', 17)),
    alt: bi('Bốn tia biên đi từ hai đầu nguồn qua hai mép vật chắn. Trên màn, vùng tối nằm giữa hai vùng nửa tối.', 'Four boundary rays run from the ends of the source past the blocker’s edges. On the screen, full shadow lies between two partial shadows.')
  };
  var overview = {
    svg: canvas(700, 295, panel(10, 10, 324, 270) + panel(346, 10, 344, 270) +
      label(171, 41, 'Ánh sáng truyền năng lượng', 'Light transfers energy', 20) +
      '<circle cx="61" cy="143" r="24" fill="#fde68a" stroke="#b45309" stroke-width="2"/>' +
      line(97, 129, 245, 129, gold, 2) + line(97, 144, 245, 144, gold, 2) + line(97, 159, 245, 159, gold, 2) +
      '<path d="M237 123l8 6-8 6m0 3l8 6-8 6m0 3l8 6-8 6" fill="none" stroke="#b45309" stroke-width="2"/>' +
      '<rect x="253" y="113" width="51" height="62" rx="5" fill="#1e3a8a"/>' +
      label(172, 201, 'Tia vẽ hướng; chùm có bề rộng', 'Rays show direction; beams have width', 15) +
      label(518, 41, 'Vật chắn tạo bóng', 'A blocker casts a shadow', 20) +
      diagram(357, 313) +
      label(518, 246, 'Còn thấy một phần nguồn: nửa tối', 'See part of the source: partial shadow', 15)),
    alt: bi('Trái: một chùm tia tới tấm pin. Phải: tia biên và bóng của vật chắn với nguồn rộng.', 'Left: a beam of rays reaches a solar panel. Right: boundary rays and shadow behind a blocker with a wide source.')
  };

  KL.registerLesson({
    id: 'p7-light-shadow', version: 1, minutes: 24,
    summary: bi('Vì sao bóng có khi viền sắc, có khi mờ? Dùng các tia biên để tự tìm câu trả lời.', 'Why do some shadows have sharp edges while others are soft? Find out using boundary rays.'),
    terms: [bi('nguồn sáng', 'light source'), bi('năng lượng ánh sáng', 'light energy'), bi('tia sáng', 'light ray'),
      bi('chùm sáng', 'light beam'), bi('vùng tối', 'umbra'), bi('vùng nửa tối', 'penumbra')],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: bi('Thí nghiệm tia sáng và vùng tối', 'Light-ray and shadow experiments in Vietnamese'),
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('KHTN 7 Kết nối tri thức Bài 15 tia sáng vùng tối vùng nửa tối thí nghiệm') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: bi('Vùng tối và vùng nửa tối', 'Umbra and penumbra demonstration'),
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('physics shadows umbra penumbra extended light source demonstration') }
    ],
    steps: {
      hook: {
        scenario: bi('Sân khấu chiếu bóng của một con rối lên màn. Bạn kỹ thuật đổi sang một nguồn rộng hơn ở cùng vị trí.', 'A stage light casts a puppet’s shadow onto a screen. A technician changes to a wider source in the same position.'),
        prompt: bi('Rìa bóng có thể thay đổi ra sao?', 'How might the edge of the shadow change?'),
        options: [{ text: bi('Có một dải mờ quanh vùng đậm', 'A soft band can form around the darker part') },
          { text: bi('Rìa luôn sắc như cũ', 'The edge must stay just as sharp') },
          { text: bi('Con rối mất bóng ngay', 'The shadow immediately disappears') }],
        answer: 0,
        reveal: bi('Với nguồn rộng, có chỗ trên màn nhận sáng từ một phần của nguồn. Dải ấy tạo rìa mờ.', 'With a wide source, parts of the screen can receive light from only part of it. That makes a soft band.')
      },
      explore: {
        intro: bi('Đổi từng thứ, để con biết yếu tố nào làm rìa bóng đổi. Theo dõi các tia đi sát mép vật chắn.', 'Change one thing at a time so you know what changes the shadow edge. Follow the rays that skim the blocker.'),
        widget: 'p7-light-shadow/shadow-lab',
        tasks: [
          { id: 'compare-source', auto: true, text: bi('Giữ màn xa. So rìa bóng của nguồn điểm và nguồn rộng.', 'Keep the screen far away. Compare the shadow edge with point and wide sources.') },
          { id: 'compare-screen', auto: true, text: bi('Giữ nguồn rộng. So dải nửa tối khi đổi màn xa sang màn gần.', 'Keep the source wide. Compare the partial shadow when you move the screen closer.') }
        ]
      },
      why: {
        blocks: [
          { type: 'text', text: bi('Ánh sáng mang năng lượng. Một tấm pin mặt trời có thể chuyển một phần năng lượng ánh sáng thành điện năng; một tấm bìa đen có thể ấm lên khi hấp thụ ánh sáng.', 'Light carries energy. A solar panel can turn some light energy into electrical energy. Black card can warm up as it absorbs light.') },
          { type: 'chain', title: bi('Theo tia để giải thích bóng', 'Follow rays to explain shadows'), items: [
            bi('Trong môi trường trong suốt và đồng tính, ta vẽ một đường có mũi tên để biểu diễn hướng truyền thẳng của ánh sáng. Đó là tia sáng.', 'In a transparent, uniform medium, we draw a straight line with an arrow to show the direction light travels. That is a light ray.'),
            bi('Một chùm sáng có bề rộng. Trên hình, ta chọn vài tia đại diện, nhất là các tia đi sát mép vật chắn.', 'A light beam has width. In a drawing we choose a few representative rays, especially the ones that skim the blocker.'),
            bi('Xét một điểm trên màn. Nếu vật chắn che cả nguồn khi nhìn từ điểm đó, điểm nằm trong vùng tối của nguồn ấy.', 'Consider a point on the screen. If the blocker hides the whole source from that point, the point is in full shadow from that source.'),
            bi('Nếu chỉ che một phần nguồn, điểm ấy vẫn nhận ánh sáng trực tiếp từ phần nguồn lộ ra. Đó là vùng nửa tối.', 'If only part of the source is hidden, direct light still gets through from the exposed part. That is partial shadow.')
          ] },
          Object.assign({ type: 'figure' }, shadowFigure),
          { type: 'callout', kind: 'model', text: bi('Hình là một mặt cắt. Vật chắn không cho ánh sáng đi qua. Ta chỉ xét ánh sáng trực tiếp của một nguồn và bỏ qua ánh sáng hắt từ tường. Màu xanh nhạt chỉ đánh dấu vùng nửa tối; bóng thật thường chuyển độ sáng dần.', 'The diagram is a cross-section. The blocker lets no light through. We count only direct light from one source and ignore light bouncing off walls. Blue marks partial shadow; real brightness usually changes gradually.') },
          { type: 'check', question: q('c-source', 'explain', 'Từ điểm P trên màn, vật chắn chỉ che nửa nguồn rộng. Điều gì xảy ra tại P?', 'From screen point P, the blocker hides only half the wide source. What happens at P?', [
            a('P nhận ánh sáng trực tiếp từ phần nguồn còn lộ.', 'P receives direct light from the visible part of the source.', 'Con xét từng phần của nguồn.', 'You considered the parts of the source separately.', true),
            a('P không nhận ánh sáng trực tiếp từ nguồn.', 'P receives no direct light from the source.', 'Cách đó sẽ đúng nếu mọi đường từ nguồn đến P đều bị chắn. Hãy kiểm tra phần nguồn không bị che.', 'That would fit if every path to P were blocked. Check the uncovered part.'),
            a('P nhận ánh sáng trực tiếp từ toàn bộ nguồn.', 'P receives direct light from the entire source.', 'Các đường từ phần nguồn bị che phải gặp vật chắn. Hãy kiểm tra lại chúng.', 'Paths from the hidden part hit the blocker. Check those paths again.')
          ], 'P thuộc vùng nửa tối vì một phần nguồn vẫn có đường sáng đến P.', 'P is in partial shadow because light from part of the source can still reach it.') }
        ]
      },
      summary: {
        figure: overview,
        keyPoints: [
          bi('Ánh sáng truyền năng lượng; một phần có thể chuyển thành điện năng hoặc làm vật nóng lên.', 'Light transfers energy; some can become electrical energy or warm an object.'),
          bi('Tia sáng biểu diễn hướng. Một chùm sáng có bề rộng.', 'A ray represents direction. A beam has width.'),
          bi('Một điểm thuộc vùng tối khi vật chắn che toàn nguồn. Che một phần nguồn tạo vùng nửa tối.', 'A point is in full shadow when the blocker hides the whole source. Covering part creates partial shadow.')
        ]
      },
      practice: {
        questions: [
          q('p-beam', 'find-error', 'Nam vẽ ba tia đại diện cho chùm đèn rồi nói ánh sáng chỉ có ở ba nét đó. Em góp ý gì?', 'Nam draws three rays for a flashlight beam, then says light exists only along those lines. What would you tell him?', [
            a('Ba nét mô tả hướng; chùm còn có thể chiếu sáng khoảng giữa chúng.', 'The lines show directions; the beam can also illuminate the space between them.', 'Các nét là mẫu để mô tả cả chùm.', 'The lines are samples of the beam.', true),
            a('Đúng, trên màn chỉ có thể thấy đúng ba chấm sáng.', 'Correct: the screen can show exactly three bright dots.', 'Em đang dùng số nét trong hình để đoán số chỗ sáng. Hãy thử rọi đèn lên tường.', 'You are using the drawing’s line count to predict the lit spots. Try shining a flashlight on a wall.'),
            a('Ba nét cho biết đèn có đúng ba nguồn sáng.', 'The three lines show that the lamp has exactly three sources.', 'Một nguồn có thể phát ánh sáng theo nhiều hướng. Hãy phân biệt số nguồn với số nét vẽ.', 'One source can send light in many directions. Separate the number of sources from the number of lines.')
          ], 'Các tia đại diện chỉ giúp theo dõi hướng truyền, không đếm các phần có ánh sáng.', 'Representative rays help track direction; they do not count the places where light exists.'),
          q('p-point', 'what-if', 'Trong mô hình, giữ vật chắn và màn rồi thay nguồn rộng bằng nguồn điểm ở giữa. Rìa bóng ra sao?', 'In the model, keep the blocker and screen fixed and replace the wide source with a point source at its centre. What happens to the edge?', [
            a('Dải nửa tối rộng thêm.', 'The partial-shadow band gets wider.', 'Dải nửa tối cần những điểm chỉ nhận sáng từ một phần nguồn. Nguồn mới có còn nhiều phần để xét không?', 'Partial shadow requires points that receive light from only part of a source. Does the new source still have multiple parts to check?'),
            a('Bóng luôn biến mất.', 'The shadow must disappear.', 'Vật chắn vẫn ở chỗ cũ. Thử vẽ đường từ nguồn mới đi thẳng đến tâm màn.', 'The blocker is in the same place. Trace a straight path from the new source to the screen centre.'),
            a('Không còn dải nửa tối; rìa sắc trong mô hình.', 'The partial-shadow band disappears; the model edge is sharp.', 'Một điểm nguồn bị che hoặc lộ từ vị trí đang xét.', 'A point source is either hidden or visible from each position.', true)
          ], 'Với nguồn điểm, một điểm trên màn nhận hoặc không nhận ánh sáng trực tiếp từ điểm nguồn ấy.', 'With a point source, a point on the screen either receives direct light from the source or does not.'),
          q('p-screen', 'predict', 'Trong bàn thử, giữ nguyên nguồn rộng và vật chắn. Dời màn từ gần sang xa. Dải nửa tối ở mỗi mép đổi thế nào?', 'In the lab, keep the wide source and blocker fixed. Move the screen farther away. How does each partial-shadow band change?', [
            a('Hẹp hơn vì ánh sáng đến yếu hơn.', 'It gets narrower because less light arrives.', 'Độ sáng và bề rộng là hai thứ khác nhau. Hãy so khoảng cách giữa hai tia biên tại màn.', 'Brightness and width are different. Compare the gap between the boundary rays at the screen.'),
            a('Rộng hơn vì các tia biên của dải xa nhau dần sau vật chắn.', 'It gets wider because the band’s boundary rays spread apart behind the blocker.', 'Con so đúng khoảng giữa hai tia biên.', 'You compared the gap between the correct rays.', true),
            a('Không đổi vì kích thước nguồn không đổi.', 'It stays the same because the source size is unchanged.', 'Hình nguồn giữ nguyên, nhưng màn cắt các tia ở vị trí khác.', 'The source is unchanged, but the screen cuts the rays at a different place.')
          ], 'Ở mô hình này, hai tia biên của mỗi dải bắt đầu ở cùng mép vật chắn rồi tách xa nhau dần.', 'In this model, the two boundary rays of each band meet at the blocker edge and spread apart beyond it.'),
          q('p-dark', 'explain', 'Khi nào điểm P nằm trong vùng tối đối với một nguồn rộng duy nhất?', 'When is point P in full shadow from one wide light source?', [
            a('Khi vật chắn che kín toàn bộ nguồn nếu nhìn từ P.', 'When the blocker hides the whole source as seen from P.', 'Con kiểm tra tất cả các đường sáng có thể đến P.', 'You checked all possible light paths to P.', true),
            a('Khi một góc nhỏ của nguồn bị che nếu nhìn từ P.', 'When a small corner of the source is hidden from P.', 'Che một góc làm mất một số đường sáng. Hãy xét các phần nguồn còn lại.', 'Hiding a corner blocks some paths. Think about the remaining parts of the source.'),
            a('Khi P đủ xa nguồn, dù không có vật chắn.', 'When P is far enough from the source, even without a blocker.', 'Xa nguồn có thể làm ánh sáng yếu hơn. Hãy xem có vật nào cản đường ánh sáng không.', 'Distance can make the light weaker. Check whether anything blocks its paths.')
          ], 'Vùng tối do vật chắn che mọi đường ánh sáng trực tiếp từ nguồn đến điểm đang xét.', 'Full shadow occurs when the blocker stops every direct path from the source to the point.'),
          q('p-energy', 'explain', 'Hai tấm bìa giống nhau để trong một phòng. Một tấm được rọi đèn; sau ít phút tấm đó ấm hơn. Quan sát này ủng hộ điều gì?', 'Two matching cards are in the same room. A lamp shines on one, which warms up after a few minutes. What does this support?', [
            a('Ánh sáng truyền năng lượng đến tấm bìa.', 'Light transfers energy to the card.', 'Tấm bìa hấp thụ ánh sáng và có thể ấm lên.', 'The card absorbs light and can warm up.', true),
            a('Tấm bìa nhận thêm năng lượng chỉ vì ta nhìn thấy nó rõ hơn.', 'The card gains energy merely because we see it more clearly.', 'Độ rõ phụ thuộc lượng ánh sáng tới mắt. Kết quả cần giải thích ở đây là nhiệt độ của tấm bìa.', 'Clarity depends on light reaching the eye. Here the observation to explain is the card’s temperature.'),
            a('Tấm bìa tự phát sáng vì đã ấm lên ít phút.', 'The card starts glowing visibly after warming for a few minutes.', 'Được chiếu sáng và tự phát ánh sáng nhìn thấy là hai hiện tượng khác nhau. Xem tấm bìa đang nhận gì.', 'Being lit and emitting visible light are different. Think about what reaches the card.')
          ], 'Ánh sáng mang năng lượng; năng lượng hấp thụ có thể làm tấm bìa ấm lên.', 'Light carries energy; absorbed energy can warm the card.'),
          q('p-two', 'what-if', 'Hai đèn nhỏ cùng chiếu một điểm trên màn. Một tấm chắn chỉ che đường sáng từ đèn A. Điểm đó còn nhận ánh sáng trực tiếp từ đâu?', 'Two small lamps light one point on a screen. A blocker stops light from lamp A only. Where does direct light still come from?', [
            a('Cả hai đèn.', 'Both lamps.', 'Hãy thử vẽ riêng đường từ từng đèn đến điểm. Một trong hai đường gặp vật chắn.', 'Trace the two paths separately. One of them meets the blocker.'),
            a('Chỉ đèn B.', 'Lamp B only.', 'Đường từ B vẫn thông.', 'The path from B is still open.', true),
            a('Không đèn nào.', 'Neither lamp.', 'Bóng của một đèn không tự động cản đường từ đèn thứ hai. Hãy xét chúng riêng.', 'The shadow from one lamp does not automatically block the other lamp’s path. Check them separately.')
          ], 'Xét từng nguồn. Đèn nào có đường thông tới điểm thì vẫn chiếu trực tiếp đến đó.', 'Check each source separately. A lamp with an open path can still light the point directly.'),
          q('p-straight', 'predict', 'Ba tấm bìa có lỗ rất nhỏ thẳng hàng trong không khí đồng tính. Em dời tấm giữa hẳn sang bên để lỗ lệch hàng. Chùm hẹp ban đầu thế nào?', 'Tiny holes in three pieces of card line up in uniform air. You move the middle hole well out of line. What happens to the initial narrow beam?', [
            a('Chùm tự bẻ góc để đi qua cả ba lỗ.', 'The beam bends around the offset to pass through all three holes.', 'Hãy lần theo đường đi ban đầu. Không có gương hoặc mặt ngăn môi trường tại lỗ giữa để đổi hướng.', 'Trace the original path. There is no mirror or boundary between media at the middle hole to redirect it.'),
            a('Chùm đi xuyên phần bìa nằm trên đường đó.', 'The beam goes through the part of the card now on its path.', 'Nếu bìa cản sáng, phần bìa đặc khác lỗ hở. Hãy xem tia gặp phần nào.', 'Opaque card and an open hole behave differently. Check which one the ray meets.'),
            a('Tấm giữa chặn chùm đi thẳng tới lỗ cuối.', 'The middle card blocks the beam on its straight path to the last hole.', 'Con theo đúng đường truyền qua ba tấm.', 'You followed the path through the cards.', true)
          ], 'Theo mô hình tia, chùm hẹp truyền thẳng và gặp phần bìa đặc khi lỗ bị lệch.', 'In the ray model, the narrow beam travels straight and hits the solid card when the holes no longer line up.')
        ]
      },
      apply: {
        intro: bi('Người chụp ảnh, làm sân khấu và lắp tấm pin đều cần nghĩ xem ánh sáng sẽ tới đâu.', 'Photographers, stage crews and solar-panel installers all need to think about where light will go.'),
        questions: [
          q('a-photo', 'real-world', 'Đèn chiếu qua một tấm tán sáng rộng vốn đang phát sáng đều về phía vật. Vì sao bóng trên phông có thể có rìa mềm hơn so với khi chỉ dùng một đèn rất nhỏ?', 'A lamp shines through a wide diffuser that glows evenly towards the subject. Why can its shadow on the backdrop have a softer edge than with a very small lamp alone?', [
            a('Tấm tán sáng tạo nguồn có bề rộng nhìn từ vật và phông.', 'The diffuser makes a wider source as seen from the subject and backdrop.', 'Ánh sáng đến từ nhiều vị trí trên tấm tán.', 'Light arrives from many positions on the diffuser.', true),
            a('Tấm tán làm vật chính trong suốt.', 'The diffuser makes the subject transparent.', 'Đổi cách chiếu sáng không đổi vật liệu của vật. Hãy xem ánh sáng đi được qua bên mép nào.', 'Changing the lighting does not change the subject’s material. Check which paths pass its edges.'),
            a('Tấm tán đẩy vật lại gần phông.', 'The diffuser moves the subject closer to the backdrop.', 'Vị trí vật vẫn giữ nguyên. Hãy tìm yếu tố thay đổi ở phía đèn.', 'The subject remains in place. Look for what changed on the lamp side.')
          ], 'Nguồn rộng cho những điểm gần rìa bóng nhận ánh sáng từ một phần nguồn, tạo dải nửa tối.', 'A wider source lets points near the edge receive light from only part of it, making a band of partial shadow.'),
          q('a-solar', 'real-world', 'Pin mặt trời đang cấp điện cho một quạt nhỏ dưới đèn. Em dùng bìa che cả luồng sáng vào pin. Vì sao quạt có thể chậm lại?', 'A solar panel powers a small fan under a lamp. You use card to block all the lamp light reaching the panel. Why might the fan slow down?', [
            a('Tấm bìa chắn gió trước cánh quạt.', 'The card blocks the moving air at the fan.', 'Tấm bìa nằm ở đường ánh sáng, chưa hề chạm quạt. Hãy theo đường từ đèn tới pin.', 'The card is in the light path, away from the fan. Follow the route from lamp to panel.'),
            a('Pin nhận ít năng lượng từ ánh sáng hơn nên có thể cấp ít điện hơn.', 'The panel receives less light energy and may supply less electrical power.', 'Con nối được đường truyền năng lượng.', 'You traced the energy transfer.', true),
            a('Bóng tự truyền điện vào quạt theo chiều ngược lại.', 'The shadow sends electricity back into the fan.', 'Bóng là vùng nhận ít ánh sáng trực tiếp. Hãy tìm phần thiết bị có thể cấp điện.', 'A shadow is a region with less direct light. Identify the part that can supply electricity.')
          ], 'Pin nhận năng lượng ánh sáng rồi chuyển một phần thành điện năng cho quạt.', 'The panel receives light energy and converts some of it to electrical energy for the fan.'),
          q('a-street', 'connect', 'Trên sân có hai đèn ở hai phía của một cột. Một điểm ở sau cột so với đèn A vẫn sáng khi đèn B bật. Lời giải nào hợp lí?', 'On a court, two lamps stand on opposite sides of a pole. A point behind the pole from lamp A is still lit when lamp B is on. What explains this?', [
            a('Ánh sáng từ A xuyên qua cột khi B bật.', 'Light from A passes through the pole when B turns on.', 'Bật một đèn không làm vật chắn đổi vật liệu. Hãy xét tia đến từ hai phía.', 'Turning on another lamp does not change the blocker’s material. Check rays from both sides.'),
            a('Cột tự phát sáng thay cho cả hai đèn.', 'The pole lights up by itself in place of both lamps.', 'Cột vẫn là vật chắn. Hãy tìm nguồn đang bật có thể tới điểm đó.', 'The pole is still a blocker. Look for a lamp that can reach the point.'),
            a('Ánh sáng từ B tới điểm theo đường không vướng cột.', 'Light from B reaches the point along a path clear of the pole.', 'Con phân biệt bóng của mỗi nguồn.', 'You separated the shadows from the two light sources.', true)
          ], 'Một điểm có thể nằm trong bóng của đèn A nhưng vẫn sáng nhờ các đường từ đèn B.', 'A point can be in lamp A’s shadow and still receive light along paths from lamp B.')
        ],
        mission: bi('Chiếu đèn pin qua một miếng bìa đặc lên tường. Đặt thêm một đèn pin lệch sang bên và so ba trạng thái: chỉ đèn trái, chỉ đèn phải, cả hai. Đặt đèn chắc chắn và không chiếu vào mắt.', 'Shine a flashlight past opaque card onto a wall. Set another flashlight to one side. Compare left lamp only, right lamp only, and both lamps. Set the lights down securely and keep them out of eyes.')
      },
      review: {
        cards: [
          card('r-energy', 'Nêu một dấu hiệu cho thấy ánh sáng mang năng lượng.', 'Give one sign that light carries energy.', 'Pin mặt trời có thể tạo điện khi được chiếu sáng.', 'A solar panel can produce electricity when light shines on it.'),
          card('r-ray', 'Nét có mũi tên trong sơ đồ tia sáng cho biết gì?', 'What does an arrowed light ray show?', 'Nó biểu diễn đường và hướng truyền của ánh sáng trong mô hình.', 'It represents the path and direction of light in the model.'),
          card('r-beam', 'Tia đại diện và chùm sáng khác nhau thế nào?', 'How is a representative ray different from a beam?', 'Tia là nét vẽ chỉ đường đi. Chùm sáng có bề rộng.', 'A ray is a drawn path. A beam has width.'),
          card('r-dark', 'Khi nào một điểm nằm trong vùng tối của một nguồn?', 'When is a point in full shadow from a source?', 'Khi vật chắn che mọi đường ánh sáng trực tiếp từ nguồn đến điểm.', 'When the blocker stops every direct path from that source to the point.'),
          card('r-partial', 'Tại sao vùng nửa tối vẫn nhận được ánh sáng trực tiếp?', 'Why does partial shadow still receive direct light?', 'Vật chắn chỉ che một phần nguồn. Phần nguồn còn lộ vẫn chiếu tới đó.', 'The blocker hides only part of the source. The visible part still lights the point.'),
          card('r-point', 'Vì sao bóng của nguồn điểm có rìa sắc trong mô hình?', 'Why does a point source cast a sharp-edged shadow in the model?', 'Điểm nguồn chỉ có thể bị che hoặc không bị che từ một chỗ trên màn.', 'From each screen point, the single source point is either hidden or visible.'),
          card('r-wall', 'Giữ nguồn rộng và vật chắn. Trong bàn thử, đưa màn ra xa làm dải nửa tối đổi ra sao?', 'Keep the wide source and blocker fixed. In the lab, what happens to partial shadow when the screen is farther away?', 'Dải ấy rộng ra vì hai tia biên của dải tách xa nhau dần sau vật chắn.', 'The band widens because its boundary rays separate behind the blocker.'),
          card('r-lamps', 'Một điểm trong bóng của đèn A có thể được đèn B chiếu sáng không?', 'Can lamp B light a point in lamp A’s shadow?', 'Có, nếu đường từ đèn B đến điểm ấy không bị chắn.', 'Yes, if the path from lamp B to the point stays open.')
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
