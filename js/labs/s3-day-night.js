/* Phòng thử · TN&XH 3 · s3-day-night · kỹ năng s3-dn-spin (Lô PT-3).
 * Top-down view from North Pole: Sun on left, left half of Earth lit (Day), right half dark (Night).
 * Earth rotates counter-clockwise on screen: angle = 180 + 15 * t deg (x = cx + R*cos, y = cy - R*sin).
 * t=0: left edge (noon); t=6: bottom edge (evening); t=12: right edge (midnight); t=18: top edge (morning).
 * spin in {yes, no} (choice), t in {0, 6, 12, 18} h (choice) -> 8 combos. When spin='no', dot stays at t=0.
 * Question ids xp-dn-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK TN&XH 3 Kết nối tri thức (Trái Đất tự quay quanh mình nó — Ngày và đêm) và bài s3-day-night; lời và hình tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', SUN_C = '#f59e0b', RAY_C = '#d97706', DAY_BG = '#bae6fd', NIGHT_BG = '#1e293b', DOT_C = '#dc2626', MUTED = '#475569';
  var CX = 240, CY = 158, R = 56;

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function fmt(x) { return String(Math.round(x * 100) / 100); }

  function posOf(spin, t) {
    var effT = spin === 'yes' ? t : 0;
    var deg = 180 + 15 * effT;
    var rad = deg * Math.PI / 180;
    var x = CX + R * Math.cos(rad);
    var y = CY - R * Math.sin(rad);
    return { deg: deg, effT: effT, x: x, y: y };
  }

  function phaseOf(spin, t) {
    if (spin === 'no') return t === 0 ? { kind: 'day', vi: 'Luôn là ban ngày', en: 'Always daytime' }
      : { kind: 'day', vi: 'Vẫn ban ngày sau ' + t + ' giờ', en: 'Still daytime after ' + t + ' h' };
    if (t === 0) return { kind: 'day', vi: 'Giữa trưa (ban ngày)', en: 'Noon (daytime)' };
    if (t === 6) return { kind: 'dusk', vi: 'Chiều tối (vào đêm)', en: 'Evening (entering night)' };
    if (t === 12) return { kind: 'night', vi: 'Nửa đêm (ban đêm)', en: 'Midnight (nighttime)' };
    return { kind: 'dawn', vi: 'Sáng sớm (ra ngày)', en: 'Morning (entering day)' };
  }

  function drawGlobe(spin, t, showStatus) {
    var p = posOf(spin, t);
    var ph = phaseOf(spin, t);
    var s = '';
    if (showStatus) {
      s += T(200, 26, 'Việt Nam: ' + ph.vi, 'Vietnam: ' + ph.en, { size: 22, weight: 700, fill: INK, anchor: 'middle' });
    } else {
      s += T(200, 26, 'Mặt Trời chiếu sáng nửa Trái Đất', 'Sun lights one half of Earth', { size: 22, weight: 700, fill: INK, anchor: 'middle' });
    }

    // Sun on left + 3 rays
    s += '<circle cx="34" cy="' + CY + '" r="24" fill="' + SUN_C + '" stroke="#b45309" stroke-width="2.5"/>';
    var rayYs = [CY - 30, CY, CY + 30];
    for (var i = 0; i < rayYs.length; i++) {
      s += '<line x1="66" y1="' + rayYs[i] + '" x2="128" y2="' + rayYs[i] + '" stroke="' + RAY_C + '" stroke-width="2.5"/>';
      s += '<polygon points="134,' + rayYs[i] + ' 124,' + (rayYs[i] - 5) + ' 124,' + (rayYs[i] + 5) + '" fill="' + RAY_C + '"/>';
    }

    // Earth: left half bright, right half dark
    s += '<path d="M ' + CX + ' ' + (CY - R) + ' A ' + R + ' ' + R + ' 0 0 0 ' + CX + ' ' + (CY + R) + ' Z" fill="' + DAY_BG + '"/>';
    s += '<path d="M ' + CX + ' ' + (CY - R) + ' A ' + R + ' ' + R + ' 0 0 1 ' + CX + ' ' + (CY + R) + ' Z" fill="' + NIGHT_BG + '"/>';
    s += '<circle data-earth="1" cx="' + CX + '" cy="' + CY + '" r="' + R + '" fill="none" stroke="' + INK + '" stroke-width="2.5"/>';
    s += '<line x1="' + CX + '" y1="' + (CY - R) + '" x2="' + CX + '" y2="' + (CY + R) + '" stroke="' + MUTED + '" stroke-width="1.5" stroke-dasharray="4,3"/>';

    // North pole center dot
    s += '<circle cx="' + CX + '" cy="' + CY + '" r="3.5" fill="#0f766e"/>';

    // Vietnam marker
    s += '<circle data-vn="1" data-angle="' + p.deg + '" data-phase="' + ph.kind + '" cx="' + fmt(p.x) + '" cy="' + fmt(p.y) + '" r="8" fill="' + DOT_C + '" stroke="#ffffff" stroke-width="2.5"/>';

    // VN label placed safely outside Earth circle without touching rays or top title
    var lx = p.x, ly = p.y, anc = 'middle';
    if (p.effT === 0) { lx = p.x - 14; ly = p.y - 16; anc = 'end'; }
    else if (p.effT === 6) { lx = p.x; ly = p.y + 30; anc = 'middle'; }
    else if (p.effT === 12) { lx = p.x + 14; ly = p.y + 7; anc = 'start'; }
    else { lx = p.x; ly = p.y - 14; anc = 'middle'; }
    s += T(lx, ly, 'VN', 'VN', { size: 22, weight: 700, fill: DOT_C, anchor: anc });

    // Bottom legend: Day (left of Earth) / Night (right of Earth)
    s += T(154, 252, 'Ngày', 'Day', { size: 22, weight: 700, fill: '#0369a1', anchor: 'end' });
    s += T(326, 252, 'Đêm', 'Night', { size: 22, weight: 700, fill: '#1e293b', anchor: 'start' });

    return svg(400, 286, s);
  }

  KL.labs.define({
    lesson: 's3-day-night',
    skill: 's3-dn-spin',
    minutes: [1, 3, 2],
    use: B('Cho Trái Đất tự quay qua các mốc giờ và thử tắt sự tự quay để thấy vì sao có ngày và đêm nối tiếp nhau.',
      'Spin Earth across times of day and turn spinning off to see why day and night follow each other.'),
    hero: {
      tag: B('Ngày và đêm trên Trái Đất', 'Day and night on Earth'),
      question: B('Vì sao có ngày và đêm? Mặt Trời tắt đi, hay Trái Đất quay?',
        'Why do we have day and night? Does the Sun turn off, or does Earth spin?'),
      lead: B('Con nhìn Trái Đất từ trên cực Bắc, đổi giờ và thử bật tắt sự tự quay để xem Việt Nam đi qua vùng sáng tối nhé!',
        'Look down from the North Pole, change the time, and toggle spinning to watch Vietnam move through light and dark!')
    },
    base: {
      text: B('Mặt Trời đứng chiếu sáng một nửa hình cầu của Trái Đất. Nửa còn lại quay lưng về phía Mặt Trời nên tối.',
        'The Sun lights up one half of Earth. The other half faces away from the Sun and is dark.'),
      draw: function () { return drawGlobe('yes', 0, false); },
      alt: B('Nhìn từ trên cực Bắc: Mặt Trời bên trái chiếu sáng nửa trái Trái Đất, điểm Việt Nam ở mép trái đang là giữa trưa.',
        'Top view from North Pole: Sun on the left lights the left half of Earth, with Vietnam on the left edge at noon.')
    },
    predict: {
      question: B('Vì sao ở Việt Nam hết ban ngày rồi lại đến ban đêm?',
        'Why does Vietnam move from daytime into nighttime?'),
      options: [
        B('Trái Đất tự quay nên mỗi nơi lần lượt ra chỗ sáng rồi chỗ tối', 'Earth spins so each place moves into light then dark'),
        B('Mặt Trời tắt sáng vào ban đêm rồi sáng lại lúc sáng sớm', 'The Sun turns off at night and switches back on at dawn'),
        B('Mặt Trời đi trốn ra sau dãy núi nên cả Trái Đất đều tối', 'The Sun hides behind mountains so all of Earth turns dark')
      ],
      answer: 0
    },
    model: {
      title: B('Bật tắt sự tự quay và đổi giờ quay của Trái Đất', 'Toggle Earth\'s spin and change elapsed hours'),
      keep: B('Giữ nguyên vị trí Mặt Trời ở bên trái chiếu sáng đúng nửa trái của Trái Đất.',
        'Keep the Sun fixed on the left lighting the left half of Earth.'),
      controls: [
        {
          id: 'spin', kind: 'choice',
          label: B('Trái Đất tự quay', 'Earth spinning'),
          values: ['yes', 'no'], start: 'yes',
          text: function (s) { return s === 'yes' ? B('Có tự quay', 'Spinning') : B('Không quay', 'Not spinning'); },
          spec: {
            change: B('trạng thái tự quay của Trái Đất', 'whether Earth spins'),
            unit: B('trạng thái', 'state'),
            range: B('có tự quay hoặc không quay', 'spinning or not spinning'),
            keep: B('Mặt Trời đứng chiếu sáng cố định từ bên trái', 'Sun shining steadily from the left'),
            rule: B('có quay thì điểm Việt Nam lần lượt đi qua sáng và tối; không quay thì điểm đứng yên mãi ở ban ngày', 'when spinning, Vietnam moves through light and dark; without spin, it stays in permanent day')
          }
        },
        {
          id: 't', kind: 'choice',
          label: B('Thời gian trôi qua', 'Elapsed time'),
          values: [0, 6, 12, 18], start: 0,
          text: function (t) { return B('Sau ' + t + ' giờ', 'After ' + t + ' h'); },
          spec: {
            change: B('số giờ Trái Đất đã quay kể từ giữa trưa', 'hours elapsed since noon'),
            unit: B('giờ', 'hours'),
            range: B('0, 6, 12 hoặc 18 giờ', '0, 6, 12, or 18 hours'),
            keep: B('chiều quay ngược chiều kim đồng hồ khi nhìn từ cực Bắc (một vòng 24 giờ)', 'counter-clockwise spin from North Pole (one turn in 24 h)'),
            rule: B('0 giờ: giữa trưa; 6 giờ: chiều tối; 12 giờ: nửa đêm; 18 giờ: sáng sớm', '0 h: noon; 6 h: evening; 12 h: midnight; 18 h: morning')
          }
        }
      ],
      draw: function (v) { return drawGlobe(v.spin, v.t, true); },
      alt: function (v) {
        var ph = phaseOf(v.spin, v.t);
        return B('Trái Đất ' + (v.spin === 'yes' ? 'tự quay sau ' + v.t + ' giờ' : 'không quay') + ': Việt Nam đang ở trạng thái ' + ph.vi + '.',
          'Earth ' + (v.spin === 'yes' ? 'spinning after ' + v.t + ' h' : 'not spinning') + ': Vietnam is at ' + ph.en + '.');
      },
      readout: function (v) {
        if (v.spin === 'no') {
          return [
            B('Nếu Trái Đất không quay, nơi này luôn là ban ngày.', 'If Earth did not spin, this place would always be daytime.'),
            B('Nửa bên kia của Trái Đất cũng sẽ luôn là ban đêm.', 'The opposite half of Earth would always be nighttime.')
          ];
        }
        var ph = phaseOf(v.spin, v.t);
        return [
          B('Sau ' + v.t + ' giờ: Việt Nam đang là ' + ph.vi.toLowerCase() + '.', 'After ' + v.t + ' h: Vietnam is at ' + ph.en.toLowerCase() + '.'),
          B('Mặt Trời vẫn sáng liên tục, chỉ có Trái Đất tự quay quanh trục.', 'The Sun stays shining; Earth rotates on its axis.')
        ];
      }
    },
    explain: {
      title: B('Mặt Trời không tắt, Trái Đất tự quay tạo ngày và đêm', 'The Sun does not turn off; Earth\'s spin makes day and night'),
      lines: [
        B('Trái Đất có dạng hình cầu nên lúc nào Mặt Trời cũng chỉ chiếu sáng được một nửa; nửa đó là ban ngày, nửa kia là ban đêm.',
          'Because Earth is a sphere, the Sun lights only one half at a time: the lit half has day and the dark half has night.'),
        B('Trái Đất tự quay quanh trục từ Tây sang Đông, hết một vòng khoảng 24 giờ nên mỗi nơi lần lượt đi qua ngày rồi đêm.',
          'Earth spins on its axis from West to East once about every 24 hours, carrying each place through day and night.'),
        B('Nếu Trái Đất ngừng quay, một nửa sẽ mãi là ban ngày và nửa còn lại sẽ mãi là ban đêm.',
          'If Earth stopped spinning, one half would stay in permanent day and the other in permanent night.')
      ],
      limit: B('Nửa được chiếu sáng là ngày, nửa kia là đêm; ngày và đêm nối nhau vì Trái Đất tự quay quanh trục từ Tây sang Đông khoảng 24 giờ một vòng. Mô hình bỏ qua độ nghiêng trục và chuyển động quanh Mặt Trời.',
        'The lit half is day and the dark half is night; they alternate because Earth spins West to East once every ~24 hours. This model omits axial tilt and orbit around the Sun.')
    },
    transfer: [
      {
        id: 'xp-dn-opposite',
        question: B('Trên hình nhìn từ cực Bắc, khi Việt Nam đang quay thẳng về phía Mặt Trời (giữa trưa), nơi nằm đúng phía đối diện bên kia Trái Đất đang là ban ngày hay ban đêm?',
          'In the North Pole view, when Vietnam faces the Sun directly (noon), is the place directly on the opposite side of Earth in day or night?'),
        options: [
          { text: B('Ban đêm, đang nửa đêm', 'Night, around midnight') },
          { text: B('Ban ngày, giữa trưa giống như ở Việt Nam', 'Day, at noon just like in Vietnam'),
            hint: B('Ánh sáng Mặt Trời có xuyên qua lòng đất sang nửa phía bên kia hình cầu được không?',
              'Can sunlight pass straight through Earth to light the far side of the sphere?') },
          { text: B('Chiều tối đang chuyển sang ban đêm', 'Evening just turning into night'),
            hint: B('Chiều tối nằm ở ranh sáng – tối (cách giữa trưa 6 giờ), còn điểm đối diện cách giữa trưa bao nhiêu giờ?',
              'Evening sits on the light-dark border (6 hours from noon); how far is the opposite side?') },
          { text: B('Sáng sớm chuẩn bị mọc Mặt Trời', 'Early morning right at sunrise'),
            hint: B('Sáng sớm nằm trên đường ranh giữa nửa tối và nửa sáng, còn điểm đối diện nằm giữa nửa nào?',
              'Morning is on the boundary between dark and light; which half is the opposite side in the middle of?') }
        ],
        correct: 0,
        proof: B('Bước 1: Việt Nam ở giữa nửa được chiếu sáng (0 giờ, giữa trưa). Bước 2: Phía đối diện cách nửa vòng quay (12 giờ), nằm giữa nửa tối nên đang là nửa đêm.',
          'Step 1: Vietnam is in the center of the lit half (noon). Step 2: The opposite side is half a turn (12 h) away in the center of the dark half, so it is midnight.')
      },
      {
        id: 'xp-dn-sun-off',
        question: B('Hà nói: "Ban đêm trời tối đen là vì Mặt Trời đã tắt sáng đi ngủ." Chứng cứ nào bác bỏ ý kiến của Hà?',
          'Ha says: "Night is dark because the Sun switches off to sleep." Which fact disproves Ha\'s idea?'),
        options: [
          { text: B('Khi nước ta là ban đêm thì phía bên kia Trái Đất đang có nắng ban ngày', 'When it is night here, the other side of Earth has sunny daytime') },
          { text: B('Ban đêm phố vẫn sáng vì có đèn điện', 'At night the streets are still bright because of electric lights'),
            hint: B('Đèn điện do người làm ra, không cho biết gì về Mặt Trời. Con nghĩ xem lúc ta ngủ thì bên kia Trái Đất thế nào?',
              'Electric lights are made by people and tell us nothing about the Sun. What is happening on the opposite side of Earth while we sleep?') },
          { text: B('Mặt Trời chỉ tắt khoảng 6 giờ rồi tự bật sáng lại vào sáng hôm sau', 'The Sun only turns off for 6 hours and turns back on the next morning'),
            hint: B('Mặt Trời có bao giờ tắt sáng vào ban đêm không?',
              'Does the Sun ever actually turn off at night?') },
          { text: B('Mặt Trời tắt khi có mây đen còn trời quang mây thì Mặt Trời vẫn sáng', 'The Sun turns off when clouds appear and stays on when skies are clear'),
            hint: B('Đêm quang mây không có mây che nhưng trời vẫn tối vì nơi con đứng đã quay sang nửa nào?',
              'A clear night has no clouds yet is still dark because your side of Earth has turned into which half?') }
        ],
        correct: 0,
        proof: B('Bước 1: Nếu Mặt Trời tắt sáng thì cả Trái Đất phải tối cùng lúc. Bước 2: Thực tế khi Việt Nam là ban đêm, nửa bên kia Trái Đất đang là ban ngày có nắng, chứng tỏ Mặt Trời vẫn sáng liên tục.',
          'Step 1: If the Sun turned off, all of Earth would be dark at once. Step 2: While Vietnam has night, the opposite side has sunny day, proving the Sun shines continuously.')
      },
      {
        id: 'xp-dn-sunrise',
        question: B('Mỗi sáng ta thấy Mặt Trời mọc ở phía Đông rồi lặn ở phía Tây. Nguyên nhân thật sự là gì?',
          'Every morning we see the Sun rise in the East and set in the West. What is the real cause?'),
        options: [
          { text: B('Trái Đất tự quay quanh trục từ Tây sang Đông', 'Earth spins on its axis from West to East') },
          { text: B('Mặt Trời bay quanh Trái Đất từ Đông sang Tây mỗi ngày', 'The Sun flies around Earth from East to West every day'),
            hint: B('Trên mô hình, Mặt Trời đứng yên hay bay quanh Trái Đất? Vật nào mới đang tự quay?',
              'In the model, does the Sun fly around Earth, or does Earth spin?') },
          { text: B('Trái Đất tự quay quanh trục từ Đông sang Tây', 'Earth spins on its axis from East to West'),
            hint: B('Nếu Trái Đất quay từ Đông sang Tây thì ta sẽ thấy Mặt Trời mọc từ phía Tây trước đấy!',
              'If Earth spun from East to West, we would see the Sun rise in the West instead!') },
          { text: B('Gió thổi đẩy Mặt Trời trôi dần từ Đông sang Tây', 'Wind pushes the Sun slowly from East to West'),
            hint: B('Gió chỉ có trong bầu không khí quanh Trái Đất, không thể đẩy Mặt Trời ở rất xa được.',
              'Wind only exists in Earth\'s air and cannot push the distant Sun.') }
        ],
        correct: 0,
        proof: B('Bước 1: Mặt Trời không bay quanh Trái Đất mỗi ngày. Bước 2: Vì Trái Đất tự quay từ Tây sang Đông nên khi nhìn từ mặt đất, ta thấy Mặt Trời như mọc ở phía Đông và lặn ở phía Tây.',
          'Step 1: The Sun does not circle Earth daily. Step 2: Because Earth spins from West to East, the Sun appears to rise in the East and set in the West.')
      }
    ],
    done: B('Mặt Trời luôn chiếu sáng một nửa Trái Đất; Trái Đất tự quay từ Tây sang Đông mỗi vòng khoảng 24 giờ nên ngày và đêm nối tiếp nhau.',
      'The Sun always lights one half of Earth; Earth spins West to East once every ~24 hours, creating alternating day and night.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
