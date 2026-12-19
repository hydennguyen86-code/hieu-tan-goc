/* Phòng thử · Toán × Lý 7 · m7-proportional · kỹ năng pq-direct (Mau-HTG-2/GIAO-CLAUDE.md PR B, mục 2).
 * First ride: 1 hour at 12 km/h = 12 km (kept). Second ride: 1–4 hours, 6 or 12 km/h. Same 2 hours gives 12 or 24 km.
 * Two bars from the same origin on the same scale, with units. Distance is directly proportional to time only while the speed stays the same.
 * New questions: Nam rides 10 km/h for 1 hour, then rests 1 hour: 10 km; what is needed for 20 km after 2 hours.
 * Question ids xp-pq-* are new and appear in no lesson (tests/labs.test.js checks).
 * Nguồn tham khảo: SGK Toán 7 Kết nối tri thức (Đại lượng tỉ lệ thuận) và KHTN 7 (Tốc độ, s = v × t); số, lời và hình tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', ONE = '#246399', TWO = '#188461', X0 = 30, PX = 7;   // 7 px per km: 48 km = 336 px

  function svg(w, h, inner) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>'; }
  function axis(y) {
    var s = '<line x1="' + X0 + '" y1="' + y + '" x2="' + (X0 + 48 * PX) + '" y2="' + y + '" stroke="#60756f" stroke-width="2"/>';
    [0, 12, 24, 36, 48].forEach(function (k) {
      s += '<line x1="' + (X0 + k * PX) + '" y1="' + (y - 6) + '" x2="' + (X0 + k * PX) + '" y2="' + (y + 6) + '" stroke="#60756f" stroke-width="2"/>';
      s += T(X0 + k * PX, y + 26, String(k), String(k), { size: 18, fill: '#48635e' });
    });
    return s + T(X0 + 48 * PX + 4, y + 50, 'km', 'km', { size: 18, fill: '#48635e', anchor: 'end' });
  }
  function bar(y, km, color, vi, en) {
    return '<line x1="' + X0 + '" y1="' + (y - 4) + '" x2="' + X0 + '" y2="' + (y + 34) + '" stroke="' + INK + '" stroke-width="2"/>' +
      (km ? '<rect x="' + X0 + '" y="' + y + '" width="' + km * PX + '" height="30" rx="6" fill="' + color + '"/>' : '') +
      T(X0, y - (vi === en ? 10 : 30), vi, en, { size: 19, weight: 700, fill: INK, anchor: 'start' });
  }

  KL.labs.define({
    lesson: 'm7-proportional', skill: 'pq-direct', minutes: [1, 3, 2],
    // how the skill is used in real life (the live map's last step) and the cross-subject branch it opens
    use: B('Khi đi đều, thời gian gấp đôi thì quãng đường cũng gấp đôi.', 'At a steady speed, twice the time means twice the distance.'),
    cross: [{ skill: 'p7-speed-calc', proof: 's = v × t',
      why: B('Vật lý 7: đi đều thì s = v × t. Giữ nguyên tốc độ v, quãng đường s tỉ lệ thuận với thời gian t, hệ số tỉ lệ là v.',
        'Physics 7: at a steady speed, s = v × t. Keep the speed v the same and the distance s is directly proportional to the time t, with v as the constant.') }],
    hero: { tag: { vi: 'Toán × Vật lý 7 · Chuyến đạp xe', en: 'Maths × Physics 7 · The bike ride', own: true }, question: B('Đạp xe gấp đôi thời gian, có đi xa gấp đôi?', 'Ride twice as long: do you go twice as far?'),
      lead: B('Lượt đầu đạp 1 giờ với tốc độ 12 km/h. Thay đổi thời gian và tốc độ lượt sau rồi so sánh.', 'The first ride is 1 hour at 12 km/h. Change the time and speed of the second ride, then compare.') },
    base: {
      text: B('Lượt đầu: đi đều 12 km/h trong 1 giờ, được 12 km. Lượt sau đi 2 giờ, con chưa biết tốc độ lượt sau.',
        'First ride: a steady 12 km/h for 1 hour, so 12 km. The second ride lasts 2 hours; you do not know its speed yet.'),
      draw: function () { return svg(400, 170, bar(66, 12, ONE, 'Lượt 1: 1 giờ × 12 km/h = 12 km', 'Ride 1: 1 h × 12 km/h = 12 km') + axis(116)); },
      alt: B('Một thanh dài 12 km trên trục từ 0 đến 48 km.', 'One bar 12 km long on a scale from 0 to 48 km.')
    },
    predict: {
      question: B('Lượt sau đi 2 giờ. Quãng đường có chắc chắn gấp đôi lượt đầu không?', 'The second ride lasts 2 hours. Is the distance surely twice the first?'),
      options: [B('Chắc chắn gấp đôi: 24 km', 'Surely twice: 24 km'), B('Còn tùy tốc độ lượt sau', 'It depends on the second speed'), B('Chắc chắn bằng lượt đầu: 12 km', 'Surely the same: 12 km')],
      answer: 1
    },
    model: {
      title: B('Đổi thời gian và tốc độ lượt sau', 'Change the time and speed of ride 2'),
      keep: B('Lượt đầu giữ nguyên: 1 giờ, 12 km/h, 12 km. Hai thanh chung gốc 0 và chung tỉ lệ.', 'Ride 1 stays: 1 h, 12 km/h, 12 km. Both bars start at 0 on the same scale.'),
      controls: [
        { id: 't', kind: 'range', label: B('Thời gian lượt sau (giờ)', 'Time of ride 2 (hours)'), values: [1, 2, 3, 4], start: 2, text: function (t) { return B(t + ' giờ', t + (t === 1 ? ' hour' : ' hours')); } },
        { id: 'v', kind: 'choice', label: B('Tốc độ lượt sau', 'Speed of ride 2'), values: [6, 12], start: 12, text: function (v) { return B(v + ' km/h', v + ' km/h'); } }
      ],
      draw: function (x) {
        var s2 = x.t * x.v;
        return svg(400, 262, bar(60, 12, ONE, 'Lượt 1: 12 km', 'Ride 1: 12 km') +
          bar(150, s2, TWO, 'Lượt 2: ' + x.t + ' × ' + x.v + ' = ' + s2 + ' km', 'Ride 2: ' + x.t + ' × ' + x.v + ' = ' + s2 + ' km') + axis(204));
      },
      alt: function (x) {
        var s2 = x.t * x.v;
        var r = times(s2 / 12);
        return B('Thanh lượt 1 dài 12 km. Thanh lượt 2 dài ' + s2 + ' km, ' + r.vi + '.', 'Ride 1 bar: 12 km. Ride 2 bar: ' + s2 + ' km, ' + r.en + '.');
      },
      readout: function (x) {
        var s2 = x.t * x.v;
        return [B('Lượt 2: ' + x.t + ' giờ × ' + x.v + ' km/h = ' + s2 + ' km', 'Ride 2: ' + x.t + ' h × ' + x.v + ' km/h = ' + s2 + ' km'),
          x.t === 1 ? B('Thời gian bằng lượt 1, quãng đường ' + times(s2 / 12).vi + '.', 'Same time as ride 1; the distance is ' + times(s2 / 12).en + '.')
            : B('Thời gian gấp ' + x.t + ' lần, quãng đường ' + times(s2 / 12).vi + '.', 'Time is ' + x.t + ' times as long; the distance is ' + times(s2 / 12).en + '.')];
      }
    },
    explain: {
      title: B('Tỉ lệ thuận khi giữ nguyên tốc độ', 'Proportional while the speed stays the same'),
      lines: [
        B('Cùng 2 giờ: đi 12 km/h được 24 km, còn đi 6 km/h chỉ được 12 km.', 'Same 2 hours: 12 km/h gives 24 km, but 6 km/h gives only 12 km.'),
        B('Quãng đường s = v × t. Khi tốc độ v giữ nguyên, s tỉ lệ thuận với t: thời gian gấp 2 thì quãng đường gấp 2.', 'Distance s = v × t. While the speed v stays the same, s is directly proportional to t: twice the time, twice the distance.'),
        B('Nếu tốc độ đổi, không kết luận “gấp đôi thời gian là gấp đôi quãng đường” được.', 'If the speed changes, “twice the time means twice the distance” no longer holds.')
      ]
    },
    transfer: [
      { id: 'xp-pq-rest',
        question: B('Nam đi đều 10 km/h trong 1 giờ, rồi nghỉ 1 giờ. Sau 2 giờ, Nam đi được bao nhiêu ki-lô-mét?', 'Nam rides a steady 10 km/h for 1 hour, then rests for 1 hour. How far has he gone after 2 hours?'),
        options: [
          { text: B('10 km', '10 km') },
          { text: B('20 km', '20 km'), hint: B('Trong giờ nghỉ, xe có lăn thêm không? Quãng đường chỉ tăng khi Nam đang đi.', 'Does the bike move while Nam rests? The distance only grows while he rides.') },
          { text: B('5 km', '5 km'), hint: B('Giờ đầu Nam đi đều 10 km/h. Trong 1 giờ đó được bao nhiêu km?', 'In the first hour Nam rides at 10 km/h. How far is that in 1 hour?') }
        ], correct: 0,
        proof: B('1 giờ đầu: 10 × 1 = 10 km. Giờ nghỉ: thêm 0 km. Tổng 10 km.', 'First hour: 10 × 1 = 10 km. Rest hour: 0 km more. Total 10 km.') },
      { id: 'xp-pq-condition',
        // asks for a way that is ENOUGH (sufficient), not for what is needed (necessary): riding faster, then resting, also makes 20 km
        question: B('Cách đi nào chắc chắn giúp Nam đi được đúng 20 km sau 2 giờ?', 'Which way of riding surely takes Nam exactly 20 km in 2 hours?'),
        options: [
          { text: B('Đi đều 10 km/h suốt 2 giờ, không nghỉ', 'Ride a steady 10 km/h for the whole 2 hours, no rest') },
          { text: B('Đi đều 10 km/h, giữa chừng nghỉ một lúc', 'Ride a steady 10 km/h, with a break on the way'), hint: B('Lúc nghỉ, quãng đường không tăng. Đi 10 km/h ít hơn 2 giờ thì được bao nhiêu km?', 'While resting, the distance does not grow. Riding 10 km/h for less than 2 hours gives how many km?') },
          { text: B('Đi đều 5 km/h trong 2 giờ', 'Ride a steady 5 km/h for 2 hours'), hint: B('Thử tính: 5 × 2 bằng bao nhiêu km?', 'Work it out: 5 × 2 is how many km?') }
        ], correct: 0,
        proof: B('10 km/h × 2 giờ = 20 km. Đây là một cách chắc chắn đủ, không phải cách duy nhất: đi nhanh hơn rồi nghỉ, miễn tổng quãng đường là 20 km, cũng được.',
          '10 km/h × 2 h = 20 km. This way is sure to be enough, but it is not the only one: riding faster and then resting also works, as long as the total is 20 km.') }
    ],
    done: B('Thời gian gấp đôi chỉ cho quãng đường gấp đôi khi tốc độ giữ nguyên suốt chuyến đi.', 'Twice the time gives twice the distance only if the speed stays the same the whole way.')
  });
  /** Ride 2 compared with ride 1 (ratios 0.5, 1, 1.5, 2, 3, 4 only). */
  function times(r) {
    if (r === 1) return B('bằng lượt 1', 'the same as ride 1');
    if (r === 0.5) return B('bằng một nửa lượt 1', 'half of ride 1');
    return B('gấp ' + String(r).replace('.', ',') + ' lần lượt 1', r + ' times ride 1');
  }
})((typeof window !== 'undefined' ? window : globalThis).KL);
