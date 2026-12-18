/* Phòng thử · KHTN 7 (Bài 15) · p7-light-shadow · kỹ năng p7-shadow (Lô PT-2).
 * Unified scale: horizontal 3 px/cm (x = 48 at lamp 0 cm, x = 348 at screen 100 cm),
 * vertical 2 px/cm centered at yMid = 162. Cardboard height h = 10 cm at distance d in {20, 25, 40, 50} cm.
 * Point lamp: H = 10 * 100 / d cm; rays collinear with lamp and cardboard edges.
 * Wide lamp (height s = 10 cm): umbra H_u = 10 cm, penumbra H_p = 2000 / d - 10 cm.
 * Question ids xp-sh-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK KHTN 7 Kết nối tri thức, Bài 15 Năng lượng ánh sáng. Tia sáng, vùng tối (trang 72); lời, số và hình tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var LAMP_C = '#f59e0b', RAY_C = '#d97706', CARD_C = '#1e293b', UMBRA_C = '#0f172a', PEN_C = '#94a3b8';
  var X0 = 48, D_CM = 100, H_CARD = 10, S_WIDE = 10;
  var SX = 3, SY = 2, YMID = 162;
  var XS = X0 + D_CM * SX; // 348

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function fmt(x) { return String(Math.round(x * 100) / 100); }

  function drawOptics(d, lamp) {
    var xCard = X0 + d * SX;
    var cardTopY = YMID - (H_CARD / 2) * SY;
    var cardBotY = YMID + (H_CARD / 2) * SY;
    var s = '';

    // Optical axis
    s += '<line x1="' + (X0 - 10) + '" y1="' + YMID + '" x2="' + (XS + 12) + '" y2="' + YMID + '" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="4,4"/>';
    // Screen bar
    s += '<line x1="' + XS + '" y1="66" x2="' + XS + '" y2="258" stroke="#64748b" stroke-width="3"/>';

    if (lamp === 'point') {
      var hShadow = (H_CARD * D_CM) / d;
      var shTopY = YMID - (hShadow / 2) * SY;
      var shBotY = YMID + (hShadow / 2) * SY;

      s += T(200, 24, 'Đèn nhỏ · d = ' + d + ' cm · Bóng cao ' + hShadow + ' cm',
        'Point lamp · d = ' + d + ' cm · Shadow ' + hShadow + ' cm', { size: 18, weight: 700, fill: INK, anchor: 'middle' });
      // Light cone rays
      s += '<line data-ray="top" x1="' + X0 + '" y1="' + YMID + '" x2="' + XS + '" y2="' + fmt(shTopY) + '" stroke="' + RAY_C + '" stroke-width="2"/>';
      s += '<line data-ray="bot" x1="' + X0 + '" y1="' + YMID + '" x2="' + XS + '" y2="' + fmt(shBotY) + '" stroke="' + RAY_C + '" stroke-width="2"/>';
      // Shadow on screen
      s += '<line data-shadow="umbra" x1="' + XS + '" y1="' + fmt(shTopY) + '" x2="' + XS + '" y2="' + fmt(shBotY) + '" stroke="' + UMBRA_C + '" stroke-width="10"/>';
      // Point lamp
      s += '<circle cx="' + X0 + '" cy="' + YMID + '" r="6" fill="' + LAMP_C + '" stroke="#b45309" stroke-width="2"/>';
    } else {
      // Wide lamp: s = 10 cm, h = 10 cm -> umbra half-height = 5 cm, penumbra half-height = 1000/d - 5 cm
      var uHalf = H_CARD / 2;
      var pHalf = (D_CM * (S_WIDE + H_CARD)) / (2 * d) - S_WIDE / 2;
      var uTopY = YMID - uHalf * SY, uBotY = YMID + uHalf * SY;
      var pTopY = YMID - pHalf * SY, pBotY = YMID + pHalf * SY;
      var lTopY = YMID - (S_WIDE / 2) * SY, lBotY = YMID + (S_WIDE / 2) * SY;

      s += T(200, 24, 'Đèn to · Vùng tối ' + (2 * uHalf) + ' cm · Cả bóng ' + (2 * pHalf) + ' cm',
        'Wide lamp · Umbra ' + (2 * uHalf) + ' cm · Whole shadow ' + (2 * pHalf) + ' cm', { size: 18, weight: 700, fill: INK, anchor: 'middle' });
      // Penumbra rays (crossed)
      s += '<line data-ray="pen-top" x1="' + X0 + '" y1="' + fmt(lBotY) + '" x2="' + XS + '" y2="' + fmt(pTopY) + '" stroke="' + RAY_C + '" stroke-width="1.6" stroke-dasharray="5,4"/>';
      s += '<line data-ray="pen-bot" x1="' + X0 + '" y1="' + fmt(lTopY) + '" x2="' + XS + '" y2="' + fmt(pBotY) + '" stroke="' + RAY_C + '" stroke-width="1.6" stroke-dasharray="5,4"/>';
      // Umbra rays (straight horizontal since s === h)
      s += '<line data-ray="umbra-top" x1="' + X0 + '" y1="' + fmt(lTopY) + '" x2="' + XS + '" y2="' + fmt(uTopY) + '" stroke="' + RAY_C + '" stroke-width="2"/>';
      s += '<line data-ray="umbra-bot" x1="' + X0 + '" y1="' + fmt(lBotY) + '" x2="' + XS + '" y2="' + fmt(uBotY) + '" stroke="' + RAY_C + '" stroke-width="2"/>';
      // Penumbra then umbra on screen
      s += '<line data-shadow="penumbra" x1="' + XS + '" y1="' + fmt(pTopY) + '" x2="' + XS + '" y2="' + fmt(pBotY) + '" stroke="' + PEN_C + '" stroke-width="10"/>';
      s += '<line data-shadow="umbra" x1="' + XS + '" y1="' + fmt(uTopY) + '" x2="' + XS + '" y2="' + fmt(uBotY) + '" stroke="' + UMBRA_C + '" stroke-width="10"/>';
      // Wide lamp segment
      s += '<line x1="' + X0 + '" y1="' + fmt(lTopY) + '" x2="' + X0 + '" y2="' + fmt(lBotY) + '" stroke="' + LAMP_C + '" stroke-width="8" stroke-linecap="round"/>';
    }

    // Cardboard obstacle
    s += '<line data-card="true" x1="' + fmt(xCard) + '" y1="' + fmt(cardTopY) + '" x2="' + fmt(xCard) + '" y2="' + fmt(cardBotY) + '" stroke="' + CARD_C + '" stroke-width="5"/>';

    // Bottom role labels (below y = 258 so zero ray/shadow overlap)
    s += T(X0, 282, 'Đèn', 'Lamp', { size: 18, weight: 700, fill: '#b45309', anchor: 'middle' });
    s += T(xCard, 282, 'Bìa', 'Card', { size: 18, weight: 700, fill: CARD_C, anchor: 'middle' });
    s += T(XS, 282, 'Màn', 'Screen', { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
    return svg(400, 314, s);
  }

  KL.labs.define({
    lesson: 'p7-light-shadow',
    skill: 'p7-shadow',
    minutes: [1, 3, 2],
    use: B('Dịch chuyển tấm bìa lại gần đèn và đổi giữa đèn nhỏ với đèn to để thấy ánh sáng truyền thẳng tạo bóng tối và vùng nửa tối ra sao.',
      'Move the card closer to the lamp and switch between point and wide lamps to see how straight-line light forms umbra and penumbra.'),
    hero: {
      tag: B('Tia sáng và cái bóng', 'Light rays and shadows'),
      question: B('Đưa bàn tay lại gần đèn, cái bóng trên tường to ra hay nhỏ đi?',
        'Move your hand closer to a lamp: does its shadow on the wall grow larger or smaller?'),
      lead: B('Con thử kéo tấm bìa lại gần đèn rồi đổi sang đèn to xem rìa bóng thay đổi thế nào nhé!',
        'Try sliding the card closer to the lamp and switching to a wide lamp to see how the shadow edge changes!')
    },
    base: {
      text: B('Đèn nhỏ đặt cách màn 100 cm. Tấm bìa cao 10 cm đặt cách đèn 50 cm tạo ra cái bóng rõ nét cao 20 cm trên màn.',
        'A point lamp sits 100 cm from a screen. A 10 cm card at 50 cm casts a sharp 20 cm shadow on the screen.'),
      draw: function () { return drawOptics(50, 'point'); },
      alt: B('Đèn nhỏ cách màn 100 cm, tấm bìa cao 10 cm đặt ở giữa (50 cm), hai tia sáng qua mép bìa tạo bóng cao 20 cm trên màn.',
        'Point lamp 100 cm from a screen with a 10 cm card at 50 cm; two straight rays cast a 20 cm shadow.')
    },
    predict: {
      question: B('Khi đưa bàn tay lại gần bóng đèn hơn (màn vẫn đứng yên), cái bóng trên tường sẽ thế nào?',
        'When you move your hand closer to the lamp (keeping the wall fixed), what happens to its shadow?'),
      options: [
        B('Bóng to ra', 'The shadow grows larger'),
        B('Bóng nhỏ đi', 'The shadow grows smaller'),
        B('Bóng giữ nguyên kích thước', 'The shadow stays the same size')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi khoảng cách đèn – tấm bìa và cỡ bóng đèn', 'Change lamp-to-card distance and lamp size'),
      keep: B('Giữ cố định màn cách đèn 100 cm, tấm bìa cao 10 cm song song với màn và giữ một tỉ lệ vẽ chung.',
        'Keep the screen 100 cm from the lamp, the 10 cm card parallel to the screen, and a fixed drawing scale.'),
      controls: [
        {
          id: 'd', kind: 'range',
          label: B('Khoảng cách đèn – tấm bìa (d)', 'Lamp-to-card distance (d)'),
          values: [20, 25, 40, 50], start: 50,
          text: function (d) { return B(d + ' cm', d + ' cm'); },
          spec: {
            change: B('khoảng cách d từ đèn đến tấm bìa', 'distance d from the lamp to the card'),
            unit: B('cm', 'cm'),
            range: B('20, 25, 40 hoặc 50 cm', '20, 25, 40, or 50 cm'),
            keep: B('khoảng cách đèn – màn 100 cm và chiều cao tấm bìa 10 cm', 'lamp-to-screen 100 cm and card height 10 cm'),
            rule: B('với đèn nhỏ, chiều cao bóng H = 10 × 100 : d nên d càng nhỏ bóng càng to', 'for a point lamp, shadow height H = 10 × 100 / d, so smaller d makes a larger shadow')
          }
        },
        {
          id: 'lamp', kind: 'choice',
          label: B('Kích thước nguồn sáng', 'Light source size'),
          values: ['point', 'wide'], start: 'point',
          text: function (l) { return l === 'point' ? B('Đèn nhỏ (nguồn điểm)', 'Point lamp') : B('Đèn to (cao 10 cm)', 'Wide lamp (10 cm)'); },
          spec: {
            change: B('kích thước nguồn sáng (đèn nhỏ hay đèn to cao 10 cm)', 'size of the light source (point vs. 10 cm wide lamp)'),
            unit: B('loại đèn', 'lamp type'),
            range: B('đèn nhỏ hoặc đèn to', 'point lamp or wide lamp'),
            keep: B('vị trí tấm bìa d và màn ở 100 cm', 'card position d and screen at 100 cm'),
            rule: B('đèn nhỏ tạo bóng sắc nét; đèn to tạo vùng tối ở giữa và vùng nửa tối mờ ở xung quanh', 'point lamp casts a sharp shadow; wide lamp creates a dark umbra surrounded by a fuzzy penumbra')
          }
        }
      ],
      draw: function (v) { return drawOptics(v.d, v.lamp); },
      alt: function (v) {
        if (v.lamp === 'point') {
          var h = (H_CARD * D_CM) / v.d;
          return B('Đèn nhỏ cách tấm bìa ' + v.d + ' cm, màn cách đèn 100 cm: bóng rõ nét cao ' + h + ' cm.',
            'Point lamp ' + v.d + ' cm from card, screen at 100 cm: sharp shadow ' + h + ' cm tall.');
        }
        var hp = (2000 / v.d) - 10;
        return B('Đèn to cao 10 cm cách tấm bìa ' + v.d + ' cm: vùng tối cao 10 cm ở giữa, cả vùng tối và nửa tối cao ' + hp + ' cm.',
          'Wide 10 cm lamp ' + v.d + ' cm from card: 10 cm umbra in the middle; umbra and penumbra together span ' + hp + ' cm.');
      },
      readout: function (v) {
        if (v.lamp === 'point') {
          var h = (H_CARD * D_CM) / v.d;
          return [
            B('Đèn nhỏ: chiều cao bóng H = 10 × 100 : ' + v.d + ' = ' + h + ' cm (rìa sắc nét, không có vùng nửa tối).',
              'Point lamp: shadow height H = 10 × 100 ÷ ' + v.d + ' = ' + h + ' cm (sharp edge, no penumbra).'),
            B('Tấm bìa càng gần đèn (d càng nhỏ), hai tia sáng càng mở rộng nên bóng trên màn càng cao.',
              'Closer card (smaller d) widens the light cone, making the shadow taller on the screen.')
          ];
        }
        var hp = (2000 / v.d) - 10;
        return [
          B('Đèn to (10 cm): vùng tối ở giữa luôn cao 10 cm vì đèn cao bằng tấm bìa; cả vùng tối và nửa tối trải dài ' + hp + ' cm.',
            'Wide lamp (10 cm): the umbra stays 10 cm because the lamp is as tall as the card; umbra and penumbra together span ' + hp + ' cm.'),
          B('Vùng nửa tối nhận ánh sáng từ một phần của đèn nên rìa bóng mờ dần thay vì sắc nét.',
            'The penumbra receives light from part of the lamp, making the shadow edge soft instead of sharp.')
        ];
      }
    },
    explain: {
      title: B('Ánh sáng truyền thẳng tạo bóng to hơn khi vật gần đèn', 'Straight light rays enlarge shadows as the object nears the lamp'),
      lines: [
        B('Vì ánh sáng truyền theo đường thẳng, tấm bìa đặt gần đèn hơn sẽ chắn một góc chùm sáng lớn hơn nên cái bóng trên màn to ra.',
          'Because light travels in straight lines, a card closer to the lamp blocks a wider cone of rays, enlarging its shadow.'),
        B('Với đèn nhỏ (nguồn điểm), chiều cao bóng tỉ lệ nghịch với khoảng cách d: H = 10 × 100 : d (cm).',
          'For a point lamp, shadow height follows similar triangles: H = 10 × 100 / d (cm).'),
        B('Khi thay bằng đèn to, một điểm ở rìa bóng bị che phần này của đèn nhưng vẫn nhận ánh sáng từ phần kia, tạo thành vùng nửa tối mờ.',
          'With a wide lamp, points near the edge are blocked from part of the lamp while still lit by another part, creating a fuzzy penumbra.')
      ],
      limit: B('Công thức H = 10 × 100 : d chỉ đúng khi nguồn sáng là đèn nhỏ (coi như một điểm) và tấm bìa song song với màn; đèn to luôn có thêm vùng nửa tối.',
        'H = 10 × 100 / d holds only for a point light source with the card parallel to the screen; a wide source always adds a penumbra.')
    },
    transfer: [
      {
        id: 'xp-sh-calc',
        question: B('Một đèn nhỏ đặt cách màn 120 cm. Đặt một tấm bìa cao 8 cm song song với màn, cách đèn 30 cm. Chiều cao cái bóng trên màn là bao nhiêu?',
          'A point lamp is 120 cm from a screen. An 8 cm card is placed parallel to the screen, 30 cm from the lamp. How tall is its shadow?'),
        options: [
          { text: B('32 cm', '32 cm') },
          { text: B('24 cm (lấy 8 nhân 3 vì chỉ tính khoảng bìa – màn)', '24 cm (multiplying 8 by 3 using only card-to-screen distance)'),
            hint: B('Tỉ số đồng dạng tính từ đèn tới màn (120 cm) chia cho khoảng cách từ đèn tới bìa (30 cm), không phải khoảng bìa – màn.',
              'The similar-triangle ratio is lamp-to-screen (120 cm) divided by lamp-to-card (30 cm), not card-to-screen.') },
          { text: B('16 cm', '16 cm'),
            hint: B('Màn xa đèn gấp 120 : 30 = 4 lần khoảng cách bìa tới đèn. Nhân chiều cao 8 cm với 4 được mấy?',
              'The screen is 120 ÷ 30 = 4 times as far from the lamp as the card. Multiply 8 cm by 4.') },
          { text: B('40 cm', '40 cm'),
            hint: B('Tính tỉ số 120 : 30 rồi nhân với chiều cao tấm bìa 8 cm.',
              'Compute 120 ÷ 30 and multiply by the 8 cm card height.') }
        ],
        correct: 0,
        proof: B('Khoảng cách từ đèn tới màn gấp 120 : 30 = 4 lần khoảng cách từ đèn tới tấm bìa. Chiều cao cái bóng là 8 × 4 = 32 cm.',
          'Lamp-to-screen distance is 120 ÷ 30 = 4 times lamp-to-card distance. Shadow height is 8 × 4 = 32 cm.')
      },
      {
        id: 'xp-sh-fuzzy',
        question: B('Vì sao khi dùng đèn ống dài (đèn to) thay cho bóng đèn nhỏ xíu, rìa bóng của quyển sách trên bàn lại mờ đi?',
          'Why does replacing a tiny point bulb with a long tube lamp make a book\'s shadow edge look fuzzy?'),
        options: [
          { text: B('Đèn to tạo vùng nửa tối ở rìa bóng, chỉ nhận một phần ánh sáng', 'A wide lamp creates a penumbra that receives light from only part of the lamp') },
          { text: B('Ánh sáng từ đèn to bị uốn cong vòng quanh mép quyển sách vào sau bóng', 'Light from a wide lamp bends around the book\'s edges into the shadow'),
            hint: B('Ánh sáng từ mọi điểm của đèn to vẫn truyền theo đường thẳng. Hãy nghĩ xem một điểm ở rìa bóng có nhìn thấy một phần của đèn ống không.',
              'Light from every point of the tube still travels in straight lines. Can a point on the shadow edge see part of the lamp?') },
          { text: B('Đèn to yếu hơn đèn nhỏ nên ánh sáng không tới được mặt bàn', 'A wide lamp is dimmer so its light cannot reach the desk'),
            hint: B('Rìa bóng mờ không phải do đèn yếu mà do ánh sáng xuất phát từ nhiều điểm khác nhau dọc theo bóng đèn.',
              'Fuzzy edges come from light starting at many points across the lamp, not from low brightness.') },
          { text: B('Đèn to không bao giờ tạo ra vùng tối phía sau quyển sách', 'A wide lamp never creates any dark umbra behind the book'),
            hint: B('Ở ngay dưới giữa quyển sách, cả đèn ống đều bị che khuất nên vẫn có vùng tối.',
              'Directly under the center of the book, the entire lamp is blocked, so an umbra can still exist.') }
        ],
        correct: 0,
        proof: B('Mỗi điểm trên đèn ống dài đều phát tia sáng thẳng. Ở rìa bóng, quyển sách chỉ che được một phần đèn ống còn phần kia vẫn rọi tới, tạo thành vùng nửa tối mờ.',
          'Every point on the long lamp emits straight rays. At the shadow edge, the book blocks part of the lamp while another part still lights it, forming a fuzzy penumbra.')
      },
      {
        id: 'xp-sh-sharp',
        question: B('An nói: «Chỉ cần tăng độ sáng của bóng đèn lên gấp đôi là chắc chắn cái bóng trên tường sẽ sắc nét, hết viền mờ.» Nhận xét nào đúng?',
          'An says: "Doubling the lamp\'s brightness alone will certainly make the shadow on the wall sharp with no fuzzy edge." Which response is right?'),
        options: [
          { text: B('Sai: nếu vẫn là đèn to thì tăng độ sáng vẫn còn vùng nửa tối mờ', 'False: a wide lamp still forms a fuzzy penumbra even when brighter') },
          { text: B('Đúng: đèn càng sáng thì ánh sáng truyền càng thẳng nên hết viền mờ', 'True: brighter light travels straighter and removes the fuzzy edge'),
            hint: B('Ánh sáng yếu hay mạnh đều truyền thẳng như nhau; vùng nửa tối sinh ra bởi kích thước của bóng đèn hay bởi độ sáng?',
              'Dim and bright light both travel in straight lines; is the penumbra caused by the lamp\'s size or its brightness?') },
          { text: B('Sai: đèn càng sáng thì kích thước cái bóng trên tường càng nhỏ lại', 'False: a brighter lamp makes the shadow on the wall smaller'),
            hint: B('Kích thước cái bóng phụ thuộc vào vị trí đèn, vật và màn, không phụ thuộc vào độ sáng của bóng đèn.',
              'Shadow size depends on positions of lamp, object, and screen, not on bulb brightness.') },
          { text: B('Đúng: độ sáng gấp đôi làm vùng nửa tối thu hẹp đi một nửa', 'True: doubling brightness cuts the penumbra width in half'),
            hint: B('Tăng độ sáng không đổi đường đi của các tia sáng từ hai mép đèn qua mép vật, nên bề rộng vùng nửa tối không đổi.',
              'Increasing brightness does not change the ray paths from the lamp edges past the object, so penumbra width stays unchanged.') }
        ],
        correct: 0,
        proof: B('Bề rộng vùng nửa tối phụ thuộc vào kích thước nguồn sáng và khoảng cách (đèn – vật – màn), không phụ thuộc vào độ sáng. Muốn bóng sắc nét cần dùng đèn nhỏ hơn, hoặc dời đèn ra xa vật và đặt vật gần màn hơn.',
          'Penumbra width depends on source size and geometry (lamp-object-screen distances), not brightness. A sharper shadow needs a smaller lamp, a farther lamp, or a closer screen.')
      }
    ],
    done: B('Ánh sáng truyền thẳng: vật càng gần đèn bóng càng to (đèn nhỏ: H = 10 × 100 : d), còn đèn to tạo thêm vùng nửa tối mờ quanh vùng tối.',
      'Light travels in straight lines: closer objects cast bigger shadows (point lamp: H = 10 × 100 / d), while wide lamps add a fuzzy penumbra around the umbra.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
