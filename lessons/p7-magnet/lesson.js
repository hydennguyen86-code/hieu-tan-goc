/* p7-magnet: Nam chau va tu truong (KHTN 7 KNTT, Bai 18 "Nam cham" + Bai 19 "Tu truong").
 * v2 (30/11/2026, upgrade-u2): free-drag compass, iron-filings pattern with field lines, materials, Earth's field,
 * balanced option lengths, real misconceptions as distractors.
 */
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

  // A bar broken in two: each piece still has an N and an S pole.
  var breakFig = svg(
    bar(220, 24, 200, false) +
    '<path d="M320 14v58" stroke="#0f172a" stroke-width="3" stroke-dasharray="6 5"/>' +
    label(320, 104, 'Bẻ đôi thanh nam châm', 'Break the magnet in two', '#172554', 16) +
    '<path d="M320 124v22m-8-8l8 8 8-8" fill="none" stroke="#475569" stroke-width="3"/>' +
    bar(110, 166, 190, false) + bar(340, 166, 190, false) +
    label(205, 232, 'Mảnh trái: có đủ S và N', 'Left piece: both S and N', '#1e3a8a', 15) +
    label(435, 232, 'Mảnh phải: có đủ S và N', 'Right piece: both S and N', '#1e3a8a', 15), 270);

  function box(x, y, vi, en, l1vi, l1en, l2vi, l2en) {
    return '<rect x="' + x + '" y="' + y + '" width="296" height="146" rx="12" fill="#fff" stroke="#94a3b8" stroke-width="3"/>' +
      label(x + 148, y + 30, vi, en, '#172554', 17) +
      label(x + 148, y + 80, l1vi, l1en, '#475569', 15) +
      label(x + 148, y + 118, l2vi, l2en, '#475569', 15);
  }
  var mapFig = svg(
    '<path d="M320 70v18M162 88H478M162 88v16M478 88v16M162 250v22M478 250v22" fill="none" stroke="#64748b" stroke-width="3"/>' +
    '<rect x="190" y="12" width="260" height="58" rx="12" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/>' +
    label(320, 38, 'Nam châm và từ trường', 'Magnets and magnetic fields', '#1e3a8a', 18) +
    box(14, 104, 'Hai cực', 'Two poles', 'N gặp N: đẩy · N gặp S: hút', 'N-N repel · N-S attract', 'Bẻ đôi: mỗi mảnh đủ N và S', 'Break it: each piece has N and S') +
    box(330, 104, 'Vật liệu từ', 'Magnetic materials', 'Hút: sắt, thép, niken, cobalt', 'Attracted: iron, steel, nickel, cobalt', 'Không hút: nhôm, đồng, nhựa', 'Not attracted: aluminium, copper, plastic') +
    box(14, 272, 'Từ trường', 'Magnetic field', 'La bàn: đầu N chỉ hướng từ trường', 'Compass N end shows the field', 'Đường sức ra N vào S; mau = mạnh', 'Lines leave N, enter S; close = strong') +
    box(330, 272, 'Trái Đất', 'The Earth', 'Trái Đất là nam châm khổng lồ', 'Earth is a giant magnet', 'La bàn chỉ Bắc nhờ từ trường đó', 'A compass points north because of it'), 436);

  KL.registerLesson({
    id: 'p7-magnet',
    version: 2,
    minutes: 40,
    summary: bi('Hai nam châm đẩy nhau qua tấm bìa. Con sẽ lần ra vì sao, qua cực từ, từ trường vô hình, mạt sắt vẽ ra đường sức và la bàn chỉ Bắc.', 'Two magnets push each other through card. Find out why: poles, an invisible field, iron filings that draw field lines, and a compass that points north.'),
    terms: [
      { vi: 'nam châm', en: 'magnet' },
      { vi: 'cực từ (cực Bắc N, cực Nam S)', en: 'magnetic pole (north N, south S)' },
      { vi: 'vật liệu từ', en: 'magnetic material', note: bi('Sắt, thép, niken, cobalt và hợp kim của chúng.', 'Iron, steel, nickel, cobalt and their alloys.') },
      { vi: 'nhiễm từ', en: 'magnetisation', note: bi('Vật liệu từ đặt gần nam châm thì tạm thời thành nam châm.', 'A magnetic material near a magnet becomes a temporary magnet.') },
      { vi: 'từ trường', en: 'magnetic field' },
      { vi: 'đường sức từ', en: 'magnetic field line' },
      { vi: 'từ phổ', en: 'magnetic field pattern (iron filings)', note: bi('Hình mạt sắt tạo ra quanh nam châm.', 'The pattern iron filings make around a magnet.') },
      { vi: 'kim la bàn', en: 'compass needle' },
      { vi: 'từ trường Trái Đất', en: 'Earth\'s magnetic field' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Từ trường của nam châm', en: 'Magnetic fields' },
        url: 'https://www.youtube.com/watch?v=l7Ywy1MUdYc' },
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-11-30',
        title: { vi: 'Mạt sắt và từ phổ', en: 'Iron filings and field patterns' },
        url: 'https://www.youtube.com/watch?v=28dkzCBj2V0' },
      { kind: 'video', lang: 'en', source: 'Cognito', verified: '2026-11-30',
        title: { vi: 'Nam châm và đường sức từ', en: 'Magnets and magnetic field lines' },
        url: 'https://www.youtube.com/watch?v=3elpPfyHV0E' },
      { lang: 'en', kind: 'search', source: 'YouTube', title: bi('Vì sao la bàn chỉ Bắc: từ trường Trái Đất', 'Why a compass points north: Earth\'s field'),
        url: 'https://www.youtube.com/results?search_query=why+does+a+compass+point+north+earth+magnetic+field+explained' }
    ],
    steps: {
      hook: {
        scenario: bi('Một nam châm nằm trên xe đồ chơi. Con đưa thanh thứ hai lại gần, hai cực N đối diện nhau. Giữa chúng có một tấm bìa mỏng, không thanh nào chạm bìa.', 'One magnet sits on a toy cart. You bring another bar close so the N poles face. A thin sheet of card stands between them, and neither bar touches it.'),
        figure: { svg: hookFig, alt: bi('Hai cực N đối diện, tấm bìa đứng giữa. Nam châm bên phải đặt trên xe.', 'Both north poles face the card between them. The right magnet is on a cart.') },
        prompt: bi('Xe lăn rất dễ. Con đoán xe sẽ làm gì?', 'If the cart rolls freely, what might it do?'),
        options: [
          { text: bi('Lăn ra xa', 'Roll away') }, { text: bi('Lăn lại gần', 'Roll closer') }, { text: bi('Đứng yên vì bìa chắn lực', 'Stay still because the card stops the force') }
        ],
        answer: 0,
        reveal: bi('Hai cực N đẩy nhau. Nếu lực đủ mạnh hơn lực cản của xe thì xe lăn ra xa, dù hai thanh không chạm nhau và chỉ có bìa mỏng ở giữa. Lực ấy truyền qua khoảng trống bằng cách nào? Con sẽ tự tìm ra.', 'The N poles repel. If the force overcomes the cart\'s resistance, it rolls away even though the magnets do not touch and thin card is between them. How does that force cross the gap? You will find out.')
      },
      explore: {
        widget: 'p7-magnet/lab',
        intro: bi('Bàn thử có ba chế độ. Mỗi lần chỉ đổi một yếu tố. Ở chế độ La bàn, con tự kéo la bàn đi khắp nơi và để lại mũi tên. Không có mũi tên nào vẽ sẵn, hình từ trường do con tự dò ra.', 'The lab has three modes. Change one thing at a time. In Compass mode you drag the compass around and leave arrows yourself: no arrow is drawn for you, so you map the field.'),
        tasks: [
          { id: 'poles', auto: true, text: bi('Ở chế độ Hút và đẩy, con giữ nguyên khoảng cách, bấm Lật thanh bên phải rồi so hướng hai mũi tên lực trước và sau.', 'Push and pull mode. Keep the gap fixed, press Flip the right magnet and compare the two force arrows before and after.') },
          { id: 'distance', auto: true, text: bi('Giữ nguyên hai cực đối diện. Kéo thanh Khoảng cách từ xa vào gần, xem mũi tên lực dài ra hay ngắn lại.', 'Keep the same poles facing. Slide the gap from far to near and watch whether the force arrows grow or shrink.') },
          { id: 'probe', auto: true, text: bi('Ở chế độ La bàn, kéo la bàn đến ít nhất 4 vùng khác nhau (gần cực N, trên giữa thanh, gần cực S, phía dưới) và bấm Để lại mũi tên ở năm điểm.', 'Compass mode. Drag the compass to at least 4 different regions (near N, above the middle, near S, below) and press Leave an arrow at five points.') },
          { id: 'far', auto: true, text: bi('Bật Từ trường Trái Đất, rồi kéo la bàn ra thật xa thanh. Kim chỉ về đâu khi ở xa?', 'Switch Earth\'s field on, then drag the compass far from the bar. Where does the needle point when it is far away?') },
          { id: 'filings', auto: true, text: bi('Ở chế độ Mạt sắt, gõ nhẹ vào tờ bìa hai lần cho mạt sắt xếp hình, rồi bấm Hiện đường sức để so với các mũi tên con đã để lại.', 'Iron filings mode. Tap the card twice so the filings line up, then press Show field lines and compare with the arrows you left.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: bi('Hai cực và lực giữa chúng', 'Two poles and the force between them'), items: [
            bi('Treo một nam châm bằng sợi chỉ cho nó xoay tự do. Một đầu luôn quay về phía Bắc. Đầu đó gọi là cực Bắc (N), đầu kia là cực Nam (S). Nam châm nào cũng có đủ cả hai cực.', 'Hang a magnet on a thread so it can turn: one end always swings towards the north. That end is the north pole (N), the other is the south pole (S). Every magnet has both poles.'),
            bi('Ở bàn thử, hai cực cùng tên (N–N hoặc S–S) đẩy nhau, hai cực khác tên (N–S) hút nhau. Chỉ cần nhìn hai đầu đang đối diện là đoán được đẩy hay hút.', 'In the lab, like poles (N–N or S–S) repelled and unlike poles (N–S) attracted. Just look at the two facing ends to predict push or pull.'),
            bi('Lực tác dụng lên cả hai thanh, nên hai mũi tên luôn dài bằng nhau và ngược chiều. Tay giữ yên một thanh không có nghĩa thanh đó không chịu lực, vì tay chỉ cân bằng lực ấy.', 'The force acts on both magnets: the two arrows are always equal and opposite. A hand holding one magnet still does not mean it feels no force; the hand just balances it.'),
            bi('Hai thanh càng gần thì lực càng mạnh, ra xa thì yếu dần, và lực đi xuyên qua cả tấm bìa mỏng. Nam châm tác dụng được từ xa, không cần chạm. Vậy phải có thứ gì đó lan ra trong khoảng không quanh nam châm.', 'The force is strong when close, weaker with distance, and passes through thin card. A magnet acts at a distance, with no touching. Something must spread out through the space around it.')
          ] },
          { type: 'figure', svg: breakFig, alt: bi('Một thanh nam châm bẻ đôi thành hai mảnh; mỗi mảnh vẫn có cực S và cực N.', 'A bar magnet broken into two pieces; each piece still has an S pole and an N pole.'), caption: bi('Bẻ đôi không tách được cực N khỏi cực S.', 'Breaking a magnet does not separate N from S.') },
          { type: 'callout', kind: 'myth', text: bi('**"Bẻ đôi thanh nam châm thì được một mảnh chỉ có cực N, một mảnh chỉ có cực S."** Không đúng, vì mỗi mảnh mới lại có đủ hai cực. Người ta chưa từng tìm thấy một cực từ đứng riêng một mình.', '**"Break a magnet and you get one piece with only N and one with only S."** Not so: each new piece again has both poles. A single pole on its own has never been found.') },
          { type: 'widget', widget: 'p7-magnet/materials' },
          { type: 'callout', kind: 'myth', text: bi('**"Nam châm hút mọi kim loại."** Con thử với lon nước ngọt (nhôm) và dây đồng thì thấy không hút rõ. Chỉ sắt, thép, niken, cobalt và hợp kim của chúng mới là vật liệu từ. Kẹp giấy thép và lon đồ hộp có thép nên bị hút.', '**"A magnet attracts every metal."** Try a soft-drink can (aluminium) and copper wire: no clear pull. Only iron, steel, nickel, cobalt and their alloys are magnetic materials. Steel paper clips and food cans contain steel, so they are attracted.') },
          { type: 'chain', title: bi('Vì sao kẹp thép lại hút được kẹp thép khác?', 'Why can a steel clip pick up another steel clip?'), items: [
            bi('Chạm một kẹp thép vào nam châm, kẹp đó sẽ hút được kẹp thứ hai, rồi kẹp thứ ba, thành một chuỗi nhỏ.', 'Touch a steel clip to a magnet: it picks up a second clip, then a third, forming a small chain.'),
            bi('Kéo nam châm ra thì các kẹp thường rời nhau và rơi. Vậy khi ở gần nam châm, mỗi kẹp trở thành một nam châm yếu và tạm thời. Hiện tượng này gọi là nhiễm từ.', 'Pull the magnet away and the clips usually separate and fall. So near a magnet each clip becomes a weak, temporary magnet. This is called magnetisation.'),
            bi('Chỉ vật liệu từ mới nhiễm từ rõ. Nhôm, đồng, nhựa, gỗ thì không, nên nam châm không hút chúng.', 'Only magnetic materials magnetise clearly. Aluminium, copper, plastic and wood do not, so a magnet does not attract them.'),
            bi('Sắt non nhiễm từ mạnh nhưng mất từ tính rất nhanh. Thép cứng nhiễm từ khó hơn nhưng giữ được lâu, nên dùng làm nam châm vĩnh cửu. Bài sau, con sẽ dùng sắt non làm lõi nam châm điện.', 'Soft iron magnetises strongly but loses it quickly. Hard steel is harder to magnetise but keeps it, so it makes permanent magnets. In the next lesson soft iron becomes the core of an electromagnet.')
          ] },
          { type: 'chain', title: bi('Từ lực đến hướng tại một điểm', 'From a force to a direction at a point'), items: [
            bi('Hai thanh không chạm nhau mà vẫn đẩy hay hút, vì tác dụng lan ra trong không gian quanh nam châm. Vùng không gian đó gọi là từ trường.', 'Two magnets push or pull without touching: the effect spreads through the space around a magnet. That region is the magnetic field.'),
            bi('Từ trường không nhìn thấy được, nhưng ta vẫn phát hiện được. Đặt một kim nam châm nhỏ vào đó thì kim bị lực từ làm quay.', 'The field cannot be seen, but we can detect it: put a small magnetic needle there and the magnetic force turns it.'),
            bi('Kim la bàn quay tự do rồi đứng yên, đầu N của kim chỉ về một hướng. Ta quy ước đó là hướng của từ trường tại chỗ đặt kim.', 'A freely turning compass needle settles with its N end pointing one way. By convention, that is the direction of the field where the needle sits.'),
            bi('Dời kim sang điểm khác thì hướng đổi theo. Ngoài cực N, kim chỉ ra xa thanh. Trên giữa thanh, kim chỉ về phía S. Nối các hướng ấy lại, ta được đường sức từ.', 'Move the needle and the direction changes: beyond N it points away; above the middle it points towards S. Joining those directions gives a magnetic field line.')
          ] },
          { type: 'check', question: q('c-gap', 'explain', 'Con đưa kim la bàn lại gần một thanh nam châm, không chạm. Kim xoay đi. Vì sao?', 'You bring a compass close to a bar magnet without touching it. The needle turns. Why?', [
            option('Từ trường của thanh tác dụng lực lên kim', 'The bar\'s magnetic field exerts a force on the needle', 'Kim là một nam châm nhỏ, xoay được trên trục. Lực từ của từ trường làm kim quay.', 'The needle is a small magnet free to pivot; the force from the field turns it.', true),
            option('Không khí giữa hai vật bị nén và đẩy kim xoay đi', 'Air between them is squeezed and pushes the needle round', 'Nếu là không khí thì kim phải xoay như nhau dù đổi cực. Nhưng đổi cực thanh thì kim đổi hướng, và kim vẫn xoay khi có tấm bìa ở giữa.', 'If air did it, the needle would turn the same way whichever pole faced it. But reversing the bar flips the needle, and it still turns with card in between.'),
            option('Kim bị hút bằng tĩnh điện như lược chải tóc hút giấy', 'The needle is pulled by static electricity, like a comb picking up paper', 'Tĩnh điện cần cọ xát và hút cả giấy vụn lẫn vật không từ tính. Ở đây không cọ xát, và nam châm không nhặt giấy.', 'Static needs rubbing and picks up scraps of paper and other non-magnetic things. There is no rubbing here, and a magnet does not pick up paper.')
          ], 'Kim quay tự do vẫn bị từ trường làm xoay, dù không chạm vào vật tạo ra từ trường.', 'A freely pivoting needle responds to a magnetic field without touching its source.') },
          { type: 'figure', widget: 'p7-magnet/fieldmap', alt: bi('Đường sức từ quanh thanh nam châm: đi ra từ N, đi vào S, mau ở gần cực.', 'Field lines around a bar magnet: leaving N, entering S, close together near the poles.'), caption: bi('Đường sức từ của thanh nam châm (hình dạng, không phải số đo).', 'Field lines of a bar magnet (shape only, not measurements).') },
          { type: 'chain', title: bi('Từ phổ và đường sức từ', 'The filings pattern and field lines'), items: [
            bi('Rắc mạt sắt lên tờ bìa đặt trên nam châm rồi gõ nhẹ. Mỗi mạt sắt nhiễm từ thành một kim nam châm tí hon và xoay theo hướng từ trường tại chỗ mạt nằm.', 'Sprinkle iron filings on card over a magnet and tap. Each filing becomes a tiny magnetic needle and turns along the field where it lies.'),
            bi('Các mạt sắt xếp thành những đường cong nối hai cực. Hình đó gọi là từ phổ. Từ phổ cho ta thấy hình dạng của đường sức từ.', 'The filings line up in curves joining the poles. This is the magnetic field pattern, and it shows the shape of the field lines.'),
            bi('Gần cực, mạt sắt dày và các đường sức mau. Xa dần thì thưa. Nơi đường sức mau là nơi từ trường mạnh.', 'Near the poles the filings are dense and the lines close together; farther away they spread out. Where lines are close, the field is stronger.'),
            bi('Theo quy ước, bên ngoài thanh, đường sức đi ra từ cực N và đi vào cực S. Trong thanh, đường sức đi tiếp từ S về N, nên mỗi đường là một vòng khép kín. Hai đường sức không cắt nhau, vì mỗi điểm chỉ có một hướng.', 'Direction convention: outside the bar, lines leave N and enter S; inside, they continue from S to N, so each line is a closed loop. Two lines never cross because each point has just one direction.')
          ] },
          { type: 'callout', kind: 'model', text: bi('Hình đường sức trong mô phỏng dựng từ hai cực ở hai đầu thanh, nên chỉ đúng hình dạng bên ngoài thanh; phần trong thanh vẽ nét đứt. Chỉ số lực, độ mạnh và hình Trái Đất là mô hình lý tưởng, không phải số đo thật. Mạt sắt thật cho hình rõ hay mờ còn tuỳ lượng mạt.', 'Field lines in the simulation come from two poles at the ends of the bar, so only the outside shape is right; the inside is dashed. Force, field values and the Earth picture are an idealised model, not real measurements. Real filings give a clearer or fainter pattern depending on how many there are.') },
          { type: 'chain', title: bi('La bàn chỉ Bắc vì Trái Đất là nam châm', 'A compass points north because the Earth is a magnet'), items: [
            bi('Đem la bàn ra xa mọi nam châm, kim vẫn chỉ Bắc–Nam. Vậy phải có một từ trường lớn hơn đang điều khiển kim, đó là từ trường của chính Trái Đất.', 'Take a compass far from all magnets and it still points north–south. Only a larger field can be steering it: the Earth\'s own field.'),
            bi('Trái Đất giống một thanh nam châm khổng lồ. Đầu N của kim chỉ về phía Bắc, mà chỉ cực khác tên mới hút nhau. Vì vậy, gần cực Bắc địa lí có một cực từ thuộc loại S của "nam châm Trái Đất".', 'The Earth acts like a giant bar magnet. The needle\'s N end points north, and only unlike poles attract, so near the geographic north lies a magnetic pole of the S kind in the "Earth magnet".'),
            bi('Kim chỉ gần đúng hướng Bắc địa lí, lệch ít hay nhiều tuỳ nơi (gọi là độ từ thiên). Ở nước ta, độ lệch này nhỏ. Càng gần cực, đường sức càng cắm sâu xuống đất nên kim bị nghiêng.', 'The needle points close to geographic north, off by more or less depending on place (declination); in Vietnam it is small. Nearer the poles field lines dive into the ground, so a needle tilts.'),
            bi('Từ trường Trái Đất khá yếu, nên một nam châm nhỏ ở gần (khoá túi, loa, nam châm tủ lạnh) cũng át được và làm kim lệch. Muốn dò hướng, con để la bàn cách xa nam châm và đồ sắt.', 'Earth\'s field is fairly weak: a small nearby magnet (bag clasp, speaker, fridge magnet) overpowers it and swings the needle. To find a direction, keep the compass away from magnets and iron.')
          ] },
          { type: 'widget', widget: 'p7-magnet/earth' },
          { type: 'check', question: q('c-earth', 'explain', 'Đầu N của kim la bàn chỉ về phía Bắc địa lí. Từ đó suy ra gì về từ cực của Trái Đất ở gần phía Bắc địa lí?', 'The N end of a compass points to geographic north. What follows about the Earth\'s magnetic pole near geographic north?', [
            option('Nó là cực loại S, vì cực khác tên mới hút đầu N', 'It is an S-type pole, because only an unlike pole draws the N end', 'Đầu N của kim bị hút về phía Bắc; cực khác tên mới hút nhau, nên từ cực ở đó là loại S.', 'The needle\'s N end is drawn north, and only unlike poles attract, so the pole there is of the S kind.', true),
            option('Nó thuộc loại cực N, vì tên của nó có chữ "Bắc"', 'It is an N-type pole, because its name has "north" in it', 'Tên cực của nam châm chỉ nói loại cực, không tuỳ theo chữ "Bắc" địa lí. Hai cực N sẽ đẩy nhau chứ không hút kim.', 'A magnet\'s pole name tells its kind, not a place name. Two N poles would repel the needle instead of drawing it.'),
            option('Nó đẩy đầu N của kim, nên kim quay ngược về phía Nam', 'It pushes the needle\'s N end, so the needle turns round to the south', 'Kim chỉ Bắc, tức đầu N bị kéo về phía đó chứ không bị đẩy. Cực đẩy đầu N phải là cực N, mà kim không chỉ về phía ấy.', 'The needle points north: its N end is pulled that way, not pushed. A pole that pushes the N end would have to be N, and the needle does not point there.')
          ], 'Kim la bàn bị kéo về phía Bắc, nên ở đó có cực từ khác tên với đầu N của kim: cực S theo cách gọi nam châm.', 'The needle is drawn north, so a pole unlike its N end sits there: an S pole in magnet terms.') }
        ]
      },
      summary: {
        figure: { svg: mapFig, alt: bi('Bốn nhánh quanh Nam châm và từ trường. Hai cực: N gặp N đẩy, N gặp S hút, bẻ đôi vẫn đủ hai cực. Vật liệu từ: sắt, thép, niken, cobalt bị hút; nhôm, đồng, nhựa không. Từ trường: la bàn chỉ hướng, đường sức ra từ N vào S, mau thì mạnh. Trái Đất là nam châm khổng lồ nên la bàn chỉ Bắc.', 'Four branches around Magnets and fields. Two poles: N-N repels, N-S attracts, a broken magnet still has two poles. Magnetic materials: iron, steel, nickel, cobalt are attracted; aluminium, copper, plastic are not. Field: a compass shows direction, lines leave N and enter S, close lines mean strong. The Earth is a giant magnet, so a compass points north.') },
        keyPoints: [
          bi('Hai cực cùng tên đẩy nhau, khác tên hút nhau; nam châm bẻ đôi vẫn có đủ hai cực.', 'Like poles repel, unlike poles attract; a broken magnet still has two poles.'),
          bi('Nam châm chỉ hút rõ vật liệu từ như sắt, thép, niken, cobalt. Nhôm, đồng, nhựa, gỗ thì không.', 'A magnet clearly attracts only magnetic materials: iron, steel, nickel, cobalt. Not aluminium, copper, plastic or wood.'),
          bi('Quanh nam châm có từ trường; đầu N của kim la bàn chỉ hướng từ trường tại nơi đặt kim.', 'A magnet has a magnetic field around it; the N end of a compass shows the field direction where it sits.'),
          bi('Từ phổ cho thấy đường sức từ. Ngoài thanh, đường sức đi ra từ N và vào S; chỗ nào mau thì từ trường mạnh.', 'The filings pattern shows field lines: outside the bar they leave N and enter S; where close, the field is strong.'),
          bi('Trái Đất là một nam châm khổng lồ nên la bàn chỉ Bắc; nam châm gần kim có thể át từ trường Trái Đất.', 'The Earth is a giant magnet, so a compass points north; a nearby magnet can overpower Earth\'s field.')
        ],
        links: [
          { lesson: 'p7-electromagnet', note: bi('Ở bài sau, con sẽ thấy dòng điện cũng tạo ra từ trường. Quấn dây thành ống dây quanh lõi sắt non, ta được nam châm bật tắt được. Con vẫn dùng la bàn và cực N, S để dò hướng như ở bài này.', 'Next lesson: an electric current also makes a field. Wind wire round a soft iron core and you get a magnet you can switch on and off, probed with a compass and N, S poles as here.') }
        ]
      },
      practice: {
        questions: [
          q('p-two-s', 'what-if', 'Hai đầu N đẩy nhau. Nếu con lật cả hai thanh để hai đầu S đối diện, điều gì xảy ra?', 'Two N ends repel. If you flip both bars so two S ends face, what happens?', [
            option('Vẫn đẩy nhau, vì S đối diện S cũng là cùng tên', 'They still repel, because S facing S is also a like pair', 'Hai đầu đối diện cùng tên thì đẩy nhau, N–N hay S–S đều vậy, như bàn thử đã cho thấy.', 'Any facing pair with the same name repels; N–N or S–S, as the lab showed.', true),
            option('Chuyển sang hút, vì lật thanh làm lực đổi chiều', 'They attract, because flipping a bar reverses the force', 'Chỉ lật **một** thanh mới đổi đẩy thành hút. Lật cả hai thì hai đầu đối diện vẫn cùng tên.', 'Flipping ONE bar turns push into pull. Flip both and the facing ends still share a name.'),
            option('Hết lực, vì chỉ cực N mới đẩy được cực khác', 'The force vanishes, because only an N pole can push', 'Cực S cũng là cực từ thật sự và cũng đẩy cực S. Lật thanh không làm mất từ tính.', 'An S pole is just as real and also pushes another S pole. Flipping a bar does not remove magnetism.')
          ], 'Hãy so tên hai đầu đang đối diện. Quy tắc giống nhau với cặp N–N và cặp S–S.', 'Compare the names of the two facing ends. The rule is the same for N–N and S–S.'),
          q('p-two-arrows', 'find-error', 'Bình nói: "Tay mình giữ thanh này đứng yên, nên nó không chịu lực từ nào cả." Con kiểm tra lời Bình bằng cách nào?', 'Binh says: "My hand holds this magnet still, so it feels no magnetic force." How would you check his claim?', [
            option('Giữ chặt hơn, nếu thanh vẫn đứng yên thì chắc chắn không có lực', 'Hold it tighter; if it stays still there is surely no force', 'Giữ chặt hơn chỉ cho thấy tay cân bằng được lực, không cho biết lực có hay không.', 'Holding tighter only shows the hand balances the force; it cannot tell whether a force exists.'),
            option('Đặt thanh lên xe nhẹ, đưa thanh kia lại gần xem xe có lăn không', 'Put it on a light cart, bring the other bar near and see if the cart rolls', 'Bỏ tay ra và để thanh tự do thì lực không còn bị tay cân bằng, nên xe lăn chứng tỏ có lực.', 'With no hand balancing it, a rolling cart shows a force was there all along.', true),
            option('Chỉ nhìn thanh thứ hai, nếu nó chạy thì chỉ riêng nó chịu lực', 'Only watch the second bar: if it moves, only it feels a force', 'Lực từ luôn có ở cả hai thanh, bằng nhau và ngược chiều. Thanh thứ nhất bị tay giữ nên không chạy.', 'The force acts on both bars, equal and opposite. The first one just does not move because a hand holds it.')
          ], 'Một vật đứng yên vẫn có thể chịu lực. Lực từ lên hai thanh bằng nhau và ngược chiều, còn tay chỉ cân bằng lực lên thanh được giữ.', 'An object can feel a force while resting. The forces on the two magnets are equal and opposite; the hand just balances the force on the held bar.'),
          q('p-distance', 'explain', 'Muốn biết khoảng cách ảnh hưởng thế nào đến lực từ trong bàn thử, con chọn hai lượt nào?', 'Which two runs let you test the effect of distance on the magnetic force in the lab?', [
            option('Một lượt N–S ở gần và một lượt N–N ở xa', 'One N–S run close and one N–N run far', 'Đổi cả cực lẫn khoảng cách thì con không biết lực khác nhau là do cái nào.', 'Changing both the poles and the gap leaves you unable to tell which caused the difference.'),
            option('Hai lượt N–N ở đúng cùng một khoảng cách', 'Two N–N runs at exactly the same gap', 'Lặp lại giúp kiểm tra lại kết quả, nhưng khoảng cách chưa hề thay đổi.', 'Repeating checks consistency, but the gap has not changed.'),
            option('Hai lượt cùng cặp cực, một gần một xa', 'Two runs with the same poles, one close, one far', 'Giữ nguyên hai đầu và hai thanh, chỉ đổi khoảng cách, nên mọi khác biệt đến từ khoảng cách.', 'Same poles and bars, only the gap changes, so any difference comes from the gap.', true)
          ], 'Muốn thử một yếu tố, đổi đúng yếu tố đó và giữ các điều kiện còn lại như cũ.', 'To test one factor, change that factor and keep every other condition the same.'),
          q('p-compass-end', 'explain', 'Thanh nằm ngang, S bên trái, N bên phải. La bàn đặt trên trục của thanh, ngoài đầu N. Bỏ qua các từ trường khác. Đầu N của kim chỉ về đâu?', 'A horizontal bar has S on the left and N on the right. A compass is on the axis beyond N. Ignore other fields. Where does its N end point?', [
            option('Sang trái, vì đầu N của kim bị hút về cực S của thanh', 'Left, because the needle\'s N end is drawn to the bar\'s S pole', 'Cực S ở xa, còn cực N của thanh ở sát kim và đẩy đầu N mạnh hơn. Ở chế độ La bàn, kim ở đây chỉ ra xa thanh.', 'The S pole is far while the bar\'s N pole is right beside the needle and pushes its N end harder. In Compass mode the needle here points away from the bar.'),
            option('Sang phải, vì đầu N của kim bị cực N của thanh đẩy ra', 'Right, because the needle\'s N end is pushed away by the bar\'s N pole', 'Ngoài cực N trên trục, từ trường hướng ra khỏi thanh, nên đầu N của kim chỉ ra xa.', 'On the axis beyond N the field points out of the bar, so the needle\'s N end points away.', true),
            option('Lên trên trang giấy, vì kim luôn chỉ hướng Bắc', 'Up the page, because a compass always points north', 'Đề đã bỏ qua từ trường Trái Đất. Ngay sát thanh, từ trường thanh mạnh hơn nhiều nên kim chỉ theo thanh.', 'Earth\'s field is ignored here. Right next to the bar its field is far stronger, so the needle follows it.')
          ], 'Đầu N của kim chỉ hướng từ trường tại điểm đặt kim. Ngoài cực N trên trục, hướng đó đi ra xa thanh.', 'The N end follows the local field. On the axis beyond N, that direction is away from the magnet.'),
          q('p-move', 'what-if', 'Thanh vẫn có S bên trái, N bên phải. Con dời la bàn từ bên phải của thanh, trên trục, sang điểm ngay trên giữa thanh. Bỏ qua các từ trường khác. Đầu N của kim đổi thế nào?', 'Keep S on the left and N on the right. Move a compass from the right of the axis to directly above the middle. Ignore other fields. What happens to its N end?', [
            option('Ban đầu chỉ phải, sau đó chỉ trái', 'It points right first, then left', 'Ngoài đầu N, từ trường hướng ra xa thanh. Ngay trên giữa thanh, từ trường hướng từ phía N về phía S.', 'Beyond N the field points away from the bar. Directly above the middle it runs from the N side towards S.', true),
            option('Vẫn chỉ phải, vì thanh không bị lật', 'It still points right, because the bar was not flipped', 'Thanh giữ nguyên nhưng la bàn đã sang chỗ khác, và hướng từ trường đổi theo chỗ.', 'The bar is unchanged but the compass is somewhere else, and field direction depends on place.'),
            option('Chỉ thẳng xuống tâm thanh, vì thanh hút kim', 'It points straight down at the bar\'s centre, because the bar pulls it in', 'Kim không chỉ vào tâm thanh. Hai cực ở hai đầu cùng tác dụng, nên kim nằm song song với thanh.', 'The needle does not aim at the centre. Both end poles act, so it lies parallel to the bar.')
          ], 'Hướng từ trường khác nhau ở những chỗ khác nhau quanh cùng một thanh.', 'Field direction differs from place to place around the same magnet.'),
          { id: 'p-lines', type: 'mcq', kind: 'find-error',
            prompt: bi('Mai nói: "Giữa hai nét đường sức không có từ trường." Con dùng la bàn kiểm tra lời Mai ra sao?', 'Mai says: "There is no magnetic field between two drawn field lines." How could you check with a compass?'),
            options: [
              option('Đặt la bàn đúng lên một nét đã vẽ, kim chỉ dọc nét là đủ', 'Put the compass exactly on one drawn line; a needle along it is enough', 'Một điểm nằm trên nét không kiểm tra được chỗ ở giữa hai nét.', 'A point on a line cannot test the space between two lines.'),
              option('Đặt la bàn giữa hai nét, xem kim còn quay theo một hướng không', 'Put the compass between two lines and see if the needle still settles in one direction', 'Con đang thử đúng chỗ Mai nói không có từ trường.', 'You are testing exactly where Mai says there is no field.', true),
              option('Nhìn mạt sắt, chỗ nào không có mạt sắt thì không có từ trường', 'Look at iron filings: where there are none, there is no field', 'Mạt sắt chỉ là cách để ta nhìn thấy từ trường. Chỗ ít mạt vẫn có từ trường, chỉ là yếu hơn.', 'Filings are only a way of seeing the field; where there are few, the field is just weaker.')
            ],
            explain: bi('Đường sức chỉ vẽ một số hướng đại diện của từ trường. Từ trường vẫn có ở giữa các nét đã vẽ.', 'Field lines show only some sample directions. The field also exists between the drawn lines.') },
          { id: 'p-break', type: 'numeric', kind: 'predict',
            prompt: bi('Con bẻ một thanh nam châm thành 3 mảnh. Tổng cộng có bao nhiêu cực từ (tính cả cực N và cực S) trên ba mảnh?', 'You break a bar magnet into 3 pieces. How many magnetic poles (N and S together) are there on the three pieces in total?'),
            answer: 6, tolerance: 0, unit: bi('cực', 'poles'),
            commonErrors: [
              { value: 2, feedback: bi('2 cực là của thanh còn nguyên. Mỗi mảnh bẻ ra lại tự có đủ N và S.', '2 poles belong to the unbroken bar. Every new piece gets its own N and S.') },
              { value: 3, feedback: bi('Mỗi mảnh không chỉ có một cực. Mảnh nào cũng có cả N lẫn S, nên đếm 2 cực mỗi mảnh.', 'A piece does not have just one pole. Each has both N and S, so count 2 per piece.') },
              { value: 4, feedback: bi('4 cực là của hai mảnh. Có ba mảnh thì mỗi mảnh 2 cực.', '4 poles belong to two pieces. With three pieces, count 2 each.') }
            ],
            wrongFeedback: bi('Nhớ lại hình bẻ đôi: mỗi mảnh vẫn có đủ hai cực. Có mấy mảnh thì nhân với 2.', 'Recall the broken-magnet picture: each piece still has both poles. Multiply the number of pieces by 2.'),
            explain: bi('Cực N và cực S luôn đi cùng nhau. Có 3 mảnh, mỗi mảnh 2 cực, nên tổng cộng 6 cực.', 'N and S always come together: 3 pieces, 2 poles each, 6 poles in total.') },
          { id: 'p-materials', type: 'classify', kind: 'real-world',
            prompt: bi('Con đưa một nam châm tủ lạnh lại gần từng vật. Vật nào bị hút rõ?', 'You hold a fridge magnet near each object. Which are clearly attracted?'),
            buckets: [ { id: 'yes', label: bi('Bị hút rõ', 'Clearly attracted') }, { id: 'no', label: bi('Không bị hút rõ', 'Not clearly attracted') } ],
            items: [
              { text: bi('Ghim bấm giấy bằng thép', 'Steel staple'), bucket: 'yes', feedback: bi('Thép chứa sắt nên bị hút.', 'Steel contains iron, so it is attracted.') },
              { text: bi('Nồi nhôm', 'Aluminium pan'), bucket: 'no', feedback: bi('Nhôm không phải vật liệu từ, nồi nhôm không hút nam châm.', 'Aluminium is not a magnetic material, so the pan does not attract a magnet.') },
              { text: bi('Đinh sắt', 'Iron nail'), bucket: 'yes', feedback: bi('Sắt là vật liệu từ điển hình.', 'Iron is the classic magnetic material.') },
              { text: bi('Chìa khoá bằng đồng thau', 'Brass key'), bucket: 'no', feedback: bi('Đồng thau (đồng pha kẽm) không bị hút rõ.', 'Brass (copper and zinc) is not clearly attracted.') },
              { text: bi('Ly thuỷ tinh', 'Glass cup'), bucket: 'no', feedback: bi('Thuỷ tinh không phải vật liệu từ.', 'Glass is not a magnetic material.') },
              { text: bi('Lưỡi kéo bằng thép', 'Steel scissor blade'), bucket: 'yes', feedback: bi('Thép thường bị hút, và kéo còn dễ bị nhiễm từ nhẹ. Riêng inox (thép không gỉ), nhiều loại hút rất yếu hoặc không hút.', 'Ordinary steel is attracted; scissors can even pick up a little magnetism. Stainless steel is the exception: many kinds are weakly attracted or not at all.') },
              { text: bi('Thìa nhựa', 'Plastic spoon'), bucket: 'no', feedback: bi('Nhựa không bị nam châm hút dù là vật cứng.', 'Plastic is not attracted, however hard it is.') },
              { text: bi('Ốc vít sắt', 'Iron screw'), bucket: 'yes', feedback: bi('Ốc vít sắt bị hút như đinh sắt.', 'An iron screw is attracted like an iron nail.') }
            ],
            explain: bi('Vật bị hút rõ khi làm bằng sắt, thép, niken hoặc cobalt. Vật có là kim loại hay không thì chưa quyết định được.', 'A clear attraction needs iron, steel, nickel or cobalt; being a metal or not is not what decides.') }
        ]
      },
      apply: {
        intro: bi('Con có thể dùng một nam châm hoặc la bàn để kiểm tra các ý vừa học ở nhà và ngoài trời.', 'You can use a magnet or compass to test these ideas at home and outdoors.'),
        questions: [
          q('a-fridge', 'real-world', 'Nam châm dính vào cánh tủ lạnh qua một tờ giấy mỏng. Điều chắc chắn nhất con rút ra là gì?', 'A magnet sticks to a fridge door through a sheet of paper. What is the safest conclusion?', [
            option('Tờ giấy mỏng không chặn được lực từ', 'A thin sheet of paper does not block the magnetic force', 'Nam châm vẫn tác dụng qua một khoảng nhỏ, cũng như xe đồ chơi bị đẩy qua tấm bìa ở bước đầu.', 'The magnet still acts across a small gap, just like the toy cart pushed through card at the start.', true),
            option('Tờ giấy đã nhiễm từ nên hút cả nam châm', 'The paper has become magnetised and pulls the magnet', 'Giấy không phải vật liệu từ nên không nhiễm từ. Lực là giữa nam châm và cánh tủ bằng thép.', 'Paper is not a magnetic material, so it does not magnetise. The force is between the magnet and the steel door.'),
            option('Mọi vật bằng kim loại đều hút nam châm qua giấy', 'Every metal object attracts a magnet through paper', 'Chỉ cánh tủ bằng thép được thử. Nhôm hay đồng sẽ không giữ nam châm như vậy.', 'Only a steel door was tested. Aluminium or copper would not hold a magnet like this.')
          ], 'Nam châm có thể hút thép qua khoảng cách nhỏ. Một phép thử với một vật liệu chưa cho biết điều gì về mọi vật liệu.', 'A magnet can attract steel across a small gap. A test with one material says nothing about all materials.'),
          q('a-hike', 'real-world', 'Con đặt la bàn sát khoá túi có nam châm, kim lệch đi. Con nên làm gì trước khi dò đường?', 'Your compass shifts when it sits beside a magnetic bag clasp. What should you do before finding your way?', [
            option('Đọc ngay, vì Bắc địa lí đâu có đổi', 'Read it now, since geographic north does not change', 'Bắc địa lí không đổi, nhưng nam châm ở khoá đang kéo kim lệch khỏi hướng Bắc.', 'North does not change, but the clasp magnet is pulling the needle away from it.'),
            option('Đem la bàn ra xa khoá rồi đọc khi kim đứng yên', 'Move the compass away from the clasp and read it once the needle settles', 'Ra xa thì từ trường của khoá yếu đi, kim lại chủ yếu theo từ trường Trái Đất.', 'Farther away the clasp\'s field weakens and the needle mostly follows Earth\'s field again.', true),
            option('Xoay mặt số cho chữ N nằm trên cùng rồi đọc', 'Turn the dial so N is on top, then read it', 'Xoay mặt số chỉ đổi chỗ chữ, kim vẫn bị nam châm kéo lệch.', 'Turning the dial only moves the letters; the needle is still dragged off by the magnet.')
          ], 'Khi dò hướng, để la bàn xa nam châm và đồ sắt để kim theo từ trường Trái Đất.', 'To find a direction, keep a compass clear of magnets and iron so it follows Earth\'s field.'),
          { id: 'a-order', type: 'order', kind: 'real-world',
            prompt: bi('Con muốn nhìn từ phổ của một thanh nam châm. Sắp xếp các việc theo đúng thứ tự.', 'You want to see the filings pattern of a bar magnet. Put the steps in the right order.'),
            items: [
              { text: bi('Đặt một tờ bìa phẳng lên thanh nam châm', 'Lay a flat card on the bar magnet') },
              { text: bi('Rắc đều một lớp mạt sắt mỏng lên tờ bìa', 'Sprinkle a thin, even layer of iron filings on the card') },
              { text: bi('Gõ nhẹ vào mép tờ bìa vài lần', 'Tap the edge of the card a few times') },
              { text: bi('Nhìn các đường cong mạt sắt tạo ra giữa hai cực', 'Look at the curves the filings make between the poles') }
            ],
            wrongFeedback: bi('Phải có bìa nằm trên nam châm rồi mới rắc mạt sắt, và phải gõ nhẹ để mạt sắt xoay theo từ trường rồi mới quan sát.', 'The card must be on the magnet before the filings go on, and you must tap so the filings can turn with the field before you look.'),
            explain: bi('Tờ bìa đỡ mạt sắt, gõ nhẹ giúp mạt sắt thắng ma sát để xoay theo từ trường, và hình hiện ra là từ phổ.', 'The card carries the filings, tapping lets them overcome friction and turn with the field, and the pattern that appears is the field pattern.') },
          q('a-earth', 'real-world', 'Lan nói: "La bàn chỉ Bắc vì Trái Đất là một nam châm lớn." Hùng nói: "Vì cực Bắc hút mọi kim loại, kim cũng là kim loại." Ai gần đúng hơn?', 'Lan says: "A compass points north because the Earth is a big magnet." Hung says: "The north pole attracts every metal, and the needle is metal." Who is closer?', [
            option('Hùng, vì kim bằng kim loại nên bị cực Bắc hút', 'Hung, because the needle is metal and is drawn to the north pole', 'Nếu cực Bắc hút mọi kim loại thì nó phải hút cả lon nhôm và dây đồng, mà ta đã thấy chúng không bị hút.', 'If the north pole pulled every metal it would pull aluminium cans and copper wire, which we saw are not attracted.'),
            option('Lan, vì kim là nam châm nhỏ trong từ trường lớn', 'Lan, because the needle is a small magnet in a big field', 'Kim la bàn là một nam châm nhỏ quay tự do; từ trường Trái Đất làm nó xoay về hướng Bắc–Nam.', 'A compass needle is a small free magnet; Earth\'s field turns it north–south.', true),
            option('Cả hai sai, vì kim tự quay theo hướng Mặt Trời mọc', 'Both are wrong, because the needle turns by itself towards the sunrise', 'Kim vẫn chỉ Bắc ở trong nhà và ban đêm, không liên quan đến Mặt Trời.', 'The needle still points north indoors and at night, so the Sun is not the cause.')
          ], 'Kim la bàn là một nam châm nhỏ; từ trường Trái Đất làm nó xoay chỉ hướng Bắc–Nam.', 'The needle is a small magnet; Earth\'s field turns it to point north–south.'),
          q('a-safe', 'real-world', 'Nam châm tròn nhỏ rất mạnh bán làm đồ chơi hoặc đồ dùng. Cách dùng nào an toàn?', 'Small, very strong round magnets are sold as toys and gadgets. Which use is safe?', [
            option('Cho em bé chơi vì nam châm không có điện nên không nguy hiểm', 'Let a baby play with them, since a magnet carries no electricity and is harmless', 'Nuốt nhiều viên nam châm có thể làm chúng hút nhau qua thành ruột và gây tổn thương nặng.', 'Swallowing several can make them pull together through the gut wall and cause serious harm.'),
            option('Dán lên lưng điện thoại cho chắc, gần thẻ ngân hàng', 'Stick one on the back of a phone beside a bank card', 'Nam châm mạnh có thể làm hỏng dải từ của thẻ và làm la bàn trong điện thoại chỉ sai hướng.', 'A strong magnet can damage a card\'s magnetic strip and send a phone\'s compass in the wrong direction.'),
            option('Cất trong hộp, xa thẻ từ, điện thoại và tầm tay trẻ nhỏ', 'Store in a box, away from cards, phones and small children', 'Cất riêng tránh được cả hai nguy cơ: trẻ nhỏ nuốt phải và nam châm làm hỏng thẻ, la bàn.', 'Keeping them apart avoids both hazards: small children swallowing them, and damage to cards and compasses.', true)
          ], 'Nam châm mạnh nên cất riêng, xa thẻ có dải từ, điện thoại và trẻ nhỏ.', 'Keep strong magnets stored apart, away from magnetic-strip cards, phones and small children.')
        ],
        mission: bi('Đi quanh nhà với một nam châm tủ lạnh. Chọn 8 vật, đoán trước vật nào bị hút rồi mới thử và ghi vào bảng hút / không hút. Tìm một vật làm con bất ngờ. Giữ nam châm cách xa điện thoại và thẻ ngân hàng, không cho em nhỏ ngậm.', 'Walk round your home with a fridge magnet. Pick 8 objects, predict which will be attracted before testing, and record them in an attract / no-attract table. Find one that surprises you. Keep the magnet away from phones and bank cards, and do not let small children put it in their mouths.')
      },
      review: {
        cards: [
          card('r-poles', 'Hai nam châm đặt N đối diện N, rồi N đối diện S. Lực khác nhau thế nào?', 'Two magnets face N to N, then N to S. How does the force differ?', 'N–N (cùng tên) đẩy nhau; N–S (khác tên) hút nhau. S–S cũng đẩy.', 'N–N (like) repels; N–S (unlike) attracts. S–S also repels.'),
          card('r-break', 'Bẻ đôi một thanh nam châm thì được gì?', 'What do you get by breaking a magnet in two?', 'Hai nam châm nhỏ, mỗi cái có đủ cực N và cực S. Không tách riêng được một cực.', 'Two smaller magnets, each with both N and S. A pole cannot be separated on its own.'),
          card('r-metal', 'Nam châm có hút mọi kim loại không? Cho ví dụ.', 'Does a magnet attract every metal? Give an example.', 'Không. Hút rõ sắt, thép, niken, cobalt (kẹp thép bị hút); nhôm và đồng thì không.', 'No. Iron, steel, nickel, cobalt are attracted (a steel clip is); aluminium and copper are not.'),
          card('r-induce', 'Vì sao một kẹp thép chạm nam châm lại hút được kẹp khác?', 'Why can a steel clip touching a magnet pick up another clip?', 'Nó bị nhiễm từ, tạm thời thành nam châm yếu; kéo nam châm ra thì mất.', 'It is magnetised and becomes a weak temporary magnet; it fades when the magnet is removed.'),
          card('r-field', 'Đầu N của kim la bàn đứng yên cho ta biết gì?', 'What does the N end of a settled compass needle tell you?', 'Hướng của từ trường tại chỗ đặt kim.', 'The direction of the magnetic field where the needle sits.'),
          card('r-lines', 'Đường sức từ ngoài thanh nam châm đi theo chiều nào, mau hay thưa nói lên điều gì?', 'Which way do field lines run outside a bar magnet, and what does their spacing tell you?', 'Đi ra từ N, vào S. Mau là từ trường mạnh (gần cực), thưa là yếu (xa).', 'Out of N, into S. Close together means strong (near poles), spread out means weak (far).'),
          card('r-filings', 'Làm sao thấy được hình dạng của từ trường bằng mạt sắt?', 'How can iron filings show the shape of a field?', 'Rắc mạt sắt lên bìa đặt trên nam châm, gõ nhẹ: mạt sắt xoay theo từ trường, tạo từ phổ.', 'Sprinkle filings on card over a magnet and tap: they turn with the field and make the pattern.'),
          card('r-earth', 'Vì sao la bàn chỉ hướng Bắc?', 'Why does a compass point north?', 'Kim là nam châm nhỏ; Trái Đất như nam châm khổng lồ nên từ trường của nó xoay kim về Bắc–Nam.', 'The needle is a small magnet; the Earth acts like a giant magnet and its field turns the needle north–south.'),
          card('r-hike', 'Vì sao khi dò hướng phải để la bàn xa nam châm và đồ sắt?', 'Why keep a compass away from magnets and iron when finding direction?', 'Từ trường Trái Đất yếu; nam châm gần kim át được nó và làm kim lệch khỏi hướng Bắc.', 'Earth\'s field is weak; a magnet near the needle overpowers it and pulls the needle off north.'),
          card('r-next', 'Dòng điện chạy trong dây có tạo ra từ trường không? (nối sang bài sau)', 'Does a current in a wire make a magnetic field? (link to the next lesson)', 'Có: đặt la bàn gần dây có dòng, kim lệch. Quấn dây quanh lõi sắt non ta được nam châm điện.', 'Yes: a compass near a live wire turns. Wind the wire round a soft iron core for an electromagnet.')
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
